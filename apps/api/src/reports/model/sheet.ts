import type { TextBlock } from '@rcoi/contracts';

export type Cell = string | number;

export interface Column {
  header: string;
  /** Доля ширины относительно соседних столбцов */
  width: number;
}

export interface TableBlock {
  type: 'table';
  columns: Column[];
  rows: Cell[][];
}

export type SheetBlock = Exclude<TextBlock, { type: 'schedule' }> | TableBlock;

/** Содержимое файла без привязки к формату. PDF, Word и Excel собираются из него одинаково */
export interface Sheet {
  title: string;
  subtitle?: string;
  isLandscape?: boolean;
  blocks: SheetBlock[];
}

export const ORGANIZATION = 'РЦОИ, Чеченская Республика';
