import ExcelJS from 'exceljs';
import { toDownload } from './download.js';
import { assertFile, detectFormat } from './upload.js';

describe('формат файла', () => {
  it('определяется по содержимому', async () => {
    const workbook = new ExcelJS.Workbook();
    workbook.addWorksheet('Лист');

    expect(detectFormat(Buffer.from(await workbook.xlsx.writeBuffer()))).toBe('xlsx');
    expect(detectFormat(Buffer.from('%PDF-1.7'))).toBe('pdf');
    expect(detectFormat(Buffer.from('MZ программа'))).toBeNull();
  });

  it('чужой формат не принимается', () => {
    const file = { buffer: Buffer.from('%PDF-1.7') } as Express.Multer.File;
    expect(() => assertFile(file, ['xlsx'])).toThrow('Подходят только файлы: xlsx');
    expect(() => assertFile(undefined, ['xlsx'])).toThrow('Выберите файл');
  });
});

it('имя файла не ломает заголовок и подходит для Windows', () => {
  const { disposition } = toDownload({
    name: 'Отчёт: "школы"\r\nX',
    format: 'pdf',
    content: Buffer.from(''),
  }).getHeaders();

  expect(disposition).toBe(
    `attachment; filename="file.pdf"; filename*=UTF-8''${encodeURIComponent('Отчёт школы X.pdf')}`,
  );
});
