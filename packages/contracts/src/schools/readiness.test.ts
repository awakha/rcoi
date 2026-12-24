import { getPercent, isLagging } from './readiness.js';

describe('готовность', () => {
  it('не показывает 100%, пока проверено не всё', () => {
    expect(getPercent(999, 1000)).toBe(99);
    expect(getPercent(1000, 1000)).toBe(100);
  });

  it('не делит на ноль', () => {
    expect(getPercent(0, 0)).toBe(0);
    expect(isLagging(0, 0)).toBe(false);
  });

  it('граница отставания 80%', () => {
    expect(isLagging(79, 100)).toBe(true);
    expect(isLagging(80, 100)).toBe(false);
  });
});
