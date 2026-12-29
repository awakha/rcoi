import type { Role } from './roles.js';

/**
 * Право отвечает на вопрос «что можно делать».
 * Чьи данные видны, решает территория пользователя: её проверяет сервер в каждом запросе.
 */
export const PERMISSIONS = [
  'participants.read',
  'participants.edit',
  'schools.read',
  'schools.submit',
  'schools.review',
  'readiness.read',
  'materials.manage',
  'ppe.manage',
  'users.manage',
  'audit.read',
] as const;
export type Permission = (typeof PERMISSIONS)[number];

const ROLE_PERMISSIONS: Record<Role, readonly Permission[]> = {
  SCHOOL: ['participants.read', 'participants.edit', 'schools.read', 'schools.submit'],
  MUNICIPALITY: ['participants.read', 'schools.read', 'schools.review', 'readiness.read'],
  MINISTRY: ['participants.read', 'schools.read', 'readiness.read'],
  OPERATOR: ['materials.manage', 'ppe.manage'],
  // Администратор управляет сайтом и доступом, но не видит данные участников
  ADMIN: ['materials.manage', 'ppe.manage', 'users.manage', 'audit.read'],
};

export function can(role: Role, permission: Permission): boolean {
  return ROLE_PERMISSIONS[role].includes(permission);
}
