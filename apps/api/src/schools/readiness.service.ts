import { Injectable } from '@nestjs/common';
import {
  getPercent,
  isLagging,
  type MunicipalityReadiness,
  type Readiness,
  type SessionUser,
} from '@rcoi/contracts';
import { getSchoolScope } from '../auth/school-scope.js';
import { PrismaService } from '../common/prisma.service.js';

/** Сводка по районам: сколько участников в школах, чьи данные уже приняты */
@Injectable()
export class ReadinessService {
  constructor(private readonly prisma: PrismaService) {}

  async find(user: SessionUser): Promise<Readiness> {
    const scope = getSchoolScope(user);
    const municipalities = await this.prisma.client.municipality.findMany({
      where: { schools: { some: scope } },
      include: {
        schools: {
          where: scope,
          select: { status: true, _count: { select: { participants: true } } },
        },
        _count: { select: { ppe: true } },
      },
    });

    const rows = municipalities
      .map(({ schools, _count, ...municipality }): MunicipalityReadiness => {
        const participants = sum(schools, (school) => school._count.participants);
        const accepted = schools.filter(({ status }) => status === 'ACCEPTED');
        const verified = sum(accepted, (school) => school._count.participants);

        return {
          ...municipality,
          schools: schools.length,
          participants,
          verified,
          ppe: _count.ppe,
          percent: getPercent(verified, participants),
          isLagging: isLagging(verified, participants),
        };
      })
      .sort((a, b) => a.percent - b.percent || a.name.localeCompare(b.name, 'ru'));

    const participants = sum(rows, (row) => row.participants);
    const verified = sum(rows, (row) => row.verified);
    return {
      participants,
      verified,
      ppe: sum(rows, (row) => row.ppe),
      percent: getPercent(verified, participants),
      municipalities: rows,
    };
  }
}

function sum<Item>(items: Item[], getValue: (item: Item) => number): number {
  return items.reduce((total, item) => total + getValue(item), 0);
}
