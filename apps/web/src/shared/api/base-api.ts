import { createApi, fetchBaseQuery, type BaseQueryFn } from '@reduxjs/toolkit/query/react';
import type { FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query';
import { ROUTES } from '../config';

const rawBaseQuery = fetchBaseQuery({ baseUrl: '/api' });

/** Если сеанс закончился, возвращаем человека на вход, а не показываем пустой кабинет */
const baseQuery: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args,
  api,
  extra,
) => {
  const result = await rawBaseQuery(args, api, extra);
  if (result.error?.status === 401 && window.location.pathname !== ROUTES.login) {
    window.location.assign(ROUTES.login);
  }
  return result;
};

/** Один общий кеш запросов. Сущности добавляют в него свои запросы через injectEndpoints */
export const baseApi = createApi({
  baseQuery,
  tagTypes: ['School', 'Participant', 'Readiness', 'Ppe', 'News', 'Document', 'User', 'Audit'],
  endpoints: () => ({}),
});
