'use client';

import { Tabs as Primitive } from 'radix-ui';
import type { ComponentProps } from 'react';
import { cn } from '../lib';
import { FILTER_CLASSES } from './filter-classes';

export const Tabs = Primitive.Root;

export function TabsList({ className, ...props }: ComponentProps<typeof Primitive.List>) {
  return <Primitive.List className={cn('flex flex-wrap gap-2', className)} {...props} />;
}

export function TabsTrigger(props: ComponentProps<typeof Primitive.Trigger>) {
  return <Primitive.Trigger className={FILTER_CLASSES} {...props} />;
}

/** Содержимое всех вкладок остаётся в странице, поэтому его находит поиск */
export function TabsPanel({ className, ...props }: ComponentProps<typeof Primitive.Content>) {
  return (
    <Primitive.Content
      forceMount
      className={cn('animate-rise data-[state=inactive]:hidden', className)}
      {...props}
    />
  );
}
