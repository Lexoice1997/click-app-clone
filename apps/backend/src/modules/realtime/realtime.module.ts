import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';

import { RealtimeGateway } from './realtime.gateway';

@Module({
  imports: [JwtModule.register({})], // для verify токена
  providers: [RealtimeGateway],
  exports: [RealtimeGateway], // EventsModule будет использовать
})
export class RealtimeModule {}
