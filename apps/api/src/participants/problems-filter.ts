import type { Prisma } from '../common/prisma-client.js';

/**
 * То же правило, что findProblems из общих схем, но для запроса к базе.
 * Тест API сверяет, что оба способа находят одних и тех же участников.
 */
export const withProblems: Prisma.ParticipantWhereInput = {
  OR: [
    { hasConsent: false },
    { NOT: { subjects: { has: 'RUSSIAN' } } },
    { NOT: { subjects: { hasSome: ['MATH_BASE', 'MATH_PROFILE'] } } },
    { subjects: { hasEvery: ['MATH_BASE', 'MATH_PROFILE'] } },
  ],
};
