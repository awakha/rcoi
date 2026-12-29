import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import {
  countOf,
  type School,
  SCHOOL_TRANSITIONS,
  type SchoolAction,
  type SchoolDetails,
  type SchoolStatus,
  canTransit,
  type SessionUser,
} from '@rcoi/contracts';
import { AuditService } from '../audit/audit.service.js';
import { getSchoolScope } from '../auth/school-scope.js';
import type { Prisma, Transaction } from '../common/prisma-client.js';
import { PrismaService } from '../common/prisma.service.js';
import { withProblems } from '../participants/problems-filter.js';

const schoolInclude = {
  municipality: { select: { id: true, name: true } },
  _count: { select: { participants: true } },
} satisfies Prisma.SchoolInclude;

type SchoolRecord = Prisma.SchoolGetPayload<{ include: typeof schoolInclude }>;

const AUDIT_MESSAGES: Record<SchoolAction, string> = {
  submit: 'Данные отправлены на проверку',
  accept: 'Данные приняты',
  return: 'Данные возвращены',
  reopen: 'Данные снова на проверке',
};

@Injectable()
export class SchoolsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  async findAll(user: SessionUser, municipalityId?: number): Promise<School[]> {
    const schools = await this.prisma.client.school.findMany({
      where: { AND: [getSchoolScope(user), { municipalityId }] },
      include: schoolInclude,
      orderBy: [{ municipality: { name: 'asc' } }, { id: 'asc' }],
    });
    return schools.map(toSchool);
  }

  async findOne(user: SessionUser, id: number): Promise<SchoolDetails> {
    const school = await this.prisma.client.school.findFirst({
      where: { AND: [getSchoolScope(user), { id }] },
      include: schoolInclude,
    });
    if (!school) throw new NotFoundException('Школа не найдена');

    const problemsCount = await this.countProblems(this.prisma.client, id);
    return { ...toSchool(school), problemsCount };
  }

  async transit(user: SessionUser, id: number, action: SchoolAction, comment?: string) {
    await this.prisma.client.$transaction(async (tx) => {
      const school = await this.lock(tx, user, id);

      if (!canTransit(school.status, action)) {
        throw new ConflictException('Состояние данных уже изменилось. Обновите страницу');
      }
      if (action === 'submit') await this.assertReady(tx, id);

      await tx.school.update({
        where: { id },
        data: {
          status: SCHOOL_TRANSITIONS[action].to,
          reviewComment: comment ?? null,
          submittedAt: action === 'submit' ? new Date() : undefined,
        },
      });
      await this.audit.write(tx, user, `${AUDIT_MESSAGES[action]}: ${school.name}`);
    });
    return this.findOne(user, id);
  }

  /**
   * Закрывает строку школы до конца транзакции. Без этого участника можно было бы
   * изменить ровно в тот момент, когда школа отправляет данные.
   */
  async lock(
    tx: Transaction,
    user: SessionUser,
    id: number,
  ): Promise<{ name: string; status: SchoolStatus }> {
    await tx.$queryRaw`SELECT id FROM "School" WHERE id = ${id} FOR UPDATE`;
    const school = await tx.school.findFirst({
      where: { AND: [getSchoolScope(user), { id }] },
      select: { name: true, status: true },
    });
    if (!school) throw new NotFoundException('Школа не найдена');
    return school;
  }

  private async assertReady(tx: Transaction, id: number) {
    const problems = await this.countProblems(tx, id);
    if (problems) {
      const text = countOf(problems, ['участника', 'участников', 'участников']);
      throw new ConflictException(`Сначала исправьте ошибки у ${text}`);
    }
    if (!(await tx.participant.count({ where: { schoolId: id } }))) {
      throw new ConflictException('Добавьте хотя бы одного участника');
    }
  }

  private countProblems(tx: Transaction, schoolId: number) {
    return tx.participant.count({ where: { AND: [{ schoolId }, withProblems] } });
  }
}

function toSchool({ _count, submittedAt, ...school }: SchoolRecord): School {
  const { id, name, municipality, status, reviewComment } = school;
  return {
    id,
    name,
    municipality,
    status,
    reviewComment,
    submittedAt: submittedAt?.toISOString() ?? null,
    participantsCount: _count.participants,
  };
}
