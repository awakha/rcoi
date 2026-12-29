import { Injectable } from '@nestjs/common';
import type { FileFormat } from '@rcoi/contracts';
import type { Sheet } from '../model/sheet.js';
import { DocxRenderer } from './docx.renderer.js';
import { PdfRenderer } from './pdf.renderer.js';
import type { SheetRenderer } from './sheet-renderer.js';
import { XlsxRenderer } from './xlsx.renderer.js';

@Injectable()
export class RenderService {
  private readonly renderers: Record<FileFormat, SheetRenderer>;

  constructor(pdf: PdfRenderer, docx: DocxRenderer, xlsx: XlsxRenderer) {
    this.renderers = { pdf, docx, xlsx };
  }

  render(sheet: Sheet, format: FileFormat): Promise<Buffer> {
    return this.renderers[format].render(sheet);
  }
}
