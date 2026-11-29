# Bay Kava — baykava.com

The Bay Kava website: kava root powder from our family farm in Fiji, and the team’s kava bar in San Bruno, CA. Ledger design in its 2c "Tanoa" styling.

- Pages: `/`, `/shop/kava-root-powder`, `/products/{lawena,waka,whole-root-blend}`, `/kava-bar-san-bruno`, `/wholesale`, `/our-quality`, `/our-story`, `/how-to-make-kava`, `/cart`. Old `/b/*` URLs 301 to these.
- Search: every public page is indexable and listed in `/sitemap.xml`. Cart, checkout and coming-soon are `noindex` (see `NOINDEX_PATHS` in `next.config.ts`). Titles, descriptions and canonicals live in `lib/metadata.ts`.
- Products: Lawena, Waka and whole root blend at $60 per pound (½ lb $30). Buyers place an order request from the cart. Wholesale starts at 10 lbs.

## Environment variables (Vercel → Project → Settings → Environment Variables)

| Variable | Needed for | Notes |
|---|---|---|
| `RESEND_API_KEY` | Wholesale form and order requests | Sends through Resend. |
| `ORDER_NOTIFY_TO` | Wholesale form and order requests | Comma-separated inboxes that receive them. Required. |
| `RESEND_FROM` | Those emails, optional | Sender address. Defaults to `Bay Kava <wholesale@baykava.com>`, which needs `baykava.com` verified in Resend. |
| `STRIPE_SECRET_KEY` | Not used for new orders | Card checkout is paused. `POST /api/checkout` does not open a Stripe session. |
| `STRIPE_WEBHOOK_SECRET` | Dormant webhook (`/api/stripe/webhook`) | Left in place for any earlier Stripe payments. |

Without `RESEND_API_KEY` or `ORDER_NOTIFY_TO`, the wholesale form and the order request show an error instead of pretending to succeed.

## Run locally

```bash
npm install
npm run dev -- -p 4317   # http://localhost:4317
npm run build            # static production build
```

## How it's organised

- `lib/content.ts` — draft content (products and pricing, FAQs, lots, page specs).
- `lib/flags.ts` — the three conditional modules (samples, extra formats, testimonials). All on for review.
- `components/ledger` — shell (header, tapa bands, footer) and pages, ported from the design handoff's inline styles. `interactions.css` holds hover states.
- `components/Placeholder.tsx` — `<Ph>` renders unverified facts with the yellow highlight; `<Val>` highlights a value only while it is still `[bracketed]`.
- `app/b` — routes and per-page metadata; product pages are statically generated from `lib/content.ts`.
- `public/brand` — logo, mark, tapa tiles and icons. `public/images` — bar photos.

## Content rules

- Bar facts (name Kava Bar, address, hours, phone) come from `BAR` in `lib/content.ts`. The phone number appears on the visit page only.
- Yellow `[brackets]` mark unconfirmed facts. They must not appear on an indexable page.
- No health, noble, organic or lab-test claims. Kavalactones are stated only as the owner’s comparison: up to 50% more than younger plants. No percentage of the root.
