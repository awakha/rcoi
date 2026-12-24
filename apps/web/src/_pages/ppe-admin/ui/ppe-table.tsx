import type { Ppe } from '@rcoi/contracts';
import { formatExams, formatSeats } from '@/entities/ppe';
import { Button, Table, TableCell, type TableColumn, TableHeadCell, TableRow } from '@/shared/ui';

const COLUMNS: TableColumn[] = [
  { title: 'Код', width: '8%' },
  { title: 'Адрес', width: '40%' },
  { title: 'Экзамены', width: '13%' },
  { title: 'Вместимость', width: '15%' },
  { title: 'ОВЗ', width: '10%' },
  { title: 'Действие', width: '14%', isAction: true },
];

interface PpeTableProps {
  ppe: readonly Ppe[];
  onEdit: (ppe: Ppe) => void;
}

export function PpeTable({ ppe, onEdit }: PpeTableProps) {
  return (
    <Table columns={COLUMNS}>
      {ppe.map((item) => (
        <TableRow key={item.id}>
          <TableHeadCell>{item.code}</TableHeadCell>
          <TableCell label="Адрес">
            <span>
              {item.address}
              <span className="block text-muted">{item.municipality.name}</span>
            </span>
          </TableCell>
          <TableCell label="Экзамены">{formatExams(item)}</TableCell>
          <TableCell label="Вместимость">{formatSeats(item)}</TableCell>
          <TableCell label="ОВЗ">{item.isAccessible ? 'Да' : 'Нет'}</TableCell>
          <TableCell className="md:text-right">
            <Button
              variant="soft"
              size="sm"
              aria-label={`Изменить: ППЭ ${item.code}`}
              onClick={() => onEdit(item)}
            >
              Изменить
            </Button>
          </TableCell>
        </TableRow>
      ))}
    </Table>
  );
}
