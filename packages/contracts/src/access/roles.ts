export const ROLES = ['SCHOOL', 'MUNICIPALITY', 'MINISTRY', 'OPERATOR', 'ADMIN'] as const;
export type Role = (typeof ROLES)[number];

export const ROLE_LABELS: Record<Role, string> = {
  SCHOOL: 'Школа',
  MUNICIPALITY: 'Муниципалитет',
  MINISTRY: 'Министерство',
  OPERATOR: 'Оператор РЦОИ',
  ADMIN: 'Администратор',
};
