import type { DocumentItem, Municipality, NewsArticle, NewsItem, Ppe } from '@rcoi/contracts';
import { ApiError, getPublic } from './client';
import { CONTENT_TAGS } from '../content/content-tags';

export const getNews = () => getPublic<NewsItem[]>('/news', CONTENT_TAGS.news);
export const getDocuments = () => getPublic<DocumentItem[]>('/documents', CONTENT_TAGS.documents);
export const getPpe = () => getPublic<Ppe[]>('/ppe', CONTENT_TAGS.ppe);
export const getMunicipalities = () =>
  getPublic<Municipality[]>('/municipalities', CONTENT_TAGS.ppe);

export async function getArticle(id: number): Promise<NewsArticle | null> {
  try {
    return await getPublic<NewsArticle>(`/news/${id}`, CONTENT_TAGS.news);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}
