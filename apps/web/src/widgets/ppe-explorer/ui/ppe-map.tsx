'use client';

import type { Municipality, Ppe } from '@rcoi/contracts';
import { PpePoint } from '@/entities/ppe';
import { BaseMap, MapMarker } from '@/shared/map';
import type { PpeArea } from '../lib/group-by-area';
import { AreaMarker } from './area-marker';
import { FitToPoints } from './fit-to-points';

interface PpeMapProps {
  areas: readonly PpeArea[];
  area?: Municipality;
  points: readonly Ppe[];
  openPpe: Ppe | null;
  onAreaSelect: (areaId: number) => void;
  onPpeOpen: (ppe: Ppe) => void;
}

/** Районы показаны кругами с числом пунктов, выбранный район раскрывается на отдельные точки */
export default function PpeMap(props: PpeMapProps) {
  const { areas, area, points, openPpe, onAreaSelect, onPpeOpen } = props;

  return (
    <BaseMap title="Карта пунктов проведения экзаменов" className="h-full">
      <FitToPoints area={area} points={points} />
      {areas
        .filter(({ id }) => id !== area?.id)
        .map((item) => (
          <MapMarker key={item.id} lat={item.lat} lon={item.lon}>
            <AreaMarker area={item} onClick={() => onAreaSelect(item.id)} />
          </MapMarker>
        ))}
      {points.map((ppe) => (
        <MapMarker key={ppe.id} lat={ppe.lat} lon={ppe.lon} isOnTop={ppe.id === openPpe?.id}>
          <PpePoint
            label={`ППЭ ${ppe.code}, ${ppe.address}`}
            isSelected={ppe.id === openPpe?.id}
            onClick={() => onPpeOpen(ppe)}
          />
        </MapMarker>
      ))}
    </BaseMap>
  );
}
