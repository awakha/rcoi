import type { Ppe } from '@rcoi/contracts';

export function findPpe(ppe: readonly Ppe[], search: string): Ppe[] {
  const query = search.trim().toLowerCase();
  return ppe.filter(({ code, address, municipality }) =>
    `${code} ${address} ${municipality.name}`.toLowerCase().includes(query),
  );
}
