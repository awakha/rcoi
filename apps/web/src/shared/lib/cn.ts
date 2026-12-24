import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const mergeClasses = extendTailwindMerge({
  extend: { theme: { text: ['hero'], spacing: ['gutter', 'section'] } },
});

/** Склеивает классы. При конфликте побеждает последний, поэтому className снаружи важнее */
export function cn(...values: ClassValue[]): string {
  return mergeClasses(clsx(values));
}
