'use client';

import { useLogoutMutation } from '@/entities/session';
import { ROUTES } from '@/shared/config';
import { useAction } from '@/shared/lib';

export function SignOutButton({ className }: { className?: string }) {
  const [logout, { isLoading }] = useLogoutMutation();
  const run = useAction();

  async function handleClick() {
    if (await run(() => logout().unwrap())) window.location.assign(ROUTES.home);
  }

  return (
    <button type="button" disabled={isLoading} onClick={handleClick} className={className}>
      Выйти
    </button>
  );
}
