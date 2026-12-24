import { screen } from '@testing-library/react';
import { renderApp } from '../../../../test/render';
import { ThemeToggle } from './theme-toggle';

it('меняет тему и запоминает выбор', async () => {
  window.matchMedia = jest.fn().mockReturnValue({ matches: true });
  const { user } = renderApp(<ThemeToggle />);
  const button = screen.getByRole('button', { name: 'Тёмная тема' });
  expect(button).toHaveAttribute('aria-pressed', 'false');

  await user.click(button);
  expect(button).toHaveAttribute('aria-pressed', 'true');
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  expect(localStorage.getItem('rcoi-theme')).toBe('dark');
});
