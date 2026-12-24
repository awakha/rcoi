import { Injectable, type OnModuleDestroy, type OnModuleInit } from '@nestjs/common';
import { env } from '../config/env.js';
import { createPrismaClient, PrismaClient } from './prisma-client.js';

@Injectable()
export class PrismaService implements OnModuleInit, OnModuleDestroy {
  readonly client: PrismaClient = createPrismaClient(env.DATABASE_URL);

  async onModuleInit() {
    await this.client.$connect();
  }

  async onModuleDestroy() {
    await this.client.$disconnect();
  }
}
