import type { DocumentMaterial, NewsMaterial } from '@rcoi/contracts';

/** Строка общей таблицы материалов в админке */
export type Material =
  ({ kind: 'news' } & NewsMaterial) | ({ kind: 'document' } & DocumentMaterial);
