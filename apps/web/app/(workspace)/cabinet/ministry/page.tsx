import type { Metadata } from 'next';
import { MinistryPage } from '@/_pages/ministry';
import { requireAccess } from '@/shared/server-api';

export const metadata: Metadata = { title: 'Готовность районов' };

export default async function Page() {
  await requireAccess('readiness.read');
  return <MinistryPage />;
}
