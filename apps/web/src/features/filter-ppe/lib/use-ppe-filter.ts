'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useCallback, useMemo } from 'react';
import { parseFilter, type PpeFilter, toSearch } from './filter';

export function usePpeFilter() {
  const pathname = usePathname();
  const params = useSearchParams();
  const filter = useMemo(() => parseFilter(new URLSearchParams(params)), [params]);

  const setFilter = useCallback(
    (changes: Partial<PpeFilter>) => {
      // Меняем только адрес: данные уже на странице, запрос к серверу не нужен
      window.history.replaceState(null, '', pathname + toSearch({ ...filter, ...changes }));
    },
    [filter, pathname],
  );

  return { filter, setFilter };
}
