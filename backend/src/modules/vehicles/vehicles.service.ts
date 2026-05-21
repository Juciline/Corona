import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateVehicleDto } from './dto';

@Injectable()
export class VehiclesService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, dto: CreateVehicleDto) {
    return this.prisma.vehicle.create({
      data: { ...dto, userId },
    });
  }

  async findByUser(userId: string) {
    return this.prisma.vehicle.findMany({
      where: { userId, isActive: true },
    });
  }

  async findById(id: string) {
    const vehicle = await this.prisma.vehicle.findUnique({ where: { id } });
    if (!vehicle) throw new NotFoundException('Veículo não encontrado');
    return vehicle;
  }

  async update(id: string, userId: string, dto: CreateVehicleDto) {
    const vehicle = await this.findById(id);
    if (vehicle.userId !== userId) throw new ForbiddenException('Acesso negado');

    return this.prisma.vehicle.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string, userId: string) {
    const vehicle = await this.findById(id);
    if (vehicle.userId !== userId) throw new ForbiddenException('Acesso negado');

    await this.prisma.vehicle.update({
      where: { id },
      data: { isActive: false },
    });
  }
}
