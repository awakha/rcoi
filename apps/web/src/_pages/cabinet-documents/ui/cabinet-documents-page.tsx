import { getDocuments } from '@/shared/server-api';
import { WorkspaceHeader } from '@/shared/ui';
import { DocumentList } from '@/widgets/document-list';

export async function CabinetDocumentsPage() {
  return (
    <>
      <WorkspaceHeader title="Документы" />
      <DocumentList documents={await getDocuments()} />
    </>
  );
}
