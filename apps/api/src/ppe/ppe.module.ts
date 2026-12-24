import { Module } from '@nestjs/common';
import { PpeImportService } from './ppe-import.service.js';
import { PpeController } from './ppe.controller.js';
import { PpeService } from './ppe.service.js';

@Module({
  controllers: [PpeController],
  providers: [PpeService, PpeImportService],
  exports: [PpeService],
})
export class PpeModule {}
