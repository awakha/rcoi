import { Module } from '@nestjs/common';
import { DocxRenderer } from './docx.renderer.js';
import { PdfRenderer } from './pdf.renderer.js';
import { RenderService } from './render.service.js';
import { XlsxRenderer } from './xlsx.renderer.js';

@Module({
  providers: [RenderService, PdfRenderer, DocxRenderer, XlsxRenderer],
  exports: [RenderService],
})
export class RenderModule {}
