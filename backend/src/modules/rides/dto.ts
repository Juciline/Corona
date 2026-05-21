import { IsString, IsNumber, IsBoolean, IsOptional, IsArray, IsInt, Min, Max } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateRideDto {
  @ApiProperty({ example: 'São Paulo, SP' })
  @IsString()
  originName: string;

  @ApiProperty({ example: -23.5505 })
  @IsNumber()
  originLat: number;

  @ApiProperty({ example: -46.6333 })
  @IsNumber()
  originLng: number;

  @ApiProperty({ example: 'Rio de Janeiro, RJ' })
  @IsString()
  destinationName: string;

  @ApiProperty({ example: -22.9068 })
  @IsNumber()
  destinationLat: number;

  @ApiProperty({ example: -43.1729 })
  @IsNumber()
  destinationLng: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsArray()
  stops?: { name: string; lat: number; lng: number; order: number }[];

  @ApiProperty({ example: '2026-05-25T08:00:00Z' })
  @IsString()
  departureTime: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  isRecurring?: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  @IsArray()
  recurringDays?: number[];

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  recurringUntil?: string;

  @ApiProperty({ example: 4 })
  @IsInt()
  @Min(1)
  @Max(8)
  availableSeats: number;

  @ApiProperty({ example: 45.0 })
  @IsNumber()
  pricePerSeat: number;

  @ApiProperty({ example: 'vehicle-id' })
  @IsString()
  vehicleId: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;
}

export class CreateRideRequestDto {
  @ApiProperty({ example: 'Tietê, São Paulo' })
  @IsString()
  pickupName: string;

  @ApiProperty({ example: -23.5265 })
  @IsNumber()
  pickupLat: number;

  @ApiProperty({ example: -46.6235 })
  @IsNumber()
  pickupLng: number;

  @ApiProperty({ example: 'Novo Rio, Rio de Janeiro' })
  @IsString()
  dropoffName: string;

  @ApiProperty({ example: -22.9100 })
  @IsNumber()
  dropoffLat: number;

  @ApiProperty({ example: -43.1650 })
  @IsNumber()
  dropoffLng: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  message?: string;
}
