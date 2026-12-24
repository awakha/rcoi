import type { Metadata } from 'next';
import { SchoolReviewPage } from '@/_pages/school-review';
import { requireAccess } from '@/shared/server-api';

export const metadata: Metadata = { title: 'Школа' };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  await requireAccess('schools.read');
  return <SchoolReviewPage id={Number((await params).id)} />;
}
