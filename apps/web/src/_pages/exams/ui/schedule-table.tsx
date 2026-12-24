import type { ExamSchedule } from '@rcoi/contracts';

export function ScheduleTable({ schedule: { days, periods } }: { schedule: ExamSchedule }) {
  return (
    <>
      <ol className="border-t-[1.5px] border-ink">
        {days.map(({ date, label, weekday, subjects }) => (
          <li
            key={date}
            className="grid gap-x-8 gap-y-2 border-b border-line-strong py-4 sm:grid-cols-[10rem_minmax(0,1fr)] md:grid-cols-[14rem_minmax(0,1fr)]"
          >
            <div>
              <time
                dateTime={date}
                className="block text-xl leading-snug font-semibold tracking-tight"
              >
                {label}
              </time>
              <span className="text-muted">{weekday}</span>
            </div>
            <ul className="self-center">
              {subjects.map(({ name, duration }) => (
                <li key={name} className="flex items-baseline justify-between gap-4 py-1 text-lg">
                  {name}
                  <span className="shrink-0 text-base text-muted max-sm:max-w-32 max-sm:text-right">
                    {duration}
                  </span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <dl className="grid grid-cols-[repeat(auto-fit,minmax(13rem,1fr))] gap-x-8 gap-y-4">
        {periods.map(({ name, dates }) => (
          <div key={name}>
            <dt className="text-muted">{name}</dt>
            <dd className="font-semibold">{dates}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
