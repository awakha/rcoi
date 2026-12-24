import { Body, Controller, Get, HttpCode, Param, ParseIntPipe, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { type ReturnSchoolInput, returnSchoolSchema, type SessionUser } from '@rcoi/contracts';
import { CurrentUser, RequirePermission } from '../auth/decorators.js';
import { ApiZodBody } from '../common/api-schema.decorator.js';
import { ReadinessService } from './readiness.service.js';
import { SchoolsService } from './schools.service.js';

@ApiTags('Школы')
@Controller()
export class SchoolsController {
  constructor(
    private readonly schools: SchoolsService,
    private readonly readiness: ReadinessService,
  ) {}

  @Get('readiness')
  @RequirePermission('readiness.read')
  getReadiness(@CurrentUser() user: SessionUser) {
    return this.readiness.find(user);
  }

  @Get('schools')
  @RequirePermission('schools.read')
  findAll(
    @CurrentUser() user: SessionUser,
    @Query('municipalityId', new ParseIntPipe({ optional: true })) municipalityId?: number,
  ) {
    return this.schools.findAll(user, municipalityId);
  }

  @Get('schools/:id')
  @RequirePermission('schools.read')
  findOne(@CurrentUser() user: SessionUser, @Param('id', ParseIntPipe) id: number) {
    return this.schools.findOne(user, id);
  }

  @Post('schools/:id/submit')
  @HttpCode(200)
  @RequirePermission('schools.submit')
  submit(@CurrentUser() user: SessionUser, @Param('id', ParseIntPipe) id: number) {
    return this.schools.transit(user, id, 'submit');
  }

  @Post('schools/:id/accept')
  @HttpCode(200)
  @RequirePermission('schools.review')
  accept(@CurrentUser() user: SessionUser, @Param('id', ParseIntPipe) id: number) {
    return this.schools.transit(user, id, 'accept');
  }

  @Post('schools/:id/return')
  @HttpCode(200)
  @RequirePermission('schools.review')
  @ApiZodBody(returnSchoolSchema)
  returnToSchool(
    @CurrentUser() user: SessionUser,
    @Param('id', ParseIntPipe) id: number,
    @Body({ schema: returnSchoolSchema }) { comment }: ReturnSchoolInput,
  ) {
    return this.schools.transit(user, id, 'return', comment);
  }

  @Post('schools/:id/reopen')
  @HttpCode(200)
  @RequirePermission('schools.review')
  reopen(@CurrentUser() user: SessionUser, @Param('id', ParseIntPipe) id: number) {
    return this.schools.transit(user, id, 'reopen');
  }
}
