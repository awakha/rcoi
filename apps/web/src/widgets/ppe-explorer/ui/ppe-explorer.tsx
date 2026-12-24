'use client';

import type { Municipality, Ppe } from '@rcoi/contracts';
import dynamic from 'next/dynamic';
import { useMemo, useState } from 'react';
import { formatPpeCount } from '@/entities/ppe';
import { matchesFilter, PpeFilters, usePpeFilter } from '@/features/filter-ppe';
import { groupByArea } from '../lib/group-by-area';
import { AreaPanel } from './area-panel';
import { PpeCard } from './ppe-card';

// Карта тяжёлая: загружается отдельно и не задерживает остальную страницу
const PpeMap = dynamic(() => import('./ppe-map'), {
  ssr: false,
  loading: () => <div className="h-full min-h-96 animate-pulse bg-map" />,
});

interface PpeExplorerProps {
  ppe: readonly Ppe[];
  municipalities: readonly Municipality[];
}

export function PpeExplorer({ ppe, municipalities }: PpeExplorerProps) {
  const { filter, setFilter } = usePpeFilter();
  const [openPpe, setOpenPpe] = useState<Ppe | null>(null);

  const found = useMemo(() => ppe.filter((item) => matchesFilter(item, filter)), [ppe, filter]);
  const areas = useMemo(() => groupByArea(municipalities, found), [municipalities, found]);
  const area = municipalities.find(({ id }) => id === filter.areaId);
  const points = areas.find(({ id }) => id === filter.areaId)?.points ?? [];
  const selectArea = (areaId: number | null) => setFilter({ areaId });

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
        <PpeFilters municipalities={municipalities} filter={filter} onChange={setFilter} />
        <p role="status" className="ml-auto min-h-9 text-muted">
          Найдено: {formatPpeCount(found.length)}
        </p>
      </div>
      <div className="grid overflow-hidden rounded-lg border border-line-strong bg-surface shadow-md md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <div className="h-[min(70vh,26rem)] md:h-[max(34rem,min(74vh,44rem))]">
          <PpeMap
            areas={areas}
            area={area}
            points={points}
            openPpe={openPpe}
            onAreaSelect={selectArea}
            onPpeOpen={setOpenPpe}
          />
        </div>
        <AreaPanel
          areas={areas}
          area={area}
          points={points}
          onAreaSelect={selectArea}
          onPpeOpen={setOpenPpe}
        />
      </div>
      <PpeCard ppe={openPpe} onClose={() => setOpenPpe(null)} />
    </div>
  );
}
