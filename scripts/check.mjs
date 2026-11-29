#!/usr/bin/env node
/**
 * AEO kit checks. Run against a built server:
 *   npm run build && npx next start -p 3111 &   then   npm run check
 *   npm run check -- --external     also requests every external source link
 *
 * It fetches raw HTML (no JavaScript runs), so anything it finds is in the
 * server-rendered page. Checks:
 *   1. every kit route returns 200 with a self canonical and one <h1>
 *   2. the page's direct answer and core facts are in the HTML
 *   3. every JSON-LD block parses and has the properties Google requires
 *   4. banned claims do not appear
 *   5. every internal link resolves in the kit or on the live site
 */
const BASE = process.env.BASE || 'http://localhost:3111'
const LIVE = 'https://baykava.com'
const EXTERNAL = process.argv.includes('--external')

const fails = []
const warn = []
const ok = (c, msg) => (c ? null : fails.push(msg))

const get = async (u, opts = {}) => {
  try {
    return await fetch(u, { redirect: 'follow', signal: AbortSignal.timeout(20000), headers: { 'user-agent': 'Mozilla/5.0 (aeo-check)' }, ...opts })
  } catch (e) {
    return { ok: false, status: 0, text: async () => '' }
  }
}

const sitemap = await (await get(`${BASE}/sitemap.xml`)).text()
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(LIVE, '') || '/')
const kitRoutes = locs.filter((p) => /^\/(guides|compare|contact)/.test(p))
ok(kitRoutes.length >= 7, `sitemap lists only ${kitRoutes.length} kit routes`)

const BANNED = [/50%\s*more/i, /more pure/i, /incredibly potent/i, /\bcures?\b/i, /\btreats?\b/i, /anxiety/i, /insomnia/i]
const REQUIRED = {
  Product: ['name', 'offers'],
  Offer: ['price', 'priceCurrency'],
  FAQPage: ['mainEntity'],
  Question: ['name', 'acceptedAnswer'],
  Article: ['headline', 'datePublished', 'author'],
  Organization: ['name', 'url'],
  BarOrPub: ['name', 'address', 'openingHoursSpecification'],
  BreadcrumbList: ['itemListElement'],
  PostalAddress: ['streetAddress', 'addressLocality', 'addressRegion', 'postalCode'],
}

function walk(node, path, out) {
  if (Array.isArray(node)) return node.forEach((n, i) => walk(n, `${path}[${i}]`, out))
  if (!node || typeof node !== 'object') return
  const t = node['@type']
  if (t && REQUIRED[t] && Object.keys(node).length > 1 + ('@id' in node ? 1 : 0)) {
    for (const k of REQUIRED[t]) if (node[k] == null || node[k] === '') out.push(`${path}: ${t} missing ${k}`)
  }
  for (const [k, v] of Object.entries(node)) walk(v, `${path}.${k}`, out)
}

const internal = new Set()
const external = new Set()
let ldCount = 0

for (const route of ['/', ...kitRoutes]) {
  const res = await get(BASE + route)
  const html = await res.text()
  ok(res.status === 200, `${route}: HTTP ${res.status}`)
  if (route !== '/') {
    const canon = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
    ok(canon === LIVE + route, `${route}: canonical is ${canon}`)
    ok((html.match(/<h1/g) || []).length === 1, `${route}: expected exactly one h1`)
    ok(/<meta name="description" content="[^"]{50,}/.test(html), `${route}: meta description missing or short`)
    ok(html.includes('Kava Bar San Bruno'), `${route}: missing "Bay Kava, the shop from Kava Bar San Bruno" link text`)
    const text = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ')
    for (const b of BANNED) ok(!b.test(text), `${route}: banned phrase ${b}`)
    if (route.startsWith('/guides/') || route.startsWith('/compare/')) {
      const firstP = html.match(/<\/h1>[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>/)?.[1] || ''
      ok(firstP.replace(/<[^>]+>/g, '').length > 120, `${route}: first paragraph is not a full answer`)
      ok(/Sources<\/h2>/.test(html), `${route}: no Sources section`)
    }
  }
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    ldCount++
    try {
      const out = []
      walk(JSON.parse(m[1]), route, out)
      out.forEach((o) => fails.push(o))
    } catch {
      fails.push(`${route}: JSON-LD does not parse`)
    }
  }
  if (route !== '/') ok(/application\/ld\+json/.test(html), `${route}: no JSON-LD`)
  for (const m of html.matchAll(/<a[^>]+href="([^"]+)"/g)) {
    const h = m[1].replace(/&amp;/g, '&')
    if (h.startsWith('/')) internal.add(h.split('#')[0])
    else if (h.startsWith('http') && !h.startsWith(LIVE)) external.add(h)
  }
}

// facts that must be in plain HTML on specific pages
const must = [
  ['/contact', ['630 San Mateo Ave', '94066', 'Monday to Saturday 3pm to 11pm', 'Kava Bar San Bruno']],
  ['/kava-bar-san-bruno', ['(650) 351-4370', 'application/ld+json']],
  ['/', ['application/ld+json', 'analytics.ahrefs.com']],
  ['/products/waka', ['"@type":"Product"', '"price":"30.00"']],
  ['/guides/wholesale-kava-price-per-pound', ['$60 per pound', '10 lbs', 'ACH and credit cards', 'Free for qualified buyers']],
  ['/llms.txt', ['$60 per pound', 'Half pound: $30', '10 lbs', 'ACH and credit cards', '630 San Mateo Ave', 'Kava Bar San Bruno', 'Ground $12.00']],
  ['/robots.txt', ['GPTBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended', 'Sitemap:']],
]
for (const [route, needles] of must) {
  const t = await (await get(BASE + route)).text()
  for (const n of needles) ok(t.includes(n), `${route}: "${n}" not in HTML`)
}

for (const p of internal) {
  if (p === '' || p === '/') continue
  const local = await get(BASE + p)
  if (local.status === 200) continue
  const live = await get(LIVE + p)
  ok(live.status === 200, `dead internal link ${p} (kit ${local.status}, live ${live.status})`)
}

if (EXTERNAL) {
  for (const u of external) {
    const r = await get(u)
    if (r.status >= 400 || r.status === 0) warn.push(`external ${r.status} ${u}`)
  }
}

console.log(`routes ${kitRoutes.length + 1} · JSON-LD blocks ${ldCount} · internal links ${internal.size} · external links ${external.size}`)
warn.forEach((w) => console.log('WARN', w))
if (fails.length) {
  fails.forEach((f) => console.log('FAIL', f))
  process.exit(1)
}
console.log('All checks passed.')
