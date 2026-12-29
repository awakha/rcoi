import type { MunicipalityReadiness } from '@rcoi/contracts';
import { ROUTES } from '@/shared/config';
import { ButtonLink } from '@/shared/ui';
import { RegionScheme } from './region-scheme';

interface OverviewProps {
  municipalities: readonly MunicipalityReadiness[];
  lagging: readonly MunicipalityReadiness[];
}

export function Overview({ municipalities, lagging }: OverviewProps) {
  return (
    <section className="grid items-center gap-x-12 gap-y-6 rounded-lg bg-tint p-6 shadow-sm md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <RegionScheme municipalities={municipalities} />
      <div className="grid justify-items-start gap-3">
        <h2 className="text-xl">Где нужна помощь</h2>
        <p className="text-muted">
          Красным отмечены районы, где проверено меньше 80% данных. Размер круга показывает число
          участников.
        </p>
        {lagging.length > 0 ? (
          <ul className="w-full">
            {lagging.map(({ id, name, percent }) => (
              <li key={id} className="flex justify-between gap-4 border-b border-line-strong py-2">
                {name}
                <strong className="text-alert">{percent}%</strong>
              </li>
            ))}
          </ul>
        ) : (
          <p className="font-semibold">Отстающих районов нет.</p>
        )}
        <ButtonLink variant="outline" href={ROUTES.cabinetMap}>
          Открыть карту ППЭ
        </ButtonLink>
      </div>
    </section>
  );
}
