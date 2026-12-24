import type { Material } from '@/entities/material';
import { PublicationSwitch } from '@/features/edit-material';
import { formatDay } from '@/shared/lib';
import { Button, Table, TableCell, type TableColumn, TableHeadCell, TableRow } from '@/shared/ui';

const COLUMNS: TableColumn[] = [
  { title: 'Название', width: '42%' },
  { title: 'Тип', width: '12%' },
  { title: 'Изменено', width: '14%' },
  { title: 'Статус', width: '18%' },
  { title: 'Действие', width: '14%', isAction: true },
];
const KIND_LABELS = { news: 'Новость', document: 'Документ' };

interface MaterialsTableProps {
  materials: readonly Material[];
  onEdit: (material: Pick<Material, 'kind' | 'id'>) => void;
}

export function MaterialsTable({ materials, onEdit }: MaterialsTableProps) {
  return (
    <Table columns={COLUMNS}>
      {materials.map((material) => (
        <TableRow key={`${material.kind}-${material.id}`}>
          <TableHeadCell>{material.title}</TableHeadCell>
          <TableCell label="Тип">{KIND_LABELS[material.kind]}</TableCell>
          <TableCell label="Изменено">{formatDay(material.updatedAt)}</TableCell>
          <TableCell label="Статус">
            <PublicationSwitch material={material} />
          </TableCell>
          <TableCell className="md:text-right">
            <Button
              variant="soft"
              size="sm"
              aria-label={`Изменить: ${material.title}`}
              onClick={() => onEdit(material)}
            >
              Изменить
            </Button>
          </TableCell>
        </TableRow>
      ))}
    </Table>
  );
}
