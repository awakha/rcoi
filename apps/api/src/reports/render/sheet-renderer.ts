import type { FileFormat } from '@rcoi/contracts';
import type { Sheet } from '../model/sheet.js';

/** Один формат файла. Новый формат добавляется новым классом, остальной код не меняется */
export abstract class SheetRenderer {
  abstract readonly format: FileFormat;
  abstract render(sheet: Sheet): Promise<Buffer>;
}
