'use client';

import { ToggleGroup } from 'radix-ui';
import { cn } from '../lib';
import { FILTER_CLASSES } from './filter-classes';

export interface FilterOption<Value extends string> {
  value: Value;
  label: string;
}

interface FilterGroupProps<Value extends string> {
  label: string;
  options: readonly FilterOption<Value>[];
  value: Value;
  onChange: (value: Value) => void;
  className?: string;
}

/** Ряд кнопок, из которых выбрана ровно одна */
export function FilterGroup<Value extends string>({
  label,
  options,
  value,
  onChange,
  className,
}: FilterGroupProps<Value>) {
  return (
    <ToggleGroup.Root
      type="single"
      aria-label={label}
      value={value}
      // Повторное нажатие присылает пустую строку: выбор при этом не снимаем
      onValueChange={(next) => next && onChange(next as Value)}
      className={cn('flex flex-wrap gap-2', className)}
    >
      {options.map((option) => (
        <ToggleGroup.Item key={option.value} value={option.value} className={FILTER_CLASSES}>
          {option.label}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  );
}
