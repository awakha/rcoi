import type { Metadata } from 'next';
import { MunicipalityPage } from '@/_pages/municipality';
import { requireAccess } from '@/shared/server-api';

export const metadata: Metadata = { title: 'Район' };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  await requireAccess('readiness.read');
  return <MunicipalityPage municipalityId={Number((await params).id)} />;
}
