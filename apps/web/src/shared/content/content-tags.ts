export const CONTENT_TAGS = { news: 'news', documents: 'documents', ppe: 'ppe' } as const;
export type ContentTag = keyof typeof CONTENT_TAGS;
