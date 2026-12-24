import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';
import type {
  CreateUserInput,
  IssuedPassword,
  Page,
  SessionUser,
  UserAccount,
} from '@rcoi/contracts';
import { AuditService } from '../audit/audit.service.js';
import { generatePassword, hashPassword } from '../auth/password.js';
import { toSessionUser, userInclude } from '../auth/session-user.js';
import type { Prisma } from '../common/prisma-client.js';
import { PrismaService } from '../common/prisma.service.js';

const PAGE_SIZE = 25;

type UserRecord = Prisma.UserGetPayload<{ include: typeof userInclude }>;

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  async findPage(page: number, search: string): Promise<Page<UserAccount>> {
    const contains = { contains: search, mode: 'insensitive' } as const;
    const where: Prisma.UserWhereInput = search
      ? { OR: [{ name: contains }, { login: contains }] }
      : {};
    const [users, total] = await Promise.all([
      this.prisma.client.user.findMany({
        where,
        include: userInclude,
        orderBy: { id: 'asc' },
        skip: (page - 1) * PAGE_SIZE,
        take: PAGE_SIZE,
      }),
      this.prisma.client.user.count({ where }),
    ]);
    return { items: users.map(toAccount), total, page, pageSize: PAGE_SIZE };
  }

  async create(actor: SessionUser, input: CreateUserInput): Promise<IssuedPassword> {
    const { login, name, role } = input;
    if (await this.prisma.client.user.findUnique({ where: { login } })) {
      const message = 'Такой логин уже занят';
      throw new ConflictException({ message, fields: { login: message } });
    }

    const password = generatePassword();
    const data = {
      login,
      name,
      role,
      passwordHash: await hashPassword(password),
      // Лишняя территория не сохраняется: у министерства её нет
      municipalityId: role === 'MUNICIPALITY' ? input.municipalityId : null,
      schoolId: role === 'SCHOOL' ? input.schoolId : null,
    };
    const user = await this.prisma.client.$transaction(async (tx) => {
      const created = await tx.user.create({ data, include: userInclude });
      await this.audit.write(tx, actor, `Создана учётная запись ${login}: ${name}`);
      return created;
    });
    return { user: toAccount(user), password };
  }

  /** Закрытый доступ действует сразу: все открытые кабинеты этой записи завершаются */
  async setAccess(actor: SessionUser, id: number, isActive: boolean): Promise<UserAccount> {
    this.assertNotSelf(actor, id);
    return this.prisma.client.$transaction(async (tx) => {
      const user = await tx.user.update({
        where: { id },
        data: { isActive },
        include: userInclude,
      });
      if (!isActive) await tx.session.deleteMany({ where: { userId: id } });
      await this.audit.write(tx, actor, `Доступ ${isActive ? 'открыт' : 'закрыт'}: ${user.name}`);
      return toAccount(user);
    });
  }

  async resetPassword(actor: SessionUser, id: number): Promise<IssuedPassword> {
    this.assertNotSelf(actor, id);
    const password = generatePassword();
    const passwordHash = await hashPassword(password);

    const user = await this.prisma.client.$transaction(async (tx) => {
      const updated = await tx.user.update({
        where: { id },
        data: { passwordHash },
        include: userInclude,
      });
      await tx.session.deleteMany({ where: { userId: id } });
      await this.audit.write(tx, actor, `Выдан новый пароль: ${updated.name}`);
      return updated;
    });
    return { user: toAccount(user), password };
  }

  /** Администратор не должен случайно закрыть вход самому себе */
  private assertNotSelf(actor: SessionUser, id: number) {
    if (actor.id === id) {
      throw new BadRequestException('Свою учётную запись здесь изменить нельзя');
    }
  }
}

function toAccount(user: UserRecord): UserAccount {
  const { isActive, lastLoginAt } = user;
  return { ...toSessionUser(user), isActive, lastLoginAt: lastLoginAt?.toISOString() ?? null };
}
