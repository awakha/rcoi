import type { Metadata } from 'next';
import { UsersPage } from '@/_pages/users';
import { requireAccess } from '@/shared/server-api';

export const metadata: Metadata = { title: 'Доступ к кабинетам' };

export default async function Page() {
  await requireAccess('users.manage');
  return <UsersPage />;
}
