import { IsString, IsHexColor, IsOptional, IsBoolean, MinLength, MaxLength } from 'class-validator';
import {ApiPropertyOptional} from "@nestjs/swagger";

export class UpdateCalendarDto {
  @ApiPropertyOptional({ example: 'Personal' })
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(100)
  name?: string;

  @ApiPropertyOptional({ example: '#10b981' })
  @IsOptional()
  @IsHexColor()
  color?: string;

  @ApiPropertyOptional({ example: false })
  @IsOptional()
  @IsBoolean()
  isVisible?: boolean;
}
