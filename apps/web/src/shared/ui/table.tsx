import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../lib';

export interface TableColumn {
  title: string;
  width?: string;
  /** Столбец с кнопками: заголовок слышит только экранный диктор */
  isAction?: boolean;
}

interface TableProps {
  columns: readonly TableColumn[];
  caption?: string;
  children: ReactNode;
}

/** На телефоне каждая строка становится карточкой, подписи берутся из label ячейки */
export function Table({ columns, caption, children }: TableProps) {
  return (
    <table className="w-full border-collapse tabular-nums max-md:block">
      {caption && (
        <caption className="pb-3 text-left text-xl font-semibold max-md:block">{caption}</caption>
      )}
      <thead className="max-md:hidden">
        <tr>
          {columns.map(({ title, width, isAction }) => (
            <th
              key={title}
              scope="col"
              style={{ width }}
              className="border-b-[1.5px] border-ink px-3 py-2 text-left text-sm font-semibold text-muted first:pl-0"
            >
              {isAction ? <span className="sr-only">{title}</span> : title}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="max-md:block">{children}</tbody>
    </table>
  );
}

export function TableRow({ className, ...props }: ComponentProps<'tr'>) {
  return (
    <tr className={cn('border-b border-line max-md:block max-md:py-3', className)} {...props} />
  );
}

export function TableHeadCell({ className, ...props }: ComponentProps<'th'>) {
  return (
    <th
      scope="row"
      className={cn(
        'py-3 pr-3 text-left font-semibold max-md:block max-md:py-1 max-md:text-lg',
        className,
      )}
      {...props}
    />
  );
}

interface TableCellProps extends ComponentProps<'td'> {
  label?: string;
}

export function TableCell({ label, className, ...props }: TableCellProps) {
  return (
    <td
      data-label={label}
      className={cn(
        'px-3 py-3 last:pr-0 max-md:px-0 max-md:py-1',
        label
          ? 'max-md:grid max-md:grid-cols-[7.5rem_minmax(0,1fr)] max-md:wrap-anywhere max-md:items-center max-md:gap-3 max-md:before:text-muted max-md:before:content-[attr(data-label)]'
          : 'max-md:block',
        className,
      )}
      {...props}
    />
  );
}
