# Bay Kava AEO pass: report

29 Nov 2026. Branch `claude/dreamy-johnson-y84azs`.

## Read this first

The `btj212/BayKava` GitHub repo had no branches and no files. The live site is
a Next.js app on Vercel whose source is not on GitHub, so nothing on
baykava.com has changed yet. What shipped is a drop-in kit, built against the
live site's rendered HTML and design tokens, that builds and passes its checks
on its own. `INTEGRATION.md` lists what to copy where. Push the real source to
GitHub and the merge is a short follow-up.

## 1. Summary

Bay Kava is the shop from Kava Bar San Bruno. It sells traditional-grind
Fijian kava root in three cuts (Lawena, Waka, Whole Root Blend) at $60 per
pound or $30 per half pound, and wholesale to bars and retailers from 10 lbs,
with free samples for qualified buyers, payment by ACH or card, and US
shipping. The root comes from the owner's family farm in Fiji, from plants
aged over six years, and is ground to order in San Bruno. The bar is at 630 San
Mateo Ave, open Mon–Sat 3–11pm. Buyers are kava bars and home drinkers.

Top five competitors, confirmed on their own sites
(`research/competitors-2026-11-29.md`):

| Competitor | Why it matters | What it publishes that Bay Kava does not |
|---|---|---|
| Qamea Kava | Farm-direct Fiji, the benchmark | Wholesale from $99.99/kg landed, five lab certificates |
| Kava Depot | Largest importer, supplies most bars | About 130 certificates, in-house HPLC lab |
| Root of Happiness | Northern California, five bars | Lab results since 2013, $500 minimum stated |
| Fiji Vanua Kava | Closest like-for-like (Fijian family, waka and lewena) | 5 lb and 10 lb packs with prices, shipping and returns |
| Kalm with Kava | Retail benchmark | Four pack sizes, contaminant testing explained |

## 2 and 3. Fifty questions and who gets cited

Questions: `research/questions.md` (20 wholesale, 15 home, 5 local, 5 safety,
5 comparison). Results per question: `research/citation-check-2026-11-29.md`.

- **baykava.com appeared in 0 of 50.**
- The bar surfaced on 2 of 5 local questions, both times as "Kava Bar" with no
  Bay Kava name and no baykava.com link.
- Most-cited domains: kavasociety.nz and drinkroot.com (15 questions each),
  then mountainroseherbs.com, faire.com, kavaforums.com, herbco.com,
  rootofhappinesskava.com.
- This differs from the 29 Nov AI panel, where kavadepot.com and
  qameakava.com led. Web search and AI answers pull from different pools; the
  panel is the better measure of AI citation. This check used ordinary web
  search because the paid AI-answer check needs approval (see "Left to do").

## 4. Questions nobody answers well, ranked by buyer intent

Wholesale first. All ten now have a page in the kit.

| Rank | Question | Kit page |
|---|---|---|
| 1 | What is the wholesale price of kava per pound? | `/guides/wholesale-kava-price-per-pound` |
| 2 | Where do kava bars buy their kava? | `/guides/where-do-kava-bars-buy-kava` |
| 3 | How do I source kava for a new kava bar? | `/guides/how-to-source-kava-for-a-new-kava-bar` |
| 4 | Which wholesale suppliers give free samples? | `/guides/wholesale-kava-free-samples` |
| 5 | How do I read a kava lab certificate? | `/guides/how-to-read-a-kava-lab-certificate` |
| 6 | How can I tell kava is not mixed with kratom? | `/guides/how-to-tell-kava-is-not-mixed-with-kratom` |
| 7 | Fiji kava vs Vanuatu kava | `/guides/fiji-kava-vs-vanuatu-kava` |
| 8 | Is aged kava root stronger? | `/guides/is-aged-kava-root-stronger` |
| 9 | Traditional grind vs instant kava | `/guides/traditional-grind-vs-instant-kava` |
| 10 | How much kava powder per serving? | `/guides/how-much-kava-powder-per-serving` |

Other gaps found, not built: wholesale lawena supplier, kava wholesale
distributors in California, card vs wire for wholesale, import direct vs US
wholesaler, how much kava a bar uses per week, servings per pound, is freshly
ground better, how long powder lasts, best Fijian kava brands, where to buy
kava powder in the Bay Area, kava bars on the Peninsula, kava bar near SFO.

