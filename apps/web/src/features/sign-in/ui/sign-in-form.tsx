'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { type LoginInput, loginSchema } from '@rcoi/contracts';
import { useForm } from 'react-hook-form';
import { useLoginMutation } from '@/entities/session';
import { HOME_BY_ROLE, IS_DEMO } from '@/shared/config';
import { applyFormErrors } from '@/shared/lib';
import { Button, FormError, TextField } from '@/shared/ui';
import { DemoAccounts } from './demo-accounts';

export function SignInForm() {
  const [login] = useLoginMutation();
  const { register, handleSubmit, setError, formState } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { login: '', password: '' },
  });
  const { errors, isSubmitting, isSubmitSuccessful } = formState;

  async function signIn(input: LoginInput) {
    try {
      const user = await login(input).unwrap();
      // Полный переход: в памяти не остаётся данных того, кто работал здесь раньше
      window.location.assign(HOME_BY_ROLE[user.role]);
    } catch (error) {
      applyFormErrors(setError, error);
    }
  }

  return (
    <div className="grid gap-6">
      <form noValidate onSubmit={handleSubmit(signIn)} className="grid gap-4">
        <TextField
          label="Логин"
          autoComplete="username"
          autoCapitalize="none"
          error={errors.login?.message}
          {...register('login')}
        />
        <TextField
          label="Пароль"
          type="password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register('password')}
        />
        <FormError message={errors.root?.message} />
        <Button type="submit" isLoading={isSubmitting || isSubmitSuccessful}>
          Войти
        </Button>
      </form>
      {IS_DEMO && <DemoAccounts onSelect={signIn} />}
    </div>
  );
}
