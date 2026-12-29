import type { ReactNode } from 'react';

/** Главное число в строке таблицы */
export function KeyScore({ children }: { children: ReactNode }) {
  return (
    <strong className="text-lg whitespace-nowrap text-accent max-xs:text-base">{children}</strong>
  );
}
