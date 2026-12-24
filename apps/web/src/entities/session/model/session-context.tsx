'use client';

import type { SessionUser } from '@rcoi/contracts';
import { createContext, type ReactNode, use } from 'react';

const SessionContext = createContext<SessionUser | null>(null);

interface SessionProviderProps {
  user: SessionUser;
  children: ReactNode;
}

export function SessionProvider({ user, children }: SessionProviderProps) {
  return <SessionContext value={user}>{children}</SessionContext>;
}

/** Кто вошёл. Работает только внутри кабинетов: туда без входа не попасть */
export function useSession(): SessionUser {
  const user = use(SessionContext);
  if (!user) throw new Error('useSession вызван вне кабинета');
  return user;
}
