import { faqShop } from '@/lib/content'
import { BUSINESS, PRODUCTS, RETAIL, SITE, SUMMARY, WHOLESALE, type ProductSlug } from './facts'

/**
 * JSON-LD builders. No ratings, reviews, lab values or shipping rates: none
 * are published, so none are emitted.
 */

const ORG_ID = `${SITE}/#organization`
const BAR_ID = `${SITE}/kava-bar-san-bruno#bar`

const address = {
  '@type': 'PostalAddress',
  streetAddress: BUSINESS.street,
  addressLocality: BUSINESS.city,
  addressRegion: BUSINESS.region,
  postalCode: BUSINESS.postalCode,
  addressCountry: BUSINESS.country,
}

export function organizationSchema() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: BUSINESS.name,
    alternateName: [BUSINESS.identity, 'Kava Bar San Bruno'],
    url: SITE,
    logo: `${SITE}/brand/mark-tile.svg`,
    description: SUMMARY,
    address,
    founder: { '@type': 'Person', name: BUSINESS.owner },
    sameAs: [BUSINESS.kavafamListing],
    department: { '@id': BAR_ID },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'wholesale inquiries',
        url: `${SITE}${WHOLESALE.inquireUrl}`,
        areaServed: 'US',
      },
    ],
  }
}

/** `withPhone` is true only on the visit page (README content rule). */
export function barSchema(withPhone = false) {
  return {
    '@type': 'BarOrPub',
    '@id': BAR_ID,
    name: BUSINESS.barName,
    alternateName: ['Kava Bar San Bruno', 'Bay Kava'],
    description:
      'Kava Bar is the kava bar in San Bruno, California run by the team behind Bay Kava. Bay Kava is the shop from Kava Bar San Bruno.',
    url: `${SITE}/kava-bar-san-bruno`,
    ...(withPhone ? { telephone: BUSINESS.phoneE164 } : {}),
    address,
    hasMap: BUSINESS.mapsUrl,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '15:00',
        closes: '23:00',
      },
    ],
    parentOrganization: { '@id': ORG_ID },
    sameAs: [BUSINESS.kavafamListing],
  }
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE}/#website`,
    url: SITE,
    name: BUSINESS.name,
    publisher: { '@id': ORG_ID },
    inLanguage: 'en-US',
  }
}

export function productSchema(slug: ProductSlug) {
  const p = PRODUCTS.find((x) => x.slug === slug)!
  const url = `${SITE}/products/${p.slug}`
  return {
    '@type': 'Product',
    '@id': `${url}#product`,
    name: `${p.name} kava root powder`,
    description: `${p.description} Traditional-grind kava root powder from the Bay Kava family farm in Fiji, from plants aged over six years.`,
    url,
    category: 'Kava root powder',
    brand: { '@type': 'Brand', name: BUSINESS.name },
    countryOfOrigin: { '@type': 'Country', name: 'Fiji' },
    material: RETAIL.ingredients,
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Format', value: RETAIL.format },
      { '@type': 'PropertyValue', name: 'Plant part', value: p.part },
      { '@type': 'PropertyValue', name: 'Character', value: p.character },
      { '@type': 'PropertyValue', name: 'Plant age', value: RETAIL.plantAge },
      { '@type': 'PropertyValue', name: 'Wholesale minimum', value: `${WHOLESALE.minimumLbs} lbs` },
    ],
    offers: RETAIL.sizes.map((s) => ({
      '@type': 'Offer',
      name: `${p.name}, ${s.label}`,
      price: s.price.toFixed(2),
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      url,
      seller: { '@id': ORG_ID },
    })),
  }
}

export function faqSchema(qa: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: qa.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      item: `${SITE}${t.path === '/' ? '' : t.path}`,
    })),
  }
}

export function articleSchema(a: {
  path: string
  headline: string
  description: string
  datePublished: string
  dateModified: string
  citations: string[]
}) {
  return {
    '@type': 'Article',
    '@id': `${SITE}${a.path}#article`,
    headline: a.headline,
    description: a.description,
    url: `${SITE}${a.path}`,
    mainEntityOfPage: `${SITE}${a.path}`,
    datePublished: a.datePublished,
    dateModified: a.dateModified,
    inLanguage: 'en-US',
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    citation: a.citations,
  }
}

export function graph(...nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes }
}

/* ---- ready-made graphs for the EXISTING pages (see INTEGRATION.md) ---- */

/** The buying questions shown on /shop/kava-root-powder, read from lib/content.ts. */
export const SHOP_FAQ = faqShop.filter((f) => f.a).map((f) => ({ q: f.q, a: f.a }))

export const homeGraph = () => graph(organizationSchema(), barSchema(), websiteSchema())

export const barGraph = () =>
  graph(
    barSchema(true),
    organizationSchema(),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Visit the Bar', path: '/kava-bar-san-bruno' },
    ]),
  )

export const wholesaleGraph = () =>
  graph(
    organizationSchema(),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Wholesale', path: '/wholesale' },
    ]),
  )

export const shopGraph = () =>
  graph(
    organizationSchema(),
    ...PRODUCTS.map((p) => productSchema(p.slug)),
    faqSchema(SHOP_FAQ),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Shop', path: '/shop/kava-root-powder' },
    ]),
  )

export const productGraph = (slug: ProductSlug) => {
  const p = PRODUCTS.find((x) => x.slug === slug)!
  return graph(
    organizationSchema(),
    productSchema(slug),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Shop', path: '/shop/kava-root-powder' },
      { name: p.name, path: `/products/${p.slug}` },
    ]),
  )
}
