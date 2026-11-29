import Stripe from "stripe";

function stripeMode(key: string) {
  return /^(sk|rk)_live_/.test(key) ? "live" : /^(sk|rk)_test_/.test(key) ? "test" : key ? "unknown" : "none";
}

/** Reports whether checkout is configured, the Stripe mode and Stripe Tax status. Read-only; never returns the key. */
export async function GET() {
  const key = process.env.STRIPE_SECRET_KEY ?? "";
  let tax: string = "unknown";
  if (key) {
    try {
      const settings = await new Stripe(key).tax.settings.retrieve();
      tax = settings.status;
    } catch (err) {
      console.error("Stripe tax settings lookup failed", err);
      tax = "error";
    }
  }
  return Response.json({ configured: Boolean(key), mode: stripeMode(key), tax }, { headers: { "Cache-Control": "no-store" } });
}

/** Stripe Checkout is paused. This does not create a session or call Stripe. */
export async function POST() {
  return Response.json({ error: "Online checkout is paused. Place an order request from the cart." }, { status: 410 });
}
