import { Injectable, NotFoundException } from '@nestjs/common';
import type { NewsArticle, NewsInput, NewsItem, NewsMaterial, SessionUser } from '@rcoi/contracts';
import { AuditService } from '../audit/audit.service.js';
import type { Prisma } from '../common/prisma-client.js';
import { PrismaService } from '../common/prisma.service.js';

type NewsRecord = Prisma.NewsGetPayload<object>;

@Injectable()
export class NewsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  async findPublished(): Promise<NewsItem[]> {
    const news = await this.prisma.client.news.findMany({
      where: { isPublished: true },
      orderBy: [{ publishedAt: 'desc' }, { id: 'desc' }],
      take: 100,
    });
    return news.map((item) => ({
      id: item.id,
      title: item.title,
      publishedAt: getDate(item).toISOString(),
    }));
  }

  async findArticle(id: number): Promise<NewsArticle> {
    const item = await this.prisma.client.news.findFirst({ where: { id, isPublished: true } });
    if (!item) throw new NotFoundException('Новость не найдена');
    return toArticle(item);
  }

  async findAll(): Promise<NewsMaterial[]> {
    const news = await this.prisma.client.news.findMany({ orderBy: { id: 'desc' } });
    return news.map(toMaterial);
  }

  create(user: SessionUser, input: NewsInput): Promise<NewsMaterial> {
    return this.prisma.client.$transaction(async (tx) => {
      const publishedAt = input.isPublished ? new Date() : null;
      const item = await tx.news.create({ data: { ...input, publishedAt } });
      await this.audit.write(tx, user, `Создана новость «${item.title}»`);
      return toMaterial(item);
    });
  }

  /** Дата публикации ставится один раз: исправленная опечатка не поднимает старую новость */
  update(user: SessionUser, id: number, input: Partial<NewsInput>): Promise<NewsMaterial> {
    return this.prisma.client.$transaction(async (tx) => {
      const before = await tx.news.findUniqueOrThrow({ where: { id } });
      const publishedAt = before.publishedAt ?? (input.isPublished ? new Date() : null);
      const item = await tx.news.update({ where: { id }, data: { ...input, publishedAt } });
      await this.audit.write(tx, user, `Изменена новость «${item.title}»`);
      return toMaterial(item);
    });
  }

  async delete(user: SessionUser, id: number): Promise<void> {
    await this.prisma.client.$transaction(async (tx) => {
      const { title } = await tx.news.delete({ where: { id } });
      await this.audit.write(tx, user, `Удалена новость «${title}»`);
    });
  }
}

const getDate = ({ publishedAt, updatedAt }: NewsRecord) => publishedAt ?? updatedAt;

function toArticle(item: NewsRecord): NewsArticle {
  const { id, title, body } = item;
  return { id, title, body, publishedAt: getDate(item).toISOString() };
}

function toMaterial(item: NewsRecord): NewsMaterial {
  const { isPublished, updatedAt } = item;
  return { ...toArticle(item), isPublished, updatedAt: updatedAt.toISOString() };
}
