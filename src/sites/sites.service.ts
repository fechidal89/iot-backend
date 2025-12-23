import { Injectable, NotFoundException } from '@nestjs/common';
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

  async findOne(id: string): Promise<Site> {
    return this.findByIdOrThrow(id);
  }

  async update(id: string, updateSiteDto: UpdateSiteDto): Promise<Site> {
    await this.findByIdOrThrow(id);
    await this.siteRepository.update(id, updateSiteDto);
    return this.findByIdOrThrow(id);
  }

  async remove(id: string): Promise<void> {
    await this.findByIdOrThrow(id);
    await this.siteRepository.delete(id);
  }

  private async findByIdOrThrow(id: string): Promise<Site> {
    const site = await this.siteRepository.findOneBy({ id });
    if (!site) {
      throw new NotFoundException('Site not found');
    }
    return site;
  }
}
