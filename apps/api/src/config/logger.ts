import type { Params } from 'nestjs-pino';
import { env } from './env.js';

const LEVELS = { development: 'warn', test: 'silent', production: 'info' } as const;

export const loggerOptions: Params = {
  pinoHttp: {
    level: LEVELS[env.NODE_ENV],
    transport: env.NODE_ENV === 'development' ? { target: 'pino-pretty' } : undefined,
    // Ключ сеанса в журнал не попадает
    redact: ['req.headers.cookie', 'req.headers.authorization', 'res.headers["set-cookie"]'],
  },
};
