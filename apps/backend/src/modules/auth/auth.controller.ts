import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { CurrentUser, type AuthUser } from './decorators/current-user.decorator';
import {JwtRefreshGuard} from "./guards/jwt-refresh.guard";
import type { RefreshPayload } from './strategies/jwt-refresh.strategy';
import {ApiBearerAuth, ApiOperation} from "@nestjs/swagger";

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @ApiOperation({ summary: 'Регистрация + создание дефолтного календаря' })
  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.auth.register(dto);
  }

  @ApiOperation({ summary: 'Логин, возвращает access + refresh' })
  @Post('login')
  @HttpCode(HttpStatus.OK) // по умолчанию POST = 201, логин логичнее 200
  login(@Body() dto: LoginDto) {
    return this.auth.login(dto);
  }

  @ApiOperation({ summary: 'Обновить пару токенов (Bearer = refreshToken)' })
  @ApiBearerAuth('access-token')
  @Post('refresh')
  @UseGuards(JwtRefreshGuard)
  @HttpCode(HttpStatus.OK)
  refresh(@CurrentUser() user: RefreshPayload) {
    return this.auth.refresh(user.id, user.refreshToken);
  }

  @ApiOperation({ summary: 'Logout — инвалидация refresh-токена' })
  @ApiBearerAuth('access-token')
  @Post('logout')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  async logout(@CurrentUser() user: AuthUser) {
    await this.auth.logout(user.id);
    return { success: true };
  }
}
