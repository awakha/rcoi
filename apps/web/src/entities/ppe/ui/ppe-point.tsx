import { cn } from '@/shared/lib';

interface PpePointProps {
  label: string;
  isSelected?: boolean;
  onClick: () => void;
}

/** Точка одного пункта на подробной карте */
export function PpePoint({ label, isSelected, onClick }: PpePointProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="group grid size-11 place-items-center rounded-full"
    >
      <span
        className={cn(
          'size-5 rounded-full border-[3px] border-white shadow-md transition-transform duration-260 ease-out group-hover:scale-125',
          isSelected ? 'scale-125 bg-alert-fill' : 'bg-brand',
        )}
      />
    </button>
  );
}
