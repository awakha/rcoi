import { z } from 'zod';
import { requiredText } from '../lib/validation.js';

export const DOCUMENT_CATEGORIES = ['FORMS', 'SCHEDULE', 'GUIDES', 'DECISIONS'] as const;
export type DocumentCategory = (typeof DOCUMENT_CATEGORIES)[number];

export const DOCUMENT_CATEGORY_LABELS: Record<DocumentCategory, string> = {
  FORMS: 'Бланки',
  SCHEDULE: 'Расписание',
  GUIDES: 'Инструкции',
  DECISIONS: 'Решения ГЭК',
};

export const FILE_FORMATS = ['pdf', 'docx', 'xlsx'] as const;
export type FileFormat = (typeof FILE_FORMATS)[number];

export const FILE_FORMAT_LABELS: Record<FileFormat, string> = {
  pdf: 'PDF',
  docx: 'Word',
  xlsx: 'Excel',
};

export const fileFormatSchema = z.object({
  format: z.enum(FILE_FORMATS, { error: 'Формат: pdf, docx или xlsx' }),
});

export const MAX_FILE_MEGABYTES = 10;

export interface DocumentItem {
  id: number;
  title: string;
  category: DocumentCategory;
  updatedAt: string;
}

export interface DocumentMaterial extends DocumentItem {
  body: string;
  isPublished: boolean;
  /** Форматы, для которых загружен готовый файл. Остальные сервер собирает из текста */
  uploadedFormats: FileFormat[];
}

export const documentInputSchema = z.object({
  title: requiredText('Напишите название', 200),
  category: z.enum(DOCUMENT_CATEGORIES, { error: 'Выберите раздел' }),
  body: requiredText('Напишите текст документа', 50_000),
  isPublished: z.boolean(),
});
export type DocumentInput = z.infer<typeof documentInputSchema>;

export const publicationSchema = z.object({ isPublished: z.boolean() });
