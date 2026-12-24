import type { Municipality, Ppe } from '@rcoi/contracts';
import { LngLatBounds } from 'maplibre-gl';
import { useEffect, useEffectEvent } from 'react';
import { REPUBLIC, useMap } from '@/shared/map';

interface FitToPointsProps {
  area?: Municipality;
  points: readonly Ppe[];
}

/** Двигает карту, только когда выбрали другой район: фильтры вид не сбивают */
export function FitToPoints({ area, points }: FitToPointsProps) {
  const map = useMap();
  const areaId = area?.id;

  const showSelection = useEffectEvent(() => {
    if (!area) {
      map.fitBounds(REPUBLIC, { padding: 24 });
      return;
    }
    const bounds = new LngLatBounds();
    bounds.extend([area.lon, area.lat]);
    for (const { lon, lat } of points) bounds.extend([lon, lat]);
    map.fitBounds(bounds, { padding: 72, maxZoom: 14 });
  });

  useEffect(() => showSelection(), [map, areaId]);

  return null;
}
