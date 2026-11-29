import type { Comparison } from './types'

/**
 * Every competitor statement below was read on the competitor's own site on
 * 2026-11-29 and carries a link to that page. Stock status and sale prices
 * were left out because they change weekly. Re-check each link before a
 * quarterly refresh and update `checked`.
 *
 * Bay Kava cells only use facts printed on baykava.com. "Not published"
 * means exactly that.
 */

const BK = {
  products: 'Lawena, Waka and a Whole Root Blend. Traditional grind only.',
  origin: 'One source: the owner’s family farm in Fiji.',
  retail: '$60 per pound, $30 per half pound. Same price for all three.',
  wholesaleMin: '10 lbs',
  wholesalePrice: 'Not published. Quoted on inquiry within 24 hours.',
  samples: 'Free for qualified buyers.',
  payment: 'ACH and credit cards.',
  labs: 'No lab report published yet.',
  place: 'Kava Bar, 630 San Mateo Ave, San Bruno, CA. Open Mon–Sat 3–11pm.',
  returns: 'US shipping is Ground $12.00 or Express $28.00, shown in the cart. Returns policy not published yet.',
}

const CHECKED = '2026-11-29'

export const COMPARISONS: Comparison[] = [
  {
    slug: 'bay-kava-vs-qamea-kava',
    competitor: 'Qamea Kava',
    competitorUrl: 'https://qameakava.com',
    title: 'Bay Kava vs Qamea Kava',
    description:
      'Two farm-direct Fijian kava sellers compared for bars and home buyers: published prices, minimums, samples, lab reports and where each one fits.',
    answer:
      'Both sell Fijian kava from a family farm. Qamea Kava publishes more: a wholesale price from $99.99 per kilogram landed in the US, a 5 kg bag you can order online, and five dated lab certificates. Bay Kava has a 10 lb wholesale minimum, free samples for qualified buyers, three separate cuts (lawena, waka and a whole root blend) and a bar in San Bruno, California where you can try the kava first. Bay Kava does not yet publish a wholesale price list or a lab report.',
    rows: [
      ['Products', BK.products, 'Traditional ground root powder, a 30% kavalactone powder extract and an 80% liquid extract ([wholesale page](https://qameakava.com/pages/wholesale)).'],
      ['Source', BK.origin, '“Our own family farm on Qamea Island, Fiji” ([product page](https://qameakava.com/products/noble-fijian-kava-powder-1lb)).'],
      ['Retail price', BK.retail, '$54.99 for 1 lb ([product page](https://qameakava.com/products/noble-fijian-kava-powder-1lb)).'],
      ['Wholesale price', BK.wholesalePrice, 'Published: from $99.99 per kg, landed in the US ([wholesale page](https://qameakava.com/pages/wholesale)).'],
      ['Smallest wholesale order', BK.wholesaleMin, 'One 5 kg bulk bag, which can be ordered online ([wholesale page](https://qameakava.com/pages/wholesale)).'],
      ['Samples', BK.samples, '“Ask about samples, or start with a 5 kg bulk bag ordered online” ([wholesale page](https://qameakava.com/pages/wholesale)).'],
      ['Wholesale payment', BK.payment, 'Not stated on the [wholesale page](https://qameakava.com/pages/wholesale).'],
      ['Lab reports', BK.labs, 'Five kavalactone certificates from 2021 to 2026, published as PDFs ([lab results](https://qameakava.com/pages/lab-results)).'],
      ['Place to visit', BK.place, 'No US bar or shop listed ([our story](https://qameakava.com/pages/our-story)).'],
    ],
    whereTheyWin: [
      'You want a wholesale price before you talk to anyone. Qamea prints one: from $99.99 per kg landed ([source](https://qameakava.com/pages/wholesale)).',
      'You need lab certificates on file today. Qamea publishes five, with total kavalactones and chemotype ([source](https://qameakava.com/pages/lab-results)).',
      'You want extracts for a ready-to-drink or instant product. Bay Kava sells root powder only ([source](https://qameakava.com/pages/extraction-solutions)).',
    ],
    whereBayKavaFits: [
      'You want to buy lawena and waka separately, or a blend of the two, from the same plants. See [the three cuts](/shop/kava-root-powder).',
      'You want a free sample before committing. Qualified buyers can request one with the [wholesale inquiry](/wholesale#inquire).',
      'You are near the San Francisco Bay Area and want to taste the kava at the bar it is served in. [Visit Kava Bar](/kava-bar-san-bruno).',
      'You want wholesale payment terms stated up front. Bay Kava takes [ACH and credit cards](/wholesale).',
    ],
    sources: [
      { label: 'Qamea Kava, wholesale page', url: 'https://qameakava.com/pages/wholesale' },
      { label: 'Qamea Kava, lab results and COAs', url: 'https://qameakava.com/pages/lab-results' },
      { label: 'Qamea Kava, Noble Fijian Kava Powder 1 lb', url: 'https://qameakava.com/products/noble-fijian-kava-powder-1lb' },
      { label: 'Qamea Kava, extraction solutions', url: 'https://qameakava.com/pages/extraction-solutions' },
      { label: 'Qamea Kava, our story', url: 'https://qameakava.com/pages/our-story' },
    ],
    checked: CHECKED,
  },
  {
    slug: 'bay-kava-vs-kava-depot',
    competitor: 'Kava Depot',
    competitorUrl: 'https://kavadepot.com',
    title: 'Bay Kava vs Kava Depot',
    description:
      'A single-farm Fijian kava seller compared with one of the largest US kava importers: range, minimums, payment, lab testing and who each one suits.',
    answer:
      'Kava Depot is the bigger supplier. It is run by Kava Republic, which describes itself as one of the largest kava importers in the United States, sells kava from five countries by the kilogram and posts lab certificates from its own HPLC lab. Bay Kava is one farm and one origin: Fijian lawena, waka and a whole root blend, ground to order in San Bruno, with a 10 lb wholesale minimum and free samples for qualified buyers. Neither publishes a wholesale price list.',
    rows: [
      ['Products', BK.products, 'Bulk root powder by the kilogram, instant kava, extract and a concentrate drink mix ([bulk shop](https://kavadepot.com/shop-bulk/)).'],
      ['Origins', 'Fiji only.', 'Fiji, Papua New Guinea, Solomon Islands, Tonga and Vanuatu ([home page](https://kavadepot.com)).'],
      ['Source', BK.origin, 'Importer. Kava Republic says it is “one the largest, if not the largest, importer of Kava in the United States” ([about](https://kavadepot.com/about/)).'],
      ['Fijian waka, list price', '$60 per pound.', '$110.00 per 1 kg bag ([Fiji kava](https://kavadepot.com/product-category/fiji-kava/)). That works out to about $49.90 per pound.'],
      ['Wholesale price', BK.wholesalePrice, 'Not published. Wholesale needs an approved account ([wholesale](https://kavadepot.com/wholesale/)).'],
      ['Wholesale minimum', BK.wholesaleMin, '$300.00 minimum order ([wholesale](https://kavadepot.com/wholesale/)).'],
      ['Who can open an account', 'Bars and retailers.', '“Must be a Bar Owner or Managing Member located in North America and/or any US Territory” ([wholesale](https://kavadepot.com/wholesale/)).'],
      ['Samples', BK.samples, 'Not stated on the [wholesale page](https://kavadepot.com/wholesale/).'],
      ['Payment', BK.payment, 'Major credit cards, checks, money orders and bank wires ([payment and shipping](https://kavadepot.com/payment-shipping/)).'],
      ['Lab reports', BK.labs, 'Certificates posted by origin, tested in-house on an Agilent HPLC ([kava testing](https://kavadepot.com/kava-testing/)).'],
      ['Place to visit', BK.place, 'No bar or shop stated ([about](https://kavadepot.com/about/)).'],
    ],
    whereTheyWin: [
      'You want kava from several countries on one invoice. Kava Depot lists five origins ([source](https://kavadepot.com)).',
      'You buy by the pallet. Kava Depot ships larger orders by LTL freight and takes wires and checks ([source](https://kavadepot.com/payment-shipping/)).',
      'You need a certificate for each batch today. Kava Depot posts them ([source](https://kavadepot.com/kava-testing/)).',
      'On list price for Fijian waka, $110 per kilogram is lower per pound than Bay Kava’s $60 retail price ([source](https://kavadepot.com/product-category/fiji-kava/)).',
    ],
    whereBayKavaFits: [
      'You want one farm and one origin, with lawena and waka sold separately. See [the three cuts](/shop/kava-root-powder).',
      'You want kava ground to order from whole root rather than pre-ground stock.',
      'You want to try before you buy: a free sample for qualified buyers, or a shell at [Kava Bar in San Bruno](/kava-bar-san-bruno).',
      'You are a retailer rather than a bar owner. Bay Kava’s wholesale is open to bars and retailers on [orders of 10 lbs or more](/wholesale).',
    ],
    sources: [
      { label: 'Kava Depot, wholesale sign-up', url: 'https://kavadepot.com/wholesale/' },
      { label: 'Kava Depot, about Kava Republic', url: 'https://kavadepot.com/about/' },
      { label: 'Kava Depot, Fiji kava', url: 'https://kavadepot.com/product-category/fiji-kava/' },
      { label: 'Kava Depot, bulk shop', url: 'https://kavadepot.com/shop-bulk/' },
      { label: 'Kava Depot, kava testing', url: 'https://kavadepot.com/kava-testing/' },
      { label: 'Kava Depot, payment and shipping', url: 'https://kavadepot.com/payment-shipping/' },
    ],
    checked: CHECKED,
  },
  {
    slug: 'bay-kava-vs-root-of-happiness',
    competitor: 'Root of Happiness',
    competitorUrl: 'https://rootofhappinesskava.com',
    title: 'Bay Kava vs Root of Happiness',
    description:
      'Two Northern California kava sellers that also run kava bars, compared on Fijian kava price, wholesale minimums, samples, lab testing and range.',
    answer:
      'Both are Northern California businesses that run kava bars and sell kava root. Root of Happiness is larger: kava from eight origins, instant and extract formats, five bars around Sacramento and public lab results since 2013. Bay Kava sells Fijian traditional grind only, from one family farm, at $60 per pound, with a 10 lb wholesale minimum and free samples for qualified buyers. Root of Happiness sets a $500 wholesale minimum and does not generally offer free samples.',
    rows: [
      ['Products', BK.products, 'Root powder, instant kava, CO2 extracts, capsules, fresh frozen kava and drink mixes ([shop](https://rootofhappinesskava.com/pages/shop-kava)).'],
      ['Origins', 'Fiji only.', 'Fiji, Vanuatu, Tonga, Samoa, Solomon Islands, Papua New Guinea, Micronesia and Hawaii ([quality standards](https://rootofhappinesskava.com/pages/our-kava-quality-standards)).'],
      ['Fijian root powder price', '$60 per pound, $30 per half pound.', '$33.00 and $37.50 per half pound for its two Fijian powders ([kava powder](https://rootofhappinesskava.com/collections/kava-powder)). That is $66 and $75 per pound.'],
      ['Wholesale price', BK.wholesalePrice, 'Not published. “Pricing varies by product format, packaging, order volume and account type” ([wholesale](https://rootofhappinesskava.com/pages/wholesale-kava)).'],
      ['Wholesale minimum', BK.wholesaleMin, '“$500 minimum per order to access wholesale pricing” ([wholesale](https://rootofhappinesskava.com/pages/wholesale-kava)).'],
      ['Samples', BK.samples, '“Complimentary samples are not generally available” ([wholesale](https://rootofhappinesskava.com/pages/wholesale-kava)).'],
      ['Lab reports', BK.labs, 'Public lab results since 2013, covering identity, kavalactones, heavy metals, microbiology and pesticides ([quality standards](https://rootofhappinesskava.com/pages/our-kava-quality-standards)).'],
      ['Bars', BK.place, 'Rancho Cordova, Davis, Roseville, Sacramento and Rocklin, CA ([bars](https://rootofhappinesskava.com/pages/root-of-happiness-kava-bars)).'],
    ],
    whereTheyWin: [
      'You need lab documentation now. Root of Happiness describes the widest test panel of the sellers we compared and has posted results since 2013 ([source](https://rootofhappinesskava.com/pages/our-kava-quality-standards)).',
      'You want instant kava, extracts or capsules. Bay Kava sells traditional grind only ([source](https://rootofhappinesskava.com/pages/shop-kava)).',
      'You want kava from Vanuatu, Tonga or Hawaii ([source](https://rootofhappinesskava.com/pages/our-kava-quality-standards)).',
      'You are in the Sacramento area and want a bar nearby ([source](https://rootofhappinesskava.com/pages/root-of-happiness-kava-bars)).',
    ],
    whereBayKavaFits: [
      'You want Fijian root powder by the full pound. Bay Kava sells 1 lb bags at [$60 per pound](/shop/kava-root-powder).',
      'You want a free sample before a first wholesale order. [Request one with your inquiry](/wholesale#inquire).',
      'You want a single named farm, with lawena and waka sold separately.',
      'You are on the San Francisco Peninsula. [Kava Bar is in San Bruno](/kava-bar-san-bruno).',
    ],
    sources: [
      { label: 'Root of Happiness, wholesale kava', url: 'https://rootofhappinesskava.com/pages/wholesale-kava' },
      { label: 'Root of Happiness, kava powder collection', url: 'https://rootofhappinesskava.com/collections/kava-powder' },
      { label: 'Root of Happiness, quality standards', url: 'https://rootofhappinesskava.com/pages/our-kava-quality-standards' },
      { label: 'Root of Happiness, kava bars', url: 'https://rootofhappinesskava.com/pages/root-of-happiness-kava-bars' },
      { label: 'Root of Happiness, shop', url: 'https://rootofhappinesskava.com/pages/shop-kava' },
    ],
    checked: CHECKED,
  },
  {
    slug: 'bay-kava-vs-kalm-with-kava',
    competitor: 'Kalm with Kava',
    competitorUrl: 'https://kalmwithkava.com',
    title: 'Bay Kava vs Kalm with Kava',
    description:
      'An alternative to Kalm with Kava for Fijian kava: pack sizes, formats, origins, testing and wholesale terms compared.',
    answer:
      'Kalm with Kava is the broader online shop: kava from Fiji, Vanuatu, Tonga and Samoa, in medium grind, micronized and instant forms, in packs from a quarter pound to five pounds, with its contaminant testing explained on the site. Bay Kava is narrower: Fijian traditional grind only, in three cuts from one family farm, at $60 per pound. For bars, Bay Kava publishes its wholesale terms (10 lb minimum, free samples for qualified buyers, ACH or card). Kalm with Kava asks you to request wholesale pricing.',
    rows: [
      ['Products', BK.products, 'Medium grind root, micronized instant, instant, extracts, fresh frozen, seltzers and gummies ([home page](https://kalmwithkava.com)).'],
      ['Origins', 'Fiji only.', 'Fiji, Vanuatu, Tonga and Samoa ([home page](https://kalmwithkava.com)).'],
      ['Fijian kava', 'Lawena, Waka and a Whole Root Blend.', 'Loa Waka, “Waka (100% lateral roots)” ([product page](https://kalmwithkava.com/shop/fiji-loa-waka-kava/)).'],
      ['Sizes and price', '1 lb at $60 and ½ lb at $30.', '¼ lb, ½ lb, 1 lb and 5 lb, priced from $18.99 to $329.99 ([product page](https://kalmwithkava.com/shop/fiji-loa-waka-kava/)).'],
      ['Source', BK.origin, '“We source our kava directly from farmers in the Pacific Islands” ([Kalm standards](https://kalmwithkava.com/about-us/kalm-standards/)).'],
      ['Wholesale terms', 'Published: 10 lb minimum, free samples for qualified buyers, ACH or card, reply within 24 hours.', 'Request wholesale pricing; no minimum or terms stated ([start a kava bar](https://kalmwithkava.com/start-a-kava-bar/)).'],
      ['Testing', BK.labs, 'Heavy metals by ICP-MS, microbes and mycotoxins, with a public certificate of analysis ([quality process](https://kalmwithkava.com/kalm-standards-our-kava-standard-quality-process/)).'],
      ['Place to visit', BK.place, 'None stated ([about](https://kalmwithkava.com/about-us/)).'],
    ],
    whereTheyWin: [
      'You want micronized or instant kava with no straining. Bay Kava sells traditional grind only ([source](https://kalmwithkava.com/product-category/loa-waka-kava/)).',
      'You want a quarter-pound trial size or a 5 lb bag in one click ([source](https://kalmwithkava.com/shop/fiji-loa-waka-kava/)).',
      'You want to compare kava from Vanuatu and Tonga in the same order ([source](https://kalmwithkava.com)).',
      'You want published contaminant testing ([source](https://kalmwithkava.com/kalm-standards-our-kava-standard-quality-process/)).',
      'You are opening a bar and want paid consulting as well as kava ([source](https://kalmwithkava.com/start-a-kava-bar/)).',
    ],
    whereBayKavaFits: [
      'You want lawena as well as waka. Bay Kava sells the basal stem and the lateral root separately, plus [a blend of both](/shop/kava-root-powder).',
      'You want one named family farm rather than a multi-origin range.',
      'You are a bar and want the wholesale terms in writing before you ask. They are on the [wholesale page](/wholesale).',
      'You want to taste it first at [Kava Bar in San Bruno](/kava-bar-san-bruno).',
    ],
    sources: [
      { label: 'Kalm with Kava, Loa Waka Fiji Kava', url: 'https://kalmwithkava.com/shop/fiji-loa-waka-kava/' },
      { label: 'Kalm with Kava, start a kava bar', url: 'https://kalmwithkava.com/start-a-kava-bar/' },
      { label: 'Kalm with Kava, quality process', url: 'https://kalmwithkava.com/kalm-standards-our-kava-standard-quality-process/' },
      { label: 'Kalm with Kava, Kalm standards', url: 'https://kalmwithkava.com/about-us/kalm-standards/' },
      { label: 'Kalm with Kava, home page', url: 'https://kalmwithkava.com' },
    ],
    checked: CHECKED,
  },
  {
    slug: 'bay-kava-vs-fiji-vanua-kava',
    competitor: 'Fiji Vanua Kava',
    competitorUrl: 'https://fijivanuakava.com',
    title: 'Bay Kava vs Fiji Vanua Kava',
    description:
      'Two family-run Fijian kava sellers compared: waka and lawena, bulk packs, shipping, wholesale terms and where you can try the kava.',
    answer:
      'These two are the closest match: both are family businesses selling Fijian waka and lawena. Fiji Vanua Kava has the wider range, sells 5 lb and 10 lb bulk packs online at $299.99 to $516.99, and publishes its shipping terms. Bay Kava sells three traditional-grind cuts at $60 per pound, publishes its wholesale terms (10 lb minimum, free samples for qualified buyers) and has a bar in San Bruno, California with a street address and phone number.',
    rows: [
      ['Products', BK.products, 'Medium grind, raw dried roots, instant, extract, capsules and more, across Fijian, Vanuatu and Tongan lines ([shop](https://fijivanuakava.com/shop/page/3/)).'],
      ['Fijian kava', 'Lawena, Waka and a Whole Root Blend.', 'Loloma Waka (lateral roots only, medium grind) and Premium Lewena basal root ([Loloma Waka](https://fijivanuakava.com/product/loloma-waka/), [shop](https://fijivanuakava.com/shop/page/2/)).'],
      ['Source', BK.origin, 'A Fiji operation “established since 1989”: “We are not wholesalers but the actual source” ([about](https://fijivanuakava.com/about-us/)).'],
      ['Retail price', BK.retail, 'Loloma Waka from $35.99 to $109.99 across 8 oz, 1 lb and 2 lb packs ([Loloma Waka](https://fijivanuakava.com/product/loloma-waka/)).'],
      ['Bulk packs', 'Orders of 10 lbs or more go through a wholesale inquiry.', '5 lb and 10 lb packs of Loloma Waka, $299.99 to $516.99, bought online ([bulk Loloma Waka](https://fijivanuakava.com/product/bulk-loloma-waka/)).'],
      ['Wholesale price', BK.wholesalePrice, 'Not published. Request form ([wholesalers request](https://fijivanuakava.com/wholesalers-request/)).'],
      ['Samples', BK.samples, 'Not stated on the [wholesale form](https://fijivanuakava.com/wholesalers-request/).'],
      ['Shipping and returns', BK.returns, '$10 flat rate under $99.99 and free above it in the US; returns of unopened product within 15 days ([terms](https://fijivanuakava.com/terms-of-service/)).'],
      ['Lab reports', BK.labs, 'A lab test is attached to the Loloma Waka product listing ([Loloma Waka](https://fijivanuakava.com/product/loloma-waka/)).'],
      ['Place to visit', BK.place, 'None stated ([contact](https://fijivanuakava.com/contact/)).'],
    ],
    whereTheyWin: [
      'You want to buy 5 or 10 lbs online today at a visible price, with no inquiry ([source](https://fijivanuakava.com/product/bulk-loloma-waka/)).',
      'You want free shipping over $99.99 and written returns terms ([source](https://fijivanuakava.com/terms-of-service/)).',
      'You want instant kava, capsules or extract ([source](https://fijivanuakava.com/shop/page/3/)).',
      'You want a lab test on the product listing ([source](https://fijivanuakava.com/product/loloma-waka/)).',
    ],
    whereBayKavaFits: [
      'You want wholesale terms in writing: [10 lb minimum, free samples for qualified buyers, ACH or card, reply within 24 hours](/wholesale).',
      'You want kava ground to order from whole root in San Bruno.',
      'You want a seller with a street address and a phone number. [Contact Bay Kava](/contact).',
      'You want to taste it at the bar first. [Visit Kava Bar](/kava-bar-san-bruno).',
    ],
    sources: [
      { label: 'Fiji Vanua Kava, Loloma Waka', url: 'https://fijivanuakava.com/product/loloma-waka/' },
      { label: 'Fiji Vanua Kava, Bulk Loloma Waka', url: 'https://fijivanuakava.com/product/bulk-loloma-waka/' },
      { label: 'Fiji Vanua Kava, about us', url: 'https://fijivanuakava.com/about-us/' },
      { label: 'Fiji Vanua Kava, wholesalers request', url: 'https://fijivanuakava.com/wholesalers-request/' },
      { label: 'Fiji Vanua Kava, terms of service', url: 'https://fijivanuakava.com/terms-of-service/' },
    ],
    checked: CHECKED,
  },
]
