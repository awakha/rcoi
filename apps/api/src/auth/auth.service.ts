import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import type { ChangePasswordInput, LoginInput, SessionUser } from '@rcoi/contracts';
import { AuditService } from '../audit/audit.service.js';
import { PrismaService } from '../common/prisma.service.js';
import { hashPassword, verifyPassword } from './password.js';
import { toSessionUser, userInclude } from './session-user.js';
import { SessionService } from './session.service.js';

@Injectable()
export class AuthService {
  /** Сверяем пароль и для неизвестного логина, чтобы время ответа его не выдавало */
  private readonly dummyHash = hashPassword('no-such-user');

  constructor(
    private readonly prisma: PrismaService,
    private readonly sessions: SessionService,
    private readonly audit: AuditService,
  ) {}

  async login({ login, password }: LoginInput): Promise<{ token: string; user: SessionUser }> {
    const user = await this.prisma.client.user.findUnique({
      where: { login: login.toLowerCase() },
      include: userInclude,
    });
    const isValid = await verifyPassword(password, user?.passwordHash ?? (await this.dummyHash));

    if (!user || !isValid || !user.isActive) {
      throw new UnauthorizedException('Неверный логин или пароль');
    }

    await this.prisma.client.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });
    return { token: await this.sessions.create(user.id), user: toSessionUser(user) };
  }

  /** После смены пароля все открытые кабинеты этой учётной записи закрываются */
  async changePassword(user: SessionUser, input: ChangePasswordInput): Promise<string> {
    const { passwordHash } = await this.prisma.client.user.findUniqueOrThrow({
      where: { id: user.id },
    });
    if (!(await verifyPassword(input.currentPassword, passwordHash))) {
      const message = 'Текущий пароль не подошёл';
      throw new BadRequestException({ message, fields: { currentPassword: message } });
    }

    const newHash = await hashPassword(input.newPassword);
    await this.prisma.client.$transaction(async (tx) => {
      await tx.user.update({ where: { id: user.id }, data: { passwordHash: newHash } });
      await tx.session.deleteMany({ where: { userId: user.id } });
      await this.audit.write(tx, user, 'Пароль изменён');
    });
    return this.sessions.create(user.id);
  }
}
