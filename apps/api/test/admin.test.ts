import { PPE_COLUMNS } from '@rcoi/contracts';
import ExcelJS from 'exceljs';
import { createClient, createTestApp, type TestApp } from './test-app.js';

type Client = Awaited<ReturnType<typeof createClient>>;

const readBinary = (response: NodeJS.ReadableStream, done: (error: null, body: Buffer) => void) => {
  const chunks: Buffer[] = [];
  response.on('data', (chunk: Buffer) => chunks.push(chunk));
  response.on('end', () => done(null, Buffer.concat(chunks)));
};

async function createPpeFile(rows: (string | number)[][]): Promise<Buffer> {
  const workbook = new ExcelJS.Workbook();
  workbook.addWorksheet('ППЭ').addRows([Object.values(PPE_COLUMNS), ...rows]);
  return Buffer.from(await workbook.xlsx.writeBuffer());
}

describe('админка', () => {
  let context: TestApp;
  let admin: Client;
  let guest: Client;

  beforeAll(async () => {
    context = await createTestApp();
    admin = await createClient(context, 'admin');
    guest = await createClient(context);
  });
  afterAll(() => context.close());

  describe('новости', () => {
    it('черновик виден только после публикации', async () => {
      const { body } = await admin
        .post('/api/admin/news')
        .send({ title: 'Черновик', body: 'Текст', isPublished: false })
        .expect(201);

      await guest.get(`/api/news/${body.id}`).expect(404);
      await admin
        .patch(`/api/admin/news/${body.id}/publication`)
        .send({ isPublished: true })
        .expect(200);
      const { body: list } = await guest.get('/api/news').expect(200);
      expect(list[0]).toMatchObject({ id: body.id, title: 'Черновик' });
    });

    it('называет поля с ошибками', async () => {
      const { body } = await admin
        .post('/api/admin/news')
        .send({ title: '', body: 'Текст', isPublished: false })
        .expect(400);
      expect(body.fields).toEqual({ title: 'Напишите заголовок' });
    });
  });

  describe('документы', () => {
    const download = (id: number, format: string) =>
      guest
        .get(`/api/documents/${id}/download?format=${format}`)
        .buffer(true)
        .parse(readBinary as never);

    it('собирает Word и Excel из текста', async () => {
      for (const format of ['docx', 'xlsx']) {
        const response = await download(4, format).expect(200);
        expect(response.body.subarray(0, 2).toString()).toBe('PK');
        expect(response.headers['content-disposition']).toContain(
          encodeURIComponent(`Расписание экзаменов ГИА-11.${format}`),
        );
      }
    });

    it('отдаёт загруженный файл вместо собранного', async () => {
      const file = Buffer.from('%PDF-1.7 готовый файл');
      await admin.post('/api/admin/documents/1/files').attach('file', file, 'form.pdf').expect(201);

      const { body } = await download(1, 'pdf').expect(200);
      expect(body.equals(file)).toBe(true);
    });

    it('не принимает файл с поддельным расширением', async () => {
      const program = Buffer.from('MZ программа');
      await admin
        .post('/api/admin/documents/1/files')
        .attach('file', program, 'form.pdf')
        .expect(400);
    });

    it('скрытый документ не скачать по ссылке', async () => {
      await admin
        .patch('/api/admin/documents/2/publication')
        .send({ isPublished: false })
        .expect(200);
      await download(2, 'docx').expect(404);
    });
  });

  describe('загрузка ППЭ из Excel', () => {
    const load = async (rows: (string | number)[][]) =>
      admin.post('/api/ppe/import').attach('file', await createPpeFile(rows), 'ppe.xlsx');

    it('обновляет известные и добавляет новые', async () => {
      const response = await load([
        [
          '0601',
          'гудермесский район',
          'Гудермес, новый адрес',
          43.35,
          '46,10',
          'ЕГЭ, ОГЭ',
          10,
          150,
          'да',
        ],
        ['0699', 'Гудермесский район', 'Гудермес, ещё один', 43.36, 46.11, 'ОГЭ', 5, 75, 'нет'],
      ]);
      expect(response.status).toBe(200);
      expect(response.body).toEqual({ created: 1, updated: 1, errors: [] });

      const { body } = await guest.get('/api/ppe').expect(200);
      expect(body).toHaveLength(55);
      expect(body.find(({ code }: { code: string }) => code === '0601')).toMatchObject({
        address: 'Гудермес, новый адрес',
        lon: 46.1,
        exams: ['EGE', 'OGE'],
        isAccessible: true,
      });
    });

    it('при ошибке не сохраняет ничего и называет строку', async () => {
      const { body } = await load([
        ['0701', 'Итум-Калинский район', 'Верная строка', 42.73, 45.57, 'ЕГЭ', 2, 30, 'да'],
        ['0702', 'Другой район', '', 55.75, 37.6, '', 2, 30, 'да'],
      ]);
      expect(body).toMatchObject({ created: 0, updated: 0 });
      expect(body.errors).toHaveLength(1);
      expect(body.errors[0].row).toBe(3);
      expect(body.errors[0].messages).toEqual(
        expect.arrayContaining(['Неизвестный район «Другой район»', 'Адрес: Укажите адрес']),
      );
      expect(await context.prisma.ppe.count({ where: { address: 'Верная строка' } })).toBe(0);
    });

    it('выгруженный файл можно загрузить обратно', async () => {
      const exported = await admin
        .get('/api/reports/ppe?format=xlsx')
        .buffer(true)
        .parse(readBinary as never)
        .expect(200);
      const { body } = await admin
        .post('/api/ppe/import')
        .attach('file', exported.body, 'ppe.xlsx')
        .expect(200);
      expect(body).toEqual({ created: 0, updated: 55, errors: [] });
    });
  });

  describe('доступ пользователей', () => {
    it('новая запись входит с временным паролем, закрытая сразу выходит', async () => {
      const input = { login: 'ministry2', name: 'Второй сотрудник', role: 'MINISTRY' };
      const { body } = await admin
        .post('/api/users')
        .send({ ...input, municipalityId: null, schoolId: null })
        .expect(201);

      const client = await createClient(context);
      await client
        .post('/api/auth/login')
        .send({ login: 'ministry2', password: body.password })
        .expect(200);
      await client.get('/api/readiness').expect(200);

      await admin.patch(`/api/users/${body.user.id}/access`).send({ isActive: false }).expect(200);
      await client.get('/api/readiness').expect(401);
    });

    it('ищет без учёта регистра и не закрывает доступ самому себе', async () => {
      const { body } = await admin.get('/api/users').query({ search: 'АДМИНИСТРАТОР' }).expect(200);
      expect(body.items.map(({ login }: { login: string }) => login)).toEqual(['admin']);
      await admin
        .patch(`/api/users/${body.items[0].id}/access`)
        .send({ isActive: false })
        .expect(400);
    });
  });
});
