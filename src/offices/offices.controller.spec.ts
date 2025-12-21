import { Test, TestingModule } from '@nestjs/testing';
import { OfficesController } from './offices.controller';
import { OfficesService } from './offices.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Office } from './entities/office.entity';

describe('OfficesController', () => {
  let controller: OfficesController;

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
      controllers: [OfficesController],
      providers: [
        OfficesService,
        {
          provide: getRepositoryToken(Office),
          useValue: mockRepository,
        },
      ],
    }).compile();

    controller = module.get<OfficesController>(OfficesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
