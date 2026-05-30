import { IsString, IsHexColor, IsOptional, MinLength, MaxLength } from 'class-validator';
import {ApiProperty, ApiPropertyOptional} from "@nestjs/swagger";

export class CreateCalendarDto {
  @ApiProperty({ example: 'Work' })
  @IsString()
  @MinLength(1)
  @MaxLength(100)
  name: string;

  @ApiPropertyOptional({ example: '#ef4444', description: 'Hex-цвет' })
  @IsOptional()
  @IsHexColor()
  color?: string; // если не передали — возьмём дефолт из сущности
}
