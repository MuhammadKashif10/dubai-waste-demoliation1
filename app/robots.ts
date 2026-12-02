import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site';

// All crawlers, including AI search crawlers, may read the public pages.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }],
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
