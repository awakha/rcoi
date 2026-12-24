import { EXAM_YEAR, getUpcomingDates } from '@rcoi/contracts';
import Link from 'next/link';
import { cn, getToday } from '@/shared/lib';
import { ROUTES } from '@/shared/config';
import { Section } from '@/shared/ui';

export function NearestDates() {
  const dates = getUpcomingDates(getToday());
  if (!dates.length) return null;

  return (
    <Section aria-labelledby="dates-title">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 id="dates-title">Ближайшие даты</h2>
        <Link href={`${ROUTES.exams}#schedule`} className="font-semibold text-link">
          Всё расписание {EXAM_YEAR} года
        </Link>
      </div>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(15rem,1fr))] gap-8">
        {dates.map(({ date, label, weekday, text }, index) => (
          <li
            key={date}
            className={cn('reveal border-t-3 pt-4', index ? 'border-ink' : 'border-alert')}
          >
            <time dateTime={date} className="block text-3xl font-semibold tracking-tight">
              {label}
            </time>
            <span className="text-muted">{weekday}</span>
            <p className="mt-2 text-lg">{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
