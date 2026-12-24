import { Controller, Get, Param, ParseEnumPipe, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import {
  REPORT_KINDS,
  type ReportKind,
  type ReportQuery,
  reportQuerySchema,
  type SessionUser,
} from '@rcoi/contracts';
import { CurrentUser } from '../auth/decorators.js';
import { toDownload } from '../files/download.js';
import { ReportsService } from './reports.service.js';

@ApiTags('Выгрузки')
@Controller('reports')
export class ReportsController {
  constructor(private readonly reports: ReportsService) {}

  /** Право зависит от вида отчёта, поэтому его проверяет сервис */
  @Get(':kind')
  async create(
    @CurrentUser() user: SessionUser,
    @Param('kind', new ParseEnumPipe(REPORT_KINDS)) kind: ReportKind,
    @Query({ schema: reportQuerySchema }) query: ReportQuery,
  ) {
    return toDownload(await this.reports.create(user, kind, query));
  }
}
