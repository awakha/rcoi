import type { ReactNode } from 'react';

interface CompactTableProps {
  caption: string;
  columns: readonly string[];
  rows: readonly { name: string; values: readonly ReactNode[] }[];
  /** Ширина каждого столбца со значением */
  valueWidth: string;
}

/** Таблица с короткими числами. Помещается на телефоне и остаётся таблицей */
export function CompactTable({ caption, columns, rows, valueWidth }: CompactTableProps) {
  return (
    <table className="w-full border-collapse tabular-nums max-xs:text-sm">
      <caption className="pb-3 text-left text-xl font-semibold">{caption}</caption>
      <thead>
        <tr>
          {columns.map((title, index) => (
            <th
              key={title}
              scope="col"
              style={{ width: index === 0 ? undefined : valueWidth }}
              className="border-b-[1.5px] border-ink px-1 py-2 text-left align-bottom text-sm font-semibold text-muted first:pl-0 max-xs:text-xs max-xs:tracking-tight md:px-3"
            >
              {title}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(({ name, values }) => (
          <tr key={name} className="border-b border-line">
            <th scope="row" className="py-3 pr-1 text-left font-semibold wrap-break-word md:pr-3">
              {name}
            </th>
            {values.map((value, index) => (
              <td key={columns[index + 1]} className="px-1 py-3 md:px-3">
                {value}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
