'use client';

import { canTransit, type School } from '@rcoi/contracts';
import { useState } from 'react';
import { useAcceptSchoolMutation, useReopenSchoolMutation } from '@/entities/school';
import { useAction } from '@/shared/lib';
import { Button } from '@/shared/ui';
import { ReturnDialog } from './return-dialog';

/** Принять, вернуть или снова взять на проверку. Доступные кнопки зависят от состояния */
export function ReviewActions({ school: { id, name, status } }: { school: School }) {
  const [isReturning, setIsReturning] = useState(false);
  const [accept, acceptState] = useAcceptSchoolMutation();
  const [reopen, reopenState] = useReopenSchoolMutation();
  const run = useAction();

  if (canTransit(status, 'accept')) {
    return (
      <>
        <Button
          size="sm"
          isLoading={acceptState.isLoading}
          aria-label={`Принять: ${name}`}
          onClick={() => run(() => accept(id).unwrap(), `Данные приняты: ${name}`)}
        >
          Принять
        </Button>
        <Button
          variant="outline"
          size="sm"
          aria-label={`Вернуть: ${name}`}
          onClick={() => setIsReturning(true)}
        >
          Вернуть
        </Button>
        <ReturnDialog
          schoolId={id}
          schoolName={name}
          isOpen={isReturning}
          onOpenChange={setIsReturning}
        />
      </>
    );
  }

  if (!canTransit(status, 'reopen')) return null;
  return (
    <Button
      variant="soft"
      size="sm"
      isLoading={reopenState.isLoading}
      aria-label={`На проверку: ${name}`}
      onClick={() => run(() => reopen(id).unwrap(), `Снова на проверке: ${name}`)}
    >
      На проверку
    </Button>
  );
}
