import type { Municipality, PpeInput } from '@rcoi/contracts';
import type { MunicipalityName } from '../municipalities.js';
import { DEMO_AREAS } from './schools.js';

const SEATS_PER_ROOM = 15;
const GOLDEN_ANGLE = 2.4;

/** Вымышленные пункты вокруг центра района. Настоящий список загружается из Excel в админке */
export function createDemoPpe({ id, name, center, lat, lon }: Municipality): PpeInput[] {
  const { participants, ppe: count } = DEMO_AREAS[name as MunicipalityName];
  const rooms = Math.ceil(participants / count / SEATS_PER_ROOM);

  return Array.from({ length: count }, (_, index) => {
    // Точки расходятся по спирали, чтобы не накладываться друг на друга
    const distance = 0.012 * Math.sqrt(index);
    const angle = index * GOLDEN_ANGLE;

    return {
      code: [id, index + 1].map((part) => String(part).padStart(2, '0')).join(''),
      address: `${center}, улица Примерная, ${index * 4 + 1}`,
      municipalityId: id,
      lat: Number((lat + distance * Math.sin(angle)).toFixed(5)),
      lon: Number((lon + distance * Math.cos(angle) * 1.35).toFixed(5)),
      exams: index % 3 === 0 ? ['EGE', 'OGE'] : index % 3 === 1 ? ['OGE'] : ['EGE'],
      rooms,
      seats: rooms * SEATS_PER_ROOM,
      isAccessible: index % 2 === 0,
    };
  });
}
