import { Injectable } from '@nestjs/common';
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
    return this.officeRepository.find({
      relations: {
        site: true,
      }
    });
  }

  async findOne(id: string): Promise<Office | null> {
    return this.officeRepository.findOne({
      where: { id: id },
      relations: {
        site: true,
      }
    });
  }

  async update(id: string, updateOfficeDto: UpdateOfficeDto): Promise<Office | null> {
    await this.officeRepository.update(id, updateOfficeDto);
    return this.officeRepository.findOne({
      where: { id: id },
      relations: {
        site: true,
      }
    });
  }

  async remove(id: string): Promise<void> {
    await this.officeRepository.delete(id);
  }
}
