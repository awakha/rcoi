'use client';

import type {
  CreateUserInput,
  IssuedPassword,
  Page,
  SchoolOption,
  UserAccount,
  UsersQuery,
} from '@rcoi/contracts';
import { baseApi } from '@/shared/api';

const invalidatesTags = ['User', 'Audit'] as const;

const userApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getUsers: build.query<Page<UserAccount>, UsersQuery>({
      query: (params) => ({ url: '/users', params }),
      providesTags: ['User'],
    }),
    getSchoolOptions: build.query<SchoolOption[], void>({ query: () => '/users/school-options' }),
    createUser: build.mutation<IssuedPassword, CreateUserInput>({
      query: (body) => ({ url: '/users', method: 'POST', body }),
      invalidatesTags,
    }),
    setUserAccess: build.mutation<UserAccount, { id: number; isActive: boolean }>({
      query: ({ id, isActive }) => ({
        url: `/users/${id}/access`,
        method: 'PATCH',
        body: { isActive },
      }),
      invalidatesTags,
    }),
    resetPassword: build.mutation<IssuedPassword, number>({
      query: (id) => ({ url: `/users/${id}/password`, method: 'POST' }),
      invalidatesTags: ['Audit'],
    }),
  }),
});

export const {
  useGetUsersQuery,
  useGetSchoolOptionsQuery,
  useCreateUserMutation,
  useSetUserAccessMutation,
  useResetPasswordMutation,
} = userApi;
