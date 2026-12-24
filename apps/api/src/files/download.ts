import { StreamableFile } from '@nestjs/common';
import type { FileFormat } from '@rcoi/contracts';

const MIME_TYPES: Record<FileFormat, string> = {
  pdf: 'application/pdf',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
};

export interface DownloadFile {
  name: string;
  format: FileFormat;
  content: Buffer;
}

export function toDownload({ name, format, content }: DownloadFile): StreamableFile {
  // Знаки, которые Windows не разрешает в именах файлов
  const safeName = `${name.replaceAll(/[\\/:*?"<>|\s]+/g, ' ').trim()}.${format}`;

  return new StreamableFile(content, {
    type: MIME_TYPES[format],
    length: content.length,
    disposition: `attachment; filename="file.${format}"; filename*=UTF-8''${encodeURIComponent(safeName)}`,
  });
}
