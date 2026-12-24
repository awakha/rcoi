import { Button } from './button';

interface PaginationProps {
  page: number;
  total: number;
  pageSize: number;
  onChange: (page: number) => void;
}

export function Pagination({ page, total, pageSize, onChange }: PaginationProps) {
  const pages = Math.ceil(total / pageSize);
  if (pages <= 1) return null;

  return (
    <nav aria-label="Страницы списка" className="flex flex-wrap items-center gap-3">
      <Button variant="quiet" size="sm" disabled={page <= 1} onClick={() => onChange(page - 1)}>
        Назад
      </Button>
      <span className="text-muted">
        Страница {page} из {pages}
      </span>
      <Button variant="quiet" size="sm" disabled={page >= pages} onClick={() => onChange(page + 1)}>
        Вперёд
      </Button>
    </nav>
  );
}
