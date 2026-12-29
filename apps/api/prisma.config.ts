import 'dotenv/config';
import { defineConfig } from 'prisma/config';

// prisma generate работает и без базы, поэтому адрес здесь не обязателен
export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  datasource: { url: process.env.DATABASE_URL ?? '' },
});
