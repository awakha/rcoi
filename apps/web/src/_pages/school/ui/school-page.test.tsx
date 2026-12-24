import {
  findProblems,
  type Participant,
  type ParticipantInput,
  type SchoolDetails,
} from '@rcoi/contracts';
import { screen, within } from '@testing-library/react';
import { mockApi } from '../../../../test/mock-api';
import { renderApp } from '../../../../test/render';
import { SchoolPage } from './school-page';

/** Маленький сервер в памяти: школа с одним участником без согласия */
function startServer() {
  let participant: Participant = {
    id: 1,
    code: '20-0078-01',
    className: '11 А',
    subjects: ['RUSSIAN', 'MATH_BASE'],
    hasConsent: false,
    problems: ['NO_CONSENT'],
  };
  let status: SchoolDetails['status'] = 'DRAFT';

  const getSchool = (): SchoolDetails => ({
    id: 7,
    name: 'Школа № 7, Гудермес',
    municipality: { id: 6, name: 'Гудермесский район' },
    status,
    reviewComment: null,
    submittedAt: null,
    participantsCount: 1,
    problemsCount: participant.problems.length,
  });

  return mockApi({
    'GET /api/schools/7': getSchool,
    'GET /api/schools/7/participants': () => ({
      items: [participant],
      total: 1,
      page: 1,
      pageSize: 50,
    }),
    'PATCH /api/participants/1': (body: unknown) => {
      const input = body as ParticipantInput;
      participant = { ...participant, ...input, problems: findProblems(input) };
      return participant;
    },
    'POST /api/schools/7/submit': () => {
      status = 'WAITING';
      return getSchool();
    },
  });
}

describe('кабинет школы', () => {
  it('ведёт от ошибки до отправки на проверку', async () => {
    startServer();
    const { user } = renderApp(<SchoolPage />);

    await screen.findByRole('heading', { name: 'Исправьте ошибки у 1 участника' });
    expect(screen.getByRole('button', { name: 'Отправить на проверку' })).toBeDisabled();

    await user.click(await screen.findByRole('button', { name: 'Исправить: 20-0078-01' }));
    const dialog = within(screen.getByRole('dialog', { name: '20-0078-01' }));
    await user.click(dialog.getByRole('checkbox', { name: /Есть согласие/ }));
    await user.click(dialog.getByRole('button', { name: 'Сохранить' }));

    await screen.findByRole('heading', { name: 'Данные готовы к отправке' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Отправить на проверку' }));
    await screen.findByRole('heading', { name: 'Данные отправлены на проверку' });
    expect(screen.queryByRole('button', { name: /Изменить/ })).not.toBeInTheDocument();
  });
});
