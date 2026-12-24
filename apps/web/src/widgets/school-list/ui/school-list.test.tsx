import type { School } from '@rcoi/contracts';
import { screen, within } from '@testing-library/react';
import { mockApi } from '../../../../test/mock-api';
import { renderApp } from '../../../../test/render';
import { SchoolList } from './school-list';

const createSchool = (id: number, status: School['status']): School => ({
  id,
  name: `Школа № ${id}`,
  municipality: { id: 6, name: 'Гудермесский район' },
  status,
  reviewComment: null,
  submittedAt: null,
  participantsCount: 20,
});
const SCHOOLS = [createSchool(1, 'WAITING'), createSchool(2, 'ACCEPTED')];

describe('проверка школ', () => {
  it('муниципалитет не может вернуть данные без объяснения', async () => {
    const calls = mockApi({ 'POST /api/schools/1/return': SCHOOLS[0] });
    const { user } = renderApp(<SchoolList schools={SCHOOLS} />, 'MUNICIPALITY');

    await user.click(screen.getByRole('button', { name: 'Вернуть: Школа № 1' }));
    const dialog = within(screen.getByRole('dialog'));
    await user.click(dialog.getByRole('button', { name: 'Вернуть школе' }));
    expect(await dialog.findByText('Напишите, что нужно исправить')).toBeInTheDocument();
    expect(calls).toEqual([]);

    await user.type(dialog.getByLabelText('Что нужно исправить'), 'Проверьте 11 А');
    await user.click(dialog.getByRole('button', { name: 'Вернуть школе' }));
    expect(await screen.findByText('Данные возвращены: Школа № 1')).toBeInTheDocument();
    expect(calls).toEqual(['POST /api/schools/1/return']);
  });

  it('министерство только смотрит', () => {
    renderApp(<SchoolList schools={SCHOOLS} />, 'MINISTRY');
    expect(screen.queryByRole('button', { name: /Принять|Вернуть|На проверку/ })).toBeNull();
  });

  it('показывает школы с выбранным состоянием', async () => {
    const { user } = renderApp(<SchoolList schools={SCHOOLS} />, 'MUNICIPALITY');
    await user.click(screen.getByRole('radio', { name: 'Принято' }));
    expect(screen.queryByText('Школа № 1')).not.toBeInTheDocument();
    expect(screen.getByText('Школа № 2')).toBeInTheDocument();
  });
});
