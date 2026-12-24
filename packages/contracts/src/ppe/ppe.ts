import { z } from 'zod';
import { EXAMS, type Exam } from '../exams/subjects.js';
import { requiredText } from '../lib/validation.js';

/** Границы республики с небольшим запасом: точка вне их почти наверняка ошибка ввода */
export const REGION_BOUNDS = { south: 42.4, west: 44.7, north: 44.1, east: 46.8 } as const;

export interface Municipality {
  id: number;
  name: string;
  center: string;
  lat: number;
  lon: number;
}

export interface Ppe {
  id: number;
  code: string;
  address: string;
  municipality: { id: number; name: string };
  lat: number;
  lon: number;
  exams: Exam[];
  rooms: number;
  seats: number;
  isAccessible: boolean;
}

const outside = 'Точка вне республики, проверьте координаты';
const wholeNumber = (max: number) =>
  z
    .number({ error: 'Нужно число' })
    .int('Нужно целое число')
    .min(1, 'Не меньше 1')
    .max(max, `Не больше ${max}`);

export const ppeInputSchema = z.object({
  code: z
    .string()
    .trim()
    .regex(/^\d{4}$/, 'Код из четырёх цифр, например 0601'),
  address: requiredText('Укажите адрес'),
  municipalityId: z.number({ error: 'Выберите район' }).int().positive('Выберите район'),
  lat: z
    .number({ error: 'Нужно число' })
    .min(REGION_BOUNDS.south, outside)
    .max(REGION_BOUNDS.north, outside),
  lon: z
    .number({ error: 'Нужно число' })
    .min(REGION_BOUNDS.west, outside)
    .max(REGION_BOUNDS.east, outside),
  exams: z
    .array(z.enum(EXAMS))
    .min(1, 'Выберите хотя бы один экзамен')
    .transform((exams) => EXAMS.filter((exam) => exams.includes(exam))),
  rooms: wholeNumber(200),
  seats: wholeNumber(3000),
  isAccessible: z.boolean(),
});
export type PpeInput = z.infer<typeof ppeInputSchema>;

/** Заголовки столбцов в файле Excel. Один порядок для шаблона, загрузки и выгрузки */
export const PPE_COLUMNS = {
  code: 'Код ППЭ',
  municipality: 'Район или город',
  address: 'Адрес',
  lat: 'Широта',
  lon: 'Долгота',
  exams: 'Экзамены',
  rooms: 'Аудитории',
  seats: 'Места',
  isAccessible: 'Условия для ОВЗ',
} as const;

export interface PpeImportError {
  row: number;
  messages: string[];
}

export interface PpeImportResult {
  created: number;
  updated: number;
  errors: PpeImportError[];
}
