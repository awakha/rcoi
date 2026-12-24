import { DEMO_PASSWORD } from '../src/seed/demo/users.js';
import { createClient, createTestApp, type TestApp } from './test-app.js';

describe('вход', () => {
  let context: TestApp;

  beforeAll(async () => {
    context = await createTestApp();
  });
  afterAll(() => context.close());

  it('ставит защищённую cookie и не показывает хеш пароля', async () => {
    const client = await createClient(context);
    const response = await client
      .post('/api/auth/login')
      .send({ login: 'Ministry', password: DEMO_PASSWORD })
      .expect(200);

    expect(response.headers['set-cookie']?.[0]).toMatch(/HttpOnly.*SameSite=Lax/);
    expect(response.body).toEqual({
      id: expect.any(Number),
      login: 'ministry',
      name: 'Министерство образования',
      role: 'MINISTRY',
      school: null,
      municipality: null,
    });
  });

  it('одинаково отвечает на неверный логин, неверный пароль и закрытый доступ', async () => {
    const client = await createClient(context);
    const attempts = [
      { login: 'nobody', password: DEMO_PASSWORD },
      { login: 'ministry', password: 'wrong' },
      { login: 'school5', password: DEMO_PASSWORD },
    ];

    for (const attempt of attempts) {
      const { body } = await client.post('/api/auth/login').send(attempt).expect(401);
      expect(body.message).toBe('Неверный логин или пароль');
    }
  });

  it('останавливает перебор пароля', async () => {
    const client = await createClient(context);
    const attempt = () =>
      client.post('/api/auth/login').send({ login: 'shali', password: 'wrong' });

    for (let index = 0; index < 10; index += 1) await attempt().expect(401);
    await attempt().expect(429);
  });

  it('после выхода кабинет закрыт', async () => {
    const client = await createClient(context, 'ministry');
    await client.get('/api/auth/me').expect(200);
    await client.post('/api/auth/logout').expect(204);
    await client.get('/api/auth/me').expect(401);
  });

  it('смена пароля завершает другие сеансы', async () => {
    const [current, other] = [
      await createClient(context, 'operator'),
      await createClient(context, 'operator'),
    ];
    const newPassword = 'новый-пароль-2027';

    const wrong = await current
      .post('/api/auth/password')
      .send({ currentPassword: 'wrong', newPassword })
      .expect(400);
    expect(wrong.body.fields).toEqual({ currentPassword: 'Текущий пароль не подошёл' });

    await current
      .post('/api/auth/password')
      .send({ currentPassword: DEMO_PASSWORD, newPassword })
      .expect(204);
    await current.get('/api/auth/me').expect(200);
    await other.get('/api/auth/me').expect(401);
  });
});
