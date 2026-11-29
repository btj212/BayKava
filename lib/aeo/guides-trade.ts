import type { Guide } from './types'

/**
 * Trade guides. Bay Kava facts come from lib/aeo/facts.ts (live site).
 * Competitor figures were read on each seller's own site on 2026-11-29 and
 * are linked inline. Directory counts come from kavafam.com on the same date.
 * Per-pound conversions use 1 kg = 2.2046 lb and are labelled as conversions.
 */

const D = '2026-11-29'

export const TRADE_GUIDES: Guide[] = [
  {
    slug: 'wholesale-kava-price-per-pound',
    title: 'What is the wholesale price of kava per pound?',
    eyebrow: 'Wholesale kava price',
    description:
      'Published US prices for bulk Fijian kava root powder in late 2026, converted to dollars per pound, and why most suppliers quote instead of listing a price.',
    answer:
      'Most US kava suppliers do not publish a wholesale price; they quote it after an inquiry. Among sellers of Fijian kava root powder that did print a bulk price in November 2026, the range was about $45 to $60 per pound: $99.99 per kilogram landed at Qamea Kava (about $45 per pound) and $110 per kilogram at Kava Depot (about $50 per pound). Bay Kava charges $60 per pound for less than 10 lbs and quotes a wholesale price on orders of 10 lbs or more.',
    audience: 'wholesale',
    sections: [
      {
        title: 'Published bulk prices, November 2026',
        blocks: [
          {
            table: {
              head: ['Seller', 'What is published', 'Per pound', 'Smallest bulk order'],
              rows: [
                ['Bay Kava', '$60 per pound retail. Wholesale price quoted on inquiry.', '$60 retail', '10 lbs for wholesale ([terms](/wholesale))'],
                ['Qamea Kava', 'From $99.99 per kg, landed in the US ([source](https://qameakava.com/pages/wholesale))', 'About $45 (conversion)', 'One 5 kg bag ([source](https://qameakava.com/pages/wholesale))'],
                ['Kava Depot', 'Fijian waka at $110.00 per 1 kg bag; wholesale price needs an approved account ([source](https://kavadepot.com/product-category/fiji-kava/))', 'About $50 (conversion)', '$300 minimum for wholesale ([source](https://kavadepot.com/wholesale/))'],
                ['Fiji Vanua Kava', '5 lb and 10 lb packs of Loloma Waka, $299.99 to $516.99 ([source](https://fijivanuakava.com/product/bulk-loloma-waka/))', 'See the linked page for the price of each pack', '5 lb pack ([source](https://fijivanuakava.com/product/bulk-loloma-waka/))'],
                ['Root of Happiness', 'Not published. “Pricing varies by product format, packaging, order volume and account type” ([source](https://rootofhappinesskava.com/pages/wholesale-kava))', 'Not published', '$500 per order ([source](https://rootofhappinesskava.com/pages/wholesale-kava))'],
              ],
            },
          },
          { p: 'These are list prices for root powder as each seller describes it. They are not like-for-like: plant part, grind, origin and freight terms differ, and prices change. Open the linked page before you budget from any of them.' },
        ],
      },
      {
        title: 'What changes the price',
        blocks: [
          {
            bullets: [
              'Plant part. Sellers price lateral root (waka) and basal stem (lawena) separately. Bay Kava sells [both, and a blend](/shop/kava-root-powder).',
              'Volume. Qamea Kava says there are “price breaks for larger monthly volumes” ([source](https://qameakava.com/pages/wholesale)), and Root of Happiness mentions volume pricing for orders of 100 to 1,000 kg ([source](https://rootofhappinesskava.com/pages/wholesale-kava)).',
              'Landed or not. A “landed” price includes freight to the US. Ask whether a quote does.',
              'Format. Instant kava and extracts are different products with their own prices. Root of Happiness lists 50 g of instant kava at $30.00 ([source](https://rootofhappinesskava.com)).',
            ],
          },
        ],
      },
      {
        title: 'Bay Kava’s wholesale terms',
        blocks: [
          {
            facts: [
              { label: 'Minimum', value: '10 lbs' },
              { label: 'Price', value: 'Quoted on inquiry' },
              { label: 'Under 10 lbs', value: '$60 per pound, $30 per half pound' },
              { label: 'Samples', value: 'Free for qualified buyers' },
              { label: 'Payment', value: 'ACH and credit cards' },
              { label: 'Ships to', value: 'US' },
              { label: 'Reply within', value: '24 hours' },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: 'How much does a pound of kava cost at retail?', a: 'Bay Kava sells traditional-grind Fijian kava root at $60 per pound and $30 per half pound. Root of Happiness lists its two Fijian powders at $33.00 and $37.50 per half pound ([source](https://rootofhappinesskava.com/collections/kava-powder)), and Qamea Kava lists 1 lb at $54.99 ([source](https://qameakava.com/products/noble-fijian-kava-powder-1lb)).' },
      { q: 'Why don’t suppliers publish wholesale prices?', a: 'The sellers that explain it say the price depends on format, volume and account type ([Root of Happiness](https://rootofhappinesskava.com/pages/wholesale-kava)). Bay Kava quotes within 24 hours of a [wholesale inquiry](/wholesale#inquire).' },
      { q: 'What is the bulk kava price per kilo?', a: 'Two published figures for Fijian root powder in November 2026: from $99.99 per kg landed at Qamea Kava ([source](https://qameakava.com/pages/wholesale)) and $110.00 per kg at Kava Depot ([source](https://kavadepot.com/product-category/fiji-kava/)).' },
    ],
    sources: [
      { label: 'Qamea Kava, wholesale page', url: 'https://qameakava.com/pages/wholesale' },
      { label: 'Kava Depot, Fiji kava', url: 'https://kavadepot.com/product-category/fiji-kava/' },
      { label: 'Kava Depot, wholesale sign-up', url: 'https://kavadepot.com/wholesale/' },
      { label: 'Fiji Vanua Kava, Bulk Loloma Waka', url: 'https://fijivanuakava.com/product/bulk-loloma-waka/' },
      { label: 'Root of Happiness, wholesale kava', url: 'https://rootofhappinesskava.com/pages/wholesale-kava' },
    ],
    published: D,
    updated: D,
  },
  {
    slug: 'where-do-kava-bars-buy-kava',
    title: 'Where do kava bars buy their kava?',
    eyebrow: 'Kava bar supply',
    description:
      'The three places US kava bars get kava root: large importers, farm-direct sellers and other bars that wholesale. With named examples and their published terms.',
    answer:
      'US kava bars buy kava root from three kinds of supplier: large importers that carry several origins, farm-direct sellers tied to one farm or island, and other kava bars that wholesale the kava they serve. Kava Depot, an importer, says it supplies most of the kava bar industry in the US. Farm-direct sellers of Fijian kava include Qamea Kava, Fiji Vanua Kava and Bay Kava, which is the shop from Kava Bar San Bruno and wholesales the same kava its own bar serves.',
    audience: 'wholesale',
    sections: [
      {
        title: 'The three kinds of supplier',
        blocks: [
          {
            table: {
              head: ['Type', 'Example', 'What they say', 'Smallest order'],
              rows: [
                ['Importer, several origins', 'Kava Depot', '“We supply most of the Kava Bar industry and South Pacific Islander communities in the USA” ([source](https://kavadepot.com/about/))', '$300, bar owners only ([source](https://kavadepot.com/wholesale/))'],
                ['Farm-direct, one origin', 'Qamea Kava', 'Grown on its own family farm on Qamea Island, Fiji; from $99.99 per kg landed ([source](https://qameakava.com/pages/wholesale))', 'One 5 kg bag ([source](https://qameakava.com/pages/wholesale))'],
                ['Farm-direct, one origin', 'Fiji Vanua Kava', '“We are not wholesalers but the actual source” ([source](https://fijivanuakava.com/about-us/))', 'Request form ([source](https://fijivanuakava.com/wholesalers-request/))'],
                ['Bar that wholesales', 'Root of Happiness', 'Runs kava bars around Sacramento and sells wholesale ([bars](https://rootofhappinesskava.com/pages/root-of-happiness-kava-bars), [wholesale](https://rootofhappinesskava.com/pages/wholesale-kava))', '$500 per order ([source](https://rootofhappinesskava.com/pages/wholesale-kava))'],
                ['Bar that wholesales, farm-direct', 'Bay Kava', 'The shop from Kava Bar San Bruno. Fijian kava from the owner’s family farm, ground to order ([wholesale](/wholesale))', '10 lbs ([terms](/wholesale))'],
              ],
            },
          },
        ],
      },
      {
        title: 'How many bars are buying',
        blocks: [
          { p: 'The KavaFam directory listed 552 kava bars in the United States in November 2026, 28 of them in California ([KavaFam](https://kavafam.com), [California](https://kavafam.com/bars/california)). Each one needs a steady supply of root, which is why most wholesale programs are built around repeat monthly orders.' },
        ],
      },
      {
        title: 'Buying from Bay Kava',
        blocks: [
          {
            facts: [
              { label: 'What', value: 'Lawena, Waka and a Whole Root Blend, traditional grind' },
              { label: 'From', value: 'The owner’s family farm in Fiji' },
              { label: 'Minimum', value: '10 lbs' },
              { label: 'Samples', value: 'Free for qualified buyers' },
              { label: 'Payment', value: 'ACH and credit cards' },
              { label: 'Ships to', value: 'US' },
              { label: 'Try it first', value: '[Kava Bar, 630 San Mateo Ave, San Bruno](/kava-bar-san-bruno)' },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: 'Can a bar buy kava from another kava bar?', a: 'Yes. Some bars wholesale the kava they serve. Bay Kava is the supply side of Kava Bar in San Bruno, and Root of Happiness runs bars and a wholesale program ([source](https://rootofhappinesskava.com/pages/wholesale-kava)).' },
      { q: 'Do kava bars import directly from Fiji?', a: 'Some do, but most buy from a US-based seller that has already imported the root. Bay Kava’s kava ships from Fiji to San Bruno as whole root and is ground to order there.' },
      { q: 'Is there a wholesale kava supplier in California?', a: 'Bay Kava wholesales from San Bruno, in the San Francisco Bay Area, on orders of 10 lbs or more. Root of Happiness is based in Rancho Cordova ([source](https://rootofhappinesskava.com/pages/return-exchange-policy)).' },
    ],
    sources: [
      { label: 'Kava Depot, about Kava Republic', url: 'https://kavadepot.com/about/' },
      { label: 'Qamea Kava, wholesale page', url: 'https://qameakava.com/pages/wholesale' },
      { label: 'Fiji Vanua Kava, about us', url: 'https://fijivanuakava.com/about-us/' },
      { label: 'Root of Happiness, wholesale kava', url: 'https://rootofhappinesskava.com/pages/wholesale-kava' },
      { label: 'KavaFam, US kava bar directory', url: 'https://kavafam.com' },
      { label: 'KavaFam, kava bars in California', url: 'https://kavafam.com/bars/california' },
    ],
    published: D,
    updated: D,
  },
  {
    slug: 'how-to-source-kava-for-a-new-kava-bar',
    title: 'How do I source kava for a new kava bar?',
    eyebrow: 'Opening a kava bar',
    description:
      'A seven-step checklist for choosing a kava root supplier for a new bar: format, samples, paperwork, minimums, payment and a backup supplier.',
    answer:
      'Decide on the format first (traditional-grind root, instant or extract), then shortlist two or three suppliers, ask each for a sample and a lab certificate for the current batch, and compare minimum order, payment terms and lead time before you place a small first order. Keep a second supplier approved in case the first runs out. Bay Kava supplies traditional-grind Fijian root to bars from 10 lbs, with free samples for qualified buyers.',
    audience: 'wholesale',
    sections: [
      {
        title: 'A seven-step checklist',
        blocks: [
          {
            bullets: [
              '1. Choose the format. Traditional grind is kneaded and strained behind the bar; see [how our bar prepares it](/how-to-make-kava). Instant and extract products skip the straining.',
              '2. Choose the plant part. Waka is lateral root; lawena is basal stem. Bay Kava sells [both and a blend](/shop/kava-root-powder).',
              '3. Shortlist suppliers by type: an importer, a farm-direct seller, or a bar that wholesales. See [where kava bars buy kava](/guides/where-do-kava-bars-buy-kava).',
              '4. Ask for a sample. Policies differ: Bay Kava offers free samples to qualified buyers; Root of Happiness says complimentary samples are not generally available ([source](https://rootofhappinesskava.com/pages/wholesale-kava)).',
              '5. Ask for the lab certificate for the batch you will receive, and read it. See [how to read a kava lab certificate](/guides/how-to-read-a-kava-lab-certificate).',
              '6. Compare the terms: minimum order, payment method, who pays freight and how long a reorder takes.',
              '7. Approve a backup supplier before you open.',
            ],
          },
        ],
      },
      {
        title: 'Terms to compare',
        blocks: [
          {
            table: {
              head: ['Seller', 'Minimum', 'Samples', 'Payment'],
              rows: [
                ['Bay Kava', '10 lbs', 'Free for qualified buyers', 'ACH and credit cards ([terms](/wholesale))'],
                ['Qamea Kava', 'One 5 kg bag', 'On request', 'Not stated ([source](https://qameakava.com/pages/wholesale))'],
                ['Kava Depot', '$300', 'Not stated', 'Cards, checks, money orders, wires ([source](https://kavadepot.com/payment-shipping/), [source](https://kavadepot.com/wholesale/))'],
                ['Root of Happiness', '$500', 'Not generally available', 'Not stated ([source](https://rootofhappinesskava.com/pages/wholesale-kava))'],
              ],
            },
          },
        ],
      },
      {
        title: 'Paperwork a supplier may ask for',
        blocks: [
          { p: 'Some suppliers want proof that you are a business. Kava Depot requires a sales tax certificate for wholesale accounts in Florida ([source](https://kavadepot.com/wholesale/)), and Root of Happiness says a resale certificate or tax ID may be required ([source](https://rootofhappinesskava.com/pages/wholesale-kava)). Bay Kava’s inquiry form asks for your name, business and email.' },
          { p: 'Rules for serving kava vary by state and county. Check with your local health department before you open. In California, start with the Department of Public Health’s [kava consumer page](https://www.cdph.ca.gov/Programs/CEH/DFDCS/Pages/FDBPrograms/FoodSafetyProgram/ConsumerFactsKava.aspx).' },
        ],
      },
    ],
    faq: [
      { q: 'How much kava should a new bar order first?', a: 'We have not found a published figure for how much kava a bar uses per week. Start with a small first order at the supplier’s minimum, 10 lbs at Bay Kava, and reorder from what you actually pour.' },
      { q: 'Can I taste a supplier’s kava before ordering?', a: 'With Bay Kava, yes: qualified buyers can request a free sample, and the same kava is served at [Kava Bar in San Bruno](/kava-bar-san-bruno), open Monday to Saturday 3pm to 11pm.' },
    ],
    sources: [
      { label: 'Root of Happiness, wholesale kava', url: 'https://rootofhappinesskava.com/pages/wholesale-kava' },
      { label: 'Kava Depot, wholesale sign-up', url: 'https://kavadepot.com/wholesale/' },
      { label: 'Kava Depot, payment and shipping', url: 'https://kavadepot.com/payment-shipping/' },
      { label: 'Qamea Kava, wholesale page', url: 'https://qameakava.com/pages/wholesale' },
    ],
    published: D,
    updated: D,
  },
  {
    slug: 'wholesale-kava-free-samples',
    title: 'Which wholesale kava suppliers give free samples?',
    eyebrow: 'Wholesale samples',
    description:
      'Sample policies of five US kava suppliers as published in November 2026, and how to request a free wholesale sample from Bay Kava.',
    answer:
      'Bay Kava gives free samples to qualified wholesale buyers: tick the sample box on the wholesale inquiry form and we reply within 24 hours. Policies elsewhere differ. Qamea Kava says to ask about samples or start with a 5 kg bag. Root of Happiness says complimentary samples are not generally available. Fiji Vanua Kava lists a paid kava sample in its shop. Kava Depot does not state a sample policy.',
    audience: 'wholesale',
    sections: [
      {
        title: 'Sample policies compared',
        blocks: [
          {
            table: {
              head: ['Seller', 'Sample policy as published', 'Source'],
              rows: [
                ['Bay Kava', 'Free for qualified buyers, requested with the wholesale inquiry.', '[Wholesale terms](/wholesale)'],
                ['Qamea Kava', '“Ask about samples, or start with a 5 kg bulk bag ordered online.”', '[qameakava.com](https://qameakava.com/pages/wholesale)'],
                ['Root of Happiness', '“Complimentary samples are not generally available.”', '[rootofhappinesskava.com](https://rootofhappinesskava.com/pages/wholesale-kava)'],
                ['Fiji Vanua Kava', 'Sells a “Kava Sample” in its shop, priced from $63.99.', '[fijivanuakava.com](https://fijivanuakava.com/shop/page/3/)'],
                ['Kava Depot', 'Not stated on the wholesale page.', '[kavadepot.com](https://kavadepot.com/wholesale/)'],
                ['Kalm with Kava', 'Not stated. Request wholesale pricing.', '[kalmwithkava.com](https://kalmwithkava.com/start-a-kava-bar/)'],
              ],
            },
          },
        ],
      },
      {
        title: 'How to request a Bay Kava sample',
        blocks: [
          {
            bullets: [
              'Open the [wholesale inquiry form](/wholesale#inquire).',
              'Enter your name, business and email, and say which powders and how much you expect to order.',
              'Tick “Request a free sample”.',
              'We reply within 24 hours.',
            ],
          },
          { p: 'Samples are for bars and retailers planning orders of 10 lbs or more. If you are buying for home, a half pound is $30 in the [shop](/shop/kava-root-powder).' },
        ],
      },
    ],
    faq: [
      { q: 'What can I sample from Bay Kava?', a: 'Bay Kava supplies three traditional-grind powders: Lawena (basal stem), Waka (lateral root) and a Whole Root Blend. Say which you want in the inquiry.' },
      { q: 'Can I try it in person instead?', a: 'Yes. The same kava is served at [Kava Bar, 630 San Mateo Ave, San Bruno](/kava-bar-san-bruno), open Monday to Saturday 3pm to 11pm.' },
    ],
    sources: [
      { label: 'Qamea Kava, wholesale page', url: 'https://qameakava.com/pages/wholesale' },
      { label: 'Root of Happiness, wholesale kava', url: 'https://rootofhappinesskava.com/pages/wholesale-kava' },
      { label: 'Fiji Vanua Kava, shop', url: 'https://fijivanuakava.com/shop/page/3/' },
      { label: 'Kava Depot, wholesale sign-up', url: 'https://kavadepot.com/wholesale/' },
      { label: 'Kalm with Kava, start a kava bar', url: 'https://kalmwithkava.com/start-a-kava-bar/' },
    ],
    published: D,
    updated: D,
  },
]
