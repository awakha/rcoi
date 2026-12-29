import { createHash, randomBytes } from 'node:crypto';
import { Injectable } from '@nestjs/common';
import type { SessionUser } from '@rcoi/contracts';
import { PrismaService } from '../common/prisma.service.js';
import { toSessionUser, userInclude } from './session-user.js';

export const SESSION_HOURS = 12;

const hashToken = (token: string) => createHash('sha256').update(token).digest('hex');

@Injectable()
export class SessionService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number): Promise<string> {
    const token = randomBytes(32).toString('base64url');
    const expiresAt = new Date(Date.now() + SESSION_HOURS * 60 * 60 * 1000);

    await this.prisma.client.$transaction([
      this.prisma.client.session.deleteMany({ where: { expiresAt: { lt: new Date() } } }),
      this.prisma.client.session.create({
        data: { tokenHash: hashToken(token), userId, expiresAt },
      }),
    ]);
    return token;
  }

  async findUser(token: string): Promise<SessionUser | null> {
    const session = await this.prisma.client.session.findUnique({
      where: {
        tokenHash: hashToken(token),
        expiresAt: { gt: new Date() },
        user: { isActive: true },
      },
      include: { user: { include: userInclude } },
    });
    return session && toSessionUser(session.user);
  }

  async delete(token: string): Promise<void> {
    await this.prisma.client.session.deleteMany({ where: { tokenHash: hashToken(token) } });
  }
}
