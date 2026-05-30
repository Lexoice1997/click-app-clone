import { PartialType } from '@nestjs/mapped-types';
import { CreateEventDto } from './create-event.dto';

// Все поля create становятся опциональными
export class UpdateEventDto extends PartialType(CreateEventDto) {}
