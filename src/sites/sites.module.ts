import { Module } from '@nestjs/common';
import { Site } from './entities/site.entity';
import { SitesController } from './sites.controller';
import { SitesService } from './sites.service';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Site
    ])
  ],
  controllers: [SitesController],
  providers: [SitesService],
})
export class SitesModule {}
