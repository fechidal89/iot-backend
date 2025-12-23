import { ApiSecurity, ApiTags } from '@nestjs/swagger';
import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CreateOfficeDto } from './dto/create-office.dto';
import { OfficesService } from './offices.service';
import { UpdateOfficeDto } from './dto/update-office.dto';
import { Office } from './entities/office.entity';
import {
  ApiCreateResponse,
  ApiFindAllResponse,
  ApiFindOneResponse,
  ApiUpdateResponse,
  ApiDeleteResponse,
} from 'src/common/swagger/crud-swagger.decorators';

@ApiSecurity('api-key')
@Controller('offices')
export class OfficesController {
  constructor(private readonly officesService: OfficesService) {}

  @Post()
  @ApiCreateResponse(Office)
  create(@Body() createOfficeDto: CreateOfficeDto) {
    return this.officesService.create(createOfficeDto);
  }

  @Get()
  @ApiFindAllResponse(Office)
  findAll() {
    return this.officesService.findAll();
  }

  @Get(':id')
  @ApiFindOneResponse(Office)
  findOne(@Param('id') id: string) {
    return this.officesService.findOne(id);
  }

  @Patch(':id')
  @ApiUpdateResponse(Office)
  update(@Param('id') id: string, @Body() updateOfficeDto: UpdateOfficeDto) {
    return this.officesService.update(id, updateOfficeDto);
  }

  @Delete(':id')
  @ApiDeleteResponse(Office)
  remove(@Param('id') id: string) {
    return this.officesService.remove(id);
  }
}
