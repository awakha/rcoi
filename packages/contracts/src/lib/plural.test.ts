import { countOf, plural } from './plural.js';

const FORMS = ['школа', 'школы', 'школ'] as const;

describe('plural', () => {
  it.each([
    [0, 'школ'],
    [1, 'школа'],
    [2, 'школы'],
    [5, 'школ'],
    [11, 'школ'],
    [14, 'школ'],
    [21, 'школа'],
    [104, 'школы'],
    [112, 'школ'],
  ])('%i %s', (count, word) => {
    expect(plural(count, FORMS)).toBe(word);
  });

  it('разделяет разряды неразрывным пробелом', () => {
    expect(countOf(2480, FORMS)).toBe('2\u00a0480 школ');
  });
});
