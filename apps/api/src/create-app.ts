import type { INestApplication } from '@nestjs/common';
import type { NestExpressApplication } from '@nestjs/platform-express';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import { Logger } from 'nestjs-pino';

/** Общие настройки сервера. Тесты поднимают приложение с теми же правилами, что и main.ts */
export function configureApp(app: INestApplication): void {
  const server = app as NestExpressApplication;

  server.useLogger(server.get(Logger));
  server.disable('x-powered-by');
  server.set('trust proxy', 'loopback, linklocal, uniquelocal');
  server.setGlobalPrefix('api');
  server.use(helmet(), compression(), cookieParser());
  server.enableShutdownHooks();
}
