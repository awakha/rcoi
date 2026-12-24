import { can, PERMISSIONS, type Permission } from './permissions.js';
import { ROLES, type Role } from './roles.js';

const expected: Record<Role, Permission[]> = {
  SCHOOL: ['participants.read', 'participants.edit', 'schools.read', 'schools.submit'],
  MUNICIPALITY: ['participants.read', 'schools.read', 'schools.review', 'readiness.read'],
  MINISTRY: ['participants.read', 'schools.read', 'readiness.read'],
  OPERATOR: ['materials.manage', 'ppe.manage'],
  ADMIN: ['materials.manage', 'ppe.manage', 'users.manage', 'audit.read'],
};

describe('матрица прав', () => {
  const cases = ROLES.flatMap((role) => PERMISSIONS.map((permission) => ({ role, permission })));

  it.each(cases)('$role и $permission', ({ role, permission }) => {
    expect(can(role, permission)).toBe(expected[role].includes(permission));
  });
});
