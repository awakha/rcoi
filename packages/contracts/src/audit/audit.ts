import { z } from 'zod';
import { pageSchema } from '../lib/validation.js';

export interface AuditEvent {
  id: number;
  createdAt: string;
  actor: string;
  message: string;
}

export const auditQuerySchema = z.object({ page: pageSchema });
