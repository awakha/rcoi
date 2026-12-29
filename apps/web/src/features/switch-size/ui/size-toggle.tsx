'use client';

import { useStoredAttribute } from '@/shared/lib';
import { Button, EyeIcon } from '@/shared/ui';

/** Крупная контрастная версия для людей с нарушениями зрения */
export function SizeToggle() {
  const [size, setSize] = useStoredAttribute('size', 'normal');
  const isLarge = size === 'large';
  const label = isLarge ? 'Обычная версия' : 'Крупнее';

  return (
    <Button
      variant="quiet"
      size="sm"
      aria-label={label}
      onClick={() => setSize(isLarge ? 'normal' : 'large')}
      className="max-sm:px-3"
    >
      <EyeIcon className="shrink-0" />
      <span className="max-sm:hidden">{label}</span>
    </Button>
  );
}
