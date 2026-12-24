import { z } from 'zod';
import { requiredText } from '../lib/validation.js';

export interface NewsItem {
  id: number;
  title: string;
  publishedAt: string;
}

export interface NewsArticle extends NewsItem {
  body: string;
}

export interface NewsMaterial extends NewsArticle {
  isPublished: boolean;
  updatedAt: string;
}

export const newsInputSchema = z.object({
  title: requiredText('Напишите заголовок', 200),
  body: requiredText('Напишите текст новости', 20_000),
  isPublished: z.boolean(),
});
export type NewsInput = z.infer<typeof newsInputSchema>;
