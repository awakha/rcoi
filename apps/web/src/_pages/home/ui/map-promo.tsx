import { countOf } from '@rcoi/contracts';
import { ROUTES } from '@/shared/config';
import { ButtonLink, Container } from '@/shared/ui';

export function MapPromo({ ppeCount }: { ppeCount: number }) {
  return (
    <section className="py-section">
      <Container className="grid items-center gap-x-16 gap-y-8 md:grid-cols-2">
        <div className="grid justify-items-start gap-4 text-lg">
          <h2>
            {countOf(ppeCount, ['пункт', 'пункта', 'пунктов'])} проведения экзаменов на одной карте
          </h2>
          <p className="text-muted">
            Выберите район, посмотрите вместимость и условия для участников с ОВЗ, постройте
            маршрут.
          </p>
          <ButtonLink href={ROUTES.map}>Открыть карту ППЭ</ButtonLink>
        </div>
        <div
          role="img"
          aria-label="Карта республики с пунктами проведения экзаменов"
          className="reveal mx-auto aspect-[525/600] w-full max-w-104 bg-[url(/img/region-points.svg)] bg-contain bg-center bg-no-repeat dark:bg-[url(/img/region-points-dark.svg)]"
        />
      </Container>
    </section>
  );
}
