'use client';

import type { IssuedPassword as Issued } from '@rcoi/contracts';
import { useState } from 'react';
import { Button, Dialog } from '@/shared/ui';
import { CreateUserForm } from './create-user-form';
import { IssuedPassword } from './issued-password';

export function CreateUserButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [issued, setIssued] = useState<Issued | null>(null);

  function open() {
    setIssued(null);
    setIsOpen(true);
  }

  return (
    <>
      <Button onClick={open}>Открыть доступ</Button>
      <Dialog
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        title={issued ? 'Доступ открыт' : 'Новая учётная запись'}
        className="max-w-140"
      >
        {issued ? <IssuedPassword issued={issued} /> : <CreateUserForm onCreated={setIssued} />}
      </Dialog>
    </>
  );
}
