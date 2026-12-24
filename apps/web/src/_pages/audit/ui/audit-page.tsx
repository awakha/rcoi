'use client';

import { useState } from 'react';
import { useGetAuditQuery } from '@/entities/audit';
import { ExportMenu } from '@/features/export-report';
import { formatDateTime } from '@/shared/lib';
import { EmptyState, Pagination, QueryState, WorkspaceHeader } from '@/shared/ui';

export function AuditPage() {
  const [page, setPage] = useState(1);
  const query = useGetAuditQuery(page);

  return (
    <>
      <WorkspaceHeader
        title="Журнал действий"
        text="Кто и что изменил. Записи нельзя исправить или удалить."
        actions={<ExportMenu report="audit" />}
      />
      <QueryState query={query}>
        {({ items, total, pageSize }) => (
          <>
            {items.length ? (
              <ul className="border-t border-line">
                {items.map(({ id, createdAt, actor, message }) => (
                  <li
                    key={id}
                    className="grid gap-x-6 gap-y-1 border-b border-line py-3 md:grid-cols-[10rem_minmax(0,1fr)]"
                  >
                    <time dateTime={createdAt} className="text-muted">
                      {formatDateTime(createdAt)}
                    </time>
                    <span>
                      <strong className="font-semibold">{actor}.</strong> {message}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState>Действий пока нет.</EmptyState>
            )}
            <Pagination page={page} total={total} pageSize={pageSize} onChange={setPage} />
          </>
        )}
      </QueryState>
    </>
  );
}
