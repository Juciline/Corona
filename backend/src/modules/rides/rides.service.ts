import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { EventsGateway } from '../events/events.gateway';
import { CreateRideDto, CreateRideRequestDto } from './dto';
import { RideStatus, RequestStatus } from '@prisma/client';

@Injectable()
export class RidesService {
  constructor(
    private prisma: PrismaService,
    private notifications: NotificationsService,
    private events: EventsGateway,
  ) {}

  async create(driverId: string, dto: CreateRideDto) {
    const user = await this.prisma.user.findUnique({ where: { id: driverId } });
    if (!user || user.documentStatus !== 'APPROVED') {
      throw new ForbiddenException('CNH não aprovada');
    }

    const vehicle = await this.prisma.vehicle.findUnique({ where: { id: dto.vehicleId } });
    if (!vehicle || vehicle.userId !== driverId) {
      throw new ForbiddenException('Veículo não encontrado ou não pertence ao motorista');
    }

    const ride = await this.prisma.ride.create({
      data: {
        driverId,
        vehicleId: dto.vehicleId,
        originName: dto.originName,
        originLat: dto.originLat,
        originLng: dto.originLng,
        destinationName: dto.destinationName,
        destinationLat: dto.destinationLat,
        destinationLng: dto.destinationLng,
        stops: dto.stops || undefined,
        departureTime: new Date(dto.departureTime),
        isRecurring: dto.isRecurring || false,
        recurringDays: dto.recurringDays || [],
        recurringUntil: dto.recurringUntil ? new Date(dto.recurringUntil) : null,
        availableSeats: dto.availableSeats,
        pricePerSeat: dto.pricePerSeat,
        description: dto.description,
      },
      include: { driver: { select: { id: true, name: true, avatarUrl: true, averageRating: true } }, vehicle: true },
    });

    // Generate recurring instances if needed
    if (dto.isRecurring && dto.recurringDays && dto.recurringUntil) {
      await this.generateRecurringRides(driverId, dto);
    }

    return ride;
  }

  private async generateRecurringRides(driverId: string, dto: CreateRideDto) {
    const startDate = new Date(dto.departureTime);
    const endDate = new Date(dto.recurringUntil!);
    const days = dto.recurringDays!;

    const instances: any[] = [];
    const current = new Date(startDate);
    current.setDate(current.getDate() + 1); // Start from next day

    while (current <= endDate) {
      if (days.includes(current.getDay())) {
        const departureTime = new Date(current);
        departureTime.setHours(startDate.getHours(), startDate.getMinutes());

        instances.push({
          driverId,
          vehicleId: dto.vehicleId,
          originName: dto.originName,
          originLat: dto.originLat,
          originLng: dto.originLng,
          destinationName: dto.destinationName,
          destinationLat: dto.destinationLat,
          destinationLng: dto.destinationLng,
          stops: dto.stops || undefined,
          departureTime,
          isRecurring: false,
          availableSeats: dto.availableSeats,
          pricePerSeat: dto.pricePerSeat,
          description: dto.description,
        });
      }
      current.setDate(current.getDate() + 1);
    }

    if (instances.length > 0) {
      await this.prisma.ride.createMany({ data: instances });
    }
  }

  async getMyRides(driverId: string) {
    return this.prisma.ride.findMany({
      where: { driverId },
      include: {
        driver: { select: { id: true, name: true, avatarUrl: true, averageRating: true, totalReviews: true } },
        vehicle: true,
        requests: {
          include: { passenger: { select: { id: true, name: true, avatarUrl: true, averageRating: true } } },
        },
      },
      orderBy: { departureTime: 'desc' },
    });
  }

