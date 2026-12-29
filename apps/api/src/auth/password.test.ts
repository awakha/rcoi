import { generatePassword, hashPassword, verifyPassword } from './password.js';

describe('пароли', () => {
  it('принимает верный пароль и отклоняет неверный', async () => {
    const hash = await hashPassword('верный пароль');

    expect(await verifyPassword('верный пароль', hash)).toBe(true);
    expect(await verifyPassword('другой пароль', hash)).toBe(false);
  });

  it('одинаковые пароли дают разные хеши', async () => {
    expect(await hashPassword('пароль')).not.toBe(await hashPassword('пароль'));
  });

  it('повреждённый хеш не пускает', async () => {
    expect(await verifyPassword('пароль', 'мусор')).toBe(false);
  });

  it('временный пароль удобно прочитать', () => {
    expect(generatePassword()).toMatch(/^[a-z2-9]{4}-[a-z2-9]{4}-[a-z2-9]{4}$/);
  });
});
