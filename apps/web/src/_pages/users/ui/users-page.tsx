'use client';

import { useDeferredValue, useState } from 'react';
import { useGetUsersQuery } from '@/entities/user';
import { CreateUserButton } from '@/features/manage-user';
import { EmptyState, Pagination, QueryState, TextField, WorkspaceHeader } from '@/shared/ui';
import { UsersTable } from './users-table';

export function UsersPage() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const query = useGetUsersQuery({ search: useDeferredValue(search), page });

  function changeSearch(value: string) {
    setSearch(value);
    setPage(1);
  }

  return (
    <>
      <WorkspaceHeader
        title="Доступ к кабинетам"
        text="Каждый видит только свою территорию. Если закрыть вход, человек сразу выйдет на всех устройствах."
        actions={<CreateUserButton />}
      />
      <TextField
        label="Организация или логин"
        type="search"
        value={search}
        onChange={({ target }) => changeSearch(target.value)}
        className="max-w-105"
      />
      <QueryState query={query}>
        {({ items, total, pageSize }) => (
          <>
            {items.length ? (
              <UsersTable users={items} />
            ) : (
              <EmptyState>Никого не нашли.</EmptyState>
            )}
            <Pagination page={page} total={total} pageSize={pageSize} onChange={setPage} />
          </>
        )}
      </QueryState>
    </>
  );
}
