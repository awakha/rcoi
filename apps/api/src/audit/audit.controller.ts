import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { auditQuerySchema } from '@rcoi/contracts';
import { RequirePermission } from '../auth/decorators.js';
import { AuditService } from './audit.service.js';

@ApiTags('Журнал действий')
@Controller('audit')
export class AuditController {
  constructor(private readonly audit: AuditService) {}

  @Get()
  @RequirePermission('audit.read')
  findPage(@Query({ schema: auditQuerySchema }) { page }: { page: number }) {
    return this.audit.findPage(page);
  }
}
