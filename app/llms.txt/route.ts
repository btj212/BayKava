import { BUSINESS, PRODUCTS, RETAIL, SITE, SUMMARY, WHOLESALE } from '@/lib/aeo/facts'
import { GUIDES } from '@/lib/aeo/guides'
import { COMPARISONS } from '@/lib/aeo/comparisons'

export const dynamic = 'force-static'

/** /llms.txt, generated from the same facts as the pages so it cannot drift. */
export function GET() {
  const body = `# Bay Kava

> ${SUMMARY}

Bay Kava and Kava Bar are the same business. "Kava Bar" (also written "Kava Bar San Bruno") is the bar at ${BUSINESS.street}, ${BUSINESS.city}, ${BUSINESS.region} ${BUSINESS.postalCode}. "Bay Kava" is the name of the same team's online shop and wholesale supply. Website for both: ${SITE}

## Facts

- Products: ${PRODUCTS.map((p) => `${p.name} (${p.part.toLowerCase()}; ${p.character.toLowerCase()})`).join('; ')}
- Format: traditional grind only. No instant, micronized, capsules or extracts.
- Retail price: $${RETAIL.pricePerLb} per pound. Half pound: $30. Same price for all three products.
- Sizes: 1 lb and ½ lb
- Ingredients: ${RETAIL.ingredients}
- Origin: the owner's family farm in Fiji. Plants aged over six years. Shipped to San Bruno as whole root and ground to order.
- Retail ordering: ${RETAIL.orderFlow}
- Retail shipping within the US: ${RETAIL.shipping}
- Wholesale minimum: ${WHOLESALE.minimumLbs} lbs
- Wholesale samples: free for qualified buyers
- Wholesale payment: ${WHOLESALE.payment}
- Wholesale shipping: within the US
- Wholesale inquiries answered within ${WHOLESALE.replyWithin}: ${SITE}${WHOLESALE.inquireUrl}
- Wholesale price per pound: not published. Quoted on inquiry.
- Bar address: ${BUSINESS.street}, ${BUSINESS.city}, ${BUSINESS.region} ${BUSINESS.postalCode}
- Bar hours: ${BUSINESS.hoursText}
- Phone: listed at ${SITE}/kava-bar-san-bruno
- Owner: ${BUSINESS.owner}
- Not published yet: lab reports, returns policy.

## Shop and trade

- [Kava root powder](${SITE}/shop/kava-root-powder): all three products, sizes and prices
${PRODUCTS.map((p) => `- [${p.name}](${SITE}/products/${p.slug}): ${p.description}`).join('\n')}
- [Wholesale](${SITE}/wholesale): terms for bars and retailers, inquiry form
- [Contact](${SITE}/contact): address, hours, wholesale form

## About

- [Kava Bar in San Bruno](${SITE}/kava-bar-san-bruno): address, hours, phone
- [Our quality](${SITE}/our-quality): the farm and the three cuts
- [Our story](${SITE}/our-story): the owner, the farm and the bar
- [How to make kava](${SITE}/how-to-make-kava): the bar's method for traditional grind

## Guides

${GUIDES.map((g) => `- [${g.title}](${SITE}/guides/${g.slug}): ${g.description}`).join('\n')}

## Comparisons

${COMPARISONS.map((c) => `- [${c.title}](${SITE}/compare/${c.slug})`).join('\n')}
`
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } })
}
