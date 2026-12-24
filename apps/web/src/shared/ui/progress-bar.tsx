import { cn } from '../lib';

interface ProgressBarProps {
  percent: number;
  isAlert?: boolean;
}

export function ProgressBar({ percent, isAlert }: ProgressBarProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-3 font-semibold',
        isAlert ? 'text-alert' : 'text-accent',
      )}
    >
      <span aria-hidden="true" className="h-2.5 flex-1 bg-track">
        <span
          className="block h-full origin-left animate-grow bg-current"
          style={{ width: `${percent}%` }}
        />
      </span>
      <span className="w-11.5">{percent}%</span>
    </div>
  );
}
