import { getSteps } from './get-steps';
import { getSchoolTitle } from './get-title';

const state = { status: 'DRAFT', problemsCount: 0, participantsCount: 6 } as const;
const currentStep = (input: Parameters<typeof getSteps>[0]) =>
  getSteps(input).find(({ isCurrent }) => isCurrent)?.name;

describe('подсказки школе', () => {
  it.each([
    [{ ...state, participantsCount: 0 }, 'Добавьте участников', 'Заполнить данные'],
    [{ ...state, problemsCount: 1 }, 'Исправьте ошибки у 1 участника', 'Заполнить данные'],
    [{ ...state, problemsCount: 11 }, 'Исправьте ошибки у 11 участников', 'Заполнить данные'],
    [state, 'Данные готовы к отправке', 'Отправить на проверку'],
    [
      { ...state, status: 'RETURNED' as const },
      'Данные готовы к отправке',
      'Отправить на проверку',
    ],
    [
      { ...state, status: 'WAITING' as const },
      'Данные отправлены на проверку',
      'Проверка муниципалитета',
    ],
    [{ ...state, status: 'ACCEPTED' as const }, 'Данные приняты', 'Проверка муниципалитета'],
  ])('%j: %s', (input, title, step) => {
    expect(getSchoolTitle(input)).toBe(title);
    expect(currentStep(input)).toBe(step);
  });
});
