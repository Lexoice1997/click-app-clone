import { IsISO8601, IsOptional, IsArray, IsUUID } from 'class-validator';
import { Transform } from 'class-transformer';
import {ApiProperty, ApiPropertyOptional} from "@nestjs/swagger";

export class FindEventsDto {
  @ApiProperty({ example: '2026-05-01T00:00:00.000Z', description: 'Начало диапазона (ISO)' })
  @IsISO8601()
  from: string; // начало диапазона

  @ApiProperty({ example: '2026-05-31T23:59:59.000Z', description: 'Конец диапазона (ISO)' })
  @IsISO8601()
  to: string;   // конец диапазона

  @ApiPropertyOptional({
    type: String,
    description: 'Список id через запятую: id1,id2',
    example: 'a1b2c3d4-...,e5f6g7h8-...',
  })
  @IsOptional()
  @Transform(({ value }) =>
    typeof value === 'string' ? value.split(',') : value,
  )
  @IsArray()
  @IsUUID('4', { each: true })
  calendarIds?: string[];
}
