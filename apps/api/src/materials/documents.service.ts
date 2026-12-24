import { Injectable, NotFoundException } from '@nestjs/common';
import {
  type DocumentInput,
  type DocumentItem,
  type DocumentMaterial,
  FILE_FORMAT_LABELS,
  FILE_FORMATS,
  type FileFormat,
  type SessionUser,
} from '@rcoi/contracts';
import { AuditService } from '../audit/audit.service.js';
import type { Prisma } from '../common/prisma-client.js';
import { PrismaService } from '../common/prisma.service.js';
import type { DownloadFile } from '../files/download.js';
import { FileStorage } from '../files/file-storage.js';
import { textToSheet } from '../reports/model/text-sheet.js';
import { RenderService } from '../reports/render/render.service.js';

const documentInclude = { files: true } satisfies Prisma.DocumentInclude;

type DocumentRecord = Prisma.DocumentGetPayload<{ include: typeof documentInclude }>;

@Injectable()
export class DocumentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
    private readonly storage: FileStorage,
    private readonly renderer: RenderService,
  ) {}

  async findPublished(): Promise<DocumentItem[]> {
    const documents = await this.prisma.client.document.findMany({
      where: { isPublished: true },
      orderBy: [{ category: 'asc' }, { id: 'asc' }],
    });
    return documents.map(toItem);
  }

  async findAll(): Promise<DocumentMaterial[]> {
    const documents = await this.prisma.client.document.findMany({
      include: documentInclude,
      orderBy: { id: 'desc' },
    });
    return documents.map(toMaterial);
  }

  /** Отдаёт загруженный файл, а если его нет, собирает документ из текста */
  async download(id: number, format: FileFormat): Promise<DownloadFile> {
    const document = await this.prisma.client.document.findFirst({
      where: { id, isPublished: true },
      include: { files: { where: { format } } },
    });
    if (!document) throw new NotFoundException('Документ не найден');

    const [file] = document.files;
    const content = file
      ? await this.storage.read(file.storageKey)
      : await this.renderer.render(textToSheet(document.title, document.body), format);
    return { name: document.title, format, content };
  }

  create(user: SessionUser, input: DocumentInput): Promise<DocumentMaterial> {
    return this.prisma.client.$transaction(async (tx) => {
      const document = await tx.document.create({ data: input, include: documentInclude });
      await this.audit.write(tx, user, `Создан документ «${document.title}»`);
      return toMaterial(document);
    });
  }

  update(user: SessionUser, id: number, input: Partial<DocumentInput>): Promise<DocumentMaterial> {
    return this.prisma.client.$transaction(async (tx) => {
      const document = await tx.document.update({
        where: { id },
        data: input,
        include: documentInclude,
      });
      await this.audit.write(tx, user, `Изменён документ «${document.title}»`);
      return toMaterial(document);
    });
  }

  async delete(user: SessionUser, id: number): Promise<void> {
    const files = await this.prisma.client.$transaction(async (tx) => {
      const document = await tx.document.delete({ where: { id }, include: documentInclude });
      await this.audit.write(tx, user, `Удалён документ «${document.title}»`);
      return document.files;
    });
    await Promise.all(files.map(({ storageKey }) => this.storage.delete(storageKey)));
  }

  async attachFile(user: SessionUser, id: number, content: Buffer, format: FileFormat) {
    const storageKey = await this.storage.save(content, format);
    try {
      const { document, previousKey } = await this.replaceFile(user, id, format, storageKey);
      if (previousKey) await this.storage.delete(previousKey);
      return document;
    } catch (error) {
      await this.storage.delete(storageKey);
      throw error;
    }
  }

  async detachFile(user: SessionUser, id: number, format: FileFormat): Promise<DocumentMaterial> {
    const { document, previousKey } = await this.replaceFile(user, id, format, null);
    if (previousKey) await this.storage.delete(previousKey);
    return document;
  }

  private replaceFile(
    user: SessionUser,
    id: number,
    format: FileFormat,
    storageKey: string | null,
  ) {
    const key = { documentId_format: { documentId: id, format } };

    return this.prisma.client.$transaction(async (tx) => {
      const previous = await tx.documentFile.findUnique({ where: key });
      if (previous) await tx.documentFile.delete({ where: key });

      const document = await tx.document.update({
        where: { id },
        data: {
          updatedAt: new Date(),
          files: storageKey ? { create: { format, storageKey } } : undefined,
        },
        include: documentInclude,
      });
      const action = storageKey ? 'Загружен' : 'Убран';
      const label = FILE_FORMAT_LABELS[format];
      await this.audit.write(tx, user, `${action} файл ${label}: «${document.title}»`);
      return { document: toMaterial(document), previousKey: previous?.storageKey };
    });
  }
}

function toItem(document: Omit<DocumentRecord, 'files'>): DocumentItem {
  const { id, title, category, updatedAt } = document;
  return { id, title, category, updatedAt: updatedAt.toISOString() };
}

function toMaterial(document: DocumentRecord): DocumentMaterial {
  const uploaded = document.files.map(({ format }) => format);
  return {
    ...toItem(document),
    body: document.body,
    isPublished: document.isPublished,
    uploadedFormats: FILE_FORMATS.filter((format) => uploaded.includes(format)),
  };
}
