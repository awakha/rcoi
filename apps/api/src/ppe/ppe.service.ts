import { Injectable } from '@nestjs/common';
import type { Municipality, Ppe, PpeInput, SessionUser } from '@rcoi/contracts';
import { AuditService } from '../audit/audit.service.js';
import type { Prisma } from '../common/prisma-client.js';
import { PrismaService } from '../common/prisma.service.js';

const ppeInclude = {
  municipality: { select: { id: true, name: true } },
} satisfies Prisma.PpeInclude;

type PpeRecord = Prisma.PpeGetPayload<{ include: typeof ppeInclude }>;

@Injectable()
export class PpeService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  async findAll(): Promise<Ppe[]> {
    const records = await this.prisma.client.ppe.findMany({
      include: ppeInclude,
      orderBy: { code: 'asc' },
    });
    return records.map(toPpe);
  }

  findMunicipalities(): Promise<Municipality[]> {
    return this.prisma.client.municipality.findMany({ orderBy: { id: 'asc' } });
  }

  async create(user: SessionUser, input: PpeInput): Promise<Ppe> {
    return this.prisma.client.$transaction(async (tx) => {
      const record = await tx.ppe.create({ data: input, include: ppeInclude });
      await this.audit.write(tx, user, `Добавлен ППЭ ${record.code}`);
      return toPpe(record);
    });
  }

  async update(user: SessionUser, id: number, input: PpeInput): Promise<Ppe> {
    return this.prisma.client.$transaction(async (tx) => {
      const record = await tx.ppe.update({ where: { id }, data: input, include: ppeInclude });
      await this.audit.write(tx, user, `Изменён ППЭ ${record.code}`);
      return toPpe(record);
    });
  }

  async delete(user: SessionUser, id: number): Promise<void> {
    await this.prisma.client.$transaction(async (tx) => {
      const { code } = await tx.ppe.delete({ where: { id } });
      await this.audit.write(tx, user, `Удалён ППЭ ${code}`);
    });
  }
}

function toPpe({ updatedAt: _updatedAt, municipalityId: _municipalityId, ...ppe }: PpeRecord): Ppe {
  return ppe;
}
