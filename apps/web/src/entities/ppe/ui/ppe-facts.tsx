import type { Ppe } from '@rcoi/contracts';
import { formatExams, formatSeats } from '../lib/format';

export function PpeFacts({ ppe }: { ppe: Ppe }) {
  const facts = [
    ['Экзамен', formatExams(ppe)],
    ['Вместимость', formatSeats(ppe)],
    ['Участникам с ОВЗ', ppe.isAccessible ? 'Есть условия' : 'Условий нет'],
    ['Вход', 'с 9:00, начало экзамена в 10:00'],
  ];

  return (
    <dl className="border-t border-line">
      {facts.map(([name, value]) => (
        <div
          key={name}
          className="grid gap-x-4 gap-y-1 border-b border-line py-3 sm:grid-cols-[11rem_minmax(0,1fr)]"
        >
          <dt className="text-muted">{name}</dt>
          <dd className="font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
