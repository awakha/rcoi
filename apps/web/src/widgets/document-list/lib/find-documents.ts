import type { DocumentCategory, DocumentItem } from '@rcoi/contracts';

export type CategoryFilter = DocumentCategory | 'ALL';

export function findDocuments(
  documents: readonly DocumentItem[],
  search: string,
  category: CategoryFilter,
): DocumentItem[] {
  const query = search.trim().toLowerCase();
  return documents.filter(
    (document) =>
      (category === 'ALL' || document.category === category) &&
      document.title.toLowerCase().includes(query),
  );
}
