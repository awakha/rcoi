import fsd from '@feature-sliced/steiger-plugin';
import { defineConfig } from 'steiger';

export default defineConfig([
  ...fsd.configs.recommended,
  {
    rules: {
      // Действие пользователя остаётся отдельной фичей, даже если пока нужно на одной странице
      'fsd/insignificant-slice': 'off',
      // Одна папка на страницу сайта: их больше двадцати, и это понятнее, чем группы
      'fsd/excessive-slicing': 'off',
    },
  },
]);
