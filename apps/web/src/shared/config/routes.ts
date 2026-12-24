import type { Role } from '@rcoi/contracts';

export const ROUTES = {
  home: '/',
  exams: '/exams',
  scores: '/scores',
  map: '/map',
  documents: '/documents',
  news: '/news',
  login: '/login',

  ministry: '/cabinet/ministry',
  municipality: '/cabinet/municipality',
  school: '/cabinet/school',
  cabinetMap: '/cabinet/map',
  cabinetDocuments: '/cabinet/documents',
  /** Чужой район или школа, к адресу добавляется номер */
  municipalities: '/cabinet/municipalities',
  schools: '/cabinet/schools',
  password: '/cabinet/password',

  materials: '/admin/materials',
  ppe: '/admin/ppe',
  users: '/admin/users',
  audit: '/admin/audit',
} as const;

/** Куда попадает человек сразу после входа */
export const HOME_BY_ROLE = {
  MINISTRY: ROUTES.ministry,
  MUNICIPALITY: ROUTES.municipality,
  SCHOOL: ROUTES.school,
  OPERATOR: ROUTES.materials,
  ADMIN: ROUTES.materials,
} as const satisfies Record<Role, string>;
