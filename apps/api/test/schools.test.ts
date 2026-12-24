import type { Participant, Readiness } from '@rcoi/contracts';
import { createClient, createTestApp, type TestApp } from './test-app.js';

type Client = Awaited<ReturnType<typeof createClient>>;

describe('данные школы', () => {
  let context: TestApp;
  let school: Client;
  let municipality: Client;
  let id: number;

  beforeAll(async () => {
    context = await createTestApp();
    school = await createClient(context, 'school7');
    municipality = await createClient(context, 'gudermes');
    id = (await context.prisma.school.findFirstOrThrow({ where: { name: 'Школа № 7, Гудермес' } }))
      .id;
  });
  afterAll(() => context.close());

  const loadParticipants = async (filter = 'all'): Promise<Participant[]> =>
    (await school.get(`/api/schools/${id}/participants?filter=${filter}`).expect(200)).body.items;

  it('база и общие правила находят одних и тех же участников с ошибками', async () => {
    const added = await school
      .post(`/api/schools/${id}/participants`)
      .send({ className: '11 В', subjects: ['MATH_BASE', 'MATH_PROFILE'], hasConsent: true })
      .expect(201);
    expect(added.body.problems).toEqual(['NO_RUSSIAN', 'TWO_MATHS']);

    const all = await loadParticipants();
    const found = await loadParticipants('problems');
    expect(found).toEqual(all.filter(({ problems }) => problems.length > 0));
    expect(found).toHaveLength(3);

    await school.delete(`/api/participants/${added.body.id}`).expect(204);
  });

  it('с ошибками отправить нельзя, после исправления можно', async () => {
    const refused = await school.post(`/api/schools/${id}/submit`).expect(409);
    expect(refused.body.message).toBe('Сначала исправьте ошибки у 2 участников');

    for (const { id: participantId, className } of await loadParticipants('problems')) {
      await school
        .patch(`/api/participants/${participantId}`)
        .send({ className, subjects: ['MATH_BASE', 'RUSSIAN'], hasConsent: true })
        .expect(200);
    }

    const { body } = await school.post(`/api/schools/${id}/submit`).expect(200);
    expect(body).toMatchObject({ status: 'WAITING', problemsCount: 0 });
  });

  it('отправленные данные школа не меняет', async () => {
    const [participant] = await loadParticipants();
    const input = { className: '11 А', subjects: ['RUSSIAN'], hasConsent: true };

    await school.patch(`/api/participants/${participant?.id}`).send(input).expect(409);
    await school.delete(`/api/participants/${participant?.id}`).expect(409);
    await school.post(`/api/schools/${id}/submit`).expect(409);
  });

  it('муниципалитет возвращает с пояснением, школа отправляет снова', async () => {
    const empty = await municipality
      .post(`/api/schools/${id}/return`)
      .send({ comment: ' ' })
      .expect(400);
    expect(empty.body.fields).toEqual({ comment: 'Напишите, что нужно исправить' });

    await municipality
      .post(`/api/schools/${id}/return`)
      .send({ comment: 'Проверьте 11 А' })
      .expect(200);
    const { body } = await school.get(`/api/schools/${id}`).expect(200);
    expect(body).toMatchObject({ status: 'RETURNED', reviewComment: 'Проверьте 11 А' });

    const again = await school.post(`/api/schools/${id}/submit`).expect(200);
    expect(again.body.reviewComment).toBeNull();
  });

  it('принятые данные сразу попадают в сводку министерства', async () => {
    const ministry = await createClient(context, 'ministry');
    const load = async (): Promise<Readiness> => (await ministry.get('/api/readiness')).body;

    const before = await load();
    await municipality.post(`/api/schools/${id}/accept`).expect(200);
    const after = await load();

    expect(after.verified - before.verified).toBe(6);
    expect(before).toMatchObject({ participants: 8150, ppe: 54 });
    expect(
      before.municipalities.filter(({ isLagging }) => isLagging).map(({ name }) => name),
    ).toEqual(['Веденский район', 'Ножай-Юртовский район', 'Курчалоевский район']);
  });

  it('каждый шаг записан в журнал', async () => {
    const events = await context.prisma.auditEvent.findMany({ orderBy: { id: 'asc' } });
    expect(events.map(({ message }) => message.split(':')[0])).toEqual([
      'Данные отправлены на проверку',
      'Данные возвращены',
      'Данные отправлены на проверку',
      'Данные приняты',
    ]);
  });
});
