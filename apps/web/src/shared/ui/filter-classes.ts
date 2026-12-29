/** Общий вид кнопок фильтра и вкладок */
export const FILTER_CLASSES = [
  'min-h-11 rounded-md border-[1.5px] border-ink bg-surface px-3 py-2 leading-snug font-semibold',
  'transition-colors duration-180 hover:bg-map',
  'data-[state=active]:bg-selected data-[state=active]:text-on-selected',
  'data-[state=on]:bg-selected data-[state=on]:text-on-selected',
].join(' ');
