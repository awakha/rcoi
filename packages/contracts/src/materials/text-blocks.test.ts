import { parseText } from './text-blocks.js';

describe('parseText', () => {
  it('разбирает подзаголовки, абзацы, списки и расписание', () => {
    const source =
      'Первая строка\nпродолжение\n\n## Что взять\n- паспорт\n- ручку\n\n[расписание ОГЭ]';

    expect(parseText(source)).toEqual([
      { type: 'paragraph', text: 'Первая строка продолжение' },
      { type: 'heading', text: 'Что взять' },
      { type: 'list', items: ['паспорт', 'ручку'] },
      { type: 'schedule', exam: 'OGE' },
    ]);
  });

  it('пустая строка начинает новый абзац', () => {
    expect(parseText('Один\r\n\r\nДва')).toHaveLength(2);
  });
});
