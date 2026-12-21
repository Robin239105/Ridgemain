import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/site-url'
import { getAreas, getGuides, getLegalPages, getServices, servicePath } from '@/lib/data'
import { tradeKeys } from '@/lib/trades'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, areas, guides, legal] = await Promise.all([getServices(), getAreas(), getGuides(), getLegalPages()])
  return [
    ...['', '/services', '/areas', '/quote', '/book', '/emergency', '/work', '/care-plans', '/reviews', '/guides', '/faq', '/about', '/contact', ...tradeKeys.map((t) => `/services/${t}`)].map((p) => ({ url: siteUrl + p })),
    ...services.map((s) => ({ url: siteUrl + servicePath(s), lastModified: s.updatedAt })),
    ...areas.map((a) => ({ url: `${siteUrl}/areas/${a.slug}`, lastModified: a.updatedAt })),
    ...guides.map((g) => ({ url: `${siteUrl}/guides/${g.slug}`, lastModified: g.updatedAt })),
    ...legal.map((l) => ({ url: `${siteUrl}/legal/${l.slug}`, lastModified: l.updatedAt })),
  ]
}
