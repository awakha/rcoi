'use client';

import type { Readiness, School, SchoolDetails } from '@rcoi/contracts';
import { baseApi } from '@/shared/api';

interface ReturnArguments {
  id: number;
  comment: string;
}

const invalidatesTags = ['School', 'Readiness'] as const;

const schoolApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getReadiness: build.query<Readiness, void>({
      query: () => '/readiness',
      providesTags: ['Readiness'],
    }),
    getSchools: build.query<School[], { municipalityId?: number }>({
      query: (params) => ({ url: '/schools', params }),
      providesTags: ['School'],
    }),
    getSchool: build.query<SchoolDetails, number>({
      query: (id) => `/schools/${id}`,
      providesTags: ['School'],
    }),
    submitSchool: build.mutation<SchoolDetails, number>({
      query: (id) => ({ url: `/schools/${id}/submit`, method: 'POST' }),
      invalidatesTags,
    }),
    acceptSchool: build.mutation<SchoolDetails, number>({
      query: (id) => ({ url: `/schools/${id}/accept`, method: 'POST' }),
      invalidatesTags,
    }),
    returnSchool: build.mutation<SchoolDetails, ReturnArguments>({
      query: ({ id, comment }) => ({
        url: `/schools/${id}/return`,
        method: 'POST',
        body: { comment },
      }),
      invalidatesTags,
    }),
    reopenSchool: build.mutation<SchoolDetails, number>({
      query: (id) => ({ url: `/schools/${id}/reopen`, method: 'POST' }),
      invalidatesTags,
    }),
  }),
});

export const {
  useGetReadinessQuery,
  useGetSchoolsQuery,
  useGetSchoolQuery,
  useSubmitSchoolMutation,
  useAcceptSchoolMutation,
  useReturnSchoolMutation,
  useReopenSchoolMutation,
} = schoolApi;
