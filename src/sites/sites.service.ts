import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Site } from './entities/site.entity';
import { CreateSiteDto } from './dto/create-site.dto';
import { UpdateSiteDto } from './dto/update-site.dto';

@Injectable()
export class SitesService {
  constructor(
    @InjectRepository(Site)
    private readonly siteRepository: Repository<Site>,
  ) {}

  async create(createSiteDto: CreateSiteDto): Promise<Site> {
    const site = this.siteRepository.create(createSiteDto);
    return this.siteRepository.save(site);
  }

  async findAll(): Promise<Site[]> {
    return this.siteRepository.find();
  }

  async findOne(id: string): Promise<Site | null> {
    return this.siteRepository.findOneBy({ id });
  }

  async update(id: string, updateSiteDto: UpdateSiteDto): Promise<Site | null> {
    await this.siteRepository.update(id, updateSiteDto);
    return this.siteRepository.findOneBy({ id });
  }

  async remove(id: string): Promise<void> {
    await this.siteRepository.delete(id);
  }
}
