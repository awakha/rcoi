'use client';

import { can, plural, countOf, type School } from '@rcoi/contracts';
import { useGetSchoolsQuery } from '@/entities/school';
import { useSession } from '@/entities/session';
import { ExportMenu } from '@/features/export-report';
import { QueryState, WorkspaceHeader } from '@/shared/ui';
import { SchoolList } from '@/widgets/school-list';

/** Свой район для муниципалитета. Министерство открывает любой район по номеру */
export function MunicipalityPage({ municipalityId }: { municipalityId?: number }) {
  const { role } = useSession();
  const query = useGetSchoolsQuery({ municipalityId });

  return (
    <QueryState query={query} rows={8}>
      {(schools) => (
        <>
          <WorkspaceHeader
            title={can(role, 'schools.review') ? getReviewTitle(schools) : getAreaName(schools)}
            text={
              can(role, 'schools.review')
                ? 'Проверьте сведения и примите их или верните школе. Принятые данные сразу видит министерство.'
                : 'Данные проверяет муниципалитет. Здесь видно, на каком шаге каждая школа.'
            }
            actions={<ExportMenu report="schools" filter={{ municipalityId }} />}
          />
          <SchoolList schools={schools} />
        </>
      )}
    </QueryState>
  );
}

const getAreaName = (schools: readonly School[]) =>
  schools[0]?.municipality.name ?? 'В районе нет школ';

function getReviewTitle(schools: readonly School[]): string {
  const waiting = schools.filter(({ status }) => status === 'WAITING').length;
  if (!waiting) return 'Новых данных на проверку нет';
  const verb = plural(waiting, ['ждёт', 'ждут', 'ждут']);
  return `${countOf(waiting, ['школа', 'школы', 'школ'])} ${verb} проверки`;
}
