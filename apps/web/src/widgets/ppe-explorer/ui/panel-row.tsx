interface PanelRowProps {
  name: string;
  note: string;
  value: string;
  onClick: () => void;
}

export function PanelRow({ name, note, value, onClick }: PanelRowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-between gap-4 border-b border-line px-6 py-3 text-left transition-colors duration-180 hover:bg-tint"
    >
      <span>
        <span className="block font-semibold">{name}</span>
        <span className="text-muted">{note}</span>
      </span>
      <span className="shrink-0 font-semibold">{value}</span>
    </button>
  );
}
