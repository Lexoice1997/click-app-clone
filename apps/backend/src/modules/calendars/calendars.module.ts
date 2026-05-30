import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Calendar } from './entities/calendar.entity';
import { CalendarsService } from './calendars.service';
import { CalendarsController } from './calendars.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Calendar])],
  controllers: [CalendarsController],
  providers: [CalendarsService],
  exports: [CalendarsService], // AuthService будет создавать дефолтный календарь
})
export class CalendarsModule {}
