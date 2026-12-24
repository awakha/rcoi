'use client';

import { Marker } from 'maplibre-gl';
import { type ReactNode, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useMap } from './map-context';

interface MapMarkerProps {
  lat: number;
  lon: number;
  children: ReactNode;
  /** Выбранная точка лежит поверх соседних */
  isOnTop?: boolean;
}

/** Ставит обычные React-элементы на карту, поэтому точки доступны с клавиатуры */
export function MapMarker({ lat, lon, children, isOnTop = false }: MapMarkerProps) {
  const map = useMap();
  const [element] = useState(createMarkerElement);

  useEffect(() => {
    const marker = new Marker({ element }).setLngLat([lon, lat]).addTo(map);
    // MapLibre помечает саму точку как картинку, а смысл несёт кнопка внутри
    for (const name of ['role', 'aria-label', 'tabindex']) element.removeAttribute(name);
    return () => {
      marker.remove();
    };
  }, [map, element, lat, lon]);

  return createPortal(<div data-on-top={isOnTop || undefined}>{children}</div>, element);
}

function createMarkerElement(): HTMLElement {
  const element = document.createElement('div');
  element.className = 'has-data-on-top:z-2 hover:z-1';
  return element;
}
