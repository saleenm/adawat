import { SITE_URL } from '@/lib/site'
import { MetadataRoute } from 'next'
import { TOOLS } from '@/lib/tools'

const BASE = SITE_URL
const LOCALES = ['ar', 'en']

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ['', '/categories', '/about', '/privacy']

  const staticUrls: MetadataRoute.Sitemap = LOCALES.flatMap(locale =>
    staticPages.map(page => ({
      url: `${BASE}/${locale}${page}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: page === '' ? 1 : 0.8,
    }))
  )

  const toolUrls: MetadataRoute.Sitemap = LOCALES.flatMap(locale =>
    TOOLS.map(tool => ({
      url: `${BASE}/${locale}/tools/${tool.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: tool.popular ? 0.9 : 0.7,
    }))
  )

  return [...staticUrls, ...toolUrls]
}
