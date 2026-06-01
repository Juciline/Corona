import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { UsersService } from './users.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('UsersService', () => {
  let service: UsersService;
  let prisma: any;

  const mockUser = {
    id: 'user-1',
    email: 'test@example.com',
    name: 'Test User',
    phone: '11999887766',
    avatarUrl: null,
    bio: 'Hello',
    role: 'PASSENGER',
    isVerified: false,
    documentStatus: 'NOT_SUBMITTED',
    averageRating: 0,
    totalReviews: 0,
    totalRides: 0,
    totalTrips: 0,
    createdAt: new Date(),
  };

  beforeEach(async () => {
    prisma = {
      user: {
        findUnique: jest.fn(),
        update: jest.fn(),
      },
      rideRequest: {
        findMany: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findById', () => {
    it('should return user if found', async () => {
      prisma.user.findUnique.mockResolvedValue(mockUser);

      const result = await service.findById('user-1');

      expect(result.id).toBe('user-1');
      expect(result.email).toBe('test@example.com');
    });

    it('should throw NotFoundException if user not found', async () => {
      prisma.user.findUnique.mockResolvedValue(null);

      await expect(service.findById('nonexistent')).rejects.toThrow(NotFoundException);
    });

    it('should exclude sensitive fields', async () => {
      prisma.user.findUnique.mockResolvedValue(mockUser);

      const result = await service.findById('user-1');

      expect(result).not.toHaveProperty('passwordHash');
      expect(result).not.toHaveProperty('cpf');
    });
  });

  describe('update', () => {
    it('should update user profile', async () => {
      const updateData = { name: 'Updated Name', bio: 'New bio' };
      prisma.user.update.mockResolvedValue({ ...mockUser, ...updateData });

      const result = await service.update('user-1', updateData);

      expect(result.name).toBe('Updated Name');
    });
  });

  describe('uploadDocument', () => {
    it('should upload document and set status to PENDING', async () => {
      const mockFile = { filename: 'doc-123.pdf' } as Express.Multer.File;
      prisma.user.update.mockResolvedValue({
        id: 'user-1',
        documentUrl: '/uploads/documents/doc-123.pdf',
        documentStatus: 'PENDING',
      });

      const result = await service.uploadDocument('user-1', mockFile);

      expect(result.documentUrl).toContain('doc-123.pdf');
      expect(result.documentStatus).toBe('PENDING');
    });
  });

  describe('getMyTrips', () => {
    it('should return trips as passenger', async () => {
      const mockTrips = [
        {
          id: 'req-1',
          status: 'ACCEPTED',
          ride: { originName: 'SP', destinationName: 'RJ', driver: { id: 'd1', name: 'Driver' } },
        },
      ];
      prisma.rideRequest.findMany.mockResolvedValue(mockTrips);

      const result = await service.getMyTrips('user-1');

      expect(result).toHaveLength(1);
      expect(result[0].ride.originName).toBe('SP');
    });
  });
});
