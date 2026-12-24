/** Район отстаёт, если проверено меньше этой доли данных */
export const LAGGING_PERCENT = 80;

export interface MunicipalityReadiness {
  id: number;
  name: string;
  center: string;
  lat: number;
  lon: number;
  schools: number;
  participants: number;
  verified: number;
  ppe: number;
  percent: number;
  isLagging: boolean;
}

export interface Readiness {
  participants: number;
  verified: number;
  ppe: number;
  percent: number;
  municipalities: MunicipalityReadiness[];
}

/** Округляем вниз, чтобы 100% означало «проверено всё» */
export function getPercent(part: number, total: number): number {
  return total === 0 ? 0 : Math.floor((part / total) * 100);
}

export function isLagging(verified: number, participants: number): boolean {
  return participants > 0 && getPercent(verified, participants) < LAGGING_PERCENT;
}
