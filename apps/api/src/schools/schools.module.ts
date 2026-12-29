import { Module } from '@nestjs/common';
import { ParticipantsController } from '../participants/participants.controller.js';
import { ParticipantsService } from '../participants/participants.service.js';
import { ReadinessService } from './readiness.service.js';
import { SchoolsController } from './schools.controller.js';
import { SchoolsService } from './schools.service.js';

@Module({
  controllers: [SchoolsController, ParticipantsController],
  providers: [SchoolsService, ReadinessService, ParticipantsService],
  exports: [SchoolsService, ReadinessService],
})
export class SchoolsModule {}
