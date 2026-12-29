import type { Metadata } from 'next';
import { MunicipalityPage } from '@/_pages/municipality';
import { requireAccess } from '@/shared/server-api';

export const metadata: Metadata = { title: 'Школы района' };

export default async function Page() {
  await requireAccess('schools.review');
  return <MunicipalityPage />;
}
