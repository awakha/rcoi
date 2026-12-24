import 'reflect-metadata';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';
import { PrismaService } from '../src/common/prisma.service.js';
import { configureApp } from '../src/create-app.js';
import { DEMO_PASSWORD } from '../src/seed/demo/users.js';
import { seedDemo, seedMunicipalities } from '../src/seed/seed.js';

const ORIGIN = 'http://localhost:3000';

export interface TestApp {
  app: INestApplication;
  prisma: PrismaService['client'];
  close: () => Promise<void>;
}

/** Настоящее приложение и чистая база с примерными данными */
export async function createTestApp(): Promise<TestApp> {
  const module = await Test.createTestingModule({ imports: [AppModule] }).compile();
  const app = module.createNestApplication();
  configureApp(app);
  await app.init();

  const prisma = app.get(PrismaService).client;
  await prisma.$executeRaw`
    TRUNCATE "Municipality", "News", "Document", "User", "AuditEvent" RESTART IDENTITY CASCADE
  `;
  await seedDemo(prisma, await seedMunicipalities(prisma));
  return { app, prisma, close: () => app.close() };
}

/** Клиент с cookie, как у браузера. Без логина это обычный посетитель сайта */
export async function createClient({ app }: TestApp, login?: string) {
  const agent = request.agent(app.getHttpServer()).set('Origin', ORIGIN);
  if (login)
    await agent.post('/api/auth/login').send({ login, password: DEMO_PASSWORD }).expect(200);
  return agent;
}
