import { ROLE_LABELS, type UserAccount } from '@rcoi/contracts';
import { useSession } from '@/entities/session';
import { ResetPasswordButton, UserAccessSwitch } from '@/features/manage-user';
import { formatDateTime } from '@/shared/lib';
import { Table, TableCell, type TableColumn, TableHeadCell, TableRow } from '@/shared/ui';
import { getScope } from '../lib/get-scope';

const COLUMNS: TableColumn[] = [
  { title: 'Организация', width: '26%' },
  { title: 'Роль', width: '14%' },
  { title: 'Что видит', width: '18%' },
  { title: 'Последний вход', width: '14%' },
  { title: 'Вход', width: '13%' },
  { title: 'Действие', width: '15%', isAction: true },
];

export function UsersTable({ users }: { users: readonly UserAccount[] }) {
  const me = useSession();

  return (
    <Table columns={COLUMNS}>
      {users.map((user) => (
        <TableRow key={user.id}>
          <TableHeadCell>
            {user.name}
            <span className="block text-base font-normal text-muted">{user.login}</span>
          </TableHeadCell>
          <TableCell label="Роль">{ROLE_LABELS[user.role]}</TableCell>
          <TableCell label="Что видит">{getScope(user)}</TableCell>
          <TableCell label="Последний вход">
            {user.lastLoginAt ? formatDateTime(user.lastLoginAt) : 'не входил'}
          </TableCell>
          <TableCell label="Вход">
            <UserAccessSwitch user={user} isDisabled={user.id === me.id} />
          </TableCell>
          <TableCell className="md:text-right">
            {user.id !== me.id && <ResetPasswordButton user={user} />}
          </TableCell>
        </TableRow>
      ))}
    </Table>
  );
}
