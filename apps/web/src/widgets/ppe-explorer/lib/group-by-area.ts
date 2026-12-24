import type { Municipality, Ppe } from '@rcoi/contracts';

export interface PpeArea extends Municipality {
  points: Ppe[];
}

/** Районы, в которых есть подходящие пункты */
export function groupByArea(
  municipalities: readonly Municipality[],
  ppe: readonly Ppe[],
): PpeArea[] {
  return municipalities
    .map((area) => ({ ...area, points: ppe.filter((item) => item.municipality.id === area.id) }))
    .filter(({ points }) => points.length);
}
