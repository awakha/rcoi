'use client';

import type { Participant } from '@rcoi/contracts';
import { Dialog, type DialogState } from '@/shared/ui';
import { ParticipantForm } from './participant-form';

interface ParticipantDialogProps extends DialogState {
  schoolId: number;
  /** Без участника форма создаёт нового */
  participant?: Participant;
}

export function ParticipantDialog({ schoolId, participant, ...dialog }: ParticipantDialogProps) {
  return (
    <Dialog
      {...dialog}
      caption="Участник ГИА-11"
      title={participant?.code ?? 'Новый участник'}
      description="ФИО не вводите: участник известен системе только по коду."
    >
      <ParticipantForm
        schoolId={schoolId}
        participant={participant}
        onSaved={() => dialog.onOpenChange(false)}
      />
    </Dialog>
  );
}
