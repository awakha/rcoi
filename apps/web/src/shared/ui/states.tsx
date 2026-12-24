import type { ReactNode } from 'react';
import { getErrorMessage } from '../api/errors';
import { Button } from './button';

/** Место под данные, которые ещё загружаются. Высота близка к настоящей, чтобы страница не прыгала */
export function LoadingState({ rows = 6 }: { rows?: number }) {
  return (
    <div role="status" className="grid gap-3">
      <span className="sr-only">Загружаем данные</span>
      {Array.from({ length: rows }, (_, index) => (
        <span key={index} className="h-12 animate-pulse rounded-md bg-tint" />
      ))}
    </div>
  );
}

interface ErrorStateProps {
  error: unknown;
  onRetry: () => void;
}

export function ErrorState({ error, onRetry }: ErrorStateProps) {
  return (
    <div role="alert" className="grid justify-items-start gap-3 rounded-lg bg-alert-tint p-6">
      <p className="font-semibold text-alert">{getErrorMessage(error)}</p>
      <Button variant="outline" size="sm" onClick={onRetry}>
        Повторить
      </Button>
    </div>
  );
}

export function EmptyState({ children }: { children: ReactNode }) {
  return <p className="rounded-lg bg-tint p-6 text-muted">{children}</p>;
}

interface QueryResult<Data> {
  data?: Data;
  error?: unknown;
  refetch: () => unknown;
}

interface QueryStateProps<Data> {
  query: QueryResult<Data>;
  rows?: number;
  children: (data: Data) => ReactNode;
}

/** Загрузка, ошибка и данные в одном месте. Старые данные остаются на экране при обновлении */
export function QueryState<Data>({ query, rows, children }: QueryStateProps<Data>) {
  if (query.data !== undefined) return children(query.data);
  if (query.error) return <ErrorState error={query.error} onRetry={query.refetch} />;
  return <LoadingState rows={rows} />;
}
