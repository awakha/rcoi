'use client';

import {
  can,
  countOf,
  type School,
  SCHOOL_STATUS_LABELS,
  type SchoolStatus as Status,
} from '@rcoi/contracts';
import { useState } from 'react';
import { useSession } from '@/entities/session';
import { EmptyState, FilterGroup, Panel, Stats } from '@/shared/ui';
import { SchoolRow } from './school-row';

/** Черновики не считаем: проверять в них ещё нечего */
const REVIEW_STATUSES = ['WAITING', 'ACCEPTED', 'RETURNED'] as const satisfies Status[];
type Filter = 'ALL' | (typeof REVIEW_STATUSES)[number];

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'ALL', label: 'Все' },
  ...REVIEW_STATUSES.map((value) => ({ value, label: SCHOOL_STATUS_LABELS[value] })),
];
const STAT_LABELS = { WAITING: 'ждут проверки', ACCEPTED: 'приняты', RETURNED: 'возвращены' };

export function SchoolList({ schools }: { schools: readonly School[] }) {
  const { role } = useSession();
  const [filter, setFilter] = useState<Filter>('ALL');
  const visible = schools.filter(({ status }) => filter === 'ALL' || status === filter);
  const count = (status: Status) => schools.filter((school) => school.status === status).length;

  return (
    <>
      <Stats
        items={REVIEW_STATUSES.map((status) => ({
          value: count(status),
          label: STAT_LABELS[status],
        }))}
      />
      <Panel
        title={countOf(schools.length, ['школа', 'школы', 'школ'])}
        actions={
          <FilterGroup label="Показать" options={FILTERS} value={filter} onChange={setFilter} />
        }
      >
        {visible.length ? (
          <ul className="border-t border-line">
            {visible.map((school) => (
              <SchoolRow key={school.id} school={school} canReview={can(role, 'schools.review')} />
            ))}
          </ul>
        ) : (
          <EmptyState>Школ с таким состоянием нет.</EmptyState>
        )}
      </Panel>
    </>
  );
}
