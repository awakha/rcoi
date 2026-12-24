import { formatPpeCount } from '@/entities/ppe';
import type { PpeArea } from '../lib/group-by-area';

interface AreaMarkerProps {
  area: PpeArea;
  onClick: () => void;
}

export function AreaMarker({ area: { name, center, points }, onClick }: AreaMarkerProps) {
  // Площадь круга растёт вместе с числом пунктов
  const size = 24 + Math.sqrt(points.length) * 6;

  return (
    <button
      type="button"
      aria-label={`${name}: ${formatPpeCount(points.length)}`}
      onClick={onClick}
      className="group relative grid size-11 place-items-center rounded-full"
    >
      <span
        style={{ width: size, height: size }}
        className="grid place-items-center rounded-full border-2 border-white bg-brand text-sm leading-none font-semibold text-white shadow-md transition duration-260 ease-out group-hover:scale-112 group-hover:bg-brand-light"
      >
        {points.length}
      </span>
      <span
        aria-hidden="true"
        className="absolute top-[calc(50%+1.1rem)] text-sm leading-tight font-medium whitespace-nowrap [text-shadow:0_0_3px_var(--region),0_0_3px_var(--region),0_0_3px_var(--region)] group-data-detailed/map:hidden max-sm:hidden"
      >
        {center}
      </span>
    </button>
  );
}
