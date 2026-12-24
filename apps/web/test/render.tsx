import type { Role, SessionUser } from '@rcoi/contracts';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactElement } from 'react';
import { StoreProvider } from '@/_app/state/store-provider';
import { SessionProvider } from '@/entities/session';
import { Toaster } from '@/shared/ui';

export const createUser = (role: Role = 'SCHOOL'): SessionUser => ({
  id: 1,
  login: 'test',
  name: 'Проверка',
  role,
  school: role === 'SCHOOL' ? { id: 7, name: 'Школа № 7, Гудермес' } : null,
  municipality: null,
});

/** Показывает компонент так же, как на сайте: с хранилищем, сеансом и сообщениями */
export function renderApp(element: ReactElement, role?: Role) {
  return {
    user: userEvent.setup(),
    ...render(
      <StoreProvider>
        <SessionProvider user={createUser(role)}>{element}</SessionProvider>
        <Toaster />
      </StoreProvider>,
    ),
  };
}
