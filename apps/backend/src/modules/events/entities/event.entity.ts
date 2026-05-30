import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { Calendar } from '../../calendars/entities/calendar.entity';

@Entity('events')
// Составной индекс: запросы всегда "события календаря в диапазоне дат"
@Index(['calendarId', 'startAt'])
export class Event {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'calendar_id' })
  calendarId: string;

  @ManyToOne(() => Calendar, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'calendar_id' })
  calendar: Calendar;

  @Column()
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({ type: 'text', nullable: true })
  location: string | null;

  // timestamptz — Postgres хранит с таймзоной, мы всегда пишем UTC
  @Column({ name: 'start_at', type: 'timestamptz' })
  startAt: Date;

  @Column({ name: 'end_at', type: 'timestamptz' })
  endAt: Date;

  @Column({ name: 'is_all_day', default: false })
  isAllDay: boolean;

  // IANA TZ создателя, напр. 'Asia/Tashkent'
  @Column({ default: 'UTC' })
  timezone: string;

  // RRULE строка (RFC 5545) — заполним на этапе повторов. Пока всегда null.
  @Column({ type: 'text', nullable: true })
  rrule: string | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
