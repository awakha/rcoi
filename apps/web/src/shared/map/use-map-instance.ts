import { type LngLatBoundsLike, Map as MapLibreMap, NavigationControl } from 'maplibre-gl';
import { type RefObject, useEffect, useEffectEvent, useState } from 'react';
import { useStoredAttribute } from '@/shared/lib';
import './setup';
import { DETAILED_ZOOM, getMapStyle, type MapTheme } from './style';

export const REPUBLIC: LngLatBoundsLike = [44.83, 42.47, 46.66, 44.01];
/** Запас вокруг республики: дальше карта не уезжает, там нет данных */
const LIMITS: LngLatBoundsLike = [43.4, 41.7, 48.1, 44.8];

const LOCALE = {
  'NavigationControl.ZoomIn': 'Приблизить',
  'NavigationControl.ZoomOut': 'Отдалить',
  'AttributionControl.ToggleAttribution': 'Показать источники карты',
  'CooperativeGesturesHandler.WindowsHelpText':
    'Чтобы изменить масштаб, удерживайте Ctrl и крутите колесо',
  'CooperativeGesturesHandler.MacHelpText': 'Чтобы изменить масштаб, удерживайте ⌘ и прокручивайте',
  'CooperativeGesturesHandler.MobileHelpText': 'Двигайте карту двумя пальцами',
};

/** Next.js даёт шрифту своё имя, поэтому берём его из стилей страницы */
const getSiteFont = () => getComputedStyle(document.body).fontFamily.split(',')[0] ?? 'sans-serif';

/** Создаёт карту в указанном блоке, следит за темой и убирает карту вместе с компонентом */
export function useMapInstance(container: RefObject<HTMLDivElement | null>, title: string) {
  const [map, setMap] = useState<MapLibreMap | null>(null);
  const [isSupported] = useState(hasGraphics);
  const [theme] = useStoredAttribute('theme', 'light');

  const createMap = useEffectEvent((element: HTMLDivElement) => {
    return new MapLibreMap({
      container: element,
      style: getMapStyle(theme as MapTheme, getSiteFont()),
      bounds: REPUBLIC,
      fitBoundsOptions: { padding: 24 },
      maxBounds: LIMITS,
      maxZoom: 17,
      dragRotate: false,
      pitchWithRotate: false,
      // Страница прокручивается и тогда, когда палец или курсор над картой
      cooperativeGestures: true,
      locale: { ...LOCALE, 'Map.Title': title },
    });
  });

  useEffect(() => {
    if (!container.current || !isSupported) return;
    const instance = createMap(container.current);

    instance.touchZoomRotate.disableRotation();
    instance.addControl(new NavigationControl({ showCompass: false }), 'top-right');
    instance.on('zoom', () => {
      const isDetailed = instance.getZoom() >= DETAILED_ZOOM;
      instance.getContainer().toggleAttribute('data-detailed', isDetailed);
    });
    instance.once('style.load', () => setMap(instance));

    return () => {
      setMap(null);
      instance.remove();
    };
  }, [container, isSupported]);

  useEffect(() => {
    map?.setStyle(getMapStyle(theme as MapTheme, getSiteFont()));
  }, [map, theme]);

  return { map, isSupported };
}

/** Карте нужна графика WebGL2, в старых браузерах и на части рабочих мест она выключена */
const hasGraphics = () => Boolean(document.createElement('canvas').getContext('webgl2'));
