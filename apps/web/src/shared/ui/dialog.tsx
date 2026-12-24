'use client';

import { Dialog as Primitive } from 'radix-ui';
import type { ReactNode } from 'react';
import { cn } from '../lib';
import { CloseIcon } from './icons';

export interface DialogState {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

interface DialogProps extends DialogState {
  title: string;
  /** Короткая строка над содержимым, например название сервиса */
  caption?: string;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function Dialog({
  isOpen,
  onOpenChange,
  title,
  caption,
  description,
  children,
  className,
}: DialogProps) {
  return (
    <Primitive.Root open={isOpen} onOpenChange={onOpenChange}>
      <Primitive.Portal>
        <Primitive.Overlay className="fixed inset-0 z-40 grid animate-fade place-items-center overflow-y-auto bg-[rgb(4_20_36/72%)] p-4">
          <Primitive.Content
            className={cn(
              'w-full max-w-170 animate-rise rounded-lg bg-surface text-ink shadow-lg',
              className,
            )}
            {...(description ? {} : { 'aria-describedby': undefined })}
          >
            <div className="flex items-center justify-between border-b border-line py-3 pr-3 pl-[clamp(1rem,4vw,2rem)]">
              <span className="text-muted">{caption}</span>
              <Primitive.Close
                aria-label="Закрыть окно"
                className="grid size-11 place-items-center rounded-md transition-colors hover:bg-tint"
              >
                <CloseIcon width="20" height="20" />
              </Primitive.Close>
            </div>
            <div className="grid gap-4 p-[clamp(1rem,4vw,2rem)]">
              <div className="grid gap-1">
                <Primitive.Title className="text-2xl">{title}</Primitive.Title>
                {description && (
                  <Primitive.Description asChild>
                    <div className="text-muted">{description}</div>
                  </Primitive.Description>
                )}
              </div>
              {children}
            </div>
          </Primitive.Content>
        </Primitive.Overlay>
      </Primitive.Portal>
    </Primitive.Root>
  );
}
