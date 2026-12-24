'use client';

import type { Page, Participant, ParticipantInput, ParticipantsQuery } from '@rcoi/contracts';
import { baseApi } from '@/shared/api';

interface SaveArguments {
  schoolId: number;
  /** Без id создаётся новый участник */
  id?: number;
  input: ParticipantInput;
}

const participantApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getParticipants: build.query<Page<Participant>, ParticipantsQuery & { schoolId: number }>({
      query: ({ schoolId, ...params }) => ({ url: `/schools/${schoolId}/participants`, params }),
      providesTags: ['Participant'],
    }),
    saveParticipant: build.mutation<Participant, SaveArguments>({
      query: ({ schoolId, id, input }) => ({
        url: id ? `/participants/${id}` : `/schools/${schoolId}/participants`,
        method: id ? 'PATCH' : 'POST',
        body: input,
      }),
      invalidatesTags: ['Participant', 'School'],
    }),
    deleteParticipant: build.mutation<void, number>({
      query: (id) => ({ url: `/participants/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Participant', 'School'],
    }),
  }),
});

export const { useGetParticipantsQuery, useSaveParticipantMutation, useDeleteParticipantMutation } =
  participantApi;
