import type { Metadata } from 'next';
import { SchoolPage } from '@/_pages/school';
import { requireAccess } from '@/shared/server-api';

export const metadata: Metadata = { title: 'Участники' };

export default async function Page() {
  await requireAccess('schools.submit');
  return <SchoolPage />;
}
