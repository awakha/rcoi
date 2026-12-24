import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  DATABASE_URL: z.string().min(1, 'Не указан адрес базы DATABASE_URL'),
  API_PORT: z.coerce.number().int().default(4000),
  WEB_ORIGIN: z.string().default('http://localhost:3000'),
  STORAGE_DIR: z.string().default('./storage'),
  PDF_BROWSER_PATH: z.string().default(''),
});

const parsed = envSchema.safeParse(process.env);
if (!parsed.success) {
  throw new Error(`Проверьте файл .env\n${z.prettifyError(parsed.error)}`);
}

export const env = { ...parsed.data, isProduction: parsed.data.NODE_ENV === 'production' };
