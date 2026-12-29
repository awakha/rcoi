import type { NewsItem } from '@rcoi/contracts';
import Link from 'next/link';
import { ROUTES } from '@/shared/config';
import { formatDay } from '@/shared/lib';

interface NewsListProps {
  news: readonly NewsItem[];
  /** Уровень заголовка зависит от места на странице */
  as?: 'h2' | 'h3';
}

export function NewsList({ news, as: Title = 'h2' }: NewsListProps) {
  return (
    <ul>
      {news.map(({ id, title, publishedAt }) => (
        <li
          key={id}
          className="grid items-baseline gap-x-8 gap-y-1 border-t border-line py-4 sm:grid-cols-[7.5rem_minmax(0,1fr)]"
        >
          <time dateTime={publishedAt} className="text-muted">
            {formatDay(publishedAt)}
          </time>
          <Title className="text-lg leading-snug font-medium tracking-normal">
            <Link
              href={`${ROUTES.news}/${id}`}
              className="transition-colors duration-180 hover:text-accent hover:underline"
            >
              {title}
            </Link>
          </Title>
        </li>
      ))}
    </ul>
  );
}
