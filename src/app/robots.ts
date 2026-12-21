import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/site-url'
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: ['/', '/api/media/'], disallow: ['/admin', '/api/', '/booking/'] }, sitemap: `${siteUrl}/sitemap.xml` }
}
