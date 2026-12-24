'use client';

import type { DocumentMaterial } from '@rcoi/contracts';
import { Dialog, type DialogState } from '@/shared/ui';
import { DocumentFiles } from './document-files';
import { DocumentForm } from './document-form';

export function DocumentDialog({
  document,
  ...dialog
}: DialogState & { document?: DocumentMaterial }) {
  return (
    <Dialog
      {...dialog}
      caption="Документ"
      title={document ? 'Изменить документ' : 'Новый документ'}
      className="max-w-200"
    >
      <DocumentForm document={document} onSaved={() => dialog.onOpenChange(false)} />
      {document && <DocumentFiles document={document} />}
    </Dialog>
  );
}
