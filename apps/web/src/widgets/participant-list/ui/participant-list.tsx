'use client';

import { can, isEditable, type SchoolDetails } from '@rcoi/contracts';
import { useState } from 'react';
import { ParticipantsTable, useGetParticipantsQuery } from '@/entities/participant';
import { useSession } from '@/entities/session';
import { AddParticipantButton, EditParticipantButton } from '@/features/edit-participant';
import { EmptyState, FilterGroup, Pagination, Panel, QueryState } from '@/shared/ui';

const FILTERS = [
  { value: 'all', label: 'Все' },
  { value: 'problems', label: 'С ошибками' },
] as const;
type Filter = (typeof FILTERS)[number]['value'];

export function ParticipantList({ school }: { school: SchoolDetails }) {
  const { role } = useSession();
  const [filter, setFilter] = useState<Filter>('all');
  const [page, setPage] = useState(1);
  const query = useGetParticipantsQuery({ schoolId: school.id, filter, page });
  const canEdit = can(role, 'participants.edit') && isEditable(school.status);

  function changeFilter(next: Filter) {
    setFilter(next);
    setPage(1);
  }

  return (
    <Panel
      title="Участники ГИА-11"
      actions={
        <div className="flex flex-wrap gap-3">
          <FilterGroup label="Показать" options={FILTERS} value={filter} onChange={changeFilter} />
          {canEdit && <AddParticipantButton schoolId={school.id} />}
        </div>
      }
    >
      <QueryState query={query}>
        {({ items, total, pageSize }) => (
          <>
            {items.length ? (
              <ParticipantsTable
                participants={items}
                renderActions={
                  canEdit
                    ? (participant) => (
                        <EditParticipantButton schoolId={school.id} participant={participant} />
                      )
                    : undefined
                }
              />
            ) : (
              <EmptyState>
                {filter === 'problems' ? 'Участников с ошибками нет.' : 'Участников пока нет.'}
              </EmptyState>
            )}
            <Pagination page={page} total={total} pageSize={pageSize} onChange={setPage} />
          </>
        )}
      </QueryState>
    </Panel>
  );
}
