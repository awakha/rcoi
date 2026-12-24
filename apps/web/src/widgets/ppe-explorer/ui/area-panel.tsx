import type { Municipality, Ppe } from '@rcoi/contracts';
import { formatExams, formatPpeCount } from '@/entities/ppe';
import type { PpeArea } from '../lib/group-by-area';
import { PanelRow } from './panel-row';

interface AreaPanelProps {
  areas: readonly PpeArea[];
  area?: Municipality;
  points: readonly Ppe[];
  onAreaSelect: (areaId: number | null) => void;
  onPpeOpen: (ppe: Ppe) => void;
}

/** Тот же выбор, что и на карте, в виде списка: он работает без карты и с экранным диктором */
export function AreaPanel({ areas, area, points, onAreaSelect, onPpeOpen }: AreaPanelProps) {
  const isEmpty = area ? !points.length : !areas.length;

  return (
    <section aria-labelledby="panel-title" className="flex min-h-0 flex-col">
      <div className="border-b border-line px-6 pt-6 pb-4">
        <h2 id="panel-title" className="text-xl">
          {area?.name ?? 'Вся республика'}
        </h2>
        <p className="text-muted">
          {area
            ? `${formatPpeCount(points.length)}, нажмите на пункт`
            : 'Выберите район на карте или в списке'}
        </p>
        {area && (
          <button type="button" onClick={() => onAreaSelect(null)} className="min-h-11 text-link">
            Вся республика
          </button>
        )}
      </div>
      <div className="md:h-0 md:grow md:overflow-y-auto">
        {isEmpty && <p className="p-6">По этим условиям пунктов нет. Снимите часть фильтров.</p>}
        {area
          ? points.map((ppe) => (
              <PanelRow
                key={ppe.id}
                name={`ППЭ ${ppe.code}`}
                note={ppe.address}
                value={formatExams(ppe)}
                onClick={() => onPpeOpen(ppe)}
              />
            ))
          : areas.map(({ id, name, center, points: { length } }) => (
              <PanelRow
                key={id}
                name={name}
                note={center}
                value={formatPpeCount(length)}
                onClick={() => onAreaSelect(id)}
              />
            ))}
      </div>
    </section>
  );
}
