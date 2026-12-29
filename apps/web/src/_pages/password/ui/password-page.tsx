import { ChangePasswordForm } from '@/features/change-password';
import { WorkspaceHeader } from '@/shared/ui';

export function PasswordPage() {
  return (
    <>
      <WorkspaceHeader
        title="Смена пароля"
        text="После смены на других устройствах нужно будет войти заново."
      />
      <ChangePasswordForm />
    </>
  );
}
