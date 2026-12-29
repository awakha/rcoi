import type { SchoolDetails } from '@rcoi/contracts';

type SchoolState = Pick<SchoolDetails, 'status' | 'problemsCount' | 'participantsCount'>;

/** Заголовок сразу говорит школе, что делать дальше */
export function getSchoolTitle({ status, problemsCount, participantsCount }: SchoolState): string {
  if (status === 'WAITING') return 'Данные отправлены на проверку';
  if (status === 'ACCEPTED') return 'Данные приняты';
  if (!participantsCount) return 'Добавьте участников';
  if (problemsCount) {
    return `Исправьте ошибки у ${problemsCount} ${problemsCount % 10 === 1 && problemsCount % 100 !== 11 ? 'участника' : 'участников'}`;
  }
  return 'Данные готовы к отправке';
}
