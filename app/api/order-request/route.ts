import { emailOwner } from "@/lib/email";
import { MAX_ORDER_LB, MAX_QTY, SHIPPING_RATES, cartPounds, formatUsd, isCartItem, priceCents, productBySlug, sizeById, type CartItem } from "@/lib/shop";
import { isUsState } from "@/lib/us-states";

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function normalizeItems(raw: unknown): CartItem[] | null {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > 30) return null;
  if (!raw.every(isCartItem)) return null;
  const merged = new Map<string, CartItem>();
  for (const item of raw) {
    const key = `${item.slug}:${item.size}`;
    const qty = (merged.get(key)?.qty ?? 0) + item.qty;
    if (qty > MAX_QTY) return null;
    merged.set(key, { slug: item.slug, size: item.size, qty });
  }
  return [...merged.values()];
}

/** Emails an order request. Prices are recomputed here and never taken from the browser. */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  if (clean(body.website, 200)) return Response.json({ ok: true });

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const phone = clean(body.phone, 40);
  const street = clean(body.street, 200);
  const city = clean(body.city, 80);
  const state = clean(body.state, 2).toUpperCase();
  const zip = clean(body.zip, 10);
  const notes = clean(body.notes, 2000);
  const phoneDigits = phone.replace(/\D/g, "");

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Please fill in your name and a valid email." }, { status: 400 });
  }
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    return Response.json({ error: "Please enter a phone number." }, { status: 400 });
  }
  if (!street || !city || !isUsState(state) || !/^\d{5}(-\d{4})?$/.test(zip)) {
    return Response.json({ error: "Please enter a US street address, city, state, and ZIP code." }, { status: 400 });
  }

  const shipping = SHIPPING_RATES.find((rate) => rate.name === body.shipping);
  if (!shipping) {
    return Response.json({ error: "Choose Ground or Express shipping." }, { status: 400 });
  }

  const items = normalizeItems(body.items);
  if (!items) {
    return Response.json({ error: "Your cart is empty or has a line we cannot price." }, { status: 400 });
  }
  if (cartPounds(items) > MAX_ORDER_LB) {
    return Response.json({ error: `Orders over ${MAX_ORDER_LB} lbs go through wholesale.` }, { status: 400 });
  }

  const lines = items.map((item) => {
    const product = productBySlug(item.slug)!;
    const size = sizeById(item.size)!;
    const cents = priceCents(size) * item.qty;
    return { product: product.name, size: size.label, qty: item.qty, cents };
  });
  const subtotal = lines.reduce((n, line) => n + line.cents, 0);

  const text = [
    "Order request from baykava.com",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    "Shipping address:",
    street,
    `${city}, ${state} ${zip}`,
    "United States",
    "",
    `Shipping: ${shipping.name} — ${formatUsd(shipping.cents)}`,
    `Subtotal: ${formatUsd(subtotal)}`,
    "Tax: confirmed later",
    "",
    "Lines:",
    ...lines.map((line) => `${line.product} — ${line.size} × ${line.qty} — ${formatUsd(line.cents)}`),
    "",
    "Notes:",
    notes || "(none)",
  ].join("\n");

  const subject = `Order request: ${name.replace(/[\r\n]/g, " ")} — ${formatUsd(subtotal)}`;
  const result = await emailOwner(subject, text, email);
  if (!result.ok) {
    console.error("Order request email failed", result.status);
    const error = result.status === 503 ? "Order requests are not connected yet." : "Your order request could not be sent.";
    return Response.json({ error }, { status: result.status });
  }
  return Response.json({ ok: true });
}
