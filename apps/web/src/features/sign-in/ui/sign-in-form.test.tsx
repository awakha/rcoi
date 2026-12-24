import { screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { ApiFailure, mockApi } from '../../../../test/mock-api';
import { renderApp } from '../../../../test/render';
import { SignInForm } from './sign-in-form';

describe('вход', () => {
  it('подсказывает у полей и не обращается к серверу, если форма пустая', async () => {
    const calls = mockApi({});
    const { user } = renderApp(<SignInForm />);
    await user.click(screen.getByRole('button', { name: 'Войти' }));

    expect(await screen.findByText('Введите логин')).toBeInTheDocument();
    expect(screen.getByLabelText('Пароль')).toHaveAccessibleDescription('Введите пароль');
    expect(calls).toEqual([]);
  });

  it('показывает ответ сервера, если пароль неверный', async () => {
    const failure = new ApiFailure(401, { message: 'Неверный логин или пароль' });
    window.history.replaceState(null, '', '/login');
    mockApi({ 'POST /api/auth/login': failure });
    const { user } = renderApp(<SignInForm />);
    await user.type(screen.getByLabelText('Логин'), 'admin');
    await user.type(screen.getByLabelText('Пароль'), 'wrong');
    await user.click(screen.getByRole('button', { name: 'Войти' }));

    expect(await screen.findByText('Неверный логин или пароль')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Войти' })).toBeEnabled();
  });

  it('доступен с экранным диктором', async () => {
    const { container } = renderApp(<SignInForm />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
