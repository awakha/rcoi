'use client';

import { useState } from 'react';
import { Button } from '@/shared/ui';
import { ParticipantDialog } from './participant-dialog';

export function AddParticipantButton({ schoolId }: { schoolId: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button variant="outline" size="sm" onClick={() => setIsOpen(true)}>
        Добавить участника
      </Button>
      <ParticipantDialog schoolId={schoolId} isOpen={isOpen} onOpenChange={setIsOpen} />
    </>
  );
}
