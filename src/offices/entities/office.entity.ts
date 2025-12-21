import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ulid } from 'ulid';
import { Site } from '../../sites/entities/site.entity';

@Entity()
export class Office {
  @PrimaryColumn({ type: 'char', length: 26 })
  id: string = ulid();

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  reference?: string;

  @Column({ type: 'int' })
  capacity: number;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @ManyToOne(() => Site, { nullable: false })
  @JoinColumn()
  site: Site;
}
