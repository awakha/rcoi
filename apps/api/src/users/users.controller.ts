import {
  Body,
  Controller,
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
  type CreateUserInput,
  createUserSchema,
  type SessionUser,
  userAccessSchema,
  usersQuerySchema,
} from '@rcoi/contracts';
import type { z } from 'zod';
import { CurrentUser, RequirePermission } from '../auth/decorators.js';
import { ApiZodBody } from '../common/api-schema.decorator.js';
import { PrismaService } from '../common/prisma.service.js';
import { UsersService } from './users.service.js';

@ApiTags('Пользователи')
@Controller('users')
@RequirePermission('users.manage')
export class UsersController {
  constructor(
    private readonly users: UsersService,
    private readonly prisma: PrismaService,
  ) {}

  @Get()
  findPage(@Query({ schema: usersQuerySchema }) query: z.output<typeof usersQuerySchema>) {
    return this.users.findPage(query.page, query.search);
  }

  /** Только названия школ для формы новой учётной записи, без данных участников */
  @Get('school-options')
  findSchoolOptions() {
    return this.prisma.client.school.findMany({
      select: { id: true, name: true, municipalityId: true },
      orderBy: { id: 'asc' },
    });
  }

  @Post()
  @ApiZodBody(createUserSchema)
  create(
    @CurrentUser() actor: SessionUser,
    @Body({ schema: createUserSchema }) input: CreateUserInput,
  ) {
    return this.users.create(actor, input);
  }

  @Patch(':id/access')
  @ApiZodBody(userAccessSchema)
  setAccess(
    @CurrentUser() actor: SessionUser,
    @Param('id', ParseIntPipe) id: number,
    @Body({ schema: userAccessSchema }) { isActive }: { isActive: boolean },
  ) {
    return this.users.setAccess(actor, id, isActive);
  }

  @Post(':id/password')
  @HttpCode(200)
  resetPassword(@CurrentUser() actor: SessionUser, @Param('id', ParseIntPipe) id: number) {
    return this.users.resetPassword(actor, id);
  }
}
