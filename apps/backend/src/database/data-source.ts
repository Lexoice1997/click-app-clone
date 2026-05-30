import 'reflect-metadata';
import { config as loadEnv } from 'dotenv';
import { DataSource, type DataSourceOptions } from 'typeorm';

// CLI миграций запускается ВНЕ Nest, поэтому грузим .env вручную
loadEnv();

export const dataSourceOptions: DataSourceOptions = {
  type: 'postgres',
  host: process.env.DATABASE_HOST,
  port: Number(process.env.DATABASE_PORT),
  username: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,

  // Сущности и миграции ищем по glob-паттернам
  entities: ['dist/**/*.entity.js'],
  migrations: ['dist/database/migrations/*.js'],

  // НИКОГДА не true в реальном проекте — потеряешь данные.
  // Все изменения схемы только через миграции.
  synchronize: false,
  logging: process.env.NODE_ENV === 'development',
};

// Этот экспорт по умолчанию использует TypeORM CLI
const dataSource = new DataSource(dataSourceOptions);
export default dataSource;
