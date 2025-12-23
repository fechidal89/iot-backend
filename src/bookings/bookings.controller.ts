import { ApiSecurity, ApiTags, ApiResponse, ApiOperation } from '@nestjs/swagger';
import { BookingsService } from './bookings.service';
import { Controller, Get, Post, Body, Patch, Param, Delete, Query, DefaultValuePipe, ParseIntPipe } from '@nestjs/common';
import { CreateBookingDto } from './dto/create-booking.dto';
import { Pagination } from 'nestjs-typeorm-paginate';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { Booking } from './entities/booking.entity';
import {
  ApiCreateResponse,
  ApiFindOneResponse,
  ApiUpdateResponse,
  ApiDeleteResponse,
  ApiFindAllBookingPaginatedResponse,
} from 'src/common/swagger/crud-swagger.decorators';

@ApiSecurity('api-key')
@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  @ApiCreateResponse(Booking)
  create(@Body() createBookingDto: CreateBookingDto) {
    return this.bookingsService.create(createBookingDto);
  }

  @Get()
  @ApiFindAllBookingPaginatedResponse()
  findAll(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number = 1,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number = 10,
  ): Promise<Pagination<Booking>> {
    const route = `/${BookingsController.name.replace('Controller', '').toLowerCase()}`;

    limit = limit > 100 ? 100 : limit;

    return this.bookingsService.findAll({
      page,
      limit,
      route,
    });
  }

  @Get(':id')
  @ApiFindOneResponse(Booking)
  findOne(@Param('id') id: string) {
    return this.bookingsService.findOne(id);
  }

  @Patch(':id')
  @ApiUpdateResponse(Booking)
  update(@Param('id') id: string, @Body() updateBookingDto: UpdateBookingDto) {
    return this.bookingsService.update(id, updateBookingDto);
  }

  @Delete(':id')
  @ApiDeleteResponse(Booking)
  remove(@Param('id') id: string) {
    return this.bookingsService.remove(id);
  }
}
