import { countOf, EXAM_LABELS, formatNumber, plural, type Ppe } from '@rcoi/contracts';

export const formatExams = ({ exams }: Pick<Ppe, 'exams'>) =>
  exams.map((exam) => EXAM_LABELS[exam]).join(' и ');

export const formatSeats = ({ rooms, seats }: Pick<Ppe, 'rooms' | 'seats'>) =>
  `${formatNumber(rooms)} ауд., ${formatNumber(seats)}\u00A0${plural(seats, ['место', 'места', 'мест'])}`;

export const formatPpeCount = (count: number) => countOf(count, ['пункт', 'пункта', 'пунктов']);

/** Точка на сайте OpenStreetMap, оттуда можно построить маршрут */
export const getOsmUrl = ({ lat, lon }: Pick<Ppe, 'lat' | 'lon'>) =>
  `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=16/${lat}/${lon}`;
