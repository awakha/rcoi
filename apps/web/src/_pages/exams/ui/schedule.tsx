import { EXAM_SCHEDULE } from '@rcoi/contracts';
import { Note, Section, Tabs, TabsList, TabsPanel, TabsTrigger } from '@/shared/ui';
import { ScheduleTable } from './schedule-table';

const ANNOUNCEMENT = 'https://max.ru/rosobrnadzor/AaKEvuqFX_I';

export function Schedule() {
  return (
    <Section tone="tint" id="schedule">
      <Tabs defaultValue="EGE" className="grid gap-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
          <h2 id="schedule-title">Расписание, основной период</h2>
          <TabsList aria-labelledby="schedule-title">
            <TabsTrigger value="EGE">ЕГЭ, 11 класс</TabsTrigger>
            <TabsTrigger value="OGE">ОГЭ, 9 класс</TabsTrigger>
          </TabsList>
        </div>
        <TabsPanel value="EGE" className="grid gap-6">
          <ScheduleTable schedule={EXAM_SCHEDULE.EGE} />
          <Note>
            Даты утверждены{' '}
            <a href="https://www.garant.ru/hotlaw/federal/2346115/">
              приказом от 17.11.2026 № 786/2013
            </a>
            , <a href={ANNOUNCEMENT}>сообщение Рособрнадзора</a>. Длительность указана по проекту
            приказа, перед запуском сайта её нужно сверить с утверждённым текстом.
          </Note>
        </TabsPanel>
        <TabsPanel value="OGE" className="grid gap-6">
          <ScheduleTable schedule={EXAM_SCHEDULE.OGE} />
          <Note>
            Предметы по выбору: история, обществознание, физика и химия по 3 часа, биология,
            география и информатика по 2,5 часа, литература 3 ч 55 мин. Даты утверждены{' '}
            <a href="https://www.garant.ru/hotlaw/federal/2346121/">
              приказом от 17.11.2026 № 787/2014
            </a>
            , <a href={ANNOUNCEMENT}>сообщение Рособрнадзора</a>. Длительность указана по проекту
            приказа, перед запуском сайта её нужно сверить с утверждённым текстом.
          </Note>
        </TabsPanel>
      </Tabs>
    </Section>
  );
}
