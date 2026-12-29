import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseEnumPipe,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  Query,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { ApiConsumes, ApiTags } from '@nestjs/swagger';
import {
  type DocumentInput,
  documentInputSchema,
  FILE_FORMATS,
  type FileFormat,
  fileFormatSchema,
  publicationSchema,
  type SessionUser,
} from '@rcoi/contracts';
import { CurrentUser, Public, RequirePermission } from '../auth/decorators.js';
import { ApiZodBody } from '../common/api-schema.decorator.js';
import { toDownload } from '../files/download.js';
import { assertFile, fileInterceptor } from '../files/upload.js';
import { DocumentsService } from './documents.service.js';

@ApiTags('Документы')
@Controller()
@RequirePermission('materials.manage')
export class DocumentsController {
  constructor(private readonly documents: DocumentsService) {}

  @Public()
  @Get('documents')
  findPublished() {
    return this.documents.findPublished();
  }

  @Public()
  @Get('documents/:id/download')
  async download(
    @Param('id', ParseIntPipe) id: number,
    @Query({ schema: fileFormatSchema }) { format }: { format: FileFormat },
  ) {
    return toDownload(await this.documents.download(id, format));
  }

  @Get('admin/documents')
  findAll() {
    return this.documents.findAll();
  }

  @Post('admin/documents')
  @ApiZodBody(documentInputSchema)
  create(
    @CurrentUser() user: SessionUser,
    @Body({ schema: documentInputSchema }) input: DocumentInput,
  ) {
    return this.documents.create(user, input);
  }

  @Put('admin/documents/:id')
  @ApiZodBody(documentInputSchema)
  update(
    @CurrentUser() user: SessionUser,
    @Param('id', ParseIntPipe) id: number,
    @Body({ schema: documentInputSchema }) input: DocumentInput,
  ) {
    return this.documents.update(user, id, input);
  }

  @Patch('admin/documents/:id/publication')
  @ApiZodBody(publicationSchema)
  publish(
    @CurrentUser() user: SessionUser,
    @Param('id', ParseIntPipe) id: number,
    @Body({ schema: publicationSchema }) input: { isPublished: boolean },
  ) {
    return this.documents.update(user, id, input);
  }

  @Delete('admin/documents/:id')
  @HttpCode(204)
  delete(@CurrentUser() user: SessionUser, @Param('id', ParseIntPipe) id: number) {
    return this.documents.delete(user, id);
  }

  @Post('admin/documents/:id/files')
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(fileInterceptor)
  attachFile(
    @CurrentUser() user: SessionUser,
    @Param('id', ParseIntPipe) id: number,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    const { content, format } = assertFile(file, FILE_FORMATS);
    return this.documents.attachFile(user, id, content, format);
  }

  @Delete('admin/documents/:id/files/:format')
  detachFile(
    @CurrentUser() user: SessionUser,
    @Param('id', ParseIntPipe) id: number,
    @Param('format', new ParseEnumPipe(FILE_FORMATS)) format: FileFormat,
  ) {
    return this.documents.detachFile(user, id, format);
  }
}
