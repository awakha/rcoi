'use client';

import { can } from '@rcoi/contracts';
import Link from 'next/link';
import { SchoolStatus, useGetSchoolQuery } from '@/entities/school';
import { useSession } from '@/entities/session';
import { ExportMenu } from '@/features/export-report';
import { ReviewActions } from '@/features/review-school';
import { ROUTES } from '@/shared/config';
import { QueryState, Stats, WorkspaceHeader } from '@/shared/ui';
import { ParticipantList } from '@/widgets/participant-list';

export function SchoolReviewPage({ id }: { id: number }) {
  const { role } = useSession();
  const query = useGetSchoolQuery(id);

  return (
    <QueryState query={query} rows={8}>
      {(school) => (
        <>
          <div className="grid gap-2">
            <Link
              href={
                can(role, 'schools.review')
                  ? ROUTES.municipality
                  : `${ROUTES.municipalities}/${school.municipality.id}`
              }
              className="justify-self-start text-link"
            >
              {school.municipality.name}
            </Link>
            <WorkspaceHeader
              title={school.name}
              text="Участники показаны по кодам, без ФИО."
              actions={<ExportMenu report="participants" filter={{ schoolId: id }} />}
            />
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <SchoolStatus status={school.status} />
            {can(role, 'schools.review') && <ReviewActions school={school} />}
            {school.status === 'RETURNED' && <p>{school.reviewComment}</p>}
          </div>
          <Stats
            items={[
              { value: school.participantsCount, label: 'участников' },
              {
                value: school.problemsCount,
                label: 'с ошибками',
                isAlert: school.problemsCount > 0,
              },
            ]}
          />
          <ParticipantList school={school} />
        </>
      )}
    </QueryState>
  );
}
