import { z } from 'zod';
import { SUBJECTS, type Subject } from '../exams/subjects.js';
import { pageSchema, requiredText } from '../lib/validation.js';

/** Участник ГИА-11. Хранится только код: ФИО, паспортов и баллов в системе нет */
export interface Participant {
  id: number;
  code: string;
  className: string;
  subjects: Subject[];
  hasConsent: boolean;
  problems: ParticipantProblem[];
}

export const PARTICIPANT_PROBLEMS = ['NO_CONSENT', 'NO_RUSSIAN', 'NO_MATH', 'TWO_MATHS'] as const;
export type ParticipantProblem = (typeof PARTICIPANT_PROBLEMS)[number];

export const PARTICIPANT_PROBLEM_LABELS: Record<ParticipantProblem, string> = {
  NO_CONSENT: 'Нет согласия на обработку данных',
  NO_RUSSIAN: 'Не выбран русский язык',
  NO_MATH: 'Не выбрана математика',
  TWO_MATHS: 'Выбраны обе математики, нужна одна',
};

/** Что мешает отправить участника. Черновик с ошибками сохранить можно, отправить нельзя */
export function findProblems(
  participant: Pick<Participant, 'subjects' | 'hasConsent'>,
): ParticipantProblem[] {
  const has = (subject: Subject) => participant.subjects.includes(subject);
  const problems: ParticipantProblem[] = [];

  if (!participant.hasConsent) problems.push('NO_CONSENT');
  if (!has('RUSSIAN')) problems.push('NO_RUSSIAN');
  if (!has('MATH_BASE') && !has('MATH_PROFILE')) problems.push('NO_MATH');
  if (has('MATH_BASE') && has('MATH_PROFILE')) problems.push('TWO_MATHS');
  return problems;
}

export const participantInputSchema = z.object({
  className: requiredText('Укажите класс', 10),
  subjects: z
    .array(z.enum(SUBJECTS))
    .max(SUBJECTS.length)
    .transform((subjects) => SUBJECTS.filter((subject) => subjects.includes(subject))),
  hasConsent: z.boolean(),
});
export type ParticipantInput = z.infer<typeof participantInputSchema>;

export const participantsQuerySchema = z.object({
  page: pageSchema,
  filter: z.enum(['all', 'problems']).default('all'),
});
export type ParticipantsQuery = z.input<typeof participantsQuerySchema>;
