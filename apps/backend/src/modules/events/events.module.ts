import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Event } from './entities/event.entity';
import { Calendar } from '../calendars/entities/calendar.entity';
import { EventsService } from './events.service';
import { EventsController } from './events.controller';
import {RealtimeModule} from "../realtime/realtime.module";

@Module({
  // Нужны оба репозитория: Event (CRUD) + Calendar (проверка владельца)
  imports: [TypeOrmModule.forFeature([Event, Calendar]), RealtimeModule],
  controllers: [EventsController],
  providers: [EventsService],
})
export class EventsModule {}
