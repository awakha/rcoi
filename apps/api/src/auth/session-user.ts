import type { SessionUser } from '@rcoi/contracts';
import type { Prisma } from '../common/prisma-client.js';

const territory = { select: { id: true, name: true } } as const;

export const userInclude = {
  school: territory,
  municipality: territory,
} satisfies Prisma.UserInclude;

type UserRecord = Prisma.UserGetPayload<{ include: typeof userInclude }>;

/** Наружу уходит только то, что нужно интерфейсу. Хеш пароля остаётся на сервере */
export function toSessionUser(user: UserRecord): SessionUser {
  const { id, login, name, role, school, municipality } = user;
  return { id, login, name, role, school, municipality };
}
