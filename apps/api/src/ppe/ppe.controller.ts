import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { ApiConsumes, ApiTags } from '@nestjs/swagger';
import { type PpeInput, ppeInputSchema, type SessionUser } from '@rcoi/contracts';
import { CurrentUser, Public, RequirePermission } from '../auth/decorators.js';
import { ApiZodBody } from '../common/api-schema.decorator.js';
import { assertFile, fileInterceptor } from '../files/upload.js';
import { PpeImportService } from './ppe-import.service.js';
import { PpeService } from './ppe.service.js';

@ApiTags('ППЭ')
@Controller()
export class PpeController {
  constructor(
    private readonly ppe: PpeService,
    private readonly importer: PpeImportService,
  ) {}

  @Public()
  @Get('municipalities')
  findMunicipalities() {
    return this.ppe.findMunicipalities();
  }

  @Public()
  @Get('ppe')
  findAll() {
    return this.ppe.findAll();
  }

  @Post('ppe')
  @RequirePermission('ppe.manage')
  @ApiZodBody(ppeInputSchema)
  create(@CurrentUser() user: SessionUser, @Body({ schema: ppeInputSchema }) input: PpeInput) {
    return this.ppe.create(user, input);
  }

  @Put('ppe/:id')
  @RequirePermission('ppe.manage')
  @ApiZodBody(ppeInputSchema)
  update(
    @CurrentUser() user: SessionUser,
    @Param('id', ParseIntPipe) id: number,
    @Body({ schema: ppeInputSchema }) input: PpeInput,
  ) {
    return this.ppe.update(user, id, input);
  }

  @Delete('ppe/:id')
  @RequirePermission('ppe.manage')
  @HttpCode(204)
  delete(@CurrentUser() user: SessionUser, @Param('id', ParseIntPipe) id: number) {
    return this.ppe.delete(user, id);
  }

  @Post('ppe/import')
  @HttpCode(200)
  @RequirePermission('ppe.manage')
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(fileInterceptor)
  import(@CurrentUser() user: SessionUser, @UploadedFile() file?: Express.Multer.File) {
    return this.importer.import(user, assertFile(file, ['xlsx']).content);
  }
}
