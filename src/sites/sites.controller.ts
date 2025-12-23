import { ApiSecurity, ApiResponse, ApiOperation } from '@nestjs/swagger';
import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CreateSiteDto } from './dto/create-site.dto';
import { SitesService } from './sites.service';
import { UpdateSiteDto } from './dto/update-site.dto';
import { Site } from './entities/site.entity';
import { ApiCreateResponse, ApiDeleteResponse, ApiFindAllResponse, ApiFindOneResponse, ApiUpdateResponse } from 'src/common/swagger/crud-swagger.decorators';

@ApiSecurity('api-key')
@Controller('sites')
export class SitesController {
  constructor(private readonly sitesService: SitesService) {}

  @Post()
  @ApiCreateResponse(Site)
  create(@Body() createSiteDto: CreateSiteDto) {
    return this.sitesService.create(createSiteDto);
  }

  @Get()
  @ApiFindAllResponse(Site)
  findAll() {
    return this.sitesService.findAll();
  }

  @Get(':id')
  @ApiFindOneResponse(Site)
  findOne(@Param('id') id: string) {
    return this.sitesService.findOne(id);
  }

  @Patch(':id')
  @ApiUpdateResponse(Site)
  update(@Param('id') id: string, @Body() updateSiteDto: UpdateSiteDto) {
    return this.sitesService.update(id, updateSiteDto);
  }

  @Delete(':id')
  @ApiDeleteResponse(Site)
  remove(@Param('id') id: string) {
    return this.sitesService.remove(id);
  }
}
