import type { MetadataRoute } from 'next'
import fs from 'fs'
import path from 'path'
import { SITE_URL, solutions } from '@/lib/site-data'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const staticRoutes = [
    '', '/about', '/products',
    '/solutions', '/integration', '/learn/group-3-uas',
    '/faq', '/news', '/gallery', '/safety', '/contact',
  ]
  const dynamic = [
    ...solutions.map((s) => `/solutions/${s.slug}`),
  ]
  let news: string[] = []
  try {
    const dir = path.join(process.cwd(), 'app', 'news')
    news = fs
      .readdirSync(dir, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => `/news/${d.name}`)
  } catch {}
  return [...staticRoutes, ...dynamic, ...news].map((p) => ({
    url: `${SITE_URL}${p}`,
    lastModified: now,
    priority: p === '' ? 1 : p.startsWith('/products') || p.startsWith('/solutions') ? 0.8 : 0.6,
  }))
}
