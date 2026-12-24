'use client';

import { cn, useStoredAttribute } from '@/shared/lib';
import { IconButton, MoonIcon, SunIcon } from '@/shared/ui';
import { revealFrom } from '../lib/reveal';

export function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useStoredAttribute('theme', 'light');
  const isDark = theme === 'dark';

  return (
    <IconButton
      aria-label="Тёмная тема"
      aria-pressed={isDark}
      title="Сменить тему"
      onClick={({ currentTarget }) =>
        revealFrom(currentTarget, () => setTheme(isDark ? 'light' : 'dark'))
      }
      className={cn('group', className)}
    >
      <span className="transition-transform duration-400 ease-out group-hover:-rotate-18">
        <MoonIcon className="dark:hidden" />
        <SunIcon className="hidden dark:block" />
      </span>
    </IconButton>
  );
}
