import { can, type Permission, type Role } from '@rcoi/contracts';
import type { Route } from 'next';
import { HOME_BY_ROLE, ROUTES } from '@/shared/config';

interface SidebarLink {
  href: Route;
  label: string;
  permission?: Permission;
}

const HOME_LABELS: Partial<Record<Role, string>> = {
  MINISTRY: 'Готовность',
  MUNICIPALITY: 'Школы района',
  SCHOOL: 'Участники',
};

const ADMIN_LINKS: SidebarLink[] = [
  { href: ROUTES.materials, label: 'Новости и документы', permission: 'materials.manage' },
  { href: ROUTES.ppe, label: 'Пункты проведения', permission: 'ppe.manage' },
  { href: ROUTES.users, label: 'Доступ к кабинетам', permission: 'users.manage' },
  { href: ROUTES.audit, label: 'Журнал действий', permission: 'audit.read' },
];

const COMMON_LINKS: SidebarLink[] = [
  { href: ROUTES.cabinetMap, label: 'Карта ППЭ' },
  { href: ROUTES.cabinetDocuments, label: 'Документы' },
];

export function getSidebarLinks(role: Role): SidebarLink[] {
  const homeLabel = HOME_LABELS[role];
  const home = homeLabel ? [{ href: HOME_BY_ROLE[role], label: homeLabel }] : [];
  const admin = ADMIN_LINKS.filter(({ permission }) => permission && can(role, permission));
  return [...home, ...admin, ...COMMON_LINKS];
}
