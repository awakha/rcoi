'use client';

import { countOf, plural, type Readiness, SUBMISSION_DEADLINE } from '@rcoi/contracts';
import { useGetReadinessQuery } from '@/entities/school';
import { ExportMenu } from '@/features/export-report';
import { QueryState, Stats, WorkspaceHeader } from '@/shared/ui';
import { AreasTable } from './areas-table';
import { Overview } from './overview';

export function MinistryPage() {
  return (
    <QueryState query={useGetReadinessQuery()} rows={10}>
      {(readiness) => <ReadinessView readiness={readiness} />}
    </QueryState>
  );
}

function ReadinessView({ readiness }: { readiness: Readiness }) {
  const { participants, verified, percent, ppe, municipalities } = readiness;
  const lagging = municipalities.filter(({ isLagging }) => isLagging);

  return (
    <>
      <WorkspaceHeader
        title={getTitle(lagging.length, municipalities.length)}
        text={`Данные участников нужно проверить до ${SUBMISSION_DEADLINE}. Отстают районы, где проверено меньше 80%.`}
        actions={<ExportMenu report="readiness" />}
      />
      <Stats
        items={[
          { value: participants, label: 'участников ГИА' },
          { value: `${percent}%`, label: 'данных проверено' },
          {
            value: ppe,
            label: `${plural(ppe, ['пункт', 'пункта', 'пунктов'])} проведения`,
          },
          {
            value: participants - verified,
            label: 'записей ещё не проверено',
            isAlert: participants > verified,
          },
        ]}
      />
      <Overview municipalities={municipalities} lagging={lagging} />
      <AreasTable municipalities={municipalities} />
    </>
  );
}

function getTitle(lagging: number, total: number): string {
  if (!lagging) return 'Все районы проверяют данные вовремя';
  const areas = countOf(lagging, ['район', 'района', 'районов']);
  return `${areas} из ${total} ${plural(lagging, ['отстаёт', 'отстают', 'отстают'])} с проверкой данных`;
}
