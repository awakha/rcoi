import type { CookieOptions, Request, Response } from 'express';
import { env } from '../config/env.js';
import { SESSION_HOURS } from './session.service.js';

const NAME = 'rcoi_session';

const options: CookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: env.WEB_ORIGIN.startsWith('https://'),
  path: '/',
};

export function readSessionCookie(request: Request): string | undefined {
  const value: unknown = request.cookies?.[NAME];
  return typeof value === 'string' ? value : undefined;
}

export function writeSessionCookie(response: Response, token: string) {
  response.cookie(NAME, token, { ...options, maxAge: SESSION_HOURS * 60 * 60 * 1000 });
}

export function clearSessionCookie(response: Response) {
  response.clearCookie(NAME, options);
}
