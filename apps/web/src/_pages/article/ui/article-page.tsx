import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ROUTES } from '@/shared/config';
import { formatFullDate } from '@/shared/lib';
import { getArticle } from '@/shared/server-api';
import { Page, RichText } from '@/shared/ui';

interface ArticlePageProps {
  params: Promise<{ id: string }>;
}

async function findArticle(params: ArticlePageProps['params']) {
  const id = Number((await params).id);
  return Number.isSafeInteger(id) && id > 0 ? getArticle(id) : null;
}

export async function generateArticleMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  return { title: (await findArticle(params))?.title };
}

export async function ArticlePage({ params }: ArticlePageProps) {
  const article = await findArticle(params);
  if (!article) notFound();

  return (
    <Page>
      <Link href={ROUTES.news} className="justify-self-start text-link">
        Все новости
      </Link>
      <article className="grid gap-6">
        <header className="grid gap-3">
          <h1 className="max-w-[20em]">{article.title}</h1>
          <time dateTime={article.publishedAt} className="text-muted">
            {formatFullDate(article.publishedAt)}
          </time>
        </header>
        <RichText source={article.body} />
      </article>
    </Page>
  );
}
