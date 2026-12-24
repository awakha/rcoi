import type {
  ExpressionSpecification,
  StyleSpecification,
  SymbolLayerSpecification,
} from 'maplibre-gl';

export type MapTheme = 'light' | 'dark';

interface MapPalette {
  outside: string;
  region: string;
  border: string;
  water: string;
  building: string;
  street: string;
  road: string;
  label: string;
}

const PALETTES: Record<MapTheme, MapPalette> = {
  light: {
    outside: '#e0ebf5',
    region: '#ffffff',
    border: '#7fa3c2',
    water: '#b5d3ea',
    building: '#e6ebf0',
    street: '#d3dde7',
    road: '#a9bdd0',
    label: '#33475b',
  },
  dark: {
    outside: '#1a2f45',
    region: '#24405c',
    border: '#5f86a8',
    water: '#16324d',
    building: '#2f4d6b',
    street: '#3a5876',
    road: '#5a7c9c',
    label: '#dbe6f0',
  },
};

/** Толщина линии растёт вместе с масштабом */
const width = (far: number, near: number): ExpressionSpecification => [
  'interpolate',
  ['exponential', 1.5],
  ['zoom'],
  7,
  far,
  16,
  near,
];

export function getMapStyle(theme: MapTheme, font: string): StyleSpecification {
  const color = PALETTES[theme];
  const vector = { source: 'republic', type: 'line' } as const;
  const label = {
    'text-field': ['get', 'name'],
    // Подписи рисует сам браузер шрифтом сайта, поэтому чужой сервер шрифтов не нужен
    'text-font': [font],
  } satisfies SymbolLayerSpecification['layout'];
  const labelPaint = {
    'text-color': color.label,
    'text-halo-color': color.region,
    'text-halo-width': 1.6,
  };

  return {
    version: 8,
    sources: {
      republic: {
        type: 'vector',
        url: `pmtiles://${window.location.origin}/map/republic.pmtiles`,
        attribution:
          '<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap</a>, <a href="https://overturemaps.org" target="_blank" rel="noreferrer">Overture Maps</a>',
      },
    },
    layers: [
      { id: 'outside', type: 'background', paint: { 'background-color': color.outside } },
      {
        id: 'region',
        source: 'republic',
        'source-layer': 'region',
        type: 'fill',
        paint: { 'fill-color': color.region },
      },
      {
        id: 'water',
        source: 'republic',
        'source-layer': 'water',
        type: 'fill',
        filter: ['==', ['geometry-type'], 'Polygon'],
        paint: { 'fill-color': color.water },
      },
      {
        ...vector,
        id: 'rivers',
        'source-layer': 'water',
        filter: ['==', ['geometry-type'], 'LineString'],
        paint: {
          'line-color': color.water,
          'line-width': ['match', ['get', 'kind'], 'river', 1.6, 0.8],
        },
      },
      {
        id: 'buildings',
        source: 'republic',
        'source-layer': 'buildings',
        type: 'fill',
        minzoom: 14,
        paint: { 'fill-color': color.building },
      },
      {
        ...vector,
        id: 'streets',
        'source-layer': 'roads',
        minzoom: 11.5,
        filter: ['==', ['get', 'kind'], 'minor'],
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': color.street, 'line-width': width(0.3, 8) },
      },
      {
        ...vector,
        id: 'roads',
        'source-layer': 'roads',
        filter: ['!=', ['get', 'kind'], 'minor'],
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': color.road,
          'line-opacity': ['match', ['get', 'kind'], 'major', 0.9, 0.6],
          'line-width': width(0.7, 11),
        },
      },
      {
        ...vector,
        id: 'border',
        'source-layer': 'region',
        paint: { 'line-color': color.border, 'line-width': 1.5 },
      },
      {
        id: 'street-names',
        source: 'republic',
        'source-layer': 'roads',
        type: 'symbol',
        minzoom: 14.5,
        layout: { ...label, 'symbol-placement': 'line', 'text-size': 12 },
        paint: labelPaint,
      },
      {
        id: 'places',
        source: 'republic',
        'source-layer': 'places',
        type: 'symbol',
        // На мелкой карте районные центры уже подписаны вместе с точками ППЭ
        minzoom: DETAILED_ZOOM,
        maxzoom: 15,
        layout: {
          ...label,
          'text-size': ['match', ['get', 'kind'], 'city', 18, 'town', 14, 12],
          'text-padding': 6,
          'symbol-sort-key': ['-', 0, ['coalesce', ['get', 'population'], 0]],
        },
        paint: labelPaint,
      },
    ],
  };
}

/** С этого масштаба карта подписывает населённые пункты сама */
export const DETAILED_ZOOM = 9;
