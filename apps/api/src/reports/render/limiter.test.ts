import { setTimeout as wait } from 'node:timers/promises';
import { createLimiter } from './limiter.js';

describe('createLimiter', () => {
  it('держит предел и выполняет все задачи', async () => {
    const limit = createLimiter(2);
    let active = 0;
    let peak = 0;

    const results = await Promise.all(
      [1, 2, 3, 4, 5].map((value) =>
        limit(async () => {
          active += 1;
          peak = Math.max(peak, active);
          await wait(5);
          active -= 1;
          return value;
        }),
      ),
    );

    expect(results).toEqual([1, 2, 3, 4, 5]);
    expect(peak).toBe(2);
  });

  it('ошибка не занимает место навсегда', async () => {
    const limit = createLimiter(1);
    await expect(limit(() => Promise.reject(new Error('сбой')))).rejects.toThrow('сбой');
    await expect(limit(async () => 'готово')).resolves.toBe('готово');
  });
});
