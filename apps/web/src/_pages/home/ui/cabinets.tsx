import Link from 'next/link';
import { ROUTES } from '@/shared/config';
import { Section } from '@/shared/ui';

const CABINETS = [
  {
    name: 'Министерство',
    text: 'Видит всю республику: готовность районов, ППЭ и сводные отчёты.',
  },
  {
    name: 'Муниципалитет',
    text: 'Проверяет данные своих школ и передаёт их в министерство.',
  },
  { name: 'Школа', text: 'Готовит сведения об участниках и отправляет на проверку.' },
];

export function Cabinets() {
  return (
    <Section tone="dark" aria-labelledby="cabinets-title">
      <h2 id="cabinets-title">Рабочие кабинеты</h2>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(16rem,1fr))] gap-4">
        {CABINETS.map(({ name, text }) => (
          <li key={name} className="reveal">
            <Link
              href={ROUTES.login}
              className="flex h-full flex-col gap-2 rounded-lg bg-surface p-6 text-ink shadow-md transition duration-260 ease-out hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="text-xl">{name}</h3>
              <p className="text-muted">{text}</p>
              <span className="mt-auto pt-3 font-semibold text-accent">Открыть кабинет</span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
