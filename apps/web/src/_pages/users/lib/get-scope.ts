import { can, type UserAccount } from '@rcoi/contracts';

/** Какие данные открыты этому человеку */
export function getScope({ role, school, municipality }: UserAccount): string {
  if (role === 'SCHOOL') return school?.name ?? 'Школа не указана';
  if (role === 'MUNICIPALITY') return municipality?.name ?? 'Район не указан';
  return can(role, 'readiness.read') ? 'Вся республика' : 'Управление сайтом';
}
