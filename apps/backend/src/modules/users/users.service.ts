import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    // Repository — объект TypeORM для работы с таблицей users
    @InjectRepository(User)
    private readonly usersRepo: Repository<User>,
  ) {}

  findByEmail(email: string): Promise<User | null> {
    return this.usersRepo.findOne({ where: { email } });
  }

  findById(id: string): Promise<User | null> {
    return this.usersRepo.findOne({ where: { id } });
  }

  create(data: Pick<User, 'email' | 'passwordHash' | 'displayName'>): Promise<User> {
    const user = this.usersRepo.create(data); // создаёт инстанс (ещё не в БД)
    return this.usersRepo.save(user);         // INSERT
  }

  // Сохраняем хэш refresh-токена (для logout/ротации)
  async setRefreshTokenHash(userId: string, hash: string | null): Promise<void> {
    await this.usersRepo.update(userId, { refreshTokenHash: hash });
  }
}
