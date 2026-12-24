import { can, REPORT_KINDS, REPORT_PERMISSIONS, type Role } from '@rcoi/contracts';
import { createClient, createTestApp, type TestApp } from './test-app.js';

const LOGINS: Record<Role, string> = {
  SCHOOL: 'school7',
  MUNICIPALITY: 'gudermes',
  MINISTRY: 'ministry',
  OPERATOR: 'operator',
  ADMIN: 'admin',
};
const ROLES = Object.keys(LOGINS) as Role[];

describe('доступ', () => {
  let context: TestApp;
  let ownSchool: number;
  let neighbourSchool: number;
  let foreignSchool: number;

  beforeAll(async () => {
    context = await createTestApp();
    const findId = async (name: string) =>
      (await context.prisma.school.findFirstOrThrow({ where: { name } })).id;

    ownSchool = await findId('Школа № 7, Гудермес');
    neighbourSchool = await findId('Школа № 1, Гудермес');
    foreignSchool = await findId('Школа № 1, Шали');
  });
  afterAll(() => context.close());

  describe('матрица ролей', () => {
    const paths = [
      { path: '/api/readiness', permission: 'readiness.read' },
      { path: '/api/schools', permission: 'schools.read' },
      { path: '/api/admin/news', permission: 'materials.manage' },
      { path: '/api/admin/documents', permission: 'materials.manage' },
      { path: '/api/users', permission: 'users.manage' },
      { path: '/api/users/school-options', permission: 'users.manage' },
      { path: '/api/audit', permission: 'audit.read' },
      ...REPORT_KINDS.map((kind) => ({
        path: `/api/reports/${kind}?format=xlsx`,
        permission: REPORT_PERMISSIONS[kind],
      })),
    ] as const;

    it.each(ROLES)('%s открывает только разрешённое', async (role) => {
      const client = await createClient(context, LOGINS[role]);

      for (const { path, permission } of paths) {
        const isParticipants = path.includes('reports/participants');
        const url = isParticipants && role !== 'SCHOOL' ? `${path}&schoolId=${ownSchool}` : path;
        const { status } = await client.get(url);
        expect({ path, status }).toEqual({ path, status: can(role, permission) ? 200 : 403 });
      }
    });

    it('гость не открывает ничего из кабинетов', async () => {
      const client = await createClient(context);
      for (const { path } of paths) await client.get(path).expect(401);
    });
  });

  describe('территория', () => {
    it('школа не видит чужие данные', async () => {
      const client = await createClient(context, 'school7');

      const { body } = await client.get('/api/schools').expect(200);
      expect(body.map(({ id }: { id: number }) => id)).toEqual([ownSchool]);
      await client.get(`/api/schools/${neighbourSchool}`).expect(404);
      await client
        .get(`/api/reports/participants?format=xlsx&schoolId=${neighbourSchool}`)
        .expect(404);

      const participants = await client.get(`/api/schools/${neighbourSchool}/participants`);
      expect(participants.body.total).toBe(0);
    });

    it('школа не меняет чужих участников', async () => {
      const client = await createClient(context, 'school7');
      const input = { className: '11 А', subjects: ['RUSSIAN'], hasConsent: true };
      const foreign = await context.prisma.participant.findFirstOrThrow({
        where: { schoolId: neighbourSchool },
      });

      await client.patch(`/api/participants/${foreign.id}`).send(input).expect(404);
      await client.delete(`/api/participants/${foreign.id}`).expect(404);
      await client.post(`/api/schools/${neighbourSchool}/participants`).send(input).expect(404);
      await client.post(`/api/schools/${neighbourSchool}/submit`).expect(404);
    });

    it('муниципалитет не видит соседний район', async () => {
      const client = await createClient(context, 'gudermes');
      const area = await context.prisma.school.findUniqueOrThrow({ where: { id: foreignSchool } });

      await client.get(`/api/schools/${neighbourSchool}`).expect(200);
      await client.get(`/api/schools/${foreignSchool}`).expect(404);
      await client.post(`/api/schools/${foreignSchool}/reopen`).expect(404);

      const { body } = await client.get(`/api/schools?municipalityId=${area.municipalityId}`);
      expect(body).toEqual([]);
    });

    it('министерство смотрит всё, но не проверяет', async () => {
      const client = await createClient(context, 'ministry');
      await client.get(`/api/schools/${foreignSchool}`).expect(200);
      await client.post(`/api/schools/${neighbourSchool}/accept`).expect(403);
    });
  });

  it('с чужого сайта ничего изменить нельзя', async () => {
    const client = await createClient(context, 'school7');
    await client.post('/api/auth/logout').set('Origin', 'https://evil.example').expect(403);
    await client.get('/api/auth/me').expect(200);
  });
});
