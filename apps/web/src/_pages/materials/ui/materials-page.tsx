'use client';

import { useState } from 'react';
import { type Material, useGetDocumentsQuery, useGetNewsQuery } from '@/entities/material';
import { DocumentDialog, NewsDialog } from '@/features/edit-material';
import { Button, EmptyState, FilterGroup, Panel, QueryState, WorkspaceHeader } from '@/shared/ui';
import { type MaterialFilter, mergeMaterials } from '../lib/merge-materials';
import { MaterialsTable } from './materials-table';

const FILTERS: { value: MaterialFilter; label: string }[] = [
  { value: 'all', label: 'Все' },
  { value: 'news', label: 'Новости' },
  { value: 'document', label: 'Документы' },
];

type Editor = { kind: Material['kind']; id?: number } | null;

export function MaterialsPage() {
  const news = useGetNewsQuery();
  const documents = useGetDocumentsQuery();
  const [filter, setFilter] = useState<MaterialFilter>('all');
  const [editor, setEditor] = useState<Editor>(null);
  const close = () => setEditor(null);

  const query = {
    data: news.data && documents.data && mergeMaterials(news.data, documents.data, filter),
    error: news.error ?? documents.error,
    refetch: () => Promise.all([news.refetch(), documents.refetch()]),
  };

  return (
    <>
      <WorkspaceHeader
        title="Новости и документы"
        text="Изменения сразу видны на сайте. Черновики видите только вы и другие редакторы."
        actions={
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => setEditor({ kind: 'news' })}>Добавить новость</Button>
            <Button variant="outline" onClick={() => setEditor({ kind: 'document' })}>
              Добавить документ
            </Button>
          </div>
        }
      />
      <Panel
        title="Материалы"
        actions={
          <FilterGroup label="Показать" options={FILTERS} value={filter} onChange={setFilter} />
        }
      >
        <QueryState query={query}>
          {(materials) =>
            materials.length ? (
              <MaterialsTable materials={materials} onEdit={setEditor} />
            ) : (
              <EmptyState>Материалов пока нет.</EmptyState>
            )
          }
        </QueryState>
      </Panel>
      <NewsDialog
        isOpen={editor?.kind === 'news'}
        onOpenChange={close}
        news={news.data?.find(({ id }) => id === editor?.id)}
      />
      <DocumentDialog
        isOpen={editor?.kind === 'document'}
        onOpenChange={close}
        document={documents.data?.find(({ id }) => id === editor?.id)}
      />
    </>
  );
}
