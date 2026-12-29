import { changePasswordSchema, createUserSchema } from './user.js';

const base = { login: 'School.7', name: 'Школа № 7', municipalityId: null, schoolId: null };

describe('createUserSchema', () => {
  it('приводит логин к нижнему регистру', () => {
    expect(createUserSchema.parse({ ...base, role: 'MINISTRY' }).login).toBe('school.7');
  });

  it.each([
    ['SCHOOL', 'schoolId'],
    ['MUNICIPALITY', 'municipalityId'],
  ])('роли %s нужна территория', (role, field) => {
    const result = createUserSchema.safeParse({ ...base, role });
    expect(result.error?.issues.map(({ path }) => path[0])).toEqual([field]);
  });
});

it('новый пароль должен отличаться от старого', () => {
  const password = 'same-password';
  expect(
    changePasswordSchema.safeParse({ currentPassword: password, newPassword: password }).success,
  ).toBe(false);
});
