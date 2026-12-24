'use client';

import type { Municipality } from '@rcoi/contracts';
import { useEffect, useEffectEvent } from 'react';
import { BaseMap, MapMarker, useMap } from '@/shared/map';

interface Point {
  lat: number;
  lon: number;
}

interface LocationPickerProps {
  point: Partial<Point>;
  area?: Municipality;
  onChange: (point: Point) => void;
}

/** Щелчок по карте подставляет координаты, чтобы их не искать вручную */
export default function LocationPicker({
  point: { lat, lon },
  area,
  onChange,
}: LocationPickerProps) {
  const hasPoint = Number.isFinite(lat) && Number.isFinite(lon);

  return (
    <div className="grid gap-1">
      <p>Нажмите на карте место пункта или введите координаты ниже</p>
      <BaseMap title="Выбор места пункта" className="h-72 overflow-hidden rounded-md">
        <PickOnClick onPick={onChange} />
        <Focus point={hasPoint ? { lat: lat!, lon: lon! } : undefined} area={area} />
        {hasPoint && (
          <MapMarker lat={lat!} lon={lon!}>
            <span className="block size-5 rounded-full border-[3px] border-white bg-alert-fill shadow-md" />
          </MapMarker>
        )}
      </BaseMap>
    </div>
  );
}

function PickOnClick({ onPick }: { onPick: (point: Point) => void }) {
  const map = useMap();
  const handlePick = useEffectEvent(onPick);

  useEffect(() => {
    const { unsubscribe } = map.on('click', ({ lngLat: { lat, lng } }) =>
      handlePick({ lat: roundCoordinate(lat), lon: roundCoordinate(lng) }),
    );
    return unsubscribe;
  }, [map]);

  return null;
}

/** Показывает точку, когда форма открылась, и район, когда его выбрали */
function Focus({ point, area }: { point?: Point; area?: Municipality }) {
  const map = useMap();
  const showArea = useEffectEvent(() => {
    if (point) map.jumpTo({ center: [point.lon, point.lat], zoom: 14 });
    else if (area) map.flyTo({ center: [area.lon, area.lat], zoom: 12 });
  });
  const areaId = area?.id;

  useEffect(() => showArea(), [map, areaId]);

  return null;
}

/** Пять знаков после запятой дают точность около метра */
const roundCoordinate = (value: number) => Number(value.toFixed(5));
