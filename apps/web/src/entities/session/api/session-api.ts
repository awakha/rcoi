'use client';

import type { ChangePasswordInput, LoginInput, SessionUser } from '@rcoi/contracts';
import { baseApi } from '@/shared/api';

const sessionApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<SessionUser, LoginInput>({
      query: (body) => ({ url: '/auth/login', method: 'POST', body }),
    }),
    logout: build.mutation<void, void>({
      query: () => ({ url: '/auth/logout', method: 'POST' }),
    }),
    changePassword: build.mutation<void, ChangePasswordInput>({
      query: (body) => ({ url: '/auth/password', method: 'POST', body }),
    }),
  }),
});

export const { useLoginMutation, useLogoutMutation, useChangePasswordMutation } = sessionApi;
