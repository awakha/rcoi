import type { SchoolStatus, Subject } from '@rcoi/contracts';
import type { MunicipalityName } from '../municipalities.js';

/** Вымышленные числа: сколько участников в районе, сколько из них уже проверено, сколько ППЭ */
interface DemoArea {
  participants: number;
  verified: number;
  ppe: number;
}

export const DEMO_AREAS: Record<MunicipalityName, DemoArea> = {
  Грозный: { participants: 2480, verified: 2310, ppe: 14 },
  Аргун: { participants: 310, verified: 310, ppe: 2 },
  'Ачхой-Мартановский район': { participants: 420, verified: 388, ppe: 3 },
  'Веденский район': { participants: 190, verified: 120, ppe: 2 },
  'Грозненский район': { participants: 560, verified: 549, ppe: 4 },
  'Гудермесский район': { participants: 780, verified: 640, ppe: 5 },
  'Итум-Калинский район': { participants: 40, verified: 40, ppe: 1 },
  'Курчалоевский район': { participants: 610, verified: 415, ppe: 4 },
  'Надтеречный район': { participants: 330, verified: 330, ppe: 2 },
  'Наурский район': { participants: 290, verified: 276, ppe: 2 },
  'Ножай-Юртовский район': { participants: 260, verified: 172, ppe: 2 },
  'Серноводский район': { participants: 130, verified: 130, ppe: 1 },
  'Урус-Мартановский район': { participants: 690, verified: 649, ppe: 4 },
  'Шалинский район': { participants: 650, verified: 611, ppe: 4 },
  'Шаройский район': { participants: 20, verified: 20, ppe: 1 },
  'Шатойский район': { participants: 90, verified: 84, ppe: 1 },
  'Шелковской район': { participants: 300, verified: 291, ppe: 2 },
};

export interface DemoSchool {
  name: string;
  status: SchoolStatus;
  participants: number;
  reviewComment?: string;
}

/** Школа, под которой удобно показывать кабинет: у двух участников есть ошибки */
export const DEMO_SCHOOL_NAME = 'Школа № 7, Гудермес';

const GUDERMES_SCHOOLS: DemoSchool[] = [
  { name: 'Школа № 1, Гудермес', status: 'WAITING', participants: 40 },
  { name: 'Гимназия № 2, Гудермес', status: 'ACCEPTED', participants: 112 },
  { name: 'Школа № 3, Гудермес', status: 'WAITING', participants: 36 },
  { name: 'Лицей № 4, Гудермес', status: 'ACCEPTED', participants: 120 },
  { name: 'Школа № 5, Гудермес', status: 'ACCEPTED', participants: 108 },
  { name: 'Школа № 6, Гудермес', status: 'ACCEPTED', participants: 96 },
  { name: DEMO_SCHOOL_NAME, status: 'DRAFT', participants: 6 },
  { name: 'Школа, Кади-Юрт', status: 'ACCEPTED', participants: 104 },
  { name: 'Школа № 2, Энгель-Юрт', status: 'ACCEPTED', participants: 100 },
  { name: 'Школа № 1, Энгель-Юрт', status: 'WAITING', participants: 24 },
  {
    name: 'Школа, Ойсхара',
    status: 'RETURNED',
    participants: 20,
    reviewComment: 'Проверьте выбор математики в 11 Б',
  },
  {
    name: 'Школа, Герзель-Аул',
    status: 'RETURNED',
    participants: 14,
    reviewComment: 'Добавьте согласия на обработку данных',
  },
];

const SCHOOL_SIZE = 60;

export function createDemoSchools(area: MunicipalityName, center: string): DemoSchool[] {
  if (area === 'Гудермесский район') return GUDERMES_SCHOOLS;

  const { participants, verified } = DEMO_AREAS[area];
  const groups = [
    ...split(verified).map((count) => ({ status: 'ACCEPTED' as const, participants: count })),
    ...split(participants - verified).map((count, index) => ({
      status: index % 3 === 2 ? ('DRAFT' as const) : ('WAITING' as const),
      participants: count,
    })),
  ];
  return groups.map((group, index) => ({ ...group, name: `Школа № ${index + 1}, ${center}` }));
}

/** Делит участников на школы примерно по 60 человек, сумма сохраняется */
function split(total: number): number[] {
  const count = Math.ceil(total / SCHOOL_SIZE);
  return Array.from(
    { length: count },
    (_, index) => Math.floor(total / count) + (index < total % count ? 1 : 0),
  );
}

interface DemoParticipant {
  className: string;
  subjects: Subject[];
  hasConsent: boolean;
}

const CHOICES: Subject[][] = [
  ['RUSSIAN', 'MATH_PROFILE', 'PHYSICS'],
  ['RUSSIAN', 'MATH_BASE', 'SOCIAL'],
  ['RUSSIAN', 'MATH_PROFILE', 'INFORMATICS'],
  ['RUSSIAN', 'MATH_BASE', 'BIOLOGY', 'CHEMISTRY'],
  ['RUSSIAN', 'MATH_BASE', 'SOCIAL', 'HISTORY'],
  ['RUSSIAN', 'MATH_BASE'],
  ['RUSSIAN', 'MATH_BASE', 'LITERATURE', 'FOREIGN'],
];
const CLASSES = ['11 А', '11 Б', '11 В'];

export function createDemoParticipants({ name, participants }: DemoSchool): DemoParticipant[] {
  return Array.from({ length: participants }, (_, index) => {
    const className = CLASSES[Math.floor((index * CLASSES.length) / participants)] ?? '11 А';
    const subjects = CHOICES[index % CHOICES.length] ?? [];

    if (name === DEMO_SCHOOL_NAME && index === 1) return { className, subjects, hasConsent: false };
    if (name === DEMO_SCHOOL_NAME && index === 4) {
      return { className, subjects: ['RUSSIAN'], hasConsent: true };
    }
    return { className, subjects, hasConsent: true };
  });
}
