import type { Metadata } from 'next';
import { MaterialsPage } from '@/_pages/materials';
import { requireAccess } from '@/shared/server-api';

export const metadata: Metadata = { title: 'Новости и документы' };

export default async function Page() {
  await requireAccess('materials.manage');
  return <MaterialsPage />;
}
