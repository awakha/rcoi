import type { SessionUser } from '@rcoi/contracts';
import { cache } from 'react';
import { ApiError, getPrivate } from './client';

/** Кто вошёл. cache объединяет повторные вызовы в пределах одной страницы */
export const getSession = cache(async (): Promise<SessionUser | null> => {
  try {
    return await getPrivate<SessionUser>('/auth/me');
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return null;
    throw error;
  }
});
