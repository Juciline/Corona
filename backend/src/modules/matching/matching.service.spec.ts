import { Test, TestingModule } from '@nestjs/testing';
import { MatchingService } from './matching.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('MatchingService', () => {
  let service: MatchingService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MatchingService,
        {
          provide: PrismaService,
          useValue: {
            ride: {
              findMany: jest.fn().mockResolvedValue([]),
            },
          },
        },
      ],
    }).compile();

    service = module.get<MatchingService>(MatchingService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('haversineDistance', () => {
    it('should return 0 for same point', () => {
      const distance = service.haversineDistance(-23.5505, -46.6333, -23.5505, -46.6333);
      expect(distance).toBe(0);
    });

    it('should calculate distance between São Paulo and Rio (~360km)', () => {
      const distance = service.haversineDistance(-23.5505, -46.6333, -22.9068, -43.1729);
      expect(distance).toBeGreaterThan(350);
      expect(distance).toBeLessThan(370);
    });

    it('should calculate distance between São Paulo and Campinas (~83km)', () => {
      const distance = service.haversineDistance(-23.5505, -46.6333, -22.9099, -47.0626);
      expect(distance).toBeGreaterThan(80);
      expect(distance).toBeLessThan(90);
    });
  });
});
