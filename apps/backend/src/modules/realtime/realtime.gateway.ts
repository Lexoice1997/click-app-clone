import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
} from '@nestjs/websockets';
import { Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { Server, Socket } from 'socket.io';
import type { Env } from '../../config/env.schema';
import type { JwtPayload } from '../auth/auth.service';
import type { Event } from '../events/entities/event.entity';

@WebSocketGateway({
  cors: { origin: ['http://localhost:5173'], credentials: true },
})
export class RealtimeGateway implements OnGatewayConnection {
  private readonly logger = new Logger(RealtimeGateway.name);

  // Сервер Socket.IO — через него шлём сообщения
  @WebSocketServer()
  server: Server;

  constructor(
    private readonly jwt: JwtService,
    private readonly config: ConfigService<Env, true>,
  ) {}

  // Вызывается при каждом новом подключении клиента
  handleConnection(client: Socket): void {
    try {
      // Токен клиент передаёт в handshake: io(url, { auth: { token } })
      const token = client.handshake.auth?.token as string | undefined;
      if (!token) throw new Error('No token');

      // Верифицируем тем же секретом, что и access-токен
      const payload = this.jwt.verify<JwtPayload>(token, {
        secret: this.config.get('JWT_ACCESS_SECRET', { infer: true }),
      });

      // Кладём userId в сокет + добавляем сокет в персональную комнату
      client.data.userId = payload.sub;
      client.join(this.userRoom(payload.sub));

      this.logger.log(`Client connected: user ${payload.sub}`);
    } catch {
      // Невалидный токен — рвём соединение
      this.logger.warn('Connection rejected: invalid token');
      client.disconnect();
    }
  }

  // --- Публичные методы для пуша (зовёт EventsService) ---

  emitEventCreated(userId: string, event: Event): void {
    this.server.to(this.userRoom(userId)).emit('event:created', { event });
  }

  emitEventUpdated(userId: string, event: Event): void {
    this.server.to(this.userRoom(userId)).emit('event:updated', { event });
  }

  emitEventDeleted(userId: string, eventId: string): void {
    this.server.to(this.userRoom(userId)).emit('event:deleted', { id: eventId });
  }

  // Имя персональной комнаты юзера
  private userRoom(userId: string): string {
    return `user:${userId}`;
  }
}
