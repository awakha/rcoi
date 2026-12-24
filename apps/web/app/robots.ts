import type { MetadataRoute } from 'next';
import { IS_DEMO } from '@/shared/config';

export default function robots(): MetadataRoute.Robots {
  const rules = IS_DEMO
    ? { userAgent: '*', disallow: '/' }
    : { userAgent: '*', disallow: ['/cabinet', '/admin', '/login'] };
  return { rules };
}
