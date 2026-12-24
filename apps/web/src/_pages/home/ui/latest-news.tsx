import type { NewsItem } from '@rcoi/contracts';
import Link from 'next/link';
import { NewsList } from '@/entities/article';
import { ROUTES } from '@/shared/config';
import { Section } from '@/shared/ui';

export function LatestNews({ news }: { news: readonly NewsItem[] }) {
  if (!news.length) return null;

  return (
    <Section aria-labelledby="news-title" className="pt-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 id="news-title">Новости</h2>
        <Link href={ROUTES.news} className="font-semibold text-link">
          Все новости
        </Link>
      </div>
      <NewsList news={news} as="h3" />
    </Section>
  );
}
