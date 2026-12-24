import type { Route } from 'next';
import { ROUTES } from '@/shared/config';

interface ServiceGroup {
  id: string;
  title: string;
  links: { label: string; href: Route }[];
}

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: 'people',
    title: 'Участникам и родителям',
    links: [
      { label: 'Как подать заявление', href: `${ROUTES.exams}#apply` },
      { label: 'Расписание экзаменов', href: `${ROUTES.exams}#schedule` },
      { label: 'Где сдавать: карта ППЭ', href: ROUTES.map },
      { label: 'Сколько баллов нужно', href: ROUTES.scores },
      { label: 'Результаты и апелляция', href: `${ROUTES.exams}#results` },
      { label: 'Как проходит и что взять', href: `${ROUTES.exams}#day` },
    ],
  },
  {
    id: 'schools',
    title: 'Школам и организаторам',
    links: [
      { label: 'Кабинет школы', href: ROUTES.login },
      { label: 'Инструкции для организаторов', href: ROUTES.documents },
      { label: 'Обучение и вебинары', href: ROUTES.news },
      { label: 'Образцы бланков', href: ROUTES.documents },
      { label: 'Карта ППЭ', href: ROUTES.map },
      { label: 'Горячая линия', href: '/#contacts' },
    ],
  },
  {
    id: 'experts',
    title: 'Комиссиям и наблюдателям',
    links: [
      { label: 'Решения ГЭК', href: ROUTES.documents },
      { label: 'Заявление на апелляцию', href: ROUTES.documents },
      { label: 'Стать общественным наблюдателем', href: ROUTES.documents },
      { label: 'Карта ППЭ', href: ROUTES.map },
    ],
  },
];
