import { type DocumentItem, FILE_FORMAT_LABELS, type FileFormat } from '@rcoi/contracts';
import { useDownload } from '@/shared/lib';
import { Button } from '@/shared/ui';

interface FormatButtonProps {
  document: DocumentItem;
  format: FileFormat;
}

export function FormatButton({ document: { id, title }, format }: FormatButtonProps) {
  const { download, isLoading } = useDownload();
  const label = FILE_FORMAT_LABELS[format];

  return (
    <Button
      variant="soft"
      size="sm"
      isLoading={isLoading}
      aria-label={`Скачать ${label}: ${title}`}
      onClick={() => download(`/api/documents/${id}/download?format=${format}`)}
    >
      {label}
    </Button>
  );
}
