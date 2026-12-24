import { getDocuments } from '@/shared/server-api';
import { Page } from '@/shared/ui';
import { DocumentList } from '@/widgets/document-list';

export async function DocumentsPage() {
  const documents = await getDocuments();

  return (
    <Page>
      <h1>Документы</h1>
      <DocumentList documents={documents} />
    </Page>
  );
}
