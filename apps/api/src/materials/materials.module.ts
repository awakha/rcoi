import { Module } from '@nestjs/common';
import { FileStorage } from '../files/file-storage.js';
import { RenderModule } from '../reports/render/render.module.js';
import { DocumentsController } from './documents.controller.js';
import { DocumentsService } from './documents.service.js';
import { NewsController } from './news.controller.js';
import { NewsService } from './news.service.js';

@Module({
  imports: [RenderModule],
  controllers: [NewsController, DocumentsController],
  providers: [NewsService, DocumentsService, FileStorage],
})
export class MaterialsModule {}
