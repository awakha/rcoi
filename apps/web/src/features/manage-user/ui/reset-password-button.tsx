'use client';

import type { UserAccount } from '@rcoi/contracts';
import { useResetPasswordMutation } from '@/entities/user';
import { useAction } from '@/shared/lib';
import { ConfirmButton, Dialog } from '@/shared/ui';
import { IssuedPassword } from './issued-password';

export function ResetPasswordButton({ user }: { user: UserAccount }) {
  const [resetPassword, { data: issued, reset }] = useResetPasswordMutation();
  const run = useAction();

  return (
    <>
      <ConfirmButton
        variant="soft"
        size="sm"
        title="Выдать новый пароль?"
        description={`Старый пароль перестанет работать, открытые кабинеты закроются: ${user.name}.`}
        confirmLabel="Выдать новый"
        aria-label={`Новый пароль: ${user.name}`}
        onConfirm={() => run(() => resetPassword(user.id).unwrap())}
      >
        Новый пароль
      </ConfirmButton>
      <Dialog
        isOpen={Boolean(issued)}
        onOpenChange={(isOpen) => !isOpen && reset()}
        title="Новый пароль"
        className="max-w-125"
      >
        {issued && <IssuedPassword issued={issued} />}
      </Dialog>
    </>
  );
}
