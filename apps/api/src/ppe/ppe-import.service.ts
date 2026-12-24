import { Injectable } from '@nestjs/common';
import type { PpeImportResult, SessionUser } from '@rcoi/contracts';
import { AuditService } from '../audit/audit.service.js';
import { PrismaService } from '../common/prisma.service.js';
import { parsePpeWorkbook } from './ppe-workbook.js';
import { PpeService } from './ppe.service.js';

/**
 * Загружает список ППЭ из Excel. ППЭ с известным кодом обновляются, новые добавляются.
 * Если в файле есть ошибки, не сохраняется ничего: наполовину загруженный список опаснее старого.
 */
@Injectable()
export class PpeImportService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly ppe: PpeService,
    private readonly audit: AuditService,
  ) {}

  async import(user: SessionUser, content: Buffer): Promise<PpeImportResult> {
    const { valid, errors } = await parsePpeWorkbook(content, await this.ppe.findMunicipalities());
    if (errors.length) return { created: 0, updated: 0, errors };

    return this.prisma.client.$transaction(
      async (tx) => {
        const codes = valid.map(({ code }) => code);
        const updated = await tx.ppe.count({ where: { code: { in: codes } } });

        for (const input of valid) {
          await tx.ppe.upsert({ where: { code: input.code }, create: input, update: input });
        }
        const created = valid.length - updated;
        const summary = `новых ${created}, обновлено ${updated}`;
        await this.audit.write(tx, user, `Загружен список ППЭ из Excel: ${summary}`);
        return { created, updated, errors };
      },
      { timeout: 30_000 },
    );
  }
}
