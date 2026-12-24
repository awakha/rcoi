import { canTransit, isEditable, SCHOOL_ACTIONS, SCHOOL_STATUSES } from './school.js';

describe('путь данных школы', () => {
  const allowed = new Set([
    'DRAFT submit',
    'RETURNED submit',
    'WAITING accept',
    'WAITING return',
    'ACCEPTED reopen',
    'RETURNED reopen',
  ]);
  const cases = SCHOOL_STATUSES.flatMap((status) =>
    SCHOOL_ACTIONS.map((action) => ({ status, action })),
  );

  it.each(cases)('$status и $action', ({ status, action }) => {
    expect(canTransit(status, action)).toBe(allowed.has(`${status} ${action}`));
  });

  it('после отправки участников менять нельзя', () => {
    expect(SCHOOL_STATUSES.filter(isEditable)).toEqual(['DRAFT', 'RETURNED']);
  });
});
