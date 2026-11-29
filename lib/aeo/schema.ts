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
    telephone: BUSINESS.phoneE164,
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
      {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: BUSINESS.phoneE164,
        areaServed: 'US',
      },
    ],
  }
}

export function barSchema() {
  return {
    '@type': 'BarOrPub',
    '@id': BAR_ID,
    name: BUSINESS.barName,
    alternateName: ['Kava Bar San Bruno', 'Bay Kava'],
    description:
      'Kava Bar is the kava bar in San Bruno, California run by the team behind Bay Kava. Bay Kava is the shop from Kava Bar San Bruno.',
    url: `${SITE}/kava-bar-san-bruno`,
    telephone: BUSINESS.phoneE164,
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

/** Wholesale terms as they appear on /wholesale. */
export const WHOLESALE_FAQ = [
  {
    q: 'What is the minimum order for wholesale kava from Bay Kava?',
    a: `Orders of ${WHOLESALE.minimumLbs} lbs or more are eligible for wholesale.`,
  },
  {
    q: 'Does Bay Kava give free wholesale samples?',
    a: 'Yes. Qualified buyers can request a free sample with the wholesale inquiry form.',
  },
  {
    q: 'How do wholesale buyers pay?',
    a: `Wholesale orders are paid by ${WHOLESALE.payment}.`,
  },
  {
    q: 'Where does Bay Kava ship wholesale orders?',
    a: 'Wholesale orders ship within the US.',
  },
  {
    q: 'How fast does Bay Kava reply to a wholesale inquiry?',
    a: `Within ${WHOLESALE.replyWithin}.`,
  },
  {
    q: 'What does Bay Kava charge for less than 10 lbs?',
    a: `Under ${WHOLESALE.minimumLbs} lbs the price is $${RETAIL.pricePerLb} per pound in the shop. A half pound is $30.`,
  },
]

/** The buying questions already shown on /shop/kava-root-powder. */
export const SHOP_FAQ = [
  { q: 'What does Bay Kava kava root powder cost?', a: '$60 per pound. A half pound is $30.' },
  {
    q: 'What is the difference between Lawena, Waka and the Whole Root Blend?',
    a: 'Same plants, aged over six years. Lawena is ground from the basal stem, waka from the lateral roots, and the whole root blend from both.',
  },
  { q: 'Where is Bay Kava kava from?', a: 'Our family farm in Fiji.' },
  { q: 'How do I buy a bag?', a: RETAIL.orderFlow },
  {
    q: 'Does Bay Kava sell instant or micronized kava?',
    a: 'No. Bay Kava sells traditional grind only. It is kneaded in water inside a fine strainer bag, and the root fibre is discarded.',
  },
  {
    q: 'I’m buying for a bar or shop. Is there a wholesale price?',
    a: 'The $60 per pound price is for home buyers. Orders of 10 lbs or more are eligible for wholesale, and qualified buyers can request a free sample.',
  },
]

export const homeGraph = () => graph(organizationSchema(), barSchema(), websiteSchema())

export const barGraph = () =>
  graph(
    barSchema(),
    organizationSchema(),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Visit the Bar', path: '/kava-bar-san-bruno' },
    ]),
  )

export const wholesaleGraph = () =>
  graph(
    organizationSchema(),
    faqSchema(WHOLESALE_FAQ),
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
