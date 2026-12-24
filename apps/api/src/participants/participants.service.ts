import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import {
  findProblems,
  isEditable,
  type Page,
  type Participant,
  type ParticipantInput,
  type SessionUser,
} from '@rcoi/contracts';
import { getSchoolScope } from '../auth/school-scope.js';
import type { Prisma, Transaction } from '../common/prisma-client.js';
import { PrismaService } from '../common/prisma.service.js';
import { SchoolsService } from '../schools/schools.service.js';
import { formatParticipantCode } from './participant-code.js';
import { withProblems } from './problems-filter.js';

const PAGE_SIZE = 25;

interface ParticipantsFilter {
  page: number;
  filter: 'all' | 'problems';
}

@Injectable()
export class ParticipantsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly schools: SchoolsService,
  ) {}

  async findPage(
    user: SessionUser,
    schoolId: number,
    { page, filter }: ParticipantsFilter,
  ): Promise<Page<Participant>> {
    const where: Prisma.ParticipantWhereInput = {
      AND: [
        { schoolId, school: getSchoolScope(user) },
        ...(filter === 'problems' ? [withProblems] : []),
      ],
    };
    const [items, total] = await Promise.all([
      this.prisma.client.participant.findMany({
        where,
        orderBy: { id: 'asc' },
        skip: (page - 1) * PAGE_SIZE,
        take: PAGE_SIZE,
      }),
      this.prisma.client.participant.count({ where }),
    ]);
    return { items: items.map(toParticipant), total, page, pageSize: PAGE_SIZE };
  }

  async create(user: SessionUser, schoolId: number, input: ParticipantInput) {
    return this.prisma.client.$transaction(async (tx) => {
      await this.lockEditable(tx, user, schoolId);
      const { lastNumber } = await tx.school.update({
        where: { id: schoolId },
        data: { lastNumber: { increment: 1 } },
      });
      const code = formatParticipantCode(schoolId, lastNumber);
      return toParticipant(await tx.participant.create({ data: { ...input, code, schoolId } }));
    });
  }

  async update(user: SessionUser, id: number, input: ParticipantInput) {
    return this.prisma.client.$transaction(async (tx) => {
      await this.lockEditable(tx, user, await this.findSchoolId(tx, id));
      return toParticipant(await tx.participant.update({ where: { id }, data: input }));
    });
  }

  async delete(user: SessionUser, id: number): Promise<void> {
    await this.prisma.client.$transaction(async (tx) => {
      await this.lockEditable(tx, user, await this.findSchoolId(tx, id));
      await tx.participant.delete({ where: { id } });
    });
  }

  private async findSchoolId(tx: Transaction, id: number): Promise<number> {
    const participant = await tx.participant.findUnique({ where: { id } });
    if (!participant) throw new NotFoundException('Участник не найден');
    return participant.schoolId;
  }

  private async lockEditable(tx: Transaction, user: SessionUser, schoolId: number) {
    const { status } = await this.schools.lock(tx, user, schoolId);
    if (!isEditable(status)) {
      throw new ConflictException('Данные уже отправлены, изменить их нельзя');
    }
  }
}

type ParticipantRecord = Prisma.ParticipantGetPayload<object>;

function toParticipant(record: ParticipantRecord): Participant {
  const { id, code, className, subjects, hasConsent } = record;
  return { id, code, className, subjects, hasConsent, problems: findProblems(record) };
}
