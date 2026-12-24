import { DOCUMENT_CATEGORY_LABELS, type DocumentItem, FILE_FORMATS } from '@rcoi/contracts';
import { formatDay } from '@/shared/lib';
import { FormatButton } from './format-button';

export function DocumentRow({ document }: { document: DocumentItem }) {
  const { title, category, updatedAt } = document;

  return (
    <li className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-b border-line py-4">
      <div className="flex-[1_1_20rem]">
        <h2 className="text-lg leading-snug tracking-normal">{title}</h2>
        <p className="text-muted">
          {DOCUMENT_CATEGORY_LABELS[category]}, обновлено {formatDay(updatedAt)}
        </p>
      </div>
      <div className="flex gap-2">
        {FILE_FORMATS.map((format) => (
          <FormatButton key={format} document={document} format={format} />
        ))}
      </div>
    </li>
  );
}
