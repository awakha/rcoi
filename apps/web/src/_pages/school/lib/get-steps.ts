import { type SchoolDetails, SUBMISSION_DEADLINE } from '@rcoi/contracts';

export interface Step {
  name: string;
  state: string;
  isCurrent: boolean;
}

type SchoolState = Pick<SchoolDetails, 'status' | 'problemsCount' | 'participantsCount'>;

export function getSteps({ status, problemsCount, participantsCount }: SchoolState): Step[] {
  const isSent = status === 'WAITING' || status === 'ACCEPTED';
  const isFilled = isSent || (participantsCount > 0 && problemsCount === 0);

  return [
    {
      name: 'Заполнить данные',
      state: isFilled ? 'Готово' : `Ошибок: ${problemsCount}`,
      isCurrent: !isFilled,
    },
    {
      name: 'Отправить на проверку',
      state: isSent ? 'Отправлено' : `До ${SUBMISSION_DEADLINE}`,
      isCurrent: isFilled && !isSent,
    },
    {
      name: 'Проверка муниципалитета',
      state: getReviewState(status),
      isCurrent: isSent,
    },
  ];
}

function getReviewState(status: SchoolDetails['status']): string {
  if (status === 'WAITING') return 'Идёт проверка';
  if (status === 'ACCEPTED') return 'Принято';
  return 'Следующий этап';
}
