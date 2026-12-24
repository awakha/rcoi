import { NewsList } from '@/entities/article';
import { getNews } from '@/shared/server-api';
import { EmptyState, Page } from '@/shared/ui';

export async function NewsPage() {
  const news = await getNews();

  return (
    <Page>
      <h1>Новости</h1>
      {news.length ? <NewsList news={news} /> : <EmptyState>Новостей пока нет.</EmptyState>}
    </Page>
  );
}
