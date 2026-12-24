'use server';

import { updateTag } from 'next/cache';
import { CONTENT_TAGS, type ContentTag } from './content-tags';
import { getSession } from '../server-api/session';

/** После правки в админке открытая часть сайта сразу показывает новые данные */
export async function refreshContent(tag: ContentTag): Promise<void> {
  if (await getSession()) updateTag(CONTENT_TAGS[tag]);
}
