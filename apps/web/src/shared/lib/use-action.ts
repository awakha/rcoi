'use client';

import { useCallback } from 'react';
import { getErrorMessage } from '../api/errors';
import { useNotify } from './notifications';

/**
 * Выполняет действие и сообщает о результате. Возвращает true при успехе,
 * чтобы вызывающий код мог, например, закрыть окно.
 */
export function useAction() {
  const notify = useNotify();

  return useCallback(
    async (action: () => Promise<unknown>, successText?: string): Promise<boolean> => {
      try {
        await action();
        if (successText) notify(successText);
        return true;
      } catch (error) {
        notify(getErrorMessage(error), 'error');
        return false;
      }
    },
    [notify],
  );
}
