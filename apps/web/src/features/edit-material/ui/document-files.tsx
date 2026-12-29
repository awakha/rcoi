import {
  type DocumentMaterial,
  FILE_FORMAT_LABELS,
  FILE_FORMATS,
  type FileFormat,
  MAX_FILE_MEGABYTES,
} from '@rcoi/contracts';
import type { ChangeEvent } from 'react';
import { useAttachFileMutation, useDetachFileMutation } from '@/entities/material';
import { useContentAction } from '@/shared/content';
import { Button } from '@/shared/ui';

/** Готовые файлы. Если файла нет, сервер соберёт этот формат из текста документа */
export function DocumentFiles({
  document: { id, uploadedFormats },
}: {
  document: DocumentMaterial;
}) {
  const [attachFile, { isLoading }] = useAttachFileMutation();
  const [detachFile] = useDetachFileMutation();
  const run = useContentAction('documents');

  async function handleFile({ target }: ChangeEvent<HTMLInputElement>) {
    const file = target.files?.[0];
    target.value = '';
    if (file) await run(() => attachFile({ id, file }).unwrap(), 'Файл загружен');
  }

  const removeFile = (format: FileFormat) =>
    run(() => detachFile({ id, format }).unwrap(), 'Файл убран, формат соберётся из текста');

  return (
    <section className="grid gap-3 border-t border-line pt-4">
      <h3 className="text-lg">Готовые файлы</h3>
      <ul>
        {FILE_FORMATS.map((format) => (
          <li
            key={format}
            className="flex min-h-13 items-center justify-between gap-4 border-b border-line"
          >
            <span>
              <strong>{FILE_FORMAT_LABELS[format]}</strong>{' '}
              <span className="text-muted">
                {uploadedFormats.includes(format) ? 'ваш файл' : 'собирается из текста'}
              </span>
            </span>
            {uploadedFormats.includes(format) && (
              <Button
                variant="quiet"
                size="sm"
                aria-label={`Убрать файл ${FILE_FORMAT_LABELS[format]}`}
                onClick={() => removeFile(format)}
              >
                Убрать
              </Button>
            )}
          </li>
        ))}
      </ul>
      <label className="grid gap-1">
        Загрузить свой файл
        <input
          type="file"
          accept=".pdf,.docx,.xlsx"
          disabled={isLoading}
          onChange={handleFile}
          className="min-h-11 text-sm file:mr-3 file:min-h-11 file:cursor-pointer file:rounded-md file:border-[1.5px] file:border-ink file:bg-surface file:px-4 file:font-semibold"
        />
        <span className="text-sm text-muted">PDF, Word или Excel, до {MAX_FILE_MEGABYTES} МБ</span>
      </label>
    </section>
  );
}
