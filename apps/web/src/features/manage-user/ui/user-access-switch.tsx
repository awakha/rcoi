'use client';

import type { UserAccount } from '@rcoi/contracts';
import { useSetUserAccessMutation } from '@/entities/user';
import { useAction } from '@/shared/lib';
import { Switch } from '@/shared/ui';

interface UserAccessSwitchProps {
  user: UserAccount;
  isDisabled: boolean;
}

export function UserAccessSwitch({ user, isDisabled }: UserAccessSwitchProps) {
  const [setAccess, { isLoading }] = useSetUserAccessMutation();
  const run = useAction();

  return (
    <Switch
      name={`Вход: ${user.name}`}
      labels={['Открыт', 'Закрыт']}
      isOn={user.isActive}
      isDisabled={isDisabled || isLoading}
      onChange={(isActive) => run(() => setAccess({ id: user.id, isActive }).unwrap())}
    />
  );
}
