import { BadRequestException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { type FileFormat, MAX_FILE_MEGABYTES } from '@rcoi/contracts';

export const fileInterceptor = FileInterceptor('file', {
  limits: { fileSize: MAX_FILE_MEGABYTES * 1024 * 1024, files: 1 },
});

// Первые байты файла. Имя и тип, которые прислал браузер, легко подделать
const PDF_SIGNATURE = Buffer.from('%PDF-');
const ZIP_SIGNATURE = Buffer.from([0x50, 0x4b, 0x03, 0x04]);

// Файлы Word и Excel это архивы ZIP, их различает главная папка внутри
const OFFICE_FOLDERS = { docx: 'word/', xlsx: 'xl/' } as const;

export function detectFormat(content: Buffer): FileFormat | null {
  if (content.subarray(0, PDF_SIGNATURE.length).equals(PDF_SIGNATURE)) return 'pdf';
  if (!content.subarray(0, ZIP_SIGNATURE.length).equals(ZIP_SIGNATURE)) return null;
  if (content.includes(OFFICE_FOLDERS.docx)) return 'docx';
  if (content.includes(OFFICE_FOLDERS.xlsx)) return 'xlsx';
  return null;
}

export function assertFile(
  file: Express.Multer.File | undefined,
  allowed: readonly FileFormat[],
): { content: Buffer; format: FileFormat } {
  if (!file) throw new BadRequestException('Выберите файл');

  const format = detectFormat(file.buffer);
  if (!format || !allowed.includes(format)) {
    throw new BadRequestException(`Подходят только файлы: ${allowed.join(', ')}`);
  }
  return { content: file.buffer, format };
}
