import type { Metadata } from 'next';
import { AuditPage } from '@/_pages/audit';
import { requireAccess } from '@/shared/server-api';

export const metadata: Metadata = { title: 'Журнал действий' };

export default async function Page() {
  await requireAccess('audit.read');
  return <AuditPage />;
}
