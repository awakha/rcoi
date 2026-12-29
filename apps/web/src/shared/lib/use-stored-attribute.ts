'use client';

import { useCallback, useSyncExternalStore } from 'react';

const CHANGE_EVENT = 'rcoi:attribute-change';

/**
 * Настройка внешнего вида, которая живёт в data-атрибуте страницы и запоминается в браузере.
 * Атрибут ставит скрипт в head до первой отрисовки, поэтому страница не мигает.
 */
export function useStoredAttribute(name: string, fallback: string) {
  const value = useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset[name] ?? fallback,
    () => fallback,
  );

  const setValue = useCallback(
    (next: string) => {
      document.documentElement.dataset[name] = next;
      try {
        localStorage.setItem(`rcoi-${name}`, next);
      } catch {
        // Хранилище закрыто настройками браузера: выбор действует до закрытия вкладки
      }
      window.dispatchEvent(new Event(CHANGE_EVENT));
    },
    [name],
  );

  return [value, setValue] as const;
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => window.removeEventListener(CHANGE_EVENT, onChange);
}
