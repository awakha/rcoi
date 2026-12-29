import { cn } from '@/shared/lib';
import { Note, Section, Table, TableCell, TableHeadCell, TableRow } from '@/shared/ui';

const ALLOWED = [
  'паспорт',
  'гелевую или капиллярную ручку с чёрными чернилами',
  'лекарства, воду и лёгкий перекус, если нужны',
  'разрешённые предметы из таблицы ниже',
];
const FORBIDDEN = [
  'телефон, умные часы, наушники и любую электронику',
  'шпаргалки и справочные материалы',
  'разговаривать, меняться местами и предметами',
  'фотографировать и выносить задания и черновики',
];

const COLUMNS = [
  { title: 'Предмет', width: '26%' },
  { title: 'ЕГЭ', width: '34%' },
  { title: 'ОГЭ', width: '40%' },
];
const TOOLS = [
  ['Математика', 'линейка', 'линейка'],
  ['Физика', 'линейка, калькулятор', 'линейка, калькулятор'],
  ['Химия', 'калькулятор', 'линейка, калькулятор'],
  ['Биология', 'калькулятор', 'линейка, калькулятор'],
  ['География', 'калькулятор', 'линейка, калькулятор, атласы для 7–9 классов'],
  ['Литература', 'орфографический словарь', 'орфографический словарь, тексты произведений'],
  ['Русский язык', 'ничего дополнительно', 'орфографический словарь'],
];

export function Rules() {
  return (
    <Section id="rules" className="pt-0">
      <h2>Что взять и что оставить дома</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <RuleCard title="Возьмите" items={ALLOWED} />
        <RuleCard title="Нельзя, за это удаляют" items={FORBIDDEN} isForbidden />
      </div>
      <Table columns={COLUMNS} caption="Что ещё разрешено по предметам">
        {TOOLS.map(([subject, ege, oge]) => (
          <TableRow key={subject}>
            <TableHeadCell>{subject}</TableHeadCell>
            <TableCell label="ЕГЭ">{ege}</TableCell>
            <TableCell label="ОГЭ">{oge}</TableCell>
          </TableRow>
        ))}
      </Table>
      <Note>
        Линейка без справочных надписей, калькулятор непрограммируемый и без связи. Перечень взят из
        проектов приказов, перед запуском сайта его нужно сверить с утверждённым текстом. По
        остальным предметам всё нужное есть в пункте.
      </Note>
    </Section>
  );
}

interface RuleCardProps {
  title: string;
  items: string[];
  isForbidden?: boolean;
}

function RuleCard({ title, items, isForbidden }: RuleCardProps) {
  return (
    <div className={cn('rounded-lg p-6 shadow-sm', isForbidden ? 'bg-alert-tint' : 'bg-tint')}>
      <h3 className={cn('mb-3 text-xl', isForbidden && 'text-alert')}>{title}</h3>
      <ul
        className={cn(
          'grid list-disc gap-2 pl-5',
          isForbidden ? 'marker:text-alert' : 'marker:text-accent',
        )}
      >
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
