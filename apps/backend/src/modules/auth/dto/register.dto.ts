import { IsEmail, IsString, MinLength, MaxLength } from 'class-validator';
import {ApiProperty} from "@nestjs/swagger";

export class RegisterDto {
  @ApiProperty({ example: 'user@test.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'password123', minLength: 8 })
  @IsString()
  @MinLength(8)
  @MaxLength(72) // argon2 практический лимит
  password: string;

  @ApiProperty({ example: 'Azamat' })
  @IsString()
  @MinLength(1)
  @MaxLength(100)
  displayName: string;
}
