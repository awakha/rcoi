'use client';

import type { SchoolDetails } from '@rcoi/contracts';
import { useSubmitSchoolMutation } from '@/entities/school';
import { useAction } from '@/shared/lib';
import { Button } from '@/shared/ui';

export function SubmitSchool({ school }: { school: SchoolDetails }) {
  const [submit, { isLoading }] = useSubmitSchoolMutation();
  const run = useAction();
  const isReady = school.problemsCount === 0 && school.participantsCount > 0;

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
      <Button
        disabled={!isReady}
        isLoading={isLoading}
        onClick={() => run(() => submit(school.id).unwrap(), 'Данные отправлены на проверку')}
      >
        Отправить на проверку
      </Button>
      <p role="status" className="text-muted">
        {isReady ? 'Ошибок нет.' : 'Кнопка станет активной, когда ошибок не останется.'}
      </p>
    </div>
  );
}
