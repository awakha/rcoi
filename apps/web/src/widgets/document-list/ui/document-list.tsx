'use client';

import { DOCUMENT_CATEGORIES, DOCUMENT_CATEGORY_LABELS, type DocumentItem } from '@rcoi/contracts';
import { useDeferredValue, useState } from 'react';
import { FilterGroup, TextField } from '@/shared/ui';
import { type CategoryFilter, findDocuments } from '../lib/find-documents';
import { DocumentRow } from './document-row';

const CATEGORY_OPTIONS: { value: CategoryFilter; label: string }[] = [
  { value: 'ALL', label: 'Все' },
  ...DOCUMENT_CATEGORIES.map((value) => ({ value, label: DOCUMENT_CATEGORY_LABELS[value] })),
];

export function DocumentList({ documents }: { documents: readonly DocumentItem[] }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('ALL');
  const found = findDocuments(documents, useDeferredValue(search), category);

  return (
    <div className="grid gap-6">
      <TextField
        label="Название документа"
        type="search"
        placeholder="Например, заявление"
        value={search}
        onChange={({ target }) => setSearch(target.value)}
        className="max-w-155"
      />
      <FilterGroup
        label="Раздел"
        options={CATEGORY_OPTIONS}
        value={category}
        onChange={setCategory}
      />
      <ul className="border-t-[1.5px] border-ink">
        {found.map((document) => (
          <DocumentRow key={document.id} document={document} />
        ))}
      </ul>
      <p role="status" className="empty:hidden">
        {!found.length && 'Ничего не нашлось. Попробуйте другое слово или раздел «Все».'}
      </p>
    </div>
  );
}
