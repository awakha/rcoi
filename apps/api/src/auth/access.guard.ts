import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { can, type Permission } from '@rcoi/contracts';
import { type AuthorizedRequest, IS_PUBLIC, PERMISSION } from './decorators.js';
import { readSessionCookie } from './session-cookie.js';
import { SessionService } from './session.service.js';

/** Пускает к маршруту вошедшего пользователя с нужным правом */
@Injectable()
export class AccessGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly sessions: SessionService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    if (this.read<boolean>(IS_PUBLIC, context)) return true;

    const request = context.switchToHttp().getRequest<AuthorizedRequest>();
    const token = readSessionCookie(request);
    const user = token && (await this.sessions.findUser(token));
    if (!user) throw new UnauthorizedException('Войдите в кабинет');

    const permission = this.read<Permission>(PERMISSION, context);
    if (permission && !can(user.role, permission)) {
      throw new ForbiddenException('У вас нет доступа к этому действию');
    }

    request.user = user;
    return true;
  }

  private read<Value>(key: string, context: ExecutionContext): Value | undefined {
    return this.reflector.getAllAndOverride<Value>(key, [context.getHandler(), context.getClass()]);
  }
}
