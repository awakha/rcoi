import { ForbiddenException, Injectable } from '@nestjs/common';
import {
  can,
  EXAM_LABELS,
  findProblems,
  PARTICIPANT_PROBLEM_LABELS,
  PPE_COLUMNS,
  REPORT_PERMISSIONS,
  type ReportKind,
  type ReportQuery,
  SCHOOL_STATUS_LABELS,
  type SessionUser,
  SUBJECT_LABELS,
} from '@rcoi/contracts';
import { AuditService } from '../audit/audit.service.js';
import { getSchoolScope } from '../auth/school-scope.js';
import { PrismaService } from '../common/prisma.service.js';
import type { DownloadFile } from '../files/download.js';
import { PpeService } from '../ppe/ppe.service.js';
import { ReadinessService } from '../schools/readiness.service.js';
import { SchoolsService } from '../schools/schools.service.js';
import type { Column, Sheet } from './model/sheet.js';
import { RenderService } from './render/render.service.js';
import { formatDate, formatDateTime } from './report-date.js';

type Filter = Pick<ReportQuery, 'municipalityId' | 'schoolId'>;
type SheetBuilder = (user: SessionUser, filter: Filter) => Promise<Sheet>;

const AUDIT_ROWS = 5000;
const PPE_WIDTHS: Record<keyof typeof PPE_COLUMNS, number> = {
  code: 2,
  municipality: 4,
  address: 6,
  lat: 2,
  lon: 2,
  exams: 2.5,
  rooms: 2.5,
  seats: 2,
  isAccessible: 2.5,
};

@Injectable()
export class ReportsService {
  private readonly builders: Record<ReportKind, SheetBuilder> = {
    readiness: (user) => this.buildReadiness(user),
    schools: (user, { municipalityId }) => this.buildSchools(user, municipalityId),
    participants: (user, { schoolId }) => this.buildParticipants(user, schoolId),
    ppe: () => this.buildPpe(),
    audit: () => this.buildAudit(),
  };

  constructor(
    private readonly prisma: PrismaService,
    private readonly readiness: ReadinessService,
    private readonly schools: SchoolsService,
    private readonly ppe: PpeService,
    private readonly audit: AuditService,
    private readonly renderer: RenderService,
  ) {}

  async create(user: SessionUser, kind: ReportKind, query: ReportQuery): Promise<DownloadFile> {
    if (!can(user.role, REPORT_PERMISSIONS[kind])) {
      throw new ForbiddenException('У вас нет доступа к этому отчёту');
    }

    const { format, ...filter } = query;
    const sheet = await this.builders[kind](user, filter);
    const content = await this.renderer.render(sheet, format);
    await this.audit.write(
      this.prisma.client,
      user,
      `Выгружен отчёт «${sheet.title}», ${format.toUpperCase()}`,
    );
    return { name: sheet.title, format, content };
  }

  private async buildReadiness(user: SessionUser): Promise<Sheet> {
    const { municipalities, participants, verified, percent } = await this.readiness.find(user);
    return createReport({
      title: 'Готовность муниципалитетов',
      subtitle: `Участников: ${participants}, проверено: ${verified} (${percent}%)`,
      columns: [
        { header: 'Муниципалитет', width: 4 },
        { header: 'Школы', width: 1.5 },
        { header: 'ППЭ', width: 1.5 },
        { header: 'Участники', width: 2 },
        { header: 'Проверено', width: 2 },
        { header: 'Доля, %', width: 1.5 },
        { header: 'Отстаёт', width: 1.5 },
      ],
      rows: municipalities.map((row) => [
        row.name,
        row.schools,
        row.ppe,
        row.participants,
        row.verified,
        row.percent,
        row.isLagging ? 'Да' : 'Нет',
      ]),
    });
  }

  private async buildSchools(user: SessionUser, municipalityId?: number): Promise<Sheet> {
    const schools = await this.schools.findAll(user, municipalityId);
    return createReport({
      title: 'Данные школ',
      subtitle: `Школ: ${schools.length}`,
      columns: [
        { header: 'Муниципалитет', width: 3 },
        { header: 'Школа', width: 3 },
        { header: 'Участники', width: 1.5 },
        { header: 'Состояние', width: 2 },
        { header: 'Отправлено', width: 2 },
      ],
      rows: schools.map((school) => [
        school.municipality.name,
        school.name,
        school.participantsCount,
        SCHOOL_STATUS_LABELS[school.status],
        school.submittedAt ? formatDateTime(new Date(school.submittedAt)) : '',
      ]),
    });
  }

  private async buildParticipants(user: SessionUser, schoolId?: number): Promise<Sheet> {
    const school = await this.schools.findOne(user, schoolId ?? user.school?.id ?? 0);
    const participants = await this.prisma.client.participant.findMany({
      where: { schoolId: school.id, school: getSchoolScope(user) },
      orderBy: { id: 'asc' },
    });
    return createReport({
      title: `Участники ГИА-11: ${school.name}`,
      subtitle: `${school.municipality.name}. Участников: ${participants.length}. Без ФИО, по кодам`,
      columns: [
        { header: 'Код участника', width: 2 },
        { header: 'Класс', width: 1 },
        { header: 'Предметы', width: 5 },
        { header: 'Проверка', width: 3 },
      ],
      rows: participants.map((participant) => [
        participant.code,
        participant.className,
        participant.subjects.map((subject) => SUBJECT_LABELS[subject]).join('; '),
        findProblems(participant)
          .map((problem) => PARTICIPANT_PROBLEM_LABELS[problem])
          .join('; ') || 'Всё заполнено',
      ]),
    });
  }

  /** Столбцы те же, что при загрузке: выгруженный файл можно исправить и загрузить обратно */
  private async buildPpe(): Promise<Sheet> {
    const points = await this.ppe.findAll();
    const keys = Object.keys(PPE_COLUMNS) as (keyof typeof PPE_COLUMNS)[];

    return createReport({
      title: 'Пункты проведения экзаменов',
      subtitle: `Пунктов: ${points.length}`,
      columns: keys.map((key) => ({ header: PPE_COLUMNS[key], width: PPE_WIDTHS[key] })),
      rows: points.map((point) => [
        point.code,
        point.municipality.name,
        point.address,
        point.lat,
        point.lon,
        point.exams.map((exam) => EXAM_LABELS[exam]).join(', '),
        point.rooms,
        point.seats,
        point.isAccessible ? 'Да' : 'Нет',
      ]),
    });
  }

  private async buildAudit(): Promise<Sheet> {
    const events = await this.audit.findLatest(AUDIT_ROWS);
    return createReport({
      title: 'Журнал действий',
      subtitle: `Последние записи: ${events.length}`,
      columns: [
        { header: 'Когда, МСК', width: 2 },
        { header: 'Кто', width: 3 },
        { header: 'Что сделано', width: 5 },
      ],
      rows: events.map(({ createdAt, actor, message }) => [
        formatDateTime(new Date(createdAt)),
        actor,
        message,
      ]),
    });
  }
}

interface ReportParts {
  title: string;
  subtitle: string;
  columns: Column[];
  rows: (string | number)[][];
}

function createReport({ title, subtitle, columns, rows }: ReportParts): Sheet {
  return {
    title,
    subtitle: `${subtitle}. Составлено ${formatDate(new Date())}`,
    isLandscape: true,
    blocks: [{ type: 'table', columns, rows }],
  };
}
