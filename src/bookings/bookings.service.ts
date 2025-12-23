import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Not, Repository } from 'typeorm';
import { Booking } from './entities/booking.entity';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { paginate, Pagination, IPaginationOptions } from 'nestjs-typeorm-paginate';
import { startOfWeek, endOfWeek, startOfMonth, endOfMonth } from 'date-fns';
import { NotFoundError } from 'rxjs';

const MAX_BOOKINGS_PER_PERIOD = 3;
const PERIOD_TYPE: 'week' | 'month' = 'week';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)
    private readonly bookingRepository: Repository<Booking>,
  ) {}

  async create(createBookingDto: CreateBookingDto): Promise<Booking> {
    if (createBookingDto.endTime <= createBookingDto.startTime) {
      throw new BadRequestException('End time must be after start time');
    }

    if (await this.hasBookingConflict(createBookingDto)) {
      throw new BadRequestException('The office is already booked for the selected time slot.');
    }

    if (await this.isUserExceedingBookingLimit(createBookingDto)) {
      throw new BadRequestException(`User has exceeded the maximum of ${MAX_BOOKINGS_PER_PERIOD} bookings per ${PERIOD_TYPE}.`);
    }

    const booking = this.bookingRepository.create(createBookingDto);
    return this.bookingRepository.save(booking);
  }

  async findAll(options: IPaginationOptions): Promise<Pagination<Booking>> {
    return paginate<Booking>(this.bookingRepository, options);
  }

  async findOne(id: string): Promise<Booking> {
    return this.findByIdOrThrow(id);
  }

  async update(id: string, updateBookingDto: UpdateBookingDto): Promise<Booking> {
    await this.findByIdOrThrow(id);
    await this.bookingRepository.update(id, updateBookingDto);
    return this.findByIdOrThrow(id);
  }

  async remove(id: string): Promise<void> {
    await this.findByIdOrThrow(id);
    await this.bookingRepository.delete(id);
  }

  private async findByIdOrThrow(id: string): Promise<Booking> {
    const booking = await this.bookingRepository.findOneBy({ id });
    if (!booking) {
      throw new NotFoundException('Booking not found');
    }
    return booking;
  }

  private async hasBookingConflict(bookingDto: CreateBookingDto): Promise<boolean> {
    const conflict = await this.bookingRepository.createQueryBuilder('booking')
      .where('booking.officeId = :officeId', { officeId: bookingDto.office.id })
      .andWhere('booking.bookingDate = :bookingDate', { bookingDate: bookingDto.bookingDate })
      .andWhere(
        ':startTime < booking.endTime AND :endTime > booking.startTime',
        { startTime: bookingDto.startTime, endTime: bookingDto.endTime }
      )
      .getOne();

    return !!conflict;
  }

  private async isUserExceedingBookingLimit(bookingDto: CreateBookingDto): Promise<boolean> {
    let periodStart: Date, periodEnd: Date;
    const bookingDate = new Date(bookingDto.bookingDate);

    if (PERIOD_TYPE === 'week') {
      periodStart = startOfWeek(bookingDate, { weekStartsOn: 1 }); // Monday
      periodEnd = endOfWeek(bookingDate, { weekStartsOn: 1 });
    } else if (PERIOD_TYPE === 'month') {
      periodStart = startOfMonth(bookingDate);
      periodEnd = endOfMonth(bookingDate);
    }

    const bookingsCount = await this.bookingRepository.count({
      where: {
        email: bookingDto.email,
        bookingDate: Between(
          periodStart.toISOString().slice(0, 10),
          periodEnd.toISOString().slice(0, 10)
        ),
      },
    });

    return bookingsCount >= MAX_BOOKINGS_PER_PERIOD;
  }
}
