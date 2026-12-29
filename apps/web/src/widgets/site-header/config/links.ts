import { ROUTES } from '@/shared/config';

export const LINKS = [
  { href: ROUTES.exams, label: 'Экзамены' },
  { href: ROUTES.scores, label: 'Баллы' },
  { href: ROUTES.map, label: 'Карта ППЭ' },
  { href: ROUTES.documents, label: 'Документы' },
  { href: ROUTES.news, label: 'Новости' },
] as const;
