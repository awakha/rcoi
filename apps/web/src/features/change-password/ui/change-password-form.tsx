'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { type ChangePasswordInput, changePasswordSchema } from '@rcoi/contracts';
import { useForm } from 'react-hook-form';
import { useChangePasswordMutation } from '@/entities/session';
import { applyFormErrors, useNotify } from '@/shared/lib';
import { Button, FormError, TextField } from '@/shared/ui';

export function ChangePasswordForm() {
  const [changePassword] = useChangePasswordMutation();
  const notify = useNotify();
  const { register, handleSubmit, setError, reset, formState } = useForm<ChangePasswordInput>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { currentPassword: '', newPassword: '' },
  });
  const { errors, isSubmitting } = formState;

  async function save(input: ChangePasswordInput) {
    try {
      await changePassword(input).unwrap();
      reset();
      notify('Пароль изменён. На других устройствах нужно войти заново');
    } catch (error) {
      applyFormErrors(setError, error);
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(save)} className="grid max-w-105 gap-4">
      <TextField
        label="Текущий пароль"
        type="password"
        autoComplete="current-password"
        error={errors.currentPassword?.message}
        {...register('currentPassword')}
      />
      <TextField
        label="Новый пароль"
        type="password"
        autoComplete="new-password"
        hint="Не короче 10 символов"
        error={errors.newPassword?.message}
        {...register('newPassword')}
      />
      <FormError message={errors.root?.message} />
      <Button type="submit" isLoading={isSubmitting} className="justify-self-start">
        Сменить пароль
      </Button>
    </form>
  );
}
