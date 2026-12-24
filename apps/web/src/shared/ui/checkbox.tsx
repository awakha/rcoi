import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../lib';
import { CheckIcon } from './icons';

interface CheckboxProps extends Omit<ComponentProps<'input'>, 'type'> {
  children: ReactNode;
}

/** Обычный input: работает с клавиатурой, формами и экранным диктором без лишнего кода */
export function Checkbox({ children, className, ...props }: CheckboxProps) {
  return (
    <label className={cn('flex min-h-11 items-center gap-2', className)}>
      <span className="relative grid size-5.5 shrink-0 place-items-center">
        <input
          type="checkbox"
          className="peer size-full appearance-none rounded-[4px] border-[1.5px] border-field bg-surface transition-colors duration-180 checked:border-brand checked:bg-brand"
          {...props}
        />
        <CheckIcon className="pointer-events-none absolute text-white opacity-0 peer-checked:opacity-100" />
      </span>
      {children}
    </label>
  );
}
