import type { FileFormat, ReportKind, ReportQuery } from '@rcoi/contracts';

export type ReportFilter = Omit<ReportQuery, 'format'>;

export function getReportUrl(
  report: ReportKind,
  format: FileFormat,
  { municipalityId, schoolId }: ReportFilter = {},
): string {
  const params = new URLSearchParams({ format });
  if (municipalityId) params.set('municipalityId', String(municipalityId));
  if (schoolId) params.set('schoolId', String(schoolId));
  return `/api/reports/${report}?${params}`;
}
