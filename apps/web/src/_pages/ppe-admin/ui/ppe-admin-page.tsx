'use client';

import { countOf, type Ppe } from '@rcoi/contracts';
import { useDeferredValue, useState } from 'react';
import { useGetPpeQuery } from '@/entities/ppe';
import { ExportMenu } from '@/features/export-report';
import { ImportPpeButton, PpeDialog } from '@/features/manage-ppe';
import { Button, EmptyState, Panel, QueryState, TextField, WorkspaceHeader } from '@/shared/ui';
import { findPpe } from '../lib/find-ppe';
import { PpeTable } from './ppe-table';

export function PpeAdminPage() {
  const query = useGetPpeQuery();
  const [search, setSearch] = useState('');
  const [editor, setEditor] = useState<{ ppe?: Ppe } | null>(null);
  const deferredSearch = useDeferredValue(search);

  return (
    <>
      <WorkspaceHeader
        title="Пункты проведения экзаменов"
        text="Перечень можно вести здесь или загрузить целиком из Excel. На карте сайта он обновится сразу."
        actions={
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => setEditor({})}>Добавить ППЭ</Button>
            <ImportPpeButton />
            <ExportMenu report="ppe" variant="outline" />
          </div>
        }
      />
      <TextField
        label="Код, адрес или район"
        type="search"
        value={search}
        onChange={({ target }) => setSearch(target.value)}
        className="max-w-105"
      />
      <QueryState query={query}>
        {(ppe) => {
          const found = findPpe(ppe, deferredSearch);
          return (
            <Panel title={countOf(found.length, ['пункт', 'пункта', 'пунктов'])}>
              {found.length ? (
                <PpeTable ppe={found} onEdit={(item) => setEditor({ ppe: item })} />
              ) : (
                <EmptyState>Таких пунктов нет.</EmptyState>
              )}
            </Panel>
          );
        }}
      </QueryState>
      <PpeDialog ppe={editor?.ppe} isOpen={Boolean(editor)} onOpenChange={() => setEditor(null)} />
    </>
  );
}
