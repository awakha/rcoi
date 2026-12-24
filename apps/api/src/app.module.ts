import { Module } from '@nestjs/common';
import { APP_FILTER, APP_GUARD, APP_PIPE } from '@nestjs/core';
import { LoggerModule } from 'nestjs-pino';
import { AuditModule } from './audit/audit.module.js';
import { AccessGuard } from './auth/access.guard.js';
import { AuthModule } from './auth/auth.module.js';
import { CommonModule } from './common/common.module.js';
import { OriginGuard } from './common/origin.guard.js';
import { PrismaExceptionFilter } from './common/prisma-exception.filter.js';
import { createValidationPipe } from './common/validation.pipe.js';
import { loggerOptions } from './config/logger.js';
import { HealthController } from './health/health.controller.js';
import { MaterialsModule } from './materials/materials.module.js';
import { PpeModule } from './ppe/ppe.module.js';
import { ReportsModule } from './reports/reports.module.js';
import { SchoolsModule } from './schools/schools.module.js';
import { UsersModule } from './users/users.module.js';

@Module({
  imports: [
    LoggerModule.forRoot(loggerOptions),
    CommonModule,
    AuditModule,
    AuthModule,
    SchoolsModule,
    PpeModule,
    MaterialsModule,
    UsersModule,
    ReportsModule,
  ],
  controllers: [HealthController],
  providers: [
    { provide: APP_GUARD, useClass: OriginGuard },
    { provide: APP_GUARD, useClass: AccessGuard },
    { provide: APP_PIPE, useFactory: createValidationPipe },
    { provide: APP_FILTER, useClass: PrismaExceptionFilter },
  ],
})
export class AppModule {}
