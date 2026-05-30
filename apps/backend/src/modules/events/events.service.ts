import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In, Between } from 'typeorm';
import { Event } from './entities/event.entity';
import { Calendar } from '../calendars/entities/calendar.entity';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { FindEventsDto } from './dto/find-events.dto';
import {RealtimeGateway} from "../realtime/realtime.gateway";

@Injectable()
export class EventsService {
  constructor(
    @InjectRepository(Event)
    private readonly events: Repository<Event>,
    @InjectRepository(Calendar)
    private readonly calendars: Repository<Calendar>,
    private readonly realtime: RealtimeGateway,
  ) {}

  // Проверка: календарь существует И принадлежит юзеру
  private async assertCalendarOwnership(userId: string, calendarId: string): Promise<void> {
    const calendar = await this.calendars.findOne({ where: { id: calendarId } });
    if (!calendar || calendar.userId !== userId) {
      throw new NotFoundException('Calendar not found');
    }
  }

  // События в диапазоне дат (из календарей юзера)
  async findInRange(userId: string, query: FindEventsDto): Promise<Event[]> {
    const from = new Date(query.from);
    const to = new Date(query.to);

    if (to <= from) {
      throw new BadRequestException('"to" must be after "from"');
    }

    // Берём только календари юзера (изоляция)
    const userCalendars = await this.calendars.find({
      where: { userId },
      select:  { id: true },
    });
    let calendarIds = userCalendars.map((c) => c.id);

    // Если фронт прислал конкретные calendarIds — пересекаем с доступными
    if (query.calendarIds?.length) {
      calendarIds = calendarIds.filter((id) => query.calendarIds!.includes(id));
    }

    if (calendarIds.length === 0) {
      return []; // нет доступных календарей — нет событий
    }

    return this.events.find({
      where: {
        calendarId: In(calendarIds),
        startAt: Between(from, to),
      },
      order: { startAt: 'ASC' },
    });
  }

  async findOne(userId: string, id: string): Promise<Event> {
    const event = await this.events.findOne({
      where: { id },
      relations: { calendar: true }, // подтягиваем календарь для проверки владельца
    });
    if (!event || event.calendar.userId !== userId) {
      throw new NotFoundException('Event not found');
    }
    return event;
  }

  async create(userId: string, dto: CreateEventDto): Promise<Event> {
    await this.assertCalendarOwnership(userId, dto.calendarId);

    const startAt = new Date(dto.startAt);
    const endAt = new Date(dto.endAt);
    if (endAt <= startAt) {
      throw new BadRequestException('"endAt" must be after "startAt"');
    }

    const event = this.events.create({
      ...dto,
      startAt,
      endAt,
      description: dto.description ?? null,
      location: dto.location ?? null,
    });
    const saved = await this.events.save(event);

    this.realtime.emitEventCreated(userId, saved);
    return saved;
  }

  async update(userId: string, id: string, dto: UpdateEventDto): Promise<Event> {
    const event = await this.findOne(userId, id); // проверяет владельца

    // Если меняют календарь — проверяем, что новый тоже принадлежит юзеру
    if (dto.calendarId && dto.calendarId !== event.calendarId) {
      await this.assertCalendarOwnership(userId, dto.calendarId);
    }

    // Готовим новые значения времени (если пришли)
    const startAt = dto.startAt ? new Date(dto.startAt) : event.startAt;
    const endAt = dto.endAt ? new Date(dto.endAt) : event.endAt;
    if (endAt <= startAt) {
      throw new BadRequestException('"endAt" must be after "startAt"');
    }

    Object.assign(event, { ...dto, startAt, endAt });
    const saved = await this.events.save(event);

    this.realtime.emitEventUpdated(userId, saved);
    return saved;
  }

  async remove(userId: string, id: string): Promise<void> {
    const event = await this.findOne(userId, id);
    await this.events.remove(event);
  }
}
