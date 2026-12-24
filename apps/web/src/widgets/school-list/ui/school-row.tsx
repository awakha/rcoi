import { countOf, type School } from '@rcoi/contracts';
import Link from 'next/link';
import { SchoolStatus } from '@/entities/school';
import { ReviewActions } from '@/features/review-school';
import { ROUTES } from '@/shared/config';

interface SchoolRowProps {
  school: School;
  canReview: boolean;
}

export function SchoolRow({ school, canReview }: SchoolRowProps) {
  const { id, name, participantsCount, status, reviewComment } = school;

  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-3 border-b border-line py-4 md:grid-cols-[minmax(0,1fr)_8.5rem_14.5rem]">
      <div>
        <h3 className="text-lg leading-snug tracking-normal">
          <Link href={`${ROUTES.schools}/${id}`} className="hover:text-accent hover:underline">
            {name}
          </Link>
        </h3>
        <p className="text-muted">
          {countOf(participantsCount, ['участник', 'участника', 'участников'])}
        </p>
        {status === 'RETURNED' && reviewComment && <p className="mt-1">{reviewComment}</p>}
      </div>
      <SchoolStatus status={status} />
      {canReview && (
        <div className="flex gap-2 empty:hidden max-md:col-span-full md:justify-end">
          <ReviewActions school={school} />
        </div>
      )}
    </li>
  );
}
