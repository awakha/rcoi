import { z } from 'zod';
import { ROLES, type Role } from '../access/roles.js';
import { pageSchema, requiredText } from '../lib/validation.js';

export const loginSchema = z.object({
  login: requiredText('Введите логин', 50),
  password: z.string().min(1, 'Введите пароль').max(200),
});
export type LoginInput = z.infer<typeof loginSchema>;

/** Кто вошёл. Для школы и муниципалитета указана их территория */
export interface SessionUser {
  id: number;
  login: string;
  name: string;
  role: Role;
  school: { id: number; name: string } | null;
  municipality: { id: number; name: string } | null;
}

export interface UserAccount extends SessionUser {
  isActive: boolean;
  lastLoginAt: string | null;
}

export const newPasswordSchema = z
  .string()
  .min(10, 'Не короче 10 символов')
  .max(200, 'Не длиннее 200 символов');

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Введите текущий пароль').max(200),
    newPassword: newPasswordSchema,
  })
  .refine(({ currentPassword, newPassword }) => currentPassword !== newPassword, {
    path: ['newPassword'],
    message: 'Новый пароль совпадает со старым',
  });
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;

const territoryId = z.number().int().positive().nullable();

export const createUserSchema = z
  .object({
    login: z
      .string()
      .trim()
      .toLowerCase()
      .regex(/^[a-z0-9._-]{3,50}$/, 'От 3 символов: латинские буквы, цифры, точка, дефис'),
    name: requiredText('Укажите организацию или должность', 200),
    role: z.enum(ROLES, { error: 'Выберите роль' }),
    municipalityId: territoryId,
    schoolId: territoryId,
  })
  .superRefine(({ role, municipalityId, schoolId }, context) => {
    if (role === 'MUNICIPALITY' && !municipalityId) {
      context.addIssue({ code: 'custom', path: ['municipalityId'], message: 'Выберите район' });
    }
    if (role === 'SCHOOL' && !schoolId) {
      context.addIssue({ code: 'custom', path: ['schoolId'], message: 'Выберите школу' });
    }
  });
export type CreateUserInput = z.infer<typeof createUserSchema>;

export const userAccessSchema = z.object({ isActive: z.boolean() });

export const usersQuerySchema = z.object({
  page: pageSchema,
  search: z.string().trim().max(100).default(''),
});
export type UsersQuery = z.input<typeof usersQuerySchema>;

/** Временный пароль показываем администратору один раз, в базе хранится только хеш */
export interface IssuedPassword {
  user: UserAccount;
  password: string;
}

export interface SchoolOption {
  id: number;
  name: string;
  municipalityId: number;
}
