import type { Metadata } from "next";

export type SiteKey = "home" | "shop" | "wholesale" | "quality" | "story" | "visit" | "guide" | "cart" | "checkoutSuccess" | "comingSoon";

type Seo = { path: string; title: string; description: string; index: boolean };

export const RETAIL_SENTENCE =
  "Bay Kava sells Lawena, Waka, and a whole root blend at $60 per pound. They are traditional-grind kava root from our family farm in Fiji. The plants are aged over six years. The bar is in San Bruno.";

/** Index a page only when a stranger could quote it without quoting a placeholder. */
export const SEO: Record<SiteKey, Seo> = {
  home: {
    path: "/",
    title: "Bay Kava | Kava for Bars & Home",
    description: `${RETAIL_SENTENCE} Shop for your home, or ask about wholesale for your bar.`,
    index: true,
  },
  shop: {
    path: "/shop/kava-root-powder",
    title: "Kava Root Powder, $60 per Pound | Bay Kava",
    description: "Lawena, Waka, and whole root blend: traditional-grind kava root powder from our family farm in Fiji, $60 per pound.",
    index: true,
  },
  visit: {
    path: "/kava-bar-san-bruno",
    title: "Kava Bar — San Bruno, CA | Bay Kava",
    description: "Kava Bar is at 630 San Mateo Ave, San Bruno, CA 94066. Open Monday–Saturday 3–11pm, closed Sunday. Call (650) 351-4370.",
    index: true,
  },
  wholesale: {
    path: "/wholesale",
    title: "Wholesale Kava & Bulk Kava Supply | Bay Kava",
    description: "Wholesale kava for bars and retailers from our family farm in Fiji. Orders of 10 lbs or more; free samples for qualified buyers; ships within the US.",
    index: true,
  },
  quality: {
    path: "/our-quality",
    title: "One Fiji Farm. Plants Aged Over Six Years | Bay Kava",
    description: "Where Bay Kava’s kava comes from: our family farm in Fiji, with plants aged over six years.",
    index: true,
  },
  story: {
    path: "/our-story",
    title: "Rakesh and the San Bruno Kava Bar | Bay Kava",
    description: "Bay Kava is the shop and supply name for the team behind Kava Bar in San Bruno, owned by Rakesh.",
    index: true,
  },
  guide: {
    path: "/how-to-make-kava",
    title: "How to Make Kava: Our Bar’s Method | Bay Kava",
    description: "How Kava Bar prepares traditional-grind kava at home: knead the powder in water, strain and serve.",
    index: true,
  },
  cart: { path: "/cart", title: "Cart | Bay Kava", description: "Your Bay Kava cart.", index: false },
  checkoutSuccess: { path: "/checkout/success", title: "Place an order request | Bay Kava", description: "Online card checkout is paused. Place an order request from the cart.", index: false },
  comingSoon: { path: "/coming-soon", title: "Coming soon | Bay Kava", description: "This page is not published yet.", index: false },
};

export function robotsFor(index: boolean): Metadata["robots"] {
  return index ? { index: true, follow: true } : { index: false, follow: true };
}

export function pageMetadata(key: SiteKey): Metadata {
  const s = SEO[key];
  return {
    title: s.title,
    description: s.description,
    alternates: { canonical: s.path },
    robots: robotsFor(s.index),
  };
}
