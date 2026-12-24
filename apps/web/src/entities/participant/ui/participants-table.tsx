import { type Participant, PARTICIPANT_PROBLEM_LABELS, SUBJECT_LABELS } from '@rcoi/contracts';
import type { ReactNode } from 'react';
import { Table, TableCell, type TableColumn, TableHeadCell, TableRow } from '@/shared/ui';

const COLUMNS: TableColumn[] = [
  { title: 'Код участника', width: '18%' },
  { title: 'Класс', width: '10%' },
  { title: 'Предметы', width: '38%' },
  { title: 'Проверка', width: '34%' },
];

interface ParticipantsTableProps {
  participants: readonly Participant[];
  /** Кнопки справа от результата проверки. Муниципалитет и министерство только смотрят */
  renderActions?: (participant: Participant) => ReactNode;
}

export function ParticipantsTable({ participants, renderActions }: ParticipantsTableProps) {
  return (
    <Table columns={COLUMNS}>
      {participants.map((participant) => (
        <TableRow key={participant.id}>
          <TableHeadCell>{participant.code}</TableHeadCell>
          <TableCell label="Класс">{participant.className}</TableCell>
          <TableCell label="Предметы">
            {participant.subjects.map((subject) => SUBJECT_LABELS[subject]).join('; ') ||
              'Не выбраны'}
          </TableCell>
          <TableCell label="Проверка">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Problems participant={participant} />
              {renderActions?.(participant)}
            </div>
          </TableCell>
        </TableRow>
      ))}
    </Table>
  );
}

function Problems({ participant: { problems } }: { participant: Participant }) {
  if (!problems.length) return <span>Всё заполнено</span>;

  return (
    <ul className="font-semibold text-alert">
      {problems.map((problem) => (
        <li key={problem}>{PARTICIPANT_PROBLEM_LABELS[problem]}</li>
      ))}
    </ul>
  );
}