  async findAll(filters: {
    originLat?: number;
    originLng?: number;
    destinationLat?: number;
    destinationLng?: number;
    date?: string;
    minSeats?: number;
    maxPrice?: number;
    page?: number;
    limit?: number;
  }) {
    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = { status: 'SCHEDULED', availableSeats: { gte: filters.minSeats || 1 } };

    if (filters.maxPrice) {
      where.pricePerSeat = { lte: filters.maxPrice };
    }

    if (filters.date) {
      const startOfDay = new Date(filters.date);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(filters.date);
      endOfDay.setHours(23, 59, 59, 999);
      where.departureTime = { gte: startOfDay, lte: endOfDay };
    }

    const [rides, total] = await Promise.all([
      this.prisma.ride.findMany({
        where,
        include: {
          driver: { select: { id: true, name: true, avatarUrl: true, averageRating: true, totalReviews: true } },
          vehicle: true,
        },
        orderBy: { departureTime: 'asc' },
        skip,
        take: limit,
      }),
      this.prisma.ride.count({ where }),
    ]);

    return { data: rides, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findById(id: string) {
    const ride = await this.prisma.ride.findUnique({
      where: { id },
      include: {
        driver: { select: { id: true, name: true, avatarUrl: true, averageRating: true, totalReviews: true, phone: true } },
        vehicle: true,
        requests: {
          include: { passenger: { select: { id: true, name: true, avatarUrl: true, averageRating: true } } },
        },
      },
    });
    if (!ride) throw new NotFoundException('Carona não encontrada');
    return ride;
  }

  async cancel(id: string, driverId: string, reason: string) {
    const ride = await this.findById(id);
    if (ride.driverId !== driverId) throw new ForbiddenException('Acesso negado');
    if (ride.status === 'CANCELLED') throw new BadRequestException('Carona já cancelada');

    const [cancelledRide] = await this.prisma.$transaction([
      this.prisma.ride.update({
        where: { id },
        data: { status: 'CANCELLED' },
      }),
      this.prisma.rideRequest.updateMany({
        where: { rideId: id, status: { in: ['PENDING', 'ACCEPTED'] } },
        data: { status: 'CANCELLED' },
      }),
    ]);

    // Notify all passengers with pending/accepted requests
    const requests = await this.prisma.rideRequest.findMany({
      where: { rideId: id, status: 'CANCELLED' },
    });
    for (const req of requests) {
      await this.notifications.create(
        req.passengerId,
        'RIDE_CANCELLED',
        'Carona cancelada',
        `A carona ${ride.originName} → ${ride.destinationName} foi cancelada`,
        { rideId: id },
      );
      this.events.notifyUser(req.passengerId, 'ride-cancelled', { rideId: id });
    }
    this.events.notifyRide(id, 'ride-cancelled', { rideId: id });

    return cancelledRide;
  }

  async start(id: string, driverId: string) {
    const ride = await this.findById(id);
    if (ride.driverId !== driverId) throw new ForbiddenException('Acesso negado');
    if (ride.status !== 'SCHEDULED') throw new BadRequestException('Carona não pode ser iniciada');

    return this.prisma.ride.update({
      where: { id },
      data: { status: 'IN_PROGRESS' },
    });
  }

  async complete(id: string, driverId: string) {
    const ride = await this.findById(id);
    if (ride.driverId !== driverId) throw new ForbiddenException('Acesso negado');
    if (ride.status !== 'IN_PROGRESS') throw new BadRequestException('Carona não está em andamento');

    const [completedRide] = await this.prisma.$transaction([
      this.prisma.ride.update({
        where: { id },
        data: { status: 'COMPLETED' },
      }),
      this.prisma.rideRequest.updateMany({
        where: { rideId: id, status: 'ACCEPTED' },
        data: { status: 'COMPLETED' },
      }),
    ]);

    this.events.notifyRide(id, 'ride-completed', { rideId: id });

    return completedRide;
  }

  async createRequest(rideId: string, passengerId: string, dto: CreateRideRequestDto) {
    const ride = await this.findById(rideId);
    if (ride.status !== 'SCHEDULED') throw new BadRequestException('Carona não disponível');
    if (ride.availableSeats < 1) throw new BadRequestException('Sem vagas disponíveis');
    if (ride.driverId === passengerId) throw new BadRequestException('Motorista não pode solicitar própria carona');

    const existing = await this.prisma.rideRequest.findUnique({
      where: { rideId_passengerId: { rideId, passengerId } },
    });
    if (existing) throw new BadRequestException('Solicitação já enviada');

    // Calculate price based on distance proportion
    const totalDistance = this.calculateDistance(
      ride.originLat, ride.originLng,
      ride.destinationLat, ride.destinationLng,
    );
    const tripDistance = this.calculateDistance(
      dto.pickupLat, dto.pickupLng,
      dto.dropoffLat, dto.dropoffLng,
    );
    const priceRatio = tripDistance / totalDistance;
    const amount = Math.round(ride.pricePerSeat * priceRatio * 100) / 100;

    const request = await this.prisma.rideRequest.create({
      data: {
        rideId,
        passengerId,
        pickupName: dto.pickupName,
        pickupLat: dto.pickupLat,
        pickupLng: dto.pickupLng,
        dropoffName: dto.dropoffName,
        dropoffLat: dto.dropoffLat,
        dropoffLng: dto.dropoffLng,
        message: dto.message,
        amount: Math.max(amount, 5), // minimum $5
      },
      include: { passenger: { select: { id: true, name: true, avatarUrl: true } } },
    });

    // Notify driver
    const passenger = await this.prisma.user.findUnique({ where: { id: passengerId }, select: { name: true } });
    await this.notifications.create(
      ride.driverId,
      'RIDE_REQUEST',
      'Nova solicitação',
      `${passenger?.name} solicitou uma vaga em ${ride.originName} → ${ride.destinationName}`,
      { rideId, requestId: request.id },
    );
    this.events.notifyUser(ride.driverId, 'ride-request', { rideId, requestId: request.id });

    return request;
  }

  async acceptRequest(rideId: string, requestId: string, driverId: string) {
    const ride = await this.findById(rideId);
    if (ride.driverId !== driverId) throw new ForbiddenException('Acesso negado');

    const request = await this.prisma.rideRequest.findUnique({ where: { id: requestId } });
    if (!request || request.rideId !== rideId) throw new NotFoundException('Solicitação não encontrada');
    if (request.status !== 'PENDING') throw new BadRequestException('Solicitação não está pendente');
    if (ride.availableSeats < 1) throw new BadRequestException('Sem vagas disponíveis');

    const [updatedRequest] = await this.prisma.$transaction([
      this.prisma.rideRequest.update({
        where: { id: requestId },
        data: { status: 'ACCEPTED' },
      }),
      this.prisma.ride.update({
        where: { id: rideId },
        data: { availableSeats: { decrement: 1 } },
      }),
    ]);

    // Notify passenger
    await this.notifications.create(
      request.passengerId,
      'REQUEST_ACCEPTED',
      'Solicitação aceita',
      `Sua solicitação para ${ride.originName} → ${ride.destinationName} foi aceita`,
      { rideId },
    );
    this.events.notifyUser(request.passengerId, 'request-accepted', { rideId, requestId });

    return updatedRequest;
  }

  async rejectRequest(rideId: string, requestId: string, driverId: string, reason?: string) {
    const ride = await this.findById(rideId);
    if (ride.driverId !== driverId) throw new ForbiddenException('Acesso negado');

    const request = await this.prisma.rideRequest.findUnique({ where: { id: requestId } });
    if (!request || request.rideId !== rideId) throw new NotFoundException('Solicitação não encontrada');

    const updated = await this.prisma.rideRequest.update({
      where: { id: requestId },
      data: { status: 'REJECTED', rejectionReason: reason },
    });

    await this.notifications.create(
      request.passengerId,
      'REQUEST_REJECTED',
      'Solicitação rejeitada',
      `Sua solicitação para ${ride.originName} → ${ride.destinationName} foi rejeitada`,
      { rideId },
    );
    this.events.notifyUser(request.passengerId, 'request-rejected', { rideId, requestId });

    return updated;
  }

  async getRequests(rideId: string, driverId: string) {
    const ride = await this.findById(rideId);
    if (ride.driverId !== driverId) throw new ForbiddenException('Acesso negado');

    return this.prisma.rideRequest.findMany({
      where: { rideId },
      include: { passenger: { select: { id: true, name: true, avatarUrl: true, averageRating: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  private calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
    const R = 6371; // Earth radius in km
    const dLat = this.toRad(lat2 - lat1);
    const dLng = this.toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRad(lat1)) * Math.cos(this.toRad(lat2)) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  private toRad(deg: number): number {
    return deg * (Math.PI / 180);
  }
}
