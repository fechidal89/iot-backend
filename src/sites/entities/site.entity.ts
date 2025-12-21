import { Entity, PrimaryColumn, Column } from 'typeorm';
import { ulid } from 'ulid';

@Entity()
export class Site {
  @PrimaryColumn({ type: 'char', length: 26 })
  id: string = ulid();

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({
    type: 'geometry',
    spatialFeatureType: 'Point',
    srid: 4326,
    nullable: true,
  })
  location: { type: 'Point'; coordinates: [number, number] };
}
