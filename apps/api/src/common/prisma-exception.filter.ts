import { ArgumentsHost, Catch, ConflictException, NotFoundException } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { Prisma } from './prisma-client.js';

/** Переводит ожидаемые ошибки базы в понятные ответы, остальные остаются ошибкой сервера */
@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter extends BaseExceptionFilter {
  override catch(error: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost) {
    super.catch(this.translate(error), host);
  }

  private translate(error: Prisma.PrismaClientKnownRequestError) {
    if (error.code === 'P2002') return new ConflictException('Такая запись уже есть');
    if (error.code === 'P2025') return new NotFoundException('Запись не найдена');
    return error;
  }
}
