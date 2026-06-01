import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';

@Injectable()
export class ReviewsService {
  constructor(
    private prisma: PrismaService,
    private notifications: NotificationsService,
  ) {}

  async create(rideId: string, authorId: string, targetId: string, rating: number, comment?: string) {
    const ride = await this.prisma.ride.findUnique({
      where: { id: rideId },
      include: { requests: true },
    });

    if (!ride) throw new NotFoundException('Carona não encontrada');
    if (ride.status !== 'COMPLETED') throw new BadRequestException('Carona não concluída');

    // Check if author is part of this ride
    const isDriver = ride.driverId === authorId;
    const isPassenger = ride.requests.some(r => r.passengerId === authorId && r.status === 'COMPLETED');
    if (!isDriver && !isPassenger) throw new ForbiddenException('Você não participou desta viagem');

    // Check if target is part of this ride
    const targetIsDriver = ride.driverId === targetId;
    const targetIsPassenger = ride.requests.some(r => r.passengerId === targetId && r.status === 'COMPLETED');
    if (!targetIsDriver && !targetIsPassenger) throw new BadRequestException('Alvo não participou desta viagem');

    // Can't review yourself
    if (authorId === targetId) throw new BadRequestException('Não pode avaliar a si mesmo');

    const existing = await this.prisma.review.findUnique({
      where: { rideId_authorId: { rideId, authorId } },
    });
    if (existing) throw new BadRequestException('Você já avaliou esta viagem');

    const review = await this.prisma.review.create({
      data: { rideId, authorId, targetId, rating, comment },
      include: { author: { select: { id: true, name: true, avatarUrl: true } } },
    });

    // Update target's average rating
    await this.updateUserRating(targetId);

    // Notify target
    await this.notifications.create(
      targetId,
      'REVIEW_RECEIVED',
      'Nova avaliação',
      `${review.author.name} deixou uma avaliação de ${rating} estrelas`,
      { rideId, reviewId: review.id },
    );

    return review;
  }

  async findByUser(userId: string) {
    return this.prisma.review.findMany({
      where: { targetId: userId },
      include: {
        author: { select: { id: true, name: true, avatarUrl: true } },
        ride: { select: { id: true, originName: true, destinationName: true, departureTime: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  private async updateUserRating(userId: string) {
    const reviews = await this.prisma.review.findMany({
      where: { targetId: userId },
    });

    const totalReviews = reviews.length;
    const averageRating = totalReviews > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews
      : 0;

    await this.prisma.user.update({
      where: { id: userId },
      data: { averageRating: Math.round(averageRating * 10) / 10, totalReviews },
    });
  }
}
