import type { Ppe } from '@rcoi/contracts';
import { useDeletePpeMutation } from '@/entities/ppe';
import { useContentAction } from '@/shared/content';
import { ConfirmButton } from '@/shared/ui';

interface DeletePpeProps {
  ppe: Ppe;
  onDeleted: () => void;
}

export function DeletePpe({ ppe: { id, code }, onDeleted }: DeletePpeProps) {
  const [deletePpe] = useDeletePpeMutation();
  const run = useContentAction('ppe');

  async function handleConfirm() {
    if (await run(() => deletePpe(id).unwrap(), `ППЭ ${code} удалён`)) onDeleted();
  }

  return (
    <ConfirmButton
      variant="danger"
      title={`Удалить ППЭ ${code}?`}
      description="Пункт исчезнет с карты на сайте и в кабинетах."
      confirmLabel="Удалить"
      onConfirm={handleConfirm}
    >
      Удалить
    </ConfirmButton>
  );
}
