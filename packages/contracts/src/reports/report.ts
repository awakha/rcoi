import { z } from 'zod';
import type { Permission } from '../access/permissions.js';
import { fileFormatSchema } from '../materials/document.js';

export const REPORT_KINDS = ['readiness', 'schools', 'participants', 'ppe', 'audit'] as const;
export type ReportKind = (typeof REPORT_KINDS)[number];

/** Какое право нужно, чтобы выгрузить отчёт */
export const REPORT_PERMISSIONS: Record<ReportKind, Permission> = {
  readiness: 'readiness.read',
  schools: 'schools.read',
  participants: 'participants.read',
  ppe: 'ppe.manage',
  audit: 'audit.read',
};

const optionalId = z.coerce.number().int().positive().optional();

export const reportQuerySchema = fileFormatSchema.extend({
  municipalityId: optionalId,
  schoolId: optionalId,
});
export type ReportQuery = z.infer<typeof reportQuerySchema>;
