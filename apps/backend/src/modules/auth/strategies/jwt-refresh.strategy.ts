import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import type { Request } from 'express';
import type { Env } from '../../../config/env.schema';
import type { JwtPayload } from '../auth.service';

// То, что попадёт в request.user для refresh-роута
export interface RefreshPayload {
  id: string;
  email: string;
  refreshToken: string; // сам токен — нужен для сверки с хэшем в БД
}

@Injectable()
export class JwtRefreshStrategy extends PassportStrategy(Strategy, 'jwt-refresh') {
  constructor(config: ConfigService<Env, true>) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: config.get('JWT_REFRESH_SECRET', { infer: true }),
      passReqToCallback: true, // даёт доступ к request в validate
    });
  }

  validate(req: Request, payload: JwtPayload): RefreshPayload {
    // Вытаскиваем сырой токен из заголовка, чтобы потом сверить с хэшем
    const authHeader = req.get('authorization') ?? '';
    const refreshToken = authHeader.replace('Bearer ', '').trim();

    return { id: payload.sub, email: payload.email, refreshToken };
  }
}
