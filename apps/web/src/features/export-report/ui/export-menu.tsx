'use client';

import {
  FILE_FORMAT_LABELS,
  FILE_FORMATS,
  type FileFormat,
  type ReportKind,
} from '@rcoi/contracts';
import { DropdownMenu } from 'radix-ui';
import type { ComponentProps } from 'react';
import { useDownload } from '@/shared/lib';
import { Button, ChevronIcon } from '@/shared/ui';
import { getReportUrl, type ReportFilter } from '../lib/report-url';

interface ExportMenuProps {
  report: ReportKind;
  filter?: ReportFilter;
  variant?: ComponentProps<typeof Button>['variant'];
}

export function ExportMenu({ report, filter, variant }: ExportMenuProps) {
  const { download, isLoading } = useDownload();
  const handleSelect = (format: FileFormat) => download(getReportUrl(report, format, filter));

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <Button variant={variant} isLoading={isLoading}>
          {isLoading ? 'Готовим файл' : 'Выгрузить отчёт'}
          {!isLoading && <ChevronIcon />}
        </Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={6}
          className="z-30 min-w-(--radix-dropdown-menu-trigger-width) animate-appear overflow-hidden rounded-md border border-line bg-surface shadow-md"
        >
          {FILE_FORMATS.map((format) => (
            <DropdownMenu.Item
              key={format}
              onSelect={() => handleSelect(format)}
              className="flex min-h-11.5 cursor-pointer items-center px-4 outline-none data-highlighted:bg-tint"
            >
              {FILE_FORMAT_LABELS[format]}
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
