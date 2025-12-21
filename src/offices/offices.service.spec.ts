import { Test, TestingModule } from '@nestjs/testing';
import { OfficesService } from './offices.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Office } from './entities/office.entity';

describe('OfficesService', () => {
  let service: OfficesService;

  beforeEach(async () => {
    const mockRepository = {
      create: jest.fn(),
      save: jest.fn(),
      find: jest.fn(),
      findOneBy: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OfficesService,
        {
          provide: getRepositoryToken(Office),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<OfficesService>(OfficesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
