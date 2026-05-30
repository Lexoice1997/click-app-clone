import { ConfigModule } from '@nestjs/config';
import { envSchema } from './env.schema';

// Глобальный модуль конфигурации
export const AppConfigModule = ConfigModule.forRoot({
  isGlobal: true,           // ConfigService доступен везде без импорта модуля
  envFilePath: '.env',
  validate: (raw) => {
    const parsed = envSchema.safeParse(raw);
    if (!parsed.success) {
      // Падаем громко, чтобы было видно что не так
      const issues = parsed.error.issues
        .map((i) => `  • ${i.path.join('.')}: ${i.message}`)
        .join('\n');
      throw new Error(`Invalid environment variables:\n${issues}`);
    }
    return parsed.data;
  },
});
