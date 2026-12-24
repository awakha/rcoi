'use client';

import { Dialog } from 'radix-ui';
import { useState } from 'react';
import { CloseIcon, IconButton, MenuIcon } from '@/shared/ui';
import { NavLinks } from './nav-links';

/** Меню на телефоне и в крупной версии, где пунктам тесно в одной строке: выезжает сверху, фокус остаётся внутри, закрывается клавишей Esc */
export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
      <Dialog.Trigger asChild>
        <IconButton aria-label="Меню" className="nav:not-in-data-[size=large]:hidden">
          <MenuIcon />
        </IconButton>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-30 animate-fade bg-[rgb(4_20_36/72%)]" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-x-0 top-0 z-40 animate-appear bg-surface px-gutter pt-3 pb-6 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <Dialog.Title className="text-xl">Меню</Dialog.Title>
            <Dialog.Close asChild>
              <IconButton aria-label="Закрыть меню">
                <CloseIcon />
              </IconButton>
            </Dialog.Close>
          </div>
          <nav aria-label="Главное меню">
            <NavLinks
              onNavigate={close}
              className="min-h-13 border-b border-line text-lg aria-[current=page]:text-accent"
            />
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
