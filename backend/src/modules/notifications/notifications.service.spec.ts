import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('NotificationsService', () => {
  let service: NotificationsService;
  let prisma: any;

  beforeEach(async () => {
    prisma = {
      notification: {
        create: jest.fn(),
        findMany: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
        updateMany: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NotificationsService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get<NotificationsService>(NotificationsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a notification', async () => {
      const mockNotification = {
        id: 'notif-1',
        userId: 'user-1',
        type: 'RIDE_REQUEST',
        title: 'New request',
        message: 'Someone requested a ride',
      };
      prisma.notification.create.mockResolvedValue(mockNotification);

      const result = await service.create('user-1', 'RIDE_REQUEST' as any, 'New request', 'Someone requested a ride');

      expect(result.id).toBe('notif-1');
      expect(result.type).toBe('RIDE_REQUEST');
    });
  });

  describe('findByUser', () => {
    it('should return all notifications for user', async () => {
      prisma.notification.findMany.mockResolvedValue([{ id: 'n1' }, { id: 'n2' }]);

      const result = await service.findByUser('user-1');

      expect(result).toHaveLength(2);
    });

    it('should filter unread only', async () => {
      prisma.notification.findMany.mockResolvedValue([{ id: 'n1', read: false }]);

      const result = await service.findByUser('user-1', true);

      expect(result).toHaveLength(1);
      expect(prisma.notification.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({
            read: false,
          }),
        }),
      );
    });
  });

  describe('markAsRead', () => {
    it('should mark notification as read', async () => {
      prisma.notification.findUnique.mockResolvedValue({ id: 'n1', userId: 'user-1' });
      prisma.notification.update.mockResolvedValue({ id: 'n1', read: true });

      const result = await service.markAsRead('n1', 'user-1');

      expect(result.read).toBe(true);
    });

    it('should throw NotFoundException for other user notification', async () => {
      prisma.notification.findUnique.mockResolvedValue({ id: 'n1', userId: 'other-user' });

      await expect(service.markAsRead('n1', 'user-1')).rejects.toThrow(NotFoundException);
    });
  });

  describe('markAllAsRead', () => {
    it('should mark all as read for user', async () => {
      prisma.notification.updateMany.mockResolvedValue({ count: 3 });

      await service.markAllAsRead('user-1');

      expect(prisma.notification.updateMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { userId: 'user-1', read: false },
        }),
      );
    });
  });
});
