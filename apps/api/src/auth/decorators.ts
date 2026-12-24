import { createParamDecorator, type ExecutionContext, SetMetadata } from '@nestjs/common';
import type { Permission, SessionUser } from '@rcoi/contracts';
import type { Request } from 'express';

export const IS_PUBLIC = 'isPublic';
export const PERMISSION = 'permission';

export interface AuthorizedRequest extends Request {
  user: SessionUser;
}

/** Маршрут доступен без входа. Все остальные закрыты по умолчанию */
export const Public = () => SetMetadata(IS_PUBLIC, true);

export const RequirePermission = (permission: Permission) => SetMetadata(PERMISSION, permission);

export const CurrentUser = createParamDecorator(
  (_: unknown, context: ExecutionContext) =>
    context.switchToHttp().getRequest<AuthorizedRequest>().user,
);
