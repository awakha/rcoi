import type { SessionUser } from '@rcoi/contracts';
import type { Prisma } from '../common/prisma-client.js';

/**
 * Территория пользователя: какие школы он вообще может видеть.
 * Условие добавляется к каждому запросу о школах и участниках, поэтому чужая школа
 * для пользователя просто не существует.
 */
export function getSchoolScope(user: SessionUser): Prisma.SchoolWhereInput {
  switch (user.role) {
    case 'MINISTRY':
      return {};
    case 'MUNICIPALITY':
      return { municipalityId: user.municipality?.id ?? NOBODY };
    case 'SCHOOL':
      return { id: user.school?.id ?? NOBODY };
    default:
      return { id: NOBODY };
  }
}

/** Такого id в базе не бывает. undefined здесь опасен: Prisma отбросила бы условие */
const NOBODY = -1;
