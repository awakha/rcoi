import { z } from 'zod';
import { requiredText } from '../lib/validation.js';

export const SCHOOL_STATUSES = ['DRAFT', 'WAITING', 'ACCEPTED', 'RETURNED'] as const;
export type SchoolStatus = (typeof SCHOOL_STATUSES)[number];

export const SCHOOL_STATUS_LABELS: Record<SchoolStatus, string> = {
  DRAFT: 'Заполняется',
  WAITING: 'Ждёт проверки',
  ACCEPTED: 'Принято',
  RETURNED: 'Возвращено',
};

export const SCHOOL_ACTIONS = ['submit', 'accept', 'return', 'reopen'] as const;
export type SchoolAction = (typeof SCHOOL_ACTIONS)[number];

interface Transition {
  from: readonly SchoolStatus[];
  to: SchoolStatus;
}

/** Путь данных школы: заполнили, отправили, муниципалитет принял или вернул */
export const SCHOOL_TRANSITIONS: Record<SchoolAction, Transition> = {
  submit: { from: ['DRAFT', 'RETURNED'], to: 'WAITING' },
  accept: { from: ['WAITING'], to: 'ACCEPTED' },
  return: { from: ['WAITING'], to: 'RETURNED' },
  reopen: { from: ['ACCEPTED', 'RETURNED'], to: 'WAITING' },
};

export function canTransit(status: SchoolStatus, action: SchoolAction): boolean {
  return SCHOOL_TRANSITIONS[action].from.includes(status);
}

/** Школа меняет участников, только пока данные у неё */
export function isEditable(status: SchoolStatus): boolean {
  return canTransit(status, 'submit');
}

export interface School {
  id: number;
  name: string;
  municipality: { id: number; name: string };
  status: SchoolStatus;
  reviewComment: string | null;
  submittedAt: string | null;
  participantsCount: number;
}

export interface SchoolDetails extends School {
  problemsCount: number;
}

export const returnSchoolSchema = z.object({
  comment: requiredText('Напишите, что нужно исправить', 500),
});
export type ReturnSchoolInput = z.infer<typeof returnSchoolSchema>;
