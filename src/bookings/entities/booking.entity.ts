import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ulid } from 'ulid';
import { Office } from '../../offices/entities/office.entity';
import { IsEmail, IsDateString } from 'class-validator';

@Entity()
export class Booking {
  @PrimaryColumn({ type: 'char', length: 26 })
  id: string = ulid();

  @ManyToOne(() => Office, { nullable: false, eager: true })
  @JoinColumn()
  office: Office;

  @Column({ type: 'varchar', length: 255 })
  @IsEmail()
  email: string;

  @Column({ type: 'date' })
  @IsDateString()
  bookingDate: string;

  @Column({ type: 'timestamp' })
  startTime: Date;

  @Column({ type: 'timestamp' })
  endTime: Date;
}
