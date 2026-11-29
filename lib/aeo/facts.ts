import { BAR, PRICE_PER_LB, WHOLESALE_MIN_LB, products } from "@/lib/content";
import { SHIPPING_RATES, SIZES, formatUsd, priceCents } from "@/lib/shop";

/**
 * Facts the AEO pages, schema and llms.txt print. Prices, sizes, the wholesale
 * minimum, shipping rates and the bar's details are read from lib/content.ts
 * and lib/shop.ts, so they cannot drift from the shop.
 *
 * NEEDS OWNER (deliberately absent, do not guess): wholesale price tiers,
 * lab report, returns policy, public contact email.
 */

export const SITE = "https://baykava.com";

export const BUSINESS = {
  name: "Bay Kava",
  /** The line that connects the two names. Printed in text and schema. */
  identity: "Bay Kava, the shop from Kava Bar San Bruno",
  barName: "Kava Bar",
  owner: "Rakesh",
  /** README content rule: the phone number is shown on the visit page only. */
  phoneE164: BAR.tel.replace("tel:", ""),
  street: BAR.street,
  city: BAR.city,
  region: BAR.region,
  postalCode: BAR.zip,
  country: "US",
  hoursText: "Monday to Saturday 3pm to 11pm, closed Sunday",
  hoursShort: BAR.hoursShort,
  mapsUrl: BAR.maps,
  /** Third-party directory listing of the bar. */
  kavafamListing: "https://kavafam.com/bars/kava-bar-san-bruno-ca",
} as const;

export const RETAIL = {
  pricePerLb: PRICE_PER_LB,
  sizes: SIZES.map((s) => ({ label: s.label, price: priceCents(s) / 100 })),
  shipping: SHIPPING_RATES.map((r) => `${r.name} ${formatUsd(r.cents)}`).join(" or "),
  format: "Traditional grind",
  origin: "Our family farm in Fiji",
  plantAge: "Over 6 years",
  ingredients: "Kava root (Piper methysticum)",
  orderFlow:
    "Add a bag to your cart and place an order request. We confirm the total, including tax, and send payment details within 24 hours.",
} as const;

export const WHOLESALE = {
  minimumLbs: WHOLESALE_MIN_LB,
  samples: "Free for qualified buyers",
  shipsTo: "US",
  payment: "ACH and credit cards",
  replyWithin: "24 hours",
  inquireUrl: "/wholesale#inquire",
} as const;

export type ProductSlug = string;

export const PRODUCTS = products.map((p) => ({
  slug: p.slug,
  name: p.name,
  part: p.part,
  character: p.character,
  description: p.blurb,
}));

/** One-paragraph summary. Reused by llms.txt and the Organization schema. */
export const SUMMARY = `Bay Kava is the shop from Kava Bar San Bruno. It sells traditional-grind Fijian kava root powder in three cuts (Lawena, Waka and a Whole Root Blend) at $${PRICE_PER_LB} per pound, or $${PRICE_PER_LB / 2} per half pound, and wholesale to kava bars and retailers on orders of ${WHOLESALE_MIN_LB} lbs or more. The kava comes from the owner’s family farm in Fiji, from plants aged over six years, ships to San Bruno as whole root and is ground to order. The bar is at ${BAR.street}, ${BAR.city}, ${BAR.region} ${BAR.zip}, open Monday to Saturday 3pm to 11pm.`;
