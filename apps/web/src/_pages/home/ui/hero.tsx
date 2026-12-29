import Image from 'next/image';
import { CheckResultsButton } from '@/features/check-results';
import { ROUTES } from '@/shared/config';
import { ButtonLink, Container } from '@/shared/ui';

export function Hero() {
  return (
    <section className="overflow-hidden bg-hero text-white">
      <Container className="grid items-end gap-x-12 pt-section md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="grid gap-6 self-center pb-section">
          <h1 className="animate-hero text-display">ЕГЭ и ОГЭ в&nbsp;Чеченской Республике</h1>
          <p className="max-w-[30em] animate-hero text-lg text-on-brand [animation-delay:80ms]">
            Когда и где сдавать, что взять с собой, как узнать результат.
          </p>
          <div className="flex animate-hero flex-wrap gap-3 [animation-delay:160ms]">
            <CheckResultsButton />
            <ButtonLink variant="ghost" href={ROUTES.exams}>
              Расписание и правила
            </ButtonLink>
            <ButtonLink variant="ghost" href={ROUTES.map}>
              Найти свой ППЭ
            </ButtonLink>
          </div>
        </div>
        <Image
          src="/img/answer-sheet.svg"
          width={620}
          height={470}
          alt=""
          priority
          className="w-full animate-sheet drop-shadow-[0_-4px_28px_rgb(3_20_38/28%)]"
        />
      </Container>
    </section>
  );
}
