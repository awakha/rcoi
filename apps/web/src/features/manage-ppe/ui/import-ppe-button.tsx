'use client';

import { type ChangeEvent, useRef, useState } from 'react';
import { useImportPpeMutation } from '@/entities/ppe';
import { useDownload } from '@/shared/lib';
import { useContentAction } from '@/shared/content';
import { Button, Dialog } from '@/shared/ui';
import { ImportResult } from './import-result';

export function ImportPpeButton() {
  const [isOpen, setIsOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const [importPpe, { data: result, isLoading, reset }] = useImportPpeMutation();
  const { download, isLoading: isDownloading } = useDownload();
  const run = useContentAction('ppe');

  async function handleFile({ target }: ChangeEvent<HTMLInputElement>) {
    const file = target.files?.[0];
    // Тот же файл после исправления можно выбрать снова
    target.value = '';
    if (file) await run(() => importPpe(file).unwrap());
  }

  function handleOpenChange(next: boolean) {
    setIsOpen(next);
    if (!next) reset();
  }

  return (
    <>
      <Button variant="outline" onClick={() => setIsOpen(true)}>
        Загрузить из Excel
      </Button>
      <Dialog
        isOpen={isOpen}
        onOpenChange={handleOpenChange}
        caption="Пункты проведения экзаменов"
        title="Загрузка из Excel"
        description="Скачайте текущий перечень, исправьте или дополните строки и загрузите файл обратно. Пункты с тем же кодом обновятся, новые добавятся."
      >
        <div className="flex flex-wrap gap-3">
          <Button
            variant="outline"
            isLoading={isDownloading}
            onClick={() => download('/api/reports/ppe?format=xlsx')}
          >
            Скачать перечень
          </Button>
          <Button isLoading={isLoading} onClick={() => input.current?.click()}>
            Выбрать файл
          </Button>
          <input
            ref={input}
            type="file"
            accept=".xlsx"
            hidden
            aria-label="Файл Excel с перечнем ППЭ"
            onChange={handleFile}
          />
        </div>
        {result && <ImportResult result={result} />}
      </Dialog>
    </>
  );
}
