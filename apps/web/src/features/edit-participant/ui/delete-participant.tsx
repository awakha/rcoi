import type { Participant } from '@rcoi/contracts';
import { useDeleteParticipantMutation } from '@/entities/participant';
import { useAction } from '@/shared/lib';
import { ConfirmButton } from '@/shared/ui';

interface DeleteParticipantProps {
  participant: Participant;
  onDeleted: () => void;
}

export function DeleteParticipant({
  participant: { id, code },
  onDeleted,
}: DeleteParticipantProps) {
  const [remove] = useDeleteParticipantMutation();
  const run = useAction();

  async function handleConfirm() {
    if (await run(() => remove(id).unwrap(), `Участник ${code} удалён`)) onDeleted();
  }

  return (
    <ConfirmButton
      variant="danger"
      title={`Удалить участника ${code}?`}
      description="Восстановить запись не получится, её нужно будет добавить заново."
      confirmLabel="Удалить"
      onConfirm={handleConfirm}
    >
      Удалить
    </ConfirmButton>
  );
}
