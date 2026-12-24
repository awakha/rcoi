import { SCHOOL_STATUS_LABELS, type SchoolStatus as Status } from '@rcoi/contracts';
import { cn } from '@/shared/lib';

const COLORS: Record<Status, string> = {
  DRAFT: 'text-muted',
  WAITING: 'text-ink',
  ACCEPTED: 'text-accent',
  RETURNED: 'text-alert',
};

export function SchoolStatus({ status }: { status: Status }) {
  return (
    <span className={cn('font-semibold', COLORS[status])}>{SCHOOL_STATUS_LABELS[status]}</span>
  );
}
