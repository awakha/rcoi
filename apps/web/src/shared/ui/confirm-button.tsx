'use client';

import { type ComponentProps, useState } from 'react';
import { Button } from './button';
import { Dialog } from './dialog';

interface ConfirmButtonProps extends ComponentProps<typeof Button> {
  title: string;
  description: string;
  confirmLabel: string;
  onConfirm: () => Promise<unknown>;
}

/** Кнопка для действий, которые нельзя отменить: сначала переспрашивает */
export function ConfirmButton({
  title,
  description,
  confirmLabel,
  onConfirm,
  ...buttonProps
}: ConfirmButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  async function handleConfirm() {
    setIsLoading(true);
    await onConfirm();
    setIsLoading(false);
    setIsOpen(false);
  }

  return (
    <>
      <Button {...buttonProps} onClick={() => setIsOpen(true)} />
      <Dialog
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        title={title}
        description={description}
        className="max-w-125"
      >
        <div className="flex flex-wrap gap-3">
          <Button variant="danger" isLoading={isLoading} onClick={handleConfirm}>
            {confirmLabel}
          </Button>
          <Button variant="quiet" onClick={() => setIsOpen(false)}>
            Отмена
          </Button>
        </div>
      </Dialog>
    </>
  );
}
