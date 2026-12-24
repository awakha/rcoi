import type { MunicipalityReadiness } from '@rcoi/contracts';
import { cn } from '@/shared/lib';
import { projectPoint } from '../lib/project-point';

interface RegionSchemeProps {
  municipalities: readonly MunicipalityReadiness[];
}

/** Лёгкая схема вместо карты с улицами: здесь важны только районы и их состояние */
export function RegionScheme({ municipalities }: RegionSchemeProps) {
  const lagging = municipalities.filter(({ isLagging }) => isLagging).map(({ name }) => name);
  const max = Math.max(1, ...municipalities.map(({ participants }) => participants));

  return (
    <div
      role="img"
      aria-label={
        lagging.length
          ? `Схема республики. Отстают: ${lagging.join(', ')}`
          : 'Схема республики, отстающих районов нет'
      }
      className="relative mx-auto aspect-[525/600] w-full max-w-110 bg-[url(/img/region.svg)] bg-contain bg-center bg-no-repeat dark:bg-[url(/img/region-dark.svg)]"
    >
      {municipalities.map((area) => (
        <span
          key={area.id}
          style={{ ...projectPoint(area), width: 12 + 34 * Math.sqrt(area.participants / max) }}
          className={cn(
            'absolute aspect-square -translate-1/2 rounded-full border-2 border-white shadow-sm',
            area.isLagging ? 'z-1 bg-alert-fill' : 'bg-brand',
          )}
        >
          {area.isLagging && (
            <span className="absolute top-1/2 left-[calc(100%+4px)] -translate-y-1/2 text-sm font-semibold whitespace-nowrap text-alert max-sm:hidden">
              {area.center}
            </span>
          )}
        </span>
      ))}
    </div>
  );
}
