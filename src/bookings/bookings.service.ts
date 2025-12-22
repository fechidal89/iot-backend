import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Booking } from './entities/booking.entity';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { paginate, Pagination, IPaginationOptions } from 'nestjs-typeorm-paginate';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)
    private readonly bookingRepository: Repository<Booking>,
  ) {}

  async create(createBookingDto: CreateBookingDto): Promise<Booking> {
    const booking = this.bookingRepository.create(createBookingDto);
    return this.bookingRepository.save(booking);
  }

  async findAll(options: IPaginationOptions): Promise<Pagination<Booking>> {
    return paginate<Booking>(this.bookingRepository, options);
  }

  async findOne(id: string): Promise<Booking | null> {
    return this.bookingRepository.findOneBy({ id });
  }

  async update(id: string, updateBookingDto: UpdateBookingDto): Promise<Booking | null> {
    await this.bookingRepository.update(id, updateBookingDto);
    return this.bookingRepository.findOneBy({ id });
  }

  async remove(id: string): Promise<void> {
    await this.bookingRepository.delete(id);
  }
}
