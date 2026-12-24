import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import type { Request } from 'express';
import { env } from '../config/env.js';

const SAFE_METHODS = ['GET', 'HEAD', 'OPTIONS'];

/** Защита от CSRF: менять данные можно только со своего сайта */
@Injectable()
export class OriginGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const { method, headers } = context.switchToHttp().getRequest<Request>();

    if (SAFE_METHODS.includes(method) || headers.origin === env.WEB_ORIGIN) return true;
    throw new ForbiddenException('Запрос пришёл с чужого сайта');
  }
}
