import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

// Guard, который запускает 'jwt' стратегию
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
