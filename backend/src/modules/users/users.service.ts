import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findById(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        avatarUrl: true,
        bio: true,
        role: true,
        isVerified: true,
        documentStatus: true,
        averageRating: true,
        totalReviews: true,
        totalRides: true,
        totalTrips: true,
        createdAt: true,
      },
    });

    if (!user) {
      throw new NotFoundException('Usuário não encontrado');
    }

    return user;
  }

  async update(id: string, data: { name?: string; phone?: string; bio?: string; avatarUrl?: string }) {
    return this.prisma.user.update({
      where: { id },
      data,
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        avatarUrl: true,
        bio: true,
        role: true,
      },
    });
  }

  async uploadDocument(userId: string, file: Express.Multer.File) {
    const documentUrl = `/uploads/documents/${file.filename}`;

    const user = await this.prisma.user.update({
      where: { id: userId },
      data: {
        documentUrl,
        documentStatus: 'PENDING',
      },
      select: {
        id: true,
        documentUrl: true,
        documentStatus: true,
      },
    });

    return user;
  }

  async updateDocumentStatus(userId: string, documentStatus: 'APPROVED' | 'REJECTED') {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException('Usuário não encontrado');

    const role = documentStatus === 'APPROVED' ? 'BOTH' : user.role;

    return this.prisma.user.update({
      where: { id: userId },
      data: {
        documentStatus,
        role,
        isVerified: documentStatus === 'APPROVED' ? true : user.isVerified,
      },
      select: {
        id: true,
        email: true,
        name: true,
        documentStatus: true,
        role: true,
        isVerified: true,
      },
    });
  }

  async getMyTrips(userId: string) {
    const requests = await this.prisma.rideRequest.findMany({
      where: {
        passengerId: userId,
        status: { in: ['ACCEPTED', 'COMPLETED'] },
      },
      include: {
        ride: {
          include: {
            driver: { select: { id: true, name: true, avatarUrl: true, averageRating: true } },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return requests;
  }
}
