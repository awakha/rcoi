import { createSheetHtml } from './sheet-html.js';

it('текст пользователя не становится разметкой', () => {
  const html = createSheetHtml(
    {
      title: '<script>alert(1)</script>',
      blocks: [
        { type: 'table', columns: [{ header: 'A & B', width: 1 }], rows: [['<img src=x>'], [5]] },
      ],
    },
    { fontCss: '', organization: 'РЦОИ' },
  );

  expect(html).not.toContain('<script>');
  expect(html).not.toContain('<img');
  expect(html).toContain('A &amp; B');
});
