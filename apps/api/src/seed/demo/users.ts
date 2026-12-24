import type { Role } from '@rcoi/contracts';
import type { MunicipalityName } from '../municipalities.js';

/** Один пароль на все демонстрационные записи. Рабочая база с ним не создаётся, см. main.ts */
export const DEMO_PASSWORD = 'demo-rcoi-2027';

interface DemoUser {
  login: string;
  name: string;
  role: Role;
  municipality?: MunicipalityName;
  school?: string;
  isActive?: boolean;
}

export const DEMO_USERS: DemoUser[] = [
  { login: 'admin', name: 'Администратор сайта', role: 'ADMIN' },
  { login: 'operator', name: 'Редактор РЦОИ', role: 'OPERATOR' },
  { login: 'ministry', name: 'Министерство образования', role: 'MINISTRY' },
  {
    login: 'gudermes',
    name: 'Отдел образования, Гудермес',
    role: 'MUNICIPALITY',
    municipality: 'Гудермесский район',
  },
  {
    login: 'shali',
    name: 'Отдел образования, Шали',
    role: 'MUNICIPALITY',
    municipality: 'Шалинский район',
  },
  { login: 'school7', name: 'Школа № 7, Гудермес', role: 'SCHOOL', school: 'Школа № 7, Гудермес' },
  {
    login: 'school5',
    name: 'Школа № 5, Гудермес',
    role: 'SCHOOL',
    school: 'Школа № 5, Гудермес',
    isActive: false,
  },
];
