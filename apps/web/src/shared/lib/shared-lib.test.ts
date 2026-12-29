import { formatDateTime, formatDay, getToday } from './format-date';
import { readFileName } from './use-download';

it('показывает даты по московскому времени', () => {
  expect(formatDay('2026-12-22T21:30:00Z')).toBe('23 декабря');
  expect(formatDateTime('2026-12-22T11:20:00Z')).toBe('22 декабря, 14:20');
  expect(getToday(new Date('2027-01-31T21:30:00Z'))).toBe('2027-02-01');
});

it('берёт русское имя файла из ответа сервера', () => {
  const name = encodeURIComponent('Готовность районов.xlsx');
  expect(readFileName(`attachment; filename="file.xlsx"; filename*=UTF-8''${name}`)).toBe(
    'Готовность районов.xlsx',
  );
  expect(readFileName(null)).toBe('file');
});
