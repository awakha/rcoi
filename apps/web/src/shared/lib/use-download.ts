'use client';

import { useCallback, useState } from 'react';
import { getErrorMessage } from '../api/errors';
import { useNotify } from './notifications';

/** Скачивает файл с сервера. Пока он готовится, isLoading показывает это в кнопке */
export function useDownload() {
  const [isLoading, setIsLoading] = useState(false);
  const notify = useNotify();

  const download = useCallback(
    async (url: string) => {
      setIsLoading(true);
      try {
        const response = await fetch(url);
        if (!response.ok) {
          const data: unknown = await response.json().catch(() => null);
          throw { status: response.status, data };
        }
        saveFile(await response.blob(), readFileName(response.headers.get('Content-Disposition')));
      } catch (error) {
        notify(getErrorMessage(error, 'Не получилось скачать файл. Попробуйте ещё раз'), 'error');
      } finally {
        setIsLoading(false);
      }
    },
    [notify],
  );

  return { download, isLoading };
}

export function readFileName(disposition: string | null): string {
  const encoded = disposition?.match(/filename\*=UTF-8''([^;]+)/)?.[1];
  return encoded ? decodeURIComponent(encoded) : 'file';
}

function saveFile(content: Blob, name: string) {
  const url = URL.createObjectURL(content);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  // Браузеру нужно время, чтобы начать загрузку
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
