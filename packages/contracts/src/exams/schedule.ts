import type { Exam } from './subjects.js';

/**
 * Расписание ГИА 2027 года. Его показывает страница экзаменов
 * и из него же собираются файлы в разделе документов.
 *
 * Даты утверждены приказами от 17.11.2026 № 786/2013 (ЕГЭ) и № 787/2014 (ОГЭ).
 * Длительность взята из проектов приказов: сверить с утверждённым текстом перед запуском.
 */
export const EXAM_YEAR = 2027;

export interface ExamSubject {
  name: string;
  duration: string;
}

export interface ExamDay {
  /** Дата в формате ISO, для сортировки и тега time */
  date: string;
  label: string;
  weekday: string;
  subjects: ExamSubject[];
}

export interface ExamPeriod {
  name: string;
  dates: string;
}

export interface ExamSchedule {
  days: ExamDay[];
  periods: ExamPeriod[];
}

export const EXAM_SCHEDULE: Record<Exam, ExamSchedule> = {
  EGE: {
    days: [
      {
        date: '2027-06-01',
        label: '1 июня',
        weekday: 'вторник',
        subjects: [
          { name: 'История', duration: '3 ч 30 мин' },
          { name: 'Литература', duration: '3 ч 55 мин' },
          { name: 'Химия', duration: '3 ч 30 мин' },
        ],
      },
      {
        date: '2027-06-04',
        label: '4 июня',
        weekday: 'пятница',
        subjects: [{ name: 'Русский язык', duration: '3 ч 30 мин' }],
      },
      {
        date: '2027-06-07',
        label: '7 июня',
        weekday: 'понедельник',
        subjects: [
          { name: 'Математика, база', duration: '3 ч' },
          { name: 'Математика, профиль', duration: '3 ч 55 мин' },
        ],
      },
      {
        date: '2027-06-10',
        label: '10 июня',
        weekday: 'четверг',
        subjects: [
          { name: 'Обществознание', duration: '3 ч 30 мин' },
          { name: 'Физика', duration: '3 ч 55 мин' },
        ],
      },
      {
        date: '2027-06-15',
        label: '15 июня',
        weekday: 'вторник',
        subjects: [
          { name: 'Биология', duration: '3 ч 55 мин' },
          { name: 'География', duration: '3 ч' },
          { name: 'Иностранные языки, письменная часть', duration: '3 ч 10 мин' },
        ],
      },
      {
        date: '2027-06-18',
        label: '18 и 19 июня',
        weekday: 'пятница и суббота',
        subjects: [
          { name: 'Информатика', duration: '3 ч 55 мин' },
          { name: 'Иностранные языки, устная часть', duration: '17 мин' },
        ],
      },
    ],
    periods: [
      { name: 'Резервные дни', dates: '21, 23, 25 и 26 июня' },
      { name: 'Пересдача одного предмета', dates: '8 и 9 июля' },
      { name: 'Досрочный период', dates: '19 марта – 19 апреля' },
      { name: 'Дополнительный период', dates: '3 – 24 сентября' },
    ],
  },
  OGE: {
    days: [
      {
        date: '2027-06-02',
        label: '2 июня',
        weekday: 'среда',
        subjects: [{ name: 'Математика', duration: '3 ч 55 мин' }],
      },
      {
        date: '2027-06-05',
        label: '5 июня',
        weekday: 'суббота',
        subjects: [
          { name: 'Информатика', duration: '2 ч 30 мин' },
          { name: 'Иностранные языки', duration: '2 ч и 15 мин устно' },
        ],
      },
      {
        date: '2027-06-08',
        label: '8 июня',
        weekday: 'вторник',
        subjects: [{ name: 'Предметы по выбору', duration: 'время зависит от предмета' }],
      },
      {
        date: '2027-06-11',
        label: '11 июня',
        weekday: 'пятница',
        subjects: [{ name: 'Русский язык', duration: '3 ч 55 мин' }],
      },
      {
        date: '2027-06-16',
        label: '16 июня',
        weekday: 'среда',
        subjects: [{ name: 'Предметы по выбору', duration: 'время зависит от предмета' }],
      },
      {
        date: '2027-06-21',
        label: '21 июня',
        weekday: 'понедельник',
        subjects: [{ name: 'Предметы по выбору', duration: 'время зависит от предмета' }],
      },
    ],
    periods: [
      { name: 'Резервные дни', dates: '28 июня, 1, 2 и 5 июля' },
      { name: 'Досрочный период', dates: '20 апреля – 14 мая' },
      { name: 'Дополнительный период', dates: '2 – 24 сентября' },
    ],
  },
};
