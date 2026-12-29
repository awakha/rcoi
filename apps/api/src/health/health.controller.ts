import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Public } from '../auth/decorators.js';
import { PrismaService } from '../common/prisma.service.js';

@ApiTags('Состояние')
@Controller('health')
export class HealthController {
  constructor(private readonly prisma: PrismaService) {}

  /** Отвечает, только если база доступна */
  @Public()
  @Get()
  async check() {
    await this.prisma.client.$queryRaw`SELECT 1`;
    return { status: 'ok' };
  }
}
