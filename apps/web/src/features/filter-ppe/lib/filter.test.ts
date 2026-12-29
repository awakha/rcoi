import type { Ppe } from '@rcoi/contracts';
import { matchesFilter, parseFilter, type PpeFilter, toSearch } from './filter';

const ppe = { exams: ['EGE'], isAccessible: false } as unknown as Ppe;
const EMPTY: PpeFilter = { areaId: null, exam: null, accessibleOnly: false };

describe('фильтр ППЭ в адресе страницы', () => {
  it.each<[string, PpeFilter]>([
    ['', EMPTY],
    ['?area=6&exam=OGE&accessible=1', { areaId: 6, exam: 'OGE', accessibleOnly: true }],
  ])('читает и собирает обратно «%s»', (search, filter) => {
    expect(parseFilter(new URLSearchParams(search))).toEqual(filter);
    expect(toSearch(filter)).toBe(search);
  });

  it('не доверяет испорченному адресу', () => {
    expect(parseFilter(new URLSearchParams('?area=abc&exam=%3Cb%3E'))).toEqual(EMPTY);
  });

  it('проверяет экзамен и условия для ОВЗ', () => {
    expect(matchesFilter(ppe, EMPTY)).toBe(true);
    expect(matchesFilter(ppe, { ...EMPTY, exam: 'EGE' })).toBe(true);
    expect(matchesFilter(ppe, { ...EMPTY, exam: 'OGE' })).toBe(false);
    expect(matchesFilter(ppe, { ...EMPTY, accessibleOnly: true })).toBe(false);
  });
});
