import type { DocumentMaterial, NewsMaterial } from '@rcoi/contracts';
import type { Material } from '@/entities/material';

export type MaterialFilter = 'all' | Material['kind'];

/** Новости и документы одним списком, сверху то, что меняли последним */
export function mergeMaterials(
  news: readonly NewsMaterial[],
  documents: readonly DocumentMaterial[],
  filter: MaterialFilter,
): Material[] {
  const materials: Material[] = [
    ...news.map((item) => ({ kind: 'news' as const, ...item })),
    ...documents.map((item) => ({ kind: 'document' as const, ...item })),
  ];
  return materials
    .filter(({ kind }) => filter === 'all' || kind === filter)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}
