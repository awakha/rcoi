import type { Metadata } from 'next';
import { PpeAdminPage } from '@/_pages/ppe-admin';
import { requireAccess } from '@/shared/server-api';

export const metadata: Metadata = { title: 'Пункты проведения' };

export default async function Page() {
  await requireAccess('ppe.manage');
  return <PpeAdminPage />;
}
