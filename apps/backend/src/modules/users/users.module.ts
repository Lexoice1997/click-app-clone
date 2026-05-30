import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { User } from './entities/user.entity';
import { UsersService } from './users.service';

@Module({
  imports: [TypeOrmModule.forFeature([User])], // регистрируем репозиторий User
  providers: [UsersService],
  exports: [UsersService], // чтобы AuthModule мог использовать
})
export class UsersModule {}
