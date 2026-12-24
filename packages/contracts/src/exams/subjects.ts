export const SUBJECTS = [
  'RUSSIAN',
  'MATH_BASE',
  'MATH_PROFILE',
  'SOCIAL',
  'INFORMATICS',
  'GEOGRAPHY',
  'BIOLOGY',
  'PHYSICS',
  'CHEMISTRY',
  'HISTORY',
  'LITERATURE',
  'FOREIGN',
] as const;
export type Subject = (typeof SUBJECTS)[number];

export const SUBJECT_LABELS: Record<Subject, string> = {
  RUSSIAN: 'Русский язык',
  MATH_BASE: 'Математика, база',
  MATH_PROFILE: 'Математика, профиль',
  SOCIAL: 'Обществознание',
  INFORMATICS: 'Информатика',
  GEOGRAPHY: 'География',
  BIOLOGY: 'Биология',
  PHYSICS: 'Физика',
  CHEMISTRY: 'Химия',
  HISTORY: 'История',
  LITERATURE: 'Литература',
  FOREIGN: 'Иностранные языки',
};

/** Экзамен: ЕГЭ для 11 класса, ОГЭ для 9 класса */
export const EXAMS = ['EGE', 'OGE'] as const;
export type Exam = (typeof EXAMS)[number];

export const EXAM_LABELS: Record<Exam, string> = { EGE: 'ЕГЭ', OGE: 'ОГЭ' };
