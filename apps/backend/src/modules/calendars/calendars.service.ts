import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Calendar } from './entities/calendar.entity';
import { CreateCalendarDto } from './dto/create-calendar.dto';
import { UpdateCalendarDto } from './dto/update-calendar.dto';

@Injectable()
export class CalendarsService {
  constructor(
    @InjectRepository(Calendar)
    private readonly repo: Repository<Calendar>,
  ) {}

  // Все календари юзера
  findAll(userId: string): Promise<Calendar[]> {
    return this.repo.find({
      where: { userId },
      order: { isDefault: 'DESC', createdAt: 'ASC' }, // дефолтный первым
    });
  }

  // Один календарь — с проверкой владельца
  async findOne(userId: string, id: string): Promise<Calendar> {
    const calendar = await this.repo.findOne({ where: { id } });
    if (!calendar) {
      throw new NotFoundException('Calendar not found');
    }
    // Изоляция данных: чужой календарь = как будто не существует
    if (calendar.userId !== userId) {
      throw new NotFoundException('Calendar not found');
    }
    return calendar;
  }

  create(userId: string, dto: CreateCalendarDto): Promise<Calendar> {
    const calendar = this.repo.create({ ...dto, userId });
    return this.repo.save(calendar);
  }

  // Используется при регистрации — создаёт основной календарь
  createDefault(userId: string): Promise<Calendar> {
    const calendar = this.repo.create({
      userId,
      name: 'My Calendar',
      color: '#3b82f6',
      isDefault: true,
    });
    return this.repo.save(calendar);
  }

  async update(userId: string, id: string, dto: UpdateCalendarDto): Promise<Calendar> {
    const calendar = await this.findOne(userId, id); // уже проверяет владельца
    Object.assign(calendar, dto);
    return this.repo.save(calendar);
  }

  async remove(userId: string, id: string): Promise<void> {
    const calendar = await this.findOne(userId, id);
    // Нельзя удалить основной календарь
    if (calendar.isDefault) {
      throw new ForbiddenException('Cannot delete the default calendar');
    }
    await this.repo.remove(calendar);
  }
}
