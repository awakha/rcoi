import type { Municipality } from '@rcoi/contracts';
import { hashPassword } from '../auth/password.js';
import type { PrismaClient } from '../common/prisma-client.js';
import { formatParticipantCode } from '../participants/participant-code.js';
import { DEMO_DOCUMENTS, DEMO_NEWS } from './demo/materials.js';
import { createDemoPpe } from './demo/ppe.js';
import { createDemoParticipants, createDemoSchools } from './demo/schools.js';
import { DEMO_PASSWORD, DEMO_USERS } from './demo/users.js';
import { type MunicipalityName, MUNICIPALITIES } from './municipalities.js';

/** Список районов нужен всегда. Повторный запуск ничего не меняет */
export async function seedMunicipalities(prisma: PrismaClient): Promise<Municipality[]> {
  await prisma.municipality.createMany({ data: [...MUNICIPALITIES], skipDuplicates: true });
  return prisma.municipality.findMany({ orderBy: { id: 'asc' } });
}

export async function seedAdmin(prisma: PrismaClient, login: string, password: string) {
  await prisma.user.create({
    data: {
      login: login.trim().toLowerCase(),
      name: 'Администратор сайта',
      role: 'ADMIN',
      passwordHash: await hashPassword(password),
    },
  });
}

export async function seedDemo(prisma: PrismaClient, municipalities: Municipality[]) {
  await seedSchools(prisma, municipalities);
  await prisma.ppe.createMany({ data: municipalities.flatMap(createDemoPpe) });
  await prisma.news.createMany({ data: DEMO_NEWS });
  await prisma.document.createMany({ data: DEMO_DOCUMENTS });
  await seedUsers(prisma);
}

async function seedSchools(prisma: PrismaClient, municipalities: Municipality[]) {
  const drafts = municipalities.flatMap(({ id, name, center }) =>
    createDemoSchools(name as MunicipalityName, center).map((school) => ({
      ...school,
      municipalityId: id,
    })),
  );
  const schools = await prisma.school.createManyAndReturn({
    data: drafts.map(({ participants, status, ...school }) => ({
      ...school,
      status,
      lastNumber: participants,
      submittedAt: status === 'DRAFT' ? null : new Date('2026-12-21T12:00:00+03:00'),
    })),
  });

  const draftByKey = new Map(
    drafts.map((draft) => [`${draft.municipalityId} ${draft.name}`, draft]),
  );
  await prisma.participant.createMany({
    data: schools.flatMap(({ id, municipalityId, name }) => {
      const draft = draftByKey.get(`${municipalityId} ${name}`);
      return (draft ? createDemoParticipants(draft) : []).map((participant, index) => ({
        ...participant,
        schoolId: id,
        code: formatParticipantCode(id, index + 1),
      }));
    }),
  });
}

async function seedUsers(prisma: PrismaClient) {
  const passwordHash = await hashPassword(DEMO_PASSWORD);
  const findId = (record: { id: number } | null) => record?.id ?? null;

  for (const { municipality, school, ...user } of DEMO_USERS) {
    const municipalityId =
      municipality &&
      findId(await prisma.municipality.findUnique({ where: { name: municipality } }));
    const schoolId = school && findId(await prisma.school.findFirst({ where: { name: school } }));

    await prisma.user.create({
      data: {
        ...user,
        passwordHash,
        municipalityId: municipalityId || null,
        schoolId: schoolId || null,
      },
    });
  }
}
