import 'server-only';
import { can, type Permission } from '@rcoi/contracts';
import { redirect } from 'next/navigation';
import { HOME_BY_ROLE, ROUTES } from '../config';
import { getSession } from './session';

/**
 * Отправляет человека в его кабинет, если страница не для его роли.
 * Данные защищает сервер API: эта проверка нужна для удобства, а не вместо него.
 */
export async function requireAccess(permission: Permission): Promise<void> {
  const user = await getSession();
  if (!user) redirect(ROUTES.login);
  if (!can(user.role, permission)) redirect(HOME_BY_ROLE[user.role]);
}
