import type { MetadataRoute } from 'next'
import { SITE, PRODUCTS } from '@/lib/aeo/facts'
import { GUIDES } from '@/lib/aeo/guides'
import { COMPARISONS } from '@/lib/aeo/comparisons'

/** Full replacement: the ten URLs live today plus the new AEO pages. */
export default function sitemap(): MetadataRoute.Sitemap {
  const existing = [
    '',
    '/shop/kava-root-powder',
    '/kava-bar-san-bruno',
    '/wholesale',
    '/our-quality',
    '/our-story',
    '/how-to-make-kava',
    ...PRODUCTS.map((p) => `/products/${p.slug}`),
  ]
  return [
    ...existing.map((p) => ({ url: `${SITE}${p}` })),
    { url: `${SITE}/contact` },
    { url: `${SITE}/guides` },
    ...GUIDES.map((g) => ({ url: `${SITE}/guides/${g.slug}`, lastModified: g.updated })),
    ...COMPARISONS.map((c) => ({ url: `${SITE}/compare/${c.slug}`, lastModified: c.checked })),
  ]
}
