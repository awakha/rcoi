import { formatNumber } from '@rcoi/contracts';
import { cn } from '../lib';

export interface Stat {
  value: number | string;
  label: string;
  isAlert?: boolean;
}

export function Stats({ items }: { items: readonly Stat[] }) {
  return (
    <ul className="grid grid-cols-[repeat(auto-fit,minmax(8rem,1fr))] border-t-[1.5px] border-b border-t-ink border-b-line">
      {items.map(({ value, label, isAlert }) => (
        <li key={label} className="py-4 pr-4">
          <span
            className={cn(
              'block text-3xl font-semibold tracking-tight tabular-nums',
              isAlert && 'text-alert',
            )}
          >
            {typeof value === 'number' ? formatNumber(value) : value}
          </span>
          <span className="text-muted">{label}</span>
        </li>
      ))}
    </ul>
  );
}
