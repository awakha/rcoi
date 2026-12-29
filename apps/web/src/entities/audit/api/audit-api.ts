'use client';

import type { AuditEvent, Page } from '@rcoi/contracts';
import { baseApi } from '@/shared/api';

const auditApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAudit: build.query<Page<AuditEvent>, number>({
      query: (page) => ({ url: '/audit', params: { page } }),
      providesTags: ['Audit'],
      // Журнал пополняют и другие люди, поэтому при каждом открытии он свежий
      keepUnusedDataFor: 0,
    }),
  }),
});

export const { useGetAuditQuery } = auditApi;
