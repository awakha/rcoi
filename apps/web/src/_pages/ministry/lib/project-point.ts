/**
 * Переводит координаты в место на картинке республики (region.svg, 525×600).
 * Коэффициенты рассчитаны по контуру из scripts/map/region.geojson.
 */
const WIDTH = 525;
const HEIGHT = 600;

export function projectPoint({ lat, lon }: { lat: number; lon: number }) {
  const x = (lon - 44.7567491) / 0.00376073707;
  const y = (44.0645663 - lat) / 0.00273926529;
  return { left: `${(x / WIDTH) * 100}%`, top: `${(y / HEIGHT) * 100}%` };
}
