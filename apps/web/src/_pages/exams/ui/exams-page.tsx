import { EXAM_YEAR } from '@rcoi/contracts';
import Link from 'next/link';
import { ROUTES } from '@/shared/config';
import { ButtonLink, Callout, Lead, Page } from '@/shared/ui';
import { ANCHORS } from '../config/anchors';
import { ApplyAndResults } from './apply-and-results';
import { ExamDay } from './exam-day';
import { Rules } from './rules';
import { Schedule } from './schedule';

export function ExamsPage() {
  return (
    <>
      <Page className="pb-8">
        <h1>Экзамены {EXAM_YEAR} года</h1>
        <Lead>
          Все экзамены начинаются в 10:00, вход в пункт с 9:00. С собой нужны паспорт и чёрная
          гелевая ручка.
        </Lead>
        <nav aria-label="На этой странице" className="flex flex-wrap gap-x-6 font-semibold">
          {ANCHORS.map(({ href, label }) => (
            <a key={href} href={href} className="py-2 text-link">
              {label}
            </a>
          ))}
          <Link href={ROUTES.scores} className="py-2 text-link">
            Сколько баллов нужно
          </Link>
        </nav>
      </Page>
      <Schedule />
      <ExamDay />
      <Rules />
      <Callout
        id="place"
        title="Где сдавать"
        action={
          <ButtonLink variant="white" href={ROUTES.map}>
            Открыть карту ППЭ
          </ButtonLink>
        }
      >
        Пункт выбирать не нужно: участника распределяют заранее. Номер и адрес будут в уведомлении
        от школы, а на карте можно посмотреть место и условия.
      </Callout>
      <ApplyAndResults />
    </>
  );
}
