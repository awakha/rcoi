import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import {
  type ParticipantInput,
  participantInputSchema,
  participantsQuerySchema,
  type SessionUser,
} from '@rcoi/contracts';
import type { z } from 'zod';
import { CurrentUser, RequirePermission } from '../auth/decorators.js';
import { ApiZodBody } from '../common/api-schema.decorator.js';
import { ParticipantsService } from './participants.service.js';

@ApiTags('Участники')
@Controller()
export class ParticipantsController {
  constructor(private readonly participants: ParticipantsService) {}

  @Get('schools/:schoolId/participants')
  @RequirePermission('participants.read')
  findPage(
    @CurrentUser() user: SessionUser,
    @Param('schoolId', ParseIntPipe) schoolId: number,
    @Query({ schema: participantsQuerySchema }) query: z.output<typeof participantsQuerySchema>,
  ) {
    return this.participants.findPage(user, schoolId, query);
  }

  @Post('schools/:schoolId/participants')
  @RequirePermission('participants.edit')
  @ApiZodBody(participantInputSchema)
  create(
    @CurrentUser() user: SessionUser,
    @Param('schoolId', ParseIntPipe) schoolId: number,
    @Body({ schema: participantInputSchema }) input: ParticipantInput,
  ) {
    return this.participants.create(user, schoolId, input);
  }

  @Patch('participants/:id')
  @RequirePermission('participants.edit')
  @ApiZodBody(participantInputSchema)
  update(
    @CurrentUser() user: SessionUser,
    @Param('id', ParseIntPipe) id: number,
    @Body({ schema: participantInputSchema }) input: ParticipantInput,
  ) {
    return this.participants.update(user, id, input);
  }

  @Delete('participants/:id')
  @RequirePermission('participants.edit')
  @HttpCode(204)
  delete(@CurrentUser() user: SessionUser, @Param('id', ParseIntPipe) id: number) {
    return this.participants.delete(user, id);
  }
}
