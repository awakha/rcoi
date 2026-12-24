import { ExecutionContext, HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';
import type { Request } from 'express';

/** Считает попытки входа по логину: так перебор не обойти сменой IP-адреса */
@Injectable()
export class LoginThrottlerGuard extends ThrottlerGuard {
  protected override async getTracker(request: Request): Promise<string> {
    const login: unknown = request.body?.login;
    return `login:${String(login).trim().toLowerCase().slice(0, 50)}`;
  }

  protected override async throwThrottlingException(_context: ExecutionContext): Promise<void> {
    throw new HttpException(
      'Слишком много попыток. Подождите минуту и попробуйте снова',
      HttpStatus.TOO_MANY_REQUESTS,
    );
  }
}
