import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SiteDto } from 'src/sites/dto/site.dto';
import { ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateOfficeDto {
  @ApiProperty({
    description: 'Name of the office',
    example: 'Conference Room A',
  })
  name: string;

  @ApiPropertyOptional({
    description: 'Reference for the office',
    example: 'Near the main entrance',
    nullable: true,
  })
  reference?: string;

  @ApiProperty({
    description: 'Capacity of the office',
    example: 10,
  })
  capacity: number;

  @ApiPropertyOptional({
    description: 'Description of the office',
    example: 'Spacious room with projector',
    nullable: true,
  })
  description?: string;

  @ApiProperty({
    nullable: false,
    description: 'Site entity this office belongs to'
  })
  @ValidateNested()
  @Type(() => SiteDto)
  site: SiteDto;
}
