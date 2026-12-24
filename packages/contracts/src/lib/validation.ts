import { z } from 'zod';

export const requiredText = (message: string, max = 300) =>
  z.string().trim().min(1, message).max(max, `Не длиннее ${max} символов`);

/** Необязательный текст из формы: пустая строка превращается в null */
export const optionalText = (max = 300) =>
  z
    .string()
    .trim()
    .max(max, `Не длиннее ${max} символов`)
    .nullish()
    .transform((value) => value || null);

/** Страница списка. Число приходит из адреса строкой */
export const pageSchema = z.coerce.number().int().min(1).max(10_000).default(1);

export interface Page<Item> {
  items: Item[];
  total: number;
  page: number;
  pageSize: number;
}
