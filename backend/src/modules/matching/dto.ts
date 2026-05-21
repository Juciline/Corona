import { IsNumber, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class SearchMatchDto {
  @ApiProperty({ example: -23.5505 })
  @IsNumber()
  originLat: number;

  @ApiProperty({ example: -46.6333 })
  @IsNumber()
  originLng: number;

  @ApiProperty({ example: -22.9068 })
  @IsNumber()
  destinationLat: number;

  @ApiProperty({ example: -43.1729 })
  @IsNumber()
  destinationLng: number;

  @ApiPropertyOptional({ example: '2026-05-25' })
  @IsOptional()
  @IsString()
  date?: string;

  @ApiPropertyOptional({ example: 5 })
  @IsOptional()
  @IsNumber()
  maxDetourKm?: number;
}
