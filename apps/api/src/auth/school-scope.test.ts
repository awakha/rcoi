import type { Role, SessionUser } from '@rcoi/contracts';
import { getSchoolScope } from './school-scope.js';

const createUser = (role: Role, rest: Partial<SessionUser> = {}): SessionUser => ({
  id: 1,
  login: 'test',
  name: 'Проверка',
  role,
  school: null,
  municipality: null,
  ...rest,
});

describe('территория', () => {
  it('министерство видит всю республику', () => {
    expect(getSchoolScope(createUser('MINISTRY'))).toEqual({});
  });

  it('муниципалитет видит свой район', () => {
    const user = createUser('MUNICIPALITY', { municipality: { id: 6, name: 'Район' } });
    expect(getSchoolScope(user)).toEqual({ municipalityId: 6 });
  });

  it('школа видит себя', () => {
    const user = createUser('SCHOOL', { school: { id: 7, name: 'Школа' } });
    expect(getSchoolScope(user)).toEqual({ id: 7 });
  });

  it.each(['ADMIN', 'OPERATOR'] as const)('%s школ не видит', (role) => {
    expect(getSchoolScope(createUser(role))).toEqual({ id: -1 });
  });

  it('учётная запись без территории не видит ничего', () => {
    expect(getSchoolScope(createUser('MUNICIPALITY'))).toEqual({ municipalityId: -1 });
    expect(getSchoolScope(createUser('SCHOOL'))).toEqual({ id: -1 });
  });
});
