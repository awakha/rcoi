'use client';

import type { NewsMaterial } from '@rcoi/contracts';
import { Dialog, type DialogState } from '@/shared/ui';
import { NewsForm } from './news-form';

export function NewsDialog({ news, ...dialog }: DialogState & { news?: NewsMaterial }) {
  return (
    <Dialog
      {...dialog}
      caption="Новость"
      title={news ? 'Изменить новость' : 'Добавить новость'}
      className="max-w-200"
    >
      <NewsForm news={news} onSaved={() => dialog.onOpenChange(false)} />
    </Dialog>
  );
}
