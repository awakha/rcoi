import type { Map as MapLibreMap } from 'maplibre-gl';
import { createContext, use } from 'react';

export const MapContext = createContext<MapLibreMap | null>(null);

/** Готовая карта. Работает у компонентов внутри BaseMap */
export function useMap(): MapLibreMap {
  const map = use(MapContext);
  if (!map) throw new Error('useMap вызван вне BaseMap');
  return map;
}
