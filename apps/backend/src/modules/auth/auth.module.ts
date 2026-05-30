import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { UsersModule } from '../users/users.module';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtStrategy } from './strategies/jwt.strategy';
import {JwtRefreshStrategy} from "./strategies/jwt-refresh.strategy";
import {CalendarsModule} from "../calendars/calendars.module";

@Module({
  imports: [
    UsersModule,
    PassportModule,
    JwtModule.register({}), // секреты передаём вручную в signAsync, поэтому пусто
    CalendarsModule
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy, JwtRefreshStrategy],
})
export class AuthModule {}
