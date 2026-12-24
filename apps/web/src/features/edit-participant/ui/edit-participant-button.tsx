'use client';

import type { Participant } from '@rcoi/contracts';
import { useState } from 'react';
import { Button } from '@/shared/ui';
import { ParticipantDialog } from './participant-dialog';

interface EditParticipantButtonProps {
  schoolId: number;
  participant: Participant;
}

export function EditParticipantButton({ schoolId, participant }: EditParticipantButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const label = participant.problems.length ? 'Исправить' : 'Изменить';

  return (
    <>
      <Button
        variant={participant.problems.length ? 'outline' : 'soft'}
        size="sm"
        aria-label={`${label}: ${participant.code}`}
        onClick={() => setIsOpen(true)}
      >
        {label}
      </Button>
      <ParticipantDialog
        schoolId={schoolId}
        participant={participant}
        isOpen={isOpen}
        onOpenChange={setIsOpen}
      />
    </>
  );
}
