'use client';

import { useCallback } from 'react';
import { useAction } from '../lib';
import { refreshContent } from './refresh-content';
import type { ContentTag } from './content-tags';

/** Действие в админке, после которого открытая часть сайта сразу показывает новые данные */
export function useContentAction(tag: ContentTag) {
  const run = useAction();

  return useCallback(
    (action: () => Promise<unknown>, successText?: string) =>
      run(async () => {
        await action();
        await refreshContent(tag);
      }, successText),
    [run, tag],
  );
}
