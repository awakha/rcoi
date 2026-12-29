import { SUBJECT_LABELS, type Subject } from '@rcoi/contracts';

/** Русский и математика нужны для аттестата, поэтому показаны отдельно */
export const REQUIRED_SCORES = [
  { name: 'Русский язык', value: 24, unit: 'балла' },
  { name: 'Математика, профиль', value: 27, unit: 'баллов' },
  { name: 'Математика, база', value: 3, unit: 'отметка, а не баллы' },
];

type SubjectScores = [subject: Subject, ...scores: (number | string)[]];

const PASS_SCORES: SubjectScores[] = [
  ['SOCIAL', 42],
  ['INFORMATICS', 40],
  ['GEOGRAPHY', 37],
  ['BIOLOGY', 36],
  ['PHYSICS', 36],
  ['CHEMISTRY', 36],
  ['HISTORY', 32],
  ['LITERATURE', 32],
  ['FOREIGN', 22],
];

/** Общий минимум, вузы Минобрнауки, педвузы (проект) */
const UNIVERSITY_SCORES: SubjectScores[] = [
  ['RUSSIAN', 36, 40, 42],
  ['MATH_PROFILE', 27, 40, 40],
  ['SOCIAL', 42, 45, 42],
  ['INFORMATICS', 40, 46, 45],
  ['GEOGRAPHY', 37, 40, 40],
  ['BIOLOGY', 36, 40, 39],
  ['PHYSICS', 36, 41, 40],
  ['CHEMISTRY', 36, 40, 39],
  ['HISTORY', 32, 40, 38],
  ['LITERATURE', 32, 40, 40],
  ['FOREIGN', 22, 40, 35],
];

const withNames = (scores: SubjectScores[]) =>
  scores.map(([subject, ...values]) => ({ name: SUBJECT_LABELS[subject], values }));

export const PASS_ROWS = withNames(PASS_SCORES);
export const UNIVERSITY_ROWS = withNames(UNIVERSITY_SCORES);

/** Первичные баллы для отметок «3», «4», «5» */
export const OGE_ROWS = [
  { name: 'Русский язык', values: ['15–25', '26–32', '33–37'] },
  { name: 'Математика', values: ['8–14', '15–21', '22–31'] },
  { name: 'Обществознание', values: ['14–23', '24–31', '32–37'] },
  { name: 'Информатика', values: ['5–10', '11–16', '17–21'] },
  { name: 'География', values: ['12–18', '19–25', '26–31'] },
  { name: 'Биология', values: ['13–25', '26–37', '38–47'] },
  { name: 'Физика', values: ['10–19', '20–29', '30–39'] },
  { name: 'Химия', values: ['10–20', '21–30', '31–38'] },
  { name: 'История', values: ['11–20', '21–29', '30–37'] },
  { name: 'Литература', values: ['16–24', '25–32', '33–40'] },
  { name: 'Иностранные языки', values: ['29–45', '46–57', '58–68'] },
];
