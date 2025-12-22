import { Test, TestingModule } from '@nestjs/testing';
import { BookingsService } from './bookings.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Booking } from './entities/booking.entity';
import { BadRequestException } from '@nestjs/common';

describe('BookingsService', () => {
  let service: BookingsService;
  let mockRepository: any;

  beforeEach(async () => {
    mockRepository = {
      create: jest.fn(),
      save: jest.fn(),
      find: jest.fn(),
      findOneBy: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      createQueryBuilder: jest.fn(() => ({
        where: jest.fn().mockReturnThis(),
        andWhere: jest.fn().mockReturnThis(),
        getOne: jest.fn(),
      })),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BookingsService,
        {
          provide: getRepositoryToken(Booking),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<BookingsService>(BookingsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should throw if endTime is before startTime', async () => {
      await expect(
        service.create({
          office: { id: 'officeId' },
          email: 'user@example.com',
          bookingDate: '2024-06-01',
          startTime: new Date('2024-06-01T10:00:00'),
          endTime: new Date('2024-06-01T09:00:00'),
        } as any)
      ).rejects.toThrow(BadRequestException);
    });

    it('should throw if there is a booking conflict', async () => {
      const mockGetOne = jest.fn().mockResolvedValue({ id: 'conflictId' });
      mockRepository.createQueryBuilder = jest.fn(() => ({
        where: jest.fn().mockReturnThis(),
        andWhere: jest.fn().mockReturnThis(),
        getOne: mockGetOne,
      }));

      await expect(
        service.create({
          office: { id: 'officeId' },
          email: 'user@example.com',
          bookingDate: '2024-06-01',
          startTime: new Date('2024-06-01T09:00:00'),
          endTime: new Date('2024-06-01T10:00:00'),
        } as any)
      ).rejects.toThrow(BadRequestException);
    });

    it('should throw if user exceeds booking limit', async () => {
      const mockGetOne = jest.fn().mockResolvedValue(undefined);
      mockRepository.createQueryBuilder = jest.fn(() => ({
        where: jest.fn().mockReturnThis(),
        andWhere: jest.fn().mockReturnThis(),
        getOne: mockGetOne,
      }));

      mockRepository.count = jest.fn().mockResolvedValue(3); // MAX_BOOKINGS_PER_PERIOD

      await expect(
        service.create({
          office: { id: 'officeId' },
          email: 'user@example.com',
          bookingDate: '2024-06-01',
          startTime: new Date('2024-06-01T09:00:00'),
          endTime: new Date('2024-06-01T10:00:00'),
        } as any)
      ).rejects.toThrow(BadRequestException);
    });
  });
});
