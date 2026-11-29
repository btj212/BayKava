/**
 * Single source of truth for every business fact the AEO pages, schema and
 * llms.txt print. Each value was read from the live site on 2026-11-29.
 * Change a fact here and it changes everywhere.
 *
 * NEEDS OWNER (deliberately absent, do not guess): wholesale price tiers,
 * lab report, retail shipping cost, returns policy, contact email, whether
 * checkout takes cards for retail orders.
 */

export const SITE = 'https://baykava.com'

export const BUSINESS = {
  name: 'Bay Kava',
  /** The line that connects the two names. Printed in text and schema. */
  identity: 'Bay Kava, the shop from Kava Bar San Bruno',
  barName: 'Kava Bar',
  owner: 'Rakesh',
  phoneDisplay: '(650) 351-4370',
  phoneE164: '+16503514370',
  street: '630 San Mateo Ave',
  city: 'San Bruno',
  region: 'CA',
  postalCode: '94066',
  country: 'US',
  hoursText: 'Monday to Saturday 3pm to 11pm, closed Sunday',
  hoursShort: 'Mon–Sat 3–11pm · Sun closed',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=630+San+Mateo+Ave+San+Bruno+CA+94066',
  /** Third-party listing of the bar. Same owner as this site's builder: disclose when cited. */
  kavafamListing: 'https://kavafam.com/bars/kava-bar-san-bruno-ca',
} as const

export const RETAIL = {
  pricePerLb: 60,
  sizes: [
    { label: '1 lb', price: 60 },
    { label: '½ lb', price: 30 },
  ],
  format: 'Traditional grind',
  origin: 'Our family farm in Fiji',
  plantAge: 'Over 6 years',
  ingredients: 'Kava root (Piper methysticum)',
  orderFlow:
    'Add a bag to your cart and place an order request. We confirm the total, including tax, and send payment details within 24 hours.',
} as const

export const WHOLESALE = {
  minimumLbs: 10,
  samples: 'Free for qualified buyers',
  shipsTo: 'US',
  payment: 'ACH and credit cards',
  replyWithin: '24 hours',
  inquireUrl: '/wholesale#inquire',
} as const

export type ProductSlug = 'lawena' | 'waka' | 'whole-root-blend'

export const PRODUCTS: {
  slug: ProductSlug
  name: string
  part: string
  character: string
  description: string
}[] = [
  {
    slug: 'lawena',
    name: 'Lawena',
    part: 'Basal stem (lawena)',
    character: 'Milder, smoother',
    description:
      'Ground from the basal stems, the lower stump where the plant meets its roots. Milder and smoother than waka, and usually lighter in colour.',
  },
  {
    slug: 'waka',
    name: 'Waka',
    part: 'Lateral root (waka)',
    character: 'Stronger, earthier',
    description:
      'Ground from the lateral roots that spread out from the stump. Stronger and earthier than lawena and typically darker: the strongest of the three.',
  },
  {
    slug: 'whole-root-blend',
    name: 'Whole Root Blend',
    part: 'Basal stem + lateral root',
    character: 'Between lawena and waka',
    description:
      'Lawena and waka ground together from the whole root, so it sits in the middle: fuller than lawena, smoother than waka.',
  },
]

/** One-paragraph summary. Reused by llms.txt and the Organization schema. */
export const SUMMARY =
  'Bay Kava is the shop from Kava Bar San Bruno. It sells traditional-grind Fijian kava root powder in three cuts (Lawena, Waka and a Whole Root Blend) at $60 per pound, or $30 per half pound, and wholesale to kava bars and retailers on orders of 10 lbs or more. The kava comes from the owner’s family farm in Fiji, from plants aged over six years, ships to San Bruno as whole root and is ground to order. The bar is at 630 San Mateo Ave, San Bruno, CA 94066, open Monday to Saturday 3pm to 11pm.'
