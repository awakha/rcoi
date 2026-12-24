import { formatNumber, type MunicipalityReadiness } from '@rcoi/contracts';
import Link from 'next/link';
import { useState } from 'react';
import { ROUTES } from '@/shared/config';
import {
  EmptyState,
  FilterGroup,
  Panel,
  ProgressBar,
  Table,
  TableCell,
  type TableColumn,
  TableHeadCell,
  TableRow,
} from '@/shared/ui';

const COLUMNS: TableColumn[] = [
  { title: 'Муниципалитет', width: '30%' },
  { title: 'Участники', width: '14%' },
  { title: 'ППЭ', width: '10%' },
  { title: 'Данные проверены', width: '34%' },
  { title: 'Действие', width: '12%', isAction: true },
];
const FILTERS = [
  { value: 'all', label: 'Все' },
  { value: 'lagging', label: 'Отстают' },
] as const;
type Filter = (typeof FILTERS)[number]['value'];

interface AreasTableProps {
  municipalities: readonly MunicipalityReadiness[];
}

export function AreasTable({ municipalities }: AreasTableProps) {
  const [filter, setFilter] = useState<Filter>('all');
  const visible = municipalities.filter(({ isLagging }) => filter === 'all' || isLagging);

  return (
    <Panel
      title="Готовность муниципалитетов"
      actions={
        <FilterGroup label="Показать" options={FILTERS} value={filter} onChange={setFilter} />
      }
    >
      {visible.length ? (
        <Table columns={COLUMNS}>
          {visible.map((area) => (
            <AreaRow key={area.id} area={area} />
          ))}
        </Table>
      ) : (
        <EmptyState>Отстающих районов нет.</EmptyState>
      )}
    </Panel>
  );
}

function AreaRow({ area }: { area: MunicipalityReadiness }) {
  const { id, name, participants, ppe, percent, isLagging } = area;

  return (
    <TableRow>
      <TableHeadCell>{name}</TableHeadCell>
      <TableCell label="Участники">{formatNumber(participants)}</TableCell>
      <TableCell label="ППЭ">{ppe}</TableCell>
      <TableCell label="Проверено">
        <ProgressBar percent={percent} isAlert={isLagging} />
      </TableCell>
      <TableCell>
        <Link
          href={`${ROUTES.municipalities}/${id}`}
          aria-label={`Открыть: ${name}`}
          className="inline-block py-2 text-link"
        >
          Открыть
        </Link>
      </TableCell>
    </TableRow>
  );
}
