import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException, BadRequestException } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { PrismaService } from '../../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';

describe('PaymentsService', () => {
  let service: PaymentsService;
  let prisma: any;

  const mockRequest = {
    id: 'req-1',
    rideId: 'ride-1',
    passengerId: 'pass-1',
    amount: 50,
    status: 'ACCEPTED',
    ride: { driverId: 'driver-1' },
  };

  beforeEach(async () => {
    prisma = {
      payment: {
        create: jest.fn().mockResolvedValue({ id: 'pay-1' }),
        findUnique: jest.fn(),
        update: jest.fn(),
      },
      rideRequest: {
        findUnique: jest.fn(),
        update: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PaymentsService,
        { provide: PrismaService, useValue: prisma },
        {
          provide: NotificationsService,
          useValue: { create: jest.fn() },
        },
      ],
    }).compile();

    service = module.get<PaymentsService>(PaymentsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('createPaymentIntent', () => {
    it('should create payment intent for accepted request', async () => {
      prisma.rideRequest.findUnique.mockResolvedValue(mockRequest);

      const result = await service.createPaymentIntent('req-1', 'pass-1');

      expect(result).toHaveProperty('clientSecret');
      expect(result).toHaveProperty('paymentId');
    });

    it('should throw NotFoundException for invalid request', async () => {
      prisma.rideRequest.findUnique.mockResolvedValue(null);

      await expect(service.createPaymentIntent('invalid', 'user-1')).rejects.toThrow(NotFoundException);
    });

    it('should throw BadRequestException if not the passenger', async () => {
      prisma.rideRequest.findUnique.mockResolvedValue(mockRequest);

      await expect(service.createPaymentIntent('req-1', 'other-user')).rejects.toThrow(BadRequestException);
    });

    it('should throw BadRequestException if request not accepted', async () => {
      prisma.rideRequest.findUnique.mockResolvedValue({ ...mockRequest, status: 'PENDING' });

      await expect(service.createPaymentIntent('req-1', 'pass-1')).rejects.toThrow(BadRequestException);
    });
  });
});
