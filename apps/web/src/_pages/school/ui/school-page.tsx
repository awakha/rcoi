'use client';

import { canTransit, SUBMISSION_DEADLINE } from '@rcoi/contracts';
import { useGetSchoolQuery } from '@/entities/school';
import { useSession } from '@/entities/session';
import { ExportMenu } from '@/features/export-report';
import { SubmitSchool } from '@/features/submit-school';
import { EmptyState, QueryState, WorkspaceHeader } from '@/shared/ui';
import { ParticipantList } from '@/widgets/participant-list';
import { getSchoolTitle } from '../lib/get-title';
import { ReturnNotice } from './return-notice';
import { SubmissionSteps } from './submission-steps';

export function SchoolPage() {
  const { school } = useSession();
  if (!school)
    return <EmptyState>К вашей записи не привязана школа. Обратитесь в РЦОИ.</EmptyState>;
  return <OwnSchool id={school.id} />;
}

function OwnSchool({ id }: { id: number }) {
  return (
    <QueryState query={useGetSchoolQuery(id)} rows={8}>
      {(school) => (
        <>
          <WorkspaceHeader
            title={getSchoolTitle(school)}
            text={`Отправьте данные муниципалитету до ${SUBMISSION_DEADLINE}. Участники показаны по кодам, без ФИО.`}
            actions={<ExportMenu report="participants" filter={{ schoolId: id }} />}
          />
          <ReturnNotice school={school} />
          <SubmissionSteps school={school} />
          <ParticipantList school={school} />
          {canTransit(school.status, 'submit') && <SubmitSchool school={school} />}
        </>
      )}
    </QueryState>
  );
}
