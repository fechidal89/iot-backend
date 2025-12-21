import { ApiProperty } from '@nestjs/swagger';
import { OfficeDto } from 'src/offices/dto/office.dto';
import { IsDateString, IsEmail, IsNotEmpty, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateBookingDto {
  @ApiProperty({
    description: 'ID of the office being booked',
    example: '01H8Y8Y8Y8Y8Y8Y8Y8Y8Y8Y8Y8',
  })
  @ValidateNested()
  @Type(() => OfficeDto)
  office: OfficeDto;

  @ApiProperty({
    description: 'Email of the person booking',
    example: 'user@example.com',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'Booking date (ISO 8601, date only)',
    example: '2024-06-01',
  })
  @IsNotEmpty()
  @IsDateString()
  bookingDate: string;

  @ApiProperty({
    description: 'Start time of the booking (timestamp)',
    example: '2024-06-01T09:00:00.000Z',
  })
  @IsNotEmpty()
  @IsDateString()
  startTime: Date;

  @ApiProperty({
    description: 'End time of the booking (timestamp)',
    example: '2024-06-01T10:00:00.000Z',
  })
  @IsNotEmpty()
  @IsDateString()
  endTime: Date;
}
