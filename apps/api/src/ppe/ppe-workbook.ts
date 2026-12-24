import { BadRequestException } from '@nestjs/common';
import {
  EXAM_LABELS,
  EXAMS,
  type Municipality,
  PPE_COLUMNS,
  type PpeImportError,
  type PpeInput,
  ppeInputSchema,
} from '@rcoi/contracts';
import ExcelJS from 'exceljs';

type ColumnKey = keyof typeof PPE_COLUMNS;

export interface ParsedPpe {
  valid: PpeInput[];
  errors: PpeImportError[];
}

const MAX_ROWS = 2000;
const HEADER_SEARCH_ROWS = 10;
const normalize = (value: string) => value.trim().toLowerCase().replaceAll('ё', 'е');

/** Читает файл Excel со списком ППЭ. Строки с ошибками возвращает с пояснением, а не пропускает */
export async function parsePpeWorkbook(
  content: Buffer,
  municipalities: Municipality[],
): Promise<ParsedPpe> {
  const sheet = await readFirstSheet(content);
  const header = findHeader(sheet);
  const columns = findColumns(header);
  const municipalityIds = new Map(municipalities.map(({ id, name }) => [normalize(name), id]));
  const rowsByCode = new Map<string, number>();
  const result: ParsedPpe = { valid: [], errors: [] };

  if (sheet.rowCount > MAX_ROWS) {
    throw new BadRequestException(`В файле больше ${MAX_ROWS} строк. Разделите его на части`);
  }

  sheet.eachRow((row, number) => {
    if (number <= header.number) return;

    const read = (key: ColumnKey) => row.getCell(columns[key]).text.trim();
    if (Object.keys(PPE_COLUMNS).every((key) => !read(key as ColumnKey))) return;

    const messages: string[] = [];
    const municipalityId = municipalityIds.get(normalize(read('municipality')));
    if (!municipalityId) messages.push(`Неизвестный район «${read('municipality')}»`);

    const parsed = ppeInputSchema.safeParse({
      code: read('code').padStart(4, '0'),
      address: read('address'),
      municipalityId: municipalityId ?? 1,
      lat: toNumber(read('lat')),
      lon: toNumber(read('lon')),
      exams: EXAMS.filter((exam) => read('exams').toUpperCase().includes(EXAM_LABELS[exam])),
      rooms: toNumber(read('rooms')),
      seats: toNumber(read('seats')),
      isAccessible: ['да', 'есть', '+', '1'].includes(normalize(read('isAccessible'))),
    });
    for (const { path, message } of parsed.error?.issues ?? []) {
      messages.push(`${PPE_COLUMNS[path[0] as ColumnKey]}: ${message}`);
    }

    const sameCodeRow = parsed.data && rowsByCode.get(parsed.data.code);
    if (sameCodeRow) messages.push(`Код уже есть в строке ${sameCodeRow}`);

    if (parsed.data) rowsByCode.set(parsed.data.code, number);
    if (parsed.data && messages.length === 0) result.valid.push(parsed.data);
    else result.errors.push({ row: number, messages });
  });

  if (!result.valid.length && !result.errors.length) {
    throw new BadRequestException('В файле нет ни одной строки с данными');
  }
  return result;
}

async function readFirstSheet(content: Buffer): Promise<ExcelJS.Worksheet> {
  const workbook = new ExcelJS.Workbook();
  try {
    await workbook.xlsx.load(content as unknown as ExcelJS.Buffer);
  } catch {
    throw new BadRequestException('Не получилось прочитать файл. Нужен Excel в формате .xlsx');
  }

  const [sheet] = workbook.worksheets;
  if (!sheet) throw new BadRequestException('В файле нет листов');
  return sheet;
}

/** Над таблицей могут стоять название и дата: так выглядит файл, выгруженный с сайта */
function findHeader(sheet: ExcelJS.Worksheet): ExcelJS.Row {
  const firstRows = sheet.getRows(1, HEADER_SEARCH_ROWS) ?? [];
  const header = firstRows.find((row) => readTitles(row).has(normalize(PPE_COLUMNS.code)));

  if (!header) throw new BadRequestException(`В файле нет столбца «${PPE_COLUMNS.code}»`);
  return header;
}

/** Столбцы ищем по заголовкам, чтобы их можно было переставлять */
function findColumns(header: ExcelJS.Row): Record<ColumnKey, number> {
  const titles = readTitles(header);

  const entries = Object.entries(PPE_COLUMNS).map(([key, title]) => {
    const number = titles.get(normalize(title));
    if (!number) throw new BadRequestException(`В файле нет столбца «${title}»`);
    return [key, number];
  });
  return Object.fromEntries(entries);
}

function readTitles(row: ExcelJS.Row): Map<string, number> {
  const titles = new Map<string, number>();
  row.eachCell((cell, number) => titles.set(normalize(cell.text), number));
  return titles;
}

function toNumber(text: string): number {
  return text === '' ? Number.NaN : Number(text.replaceAll(/\s/g, '').replace(',', '.'));
}
