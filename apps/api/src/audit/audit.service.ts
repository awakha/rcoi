import { Injectable } from '@nestjs/common';
import type { AuditEvent, Page, SessionUser } from '@rcoi/contracts';
import type { Transaction } from '../common/prisma-client.js';
import { PrismaService } from '../common/prisma.service.js';

const PAGE_SIZE = 30;

@Injectable()
export class AuditService {
  constructor(private readonly prisma: PrismaService) {}

  /** Пишется в той же транзакции, что и само действие: либо сохранится всё, либо ничего */
  async write(tx: Transaction, actor: SessionUser, message: string): Promise<void> {
    await tx.auditEvent.create({ data: { actorId: actor.id, actorName: actor.name, message } });
  }

  async findPage(page: number): Promise<Page<AuditEvent>> {
    const [events, total] = await Promise.all([
      this.findLatest(PAGE_SIZE, (page - 1) * PAGE_SIZE),
      this.prisma.client.auditEvent.count(),
    ]);
    return { items: events, total, page, pageSize: PAGE_SIZE };
  }

  async findLatest(take: number, skip = 0): Promise<AuditEvent[]> {
    const events = await this.prisma.client.auditEvent.findMany({
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      take,
      skip,
    });
    return events.map(({ id, createdAt, actorName, message }) => ({
      id,
      createdAt: createdAt.toISOString(),
      actor: actorName,
      message,
    }));
  }
}
