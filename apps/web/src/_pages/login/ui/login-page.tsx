import { redirect } from 'next/navigation';
import { SignInForm } from '@/features/sign-in';
import { HOME_BY_ROLE, HOTLINE } from '@/shared/config';
import { getSession } from '@/shared/server-api';
import { Page } from '@/shared/ui';

export async function LoginPage() {
  const user = await getSession();
  if (user) redirect(HOME_BY_ROLE[user.role]);

  return (
    <Page className="w-full max-w-130 justify-self-center">
      <div className="grid gap-2">
        <h1 className="text-3xl">Вход в кабинет</h1>
        <p className="text-muted">
          Для школ, муниципалитетов и министерства. Логин и пароль выдаёт РЦОИ:{' '}
          <a href={HOTLINE.href} className="text-link">
            {HOTLINE.label}
          </a>
        </p>
      </div>
      <SignInForm />
    </Page>
  );
}