## 5. Tech audit of the live site

| Check | Result |
|---|---|
| robots.txt allows GPTBot, ClaudeBot, PerplexityBot, Google-Extended | Pass. No rule blocks them, and each gets HTTP 200. Kit adds named allow groups. |
| Facts in HTML with JavaScript off | Pass on all ten pages: prices, sizes, wholesale terms, hours, address. |
| Canonicals | Pass. Every page self-canonicals; www, http and trailing slash redirect. |
| Dead links | None. 14 internal links, all 200. |
| llms.txt | Missing (404). Kit adds it. |
| Structured data | Missing. Only `/our-story` has any (ImageObject). No Organization, LocalBusiness, Product or FAQPage. Kit adds all four. |
| Open Graph tags | Missing on every page. |
| "Contact" link | Points at `/kava-bar-san-bruno`, which has a phone number but no form or email. `/contact` is a 404. Kit adds `/contact`. |
| Sitemap | Ten URLs, no lastmod. Kit replaces it. |

## 6 to 8. What the kit contains

Verified: `next build` passes; 18 routes checked from raw HTML with JavaScript
off; schema.org validator returns 0 errors and 0 warnings on the home, guide,
comparison and contact graphs; no dead internal links.

| File | What it is |
|---|---|
| `lib/aeo/facts.ts` | Every business fact in one place, read from the live site |
| `lib/aeo/schema.ts` | Organization, BarOrPub, Product with both sizes, FAQPage, Article, BreadcrumbList, plus ready-made graphs for the five existing page types |
| `lib/aeo/guides-trade.ts` | Four wholesale guides |
| `lib/aeo/guides-knowledge.ts` | Six knowledge guides, each statement sourced |
| `lib/aeo/comparisons.ts` | Five comparison pages, each competitor claim linked |
| `lib/aeo/guides.ts`, `lib/aeo/types.ts` | Index and types |
| `components/aeo/ui.tsx`, `components/aeo/rich.tsx` | Server components in the site's own inline styles, no client JavaScript |
| `app/guides/page.tsx`, `app/guides/[slug]/page.tsx` | Guide index and template |
| `app/compare/[slug]/page.tsx` | Comparison template |
| `app/contact/page.tsx` | New contact page |
| `app/llms.txt/route.ts` | `/llms.txt`, generated from `facts.ts` |
| `app/robots.ts`, `app/sitemap.ts` | Replacements |
| `scripts/check.mjs` | Repeatable checks |
| `app/layout.tsx`, `app/page.tsx`, `public/brand/*` | Preview harness only, do not copy |
| `INTEGRATION.md` | Merge steps and nine one-line edits to existing pages |
| `research/*` | Questions, citation results, competitor facts, source quotes |

"Bay Kava, the shop from Kava Bar San Bruno" is in every new page, in
Organization and BarOrPub schema (each names the other), and in llms.txt.

## 8. Conflicts and outdated facts on the live site

1. **Sizes.** Home cards and the wholesale "Under 10 lbs" row say only
   "$60 / lb". Shop, product and cart pages show 1 lb and ½ lb ($30).
2. **Tax.** The shop FAQ and cart say the total is confirmed "including tax".
   Product pages say only "confirm the total".
3. **Payment.** Wholesale states "ACH and credit cards". Retail says "we'll
   send payment details" and names no method.
4. **Shipping.** Wholesale says "ships within the US". Retail shipping is not
   mentioned anywhere.
5. **Phone.** (650) 351-4370 appears only on the bar page.
6. **Naming.** The home page says "The bar is in San Bruno" without naming it.
   The bar page never says Bay Kava sells kava online or wholesale.
7. **Spelling.** The site uses "lawena". Fiji's standard and most sellers spell
   it "lewena". New pages say "lawena, also spelled lewena". Owner to confirm.
