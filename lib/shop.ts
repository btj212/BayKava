import { PRICE_PER_LB, products, type Product } from "./content";

export const SIZES = [
  { id: "1lb", label: "1 lb", lb: 1 },
  { id: "half-lb", label: "½ lb", lb: 0.5 },
] as const;

export type SizeId = (typeof SIZES)[number]["id"];
export type CartItem = { slug: string; size: SizeId; qty: number };

export const MAX_QTY = 200;

/** Largest retail order in pounds. Heavier orders go through wholesale. */
export const MAX_ORDER_LB = 100;

export function sizeById(id: string) {
  return SIZES.find((s) => s.id === id);
}

export function productBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

/** Price in cents, derived linearly from the per-pound price. */
export function priceCents(size: { lb: number }) {
  return Math.round(PRICE_PER_LB * size.lb * 100);
}

export function formatUsd(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}

export function isCartItem(x: unknown): x is CartItem {
  if (!x || typeof x !== "object") return false;
  const i = x as Record<string, unknown>;
  return (
    typeof i.slug === "string" &&
    !!productBySlug(i.slug) &&
    typeof i.size === "string" &&
    !!sizeById(i.size) &&
    Number.isInteger(i.qty) &&
    (i.qty as number) >= 1 &&
    (i.qty as number) <= MAX_QTY
  );
}

/** US shipping rates for an order request, in cents. */
export const SHIPPING_RATES = [
  { name: "Ground", cents: 1200 },
  { name: "Express", cents: 2800 },
] as const;

/** Total weight of a cart in pounds. */
export function cartPounds(items: CartItem[]) {
  return items.reduce((lb, i) => lb + (sizeById(i.size)?.lb ?? 0) * i.qty, 0);
}

/** Compact cart summary, e.g. "lawena:1lb:2,waka:half-lb:1". */
export function encodeCart(items: CartItem[]) {
  return items.map((i) => `${i.slug}:${i.size}:${i.qty}`).join(",");
}

export function decodeCart(value: string | undefined | null): CartItem[] {
  if (!value) return [];
  return value
    .split(",")
    .map((part) => {
      const [slug, size, qty] = part.split(":");
      return { slug, size: size as SizeId, qty: Number(qty) };
    })
    .filter(isCartItem);
}
