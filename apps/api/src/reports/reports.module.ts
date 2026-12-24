import { Module } from '@nestjs/common';
import { PpeModule } from '../ppe/ppe.module.js';
import { SchoolsModule } from '../schools/schools.module.js';
import { RenderModule } from './render/render.module.js';
import { ReportsController } from './reports.controller.js';
import { ReportsService } from './reports.service.js';

@Module({
  imports: [SchoolsModule, PpeModule, RenderModule],
  controllers: [ReportsController],
  providers: [ReportsService],
})
export class ReportsModule {}
