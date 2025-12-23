import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Office } from './entities/office.entity';
import { CreateOfficeDto } from './dto/create-office.dto';
import { UpdateOfficeDto } from './dto/update-office.dto';

@Injectable()
export class OfficesService {
  constructor(
    @InjectRepository(Office)
    private readonly officeRepository: Repository<Office>,
  ) {}

  async create(createOfficeDto: CreateOfficeDto): Promise<Office> {
    const office = this.officeRepository.create(createOfficeDto);
    return this.officeRepository.save(office);
  }

  async findAll(): Promise<Office[]> {
    return this.officeRepository.find();
  }

  async findOne(id: string): Promise<Office> {
    return this.findByIdOrThrow(id);
  }

  async update(id: string, updateOfficeDto: UpdateOfficeDto): Promise<Office> {
    await this.findByIdOrThrow(id);
    await this.officeRepository.update(id, updateOfficeDto);
    return this.findByIdOrThrow(id);
  }

  async remove(id: string): Promise<void> {
    await this.findByIdOrThrow(id);
    await this.officeRepository.delete(id);
  }

  private async findByIdOrThrow(id: string): Promise<Office> {
    const office = await this.officeRepository.findOneBy({ id });
    if (!office) {
      throw new NotFoundException('Office not found');
    }
    return office;
  }
}
