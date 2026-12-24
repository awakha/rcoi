import type { Role } from '@rcoi/contracts';
import { getSidebarLinks } from './get-links';

const COMMON = ['/cabinet/map', '/cabinet/documents'];

it.each<[Role, string[]]>([
  ['SCHOOL', ['/cabinet/school']],
  ['MUNICIPALITY', ['/cabinet/municipality']],
  ['MINISTRY', ['/cabinet/ministry']],
  ['OPERATOR', ['/admin/materials', '/admin/ppe']],
  ['ADMIN', ['/admin/materials', '/admin/ppe', '/admin/users', '/admin/audit']],
])('%s видит в меню только свои разделы', (role, expected) => {
  expect(getSidebarLinks(role).map(({ href }) => href)).toEqual([...expected, ...COMMON]);
});