8. **Claims with no lab report behind them**, still live:
   - "up to 50% more kavalactones than younger plants": home, our-quality,
     our-story, and the spec sheet on all three product pages.
   - "much stronger and more pure than other kava", "incredibly potent": home,
     our-quality.
   - "higher in kavalactones, so stronger and more pure": all three product
     pages.
   - "the strongest of the three" (Waka): shop and Waka page. Plant-part
     research does support roots over basal stem, so this one is defensible.

   The research matters here. The one field study found kavalactone content
   levels off after about two years, and the only source saying it rises with
   age gives no figures. A lab report would not rescue the 50% claim; it needs
   a side-by-side test against younger plants, or removal.
9. **Preparation amounts.** `/how-to-make-kava` gives no quantities, so the
   site cannot answer "how much powder per serving" in its own voice.

## Needs owner

| Missing fact | Where it is used once supplied |
|---|---|
| Wholesale price tiers | Price guide, comparisons, llms.txt, Offer schema. Biggest single gap: Qamea is quoted because it prints a number. |
| Lab report (kavalactones, chemotype, lab name, date, batch) | COA guide, product pages, comparisons |
| Retail shipping cost and returns policy | Product schema, llms.txt, contact page |
| Contact email | Contact page, Organization schema |
| Whether retail checkout takes cards | Shop FAQ, Offer schema |
| The bar's own powder-to-water ratio | How-to page, serving guide |
| Evidence for, or removal of, the claims in item 8 | Six live pages |
| "Lawena" vs "lewena" | Site-wide |
| Is Bay Kava commercially tied to KavaFam? | If yes, add a one-line disclosure where new pages cite KavaFam |

## KavaFam: what is used and what to do next

Used now, as cited data: KavaFam's count of 552 US kava bars and 28 in
California (supply guide); its "kava only" vs "kava plus kratom" labels and
the San Bruno listing (kratom guide, contact page); the listing as `sameAs`
in Organization and BarOrPub schema.

Already good: the KavaFam listing links to baykava.com and its About text
says "the San Bruno lounge behind Bay Kava".

Recommended, in the kavafam repo (not done; outside this brief):

1. Rename the listing to "Kava Bar (Bay Kava)" or add `alternateName` to its
   BarOrPub schema. Directories are where AI gets the bar's name.
2. Add `sameAs: https://baykava.com` to the listing schema.
3. Add llms.txt and named AI-crawler rules to KavaFam; it has neither.
4. Publish the directory numbers as a dated stats page (bars per state,
   kava-only vs kava plus kratom). Original counts get cited, and Bay Kava's
   guides can then cite a stable URL.
5. Add a Learn article for bar owners on sourcing kava, linking to Bay Kava's
   guides with the relationship disclosed.
6. KavaFam's owner dashboard reaches the exact wholesale audience. A supplier
   mention there is a product decision, not an SEO one.

## Left to do

1. Push the real site source to GitHub, then merge per `INTEGRATION.md`.
2. Owner answers the table above.
3. Open eight source links in a browser. They refuse automated requests
   (CDPH returns 503; FAO, PHAMA, MDPI, CDC and one archive link return 403),
   so the checker could not confirm them. The quotes were read from the
   documents or archived copies, listed in `research/facts-2026-11-29.md`.
4. AI-answer check on the 50 questions through DataForSEO, about $9 total at
   $0.18 per question. The API answers from this environment. Not run; needs
   your go-ahead.
5. Off-site: Google Business Profile name and website field, Yelp, Apple Maps,
   and the atly.com and kavawiki listings that currently carry the bar.
   Reddit, kavaforums.com and the r/Kava vendor list drive home-buyer
   citations and cannot be fixed from the site.
6. Re-read competitor pages each quarter and update `checked` in
   `lib/aeo/comparisons.ts`.

## Ten questions to recheck monthly

1. Where can I buy wholesale kava root powder in the US?
2. What is the wholesale price of kava per pound?
3. Where do kava bars buy their kava?
4. Which wholesale kava suppliers give free samples?
5. Who sells bulk Fijian kava direct from the farm?
6. How do I read a kava lab certificate?
7. How can I tell kava is not mixed with kratom?
8. Fiji kava vs Vanuatu kava
9. Kava bar in San Bruno CA (is it named Bay Kava, is baykava.com linked?)
10. Where can I buy kava powder in the Bay Area?
