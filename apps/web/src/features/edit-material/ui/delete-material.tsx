import type { ContentTag } from '@/shared/content';
import { useContentAction } from '@/shared/content';
import { ConfirmButton } from '@/shared/ui';

interface DeleteMaterialProps {
  tag: ContentTag;
  title: string;
  onDelete: () => Promise<unknown>;
  onDeleted: () => void;
}

export function DeleteMaterial({ tag, title, onDelete, onDeleted }: DeleteMaterialProps) {
  const run = useContentAction(tag);

  async function handleConfirm() {
    if (await run(onDelete, 'Удалено')) onDeleted();
  }

  return (
    <ConfirmButton
      variant="danger"
      title={title}
      description="Вернуть текст не получится. Чтобы только убрать его с сайта, снимите отметку «Показывать на сайте»."
      confirmLabel="Удалить"
      onConfirm={handleConfirm}
    >
      Удалить
    </ConfirmButton>
  );
}
