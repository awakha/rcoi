'use client';

import type { Municipality, Ppe, PpeImportResult, PpeInput } from '@rcoi/contracts';
import { baseApi } from '@/shared/api';

const ppeApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getPpe: build.query<Ppe[], void>({ query: () => '/ppe', providesTags: ['Ppe'] }),
    getMunicipalities: build.query<Municipality[], void>({ query: () => '/municipalities' }),
    savePpe: build.mutation<Ppe, { id?: number; input: PpeInput }>({
      query: ({ id, input }) => ({
        url: id ? `/ppe/${id}` : '/ppe',
        method: id ? 'PUT' : 'POST',
        body: input,
      }),
      invalidatesTags: ['Ppe', 'Audit'],
    }),
    deletePpe: build.mutation<void, number>({
      query: (id) => ({ url: `/ppe/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Ppe', 'Audit'],
    }),
    importPpe: build.mutation<PpeImportResult, File>({
      query: (file) => {
        const body = new FormData();
        body.append('file', file);
        return { url: '/ppe/import', method: 'POST', body };
      },
      invalidatesTags: ['Ppe', 'Audit'],
    }),
  }),
});

export const {
  useGetPpeQuery,
  useGetMunicipalitiesQuery,
  useSavePpeMutation,
  useDeletePpeMutation,
  useImportPpeMutation,
} = ppeApi;
