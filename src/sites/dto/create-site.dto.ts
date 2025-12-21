import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  MaxLength,
} from 'class-validator';

export class CreateSiteDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(255)
  @ApiProperty({
    description: 'Name of the site',
    example: 'Main Office',
  })
  name: string;

  @ApiPropertyOptional({
    description: 'Location coordinates as GeoJSON Point',
    example: { type: 'Point', coordinates: [-73.935242, 40.73061] },
    type: Object,
    nullable: true,
  })
  location?: { type: 'Point'; coordinates: [number, number] };
}
