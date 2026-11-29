import Stripe from "stripe";
import { emailOwner } from "@/lib/email";
import { decodeCart, formatUsd, productBySlug, sizeById } from "@/lib/shop";

type Address = { line1?: string | null; line2?: string | null; city?: string | null; state?: string | null; postal_code?: string | null; country?: string | null };

function formatAddress(name: string | null | undefined, a: Address | null | undefined) {
  if (!a) return "(not provided)";
  return [name, a.line1, a.line2, [a.city, a.state, a.postal_code].filter(Boolean).join(" "), a.country].filter(Boolean).join("\n");
}

/** Emails the owner when a Stripe Checkout payment is paid. Stripe retries if this returns an error. */
export async function POST(request: Request) {
  const key = process.env.STRIPE_SECRET_KEY;
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!key || !secret) {
    console.error("Stripe webhook is not configured");
    return new Response("Not configured", { status: 503 });
  }

  const stripe = new Stripe(key);
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(await request.text(), request.headers.get("stripe-signature") ?? "", secret);
  } catch (err) {
    console.error("Stripe webhook signature check failed", err);
    return new Response("Invalid signature", { status: 400 });
  }

  if (event.type !== "checkout.session.completed" && event.type !== "checkout.session.async_payment_succeeded") {
    return Response.json({ received: true });
  }

  const session = event.data.object as Stripe.Checkout.Session;
  if (session.payment_status !== "paid") {
    return Response.json({ received: true, skipped: session.payment_status });
  }

  const lineItems = await stripe.checkout.sessions.listLineItems(session.id, { limit: 20 });
  const cart = decodeCart(session.metadata?.cart);
  const itemLines = lineItems.data.map((li, i) => {
    const c = cart[i];
    const product = c ? productBySlug(c.slug)?.name : undefined;
    const weight = c ? sizeById(c.size)?.label : undefined;
    const label = product && weight ? `${product}, ${weight}` : (li.description ?? "Item");
    return `- ${label} × ${li.quantity ?? 1}: ${formatUsd(li.amount_total)}`;
  });

  const shipping = (session as unknown as { collected_information?: { shipping_details?: { name?: string; address?: Address } } })
    .collected_information?.shipping_details;
  const buyer = session.customer_details;
  const totals = session.total_details;

  const text = [
    "New paid order on baykava.com",
    "",
    "Items:",
    ...itemLines,
    "",
    `Subtotal: ${formatUsd(session.amount_subtotal ?? 0)}`,
    `Shipping: ${formatUsd(totals?.amount_shipping ?? 0)}`,
    `Tax: ${formatUsd(totals?.amount_tax ?? 0)}`,
    `Total paid: ${formatUsd(session.amount_total ?? 0)}`,
    "",
    `Buyer email: ${buyer?.email ?? "(not provided)"}`,
    "",
    "Ship to:",
    formatAddress(shipping?.name ?? buyer?.name, shipping?.address ?? buyer?.address),
    "",
    `Stripe Checkout session: ${session.id}`,
  ].join("\n");

  const result = await emailOwner(`New order: ${formatUsd(session.amount_total ?? 0)}`, text, buyer?.email ?? undefined);
  if (!result.ok) {
    console.error("Order email failed", result.reason);
    return new Response("Email failed", { status: 500 });
  }
  return Response.json({ received: true });
}
