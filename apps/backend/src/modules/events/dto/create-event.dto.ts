import {
  IsString,
  IsOptional,
  IsBoolean,
  IsUUID,
  IsISO8601,
  MinLength,
  MaxLength,
} from 'class-validator';
import {ApiProperty, ApiPropertyOptional} from "@nestjs/swagger";

export class CreateEventDto {
  @ApiProperty({ format: 'uuid', example: 'a1b2c3d4-...' })
  @IsUUID()
  calendarId: string;

  @ApiProperty({ example: 'Standup' })
  @IsString()
  @MinLength(1)
  @MaxLength(200)
  title: string;

  @ApiPropertyOptional({ example: 'Daily sync' })
  @IsOptional()
  @IsString()
  @MaxLength(5000)
  description?: string;

  @ApiPropertyOptional({ example: 'Zoom' })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  location?: string;

  @ApiProperty({ example: '2026-05-30T09:00:00.000Z', description: 'ISO 8601, UTC' })
  @IsISO8601()
  startAt: string;

  @ApiProperty({ example: '2026-05-30T09:30:00.000Z' })
  @IsISO8601()
  endAt: string;

  @ApiPropertyOptional({ example: false })
  @IsOptional()
  @IsBoolean()
  isAllDay?: boolean;

  @ApiProperty({ example: 'Asia/Tashkent', description: 'IANA timezone' })
  @IsString()
  timezone: string; // IANA, напр. "Asia/Tashkent"
}
