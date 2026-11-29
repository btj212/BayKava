# Merging the AEO kit into the real baykava.com project

The GitHub repo was empty when this was built, so the kit was written against
the live site's rendered HTML, not its source. It is a small Next.js app that
builds on its own. Copy the files below into the real project.

## 1. Copy these as they are

| From this repo | Into the real project | Notes |
|---|---|---|
| `lib/aeo/` | `lib/aeo/` | Facts, schema builders, guide and comparison content |
| `components/aeo/` | `components/aeo/` | Server components using the site's inline styles, plus the Ahrefs tag |
| `app/guides/` | `app/guides/` | Index plus 10 guide pages |
| `app/compare/` | `app/compare/` | 5 comparison pages |
| `app/contact/` | `app/contact/` | New page. `/contact` is a 404 today |
| `app/llms.txt/` | `app/llms.txt/` | Serves `/llms.txt` |
| `scripts/check.mjs` | `scripts/check.mjs` | Add `"check": "node scripts/check.mjs"` to package.json |

If the real project uses `src/`, put them under `src/`. Imports use the `@/`
alias; adjust if yours differs.

Do **not** copy `app/layout.tsx` or `app/page.tsx`. They are a preview harness.

The pages render their own `<main>`. If the real root layout already wraps
children in `<main>`, change `<main>` to a fragment in the five page files.

## 2. Replace these two

- `app/robots.ts` replaces the current robots output. Same disallows, plus
  named allow groups for GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot,
  Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User,
  Google-Extended, Applebot-Extended and CCBot.
- `app/sitemap.ts` replaces the current sitemap. It keeps the ten live URLs
  and adds `/contact`, `/guides`, the guides and the comparisons.

## 3. Add schema to the existing pages

No existing page has Organization, LocalBusiness, Product or FAQPage schema
(only `/our-story` has ImageObject). Add one line to each page component:

```tsx
import { JsonLd } from '@/components/aeo/ui'
import { homeGraph, barGraph, wholesaleGraph, shopGraph, productGraph } from '@/lib/aeo/schema'
```

| Page | Add inside the page's JSX |
|---|---|
| `/` | `<JsonLd data={homeGraph()} />` |
| `/kava-bar-san-bruno` | `<JsonLd data={barGraph()} />` |
| `/wholesale` | `<JsonLd data={wholesaleGraph()} />` |
| `/shop/kava-root-powder` | `<JsonLd data={shopGraph()} />` |
| `/products/[slug]` | `<JsonLd data={productGraph(slug)} />` |

`shopGraph()` and `wholesaleGraph()` carry FAQPage entries. The shop FAQ
matches the "Buying questions" already on that page. The wholesale FAQ
restates "Terms at a glance"; FAQ schema should mirror visible text, so add
the six questions from `WHOLESALE_FAQ` to the wholesale page as a visible
block (the `QA` component renders them in the site's style).

## 4. Copy edits on existing pages

Each is one line. Reasons are in `AEO-REPORT.md`.

1. **Footer, "Contact" link**: change `href="/kava-bar-san-bruno"` to `href="/contact"`.
2. **Footer or header**: add a "Guides" link to `/guides`.
3. **Home hero and footer blurb**: add the sentence "Bay Kava, the shop from
   Kava Bar San Bruno." The home page currently says "The bar is in San Bruno"
   without naming it.
4. **Home product cards and wholesale "Under 10 lbs" row**: show both sizes,
   "$60 / lb · ½ lb $30", to match the shop, product and cart pages.
5. **`/kava-bar-san-bruno`**: add one line under the H1: "Kava Bar is the bar.
   Bay Kava is the same team's shop and wholesale supply." Link "Shop" and
   "Wholesale" from it.
6. **Phone**: `(650) 351-4370` appears only on the bar page. Add it to the footer.
7. **`/how-to-make-kava`**: link to `/guides/how-much-kava-powder-per-serving`
   and `/guides/traditional-grind-vs-instant-kava`.
8. **`/wholesale`**: link to `/guides/wholesale-kava-price-per-pound`,
   `/guides/wholesale-kava-free-samples` and `/guides/how-to-read-a-kava-lab-certificate`.
9. **Open Graph**: no page has `og:` tags. Add `openGraph` to the root
   `metadata` (title, description, `images: ['/images/lounge-gathering.jpg']`).

## 5. Ahrefs Web Analytics

In the real root layout (`app/layout.tsx`), add the tag inside `<head>`:

```tsx
import { AhrefsAnalytics } from '@/components/aeo/analytics'

<html lang="en">
  <head>
    <AhrefsAnalytics />
  </head>
  ...
```

Deploy, then click "Verify installation" in Ahrefs. It will fail until the
tag is on the live site.

## 6. Check

```bash
npm run build
npx next start -p 3111 &
npm run check              # facts in raw HTML, schema, canonicals, dead links
npm run check -- --external   # also requests every external source link
```

Then paste two or three deployed URLs into https://validator.schema.org and
https://search.google.com/test/rich-results.
