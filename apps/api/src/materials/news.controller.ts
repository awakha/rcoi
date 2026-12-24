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
  Put,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import {
  type NewsInput,
  newsInputSchema,
  publicationSchema,
  type SessionUser,
} from '@rcoi/contracts';
import { CurrentUser, Public, RequirePermission } from '../auth/decorators.js';
import { ApiZodBody } from '../common/api-schema.decorator.js';
import { NewsService } from './news.service.js';

@ApiTags('Новости')
@Controller()
@RequirePermission('materials.manage')
export class NewsController {
  constructor(private readonly news: NewsService) {}

  @Public()
  @Get('news')
  findPublished() {
    return this.news.findPublished();
  }

  @Public()
  @Get('news/:id')
  findArticle(@Param('id', ParseIntPipe) id: number) {
    return this.news.findArticle(id);
  }

  @Get('admin/news')
  findAll() {
    return this.news.findAll();
  }

  @Post('admin/news')
  @ApiZodBody(newsInputSchema)
  create(@CurrentUser() user: SessionUser, @Body({ schema: newsInputSchema }) input: NewsInput) {
    return this.news.create(user, input);
  }

  @Put('admin/news/:id')
  @ApiZodBody(newsInputSchema)
  update(
    @CurrentUser() user: SessionUser,
    @Param('id', ParseIntPipe) id: number,
    @Body({ schema: newsInputSchema }) input: NewsInput,
  ) {
    return this.news.update(user, id, input);
  }

  @Patch('admin/news/:id/publication')
  @ApiZodBody(publicationSchema)
  publish(
    @CurrentUser() user: SessionUser,
    @Param('id', ParseIntPipe) id: number,
    @Body({ schema: publicationSchema }) input: { isPublished: boolean },
  ) {
    return this.news.update(user, id, input);
  }

  @Delete('admin/news/:id')
  @HttpCode(204)
  delete(@CurrentUser() user: SessionUser, @Param('id', ParseIntPipe) id: number) {
    return this.news.delete(user, id);
  }
}
