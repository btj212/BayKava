"use client";

import type { CSSProperties, FormEvent } from "react";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { BAR } from "@/lib/content";
import { MAX_ORDER_LB, MAX_QTY, SHIPPING_RATES, cartPounds, formatUsd, priceCents, productBySlug, sizeById } from "@/lib/shop";
import { US_STATES } from "@/lib/us-states";
import { ButtonLink, MONO, PageHero, SANS, SERIF, Section, body, label } from "../ui";

const THANKS = "Thanks — we'll confirm your total with tax and shipping and send payment details within 24 hours.";

const qtyButton: CSSProperties = {
  width: "44px",
  height: "44px",
  border: "none",
  background: "transparent",
  font: `500 18px ${MONO}`,
  cursor: "pointer",
  color: "#2a1d14",
};

const field: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "6px",
  margin: "0",
  padding: "12px 13px",
  border: "2px solid #2a1d14",
  background: "#faf4e8",
  ...label,
};

const control: CSSProperties = {
  width: "100%",
  border: "none",
  background: "transparent",
  color: "#2a1d14",
  font: `500 17px/1.4 ${SANS}`,
  padding: "2px 0",
};

const requestButton: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "59px",
  padding: "0 34px",
  border: "2px solid #2a1d14",
  background: "oklch(0.52 0.110 38)",
  color: "#ffffff",
  font: `400 18px/1 ${SERIF}`,
  textDecoration: "none",
};

export default function CartPage() {
  const cart = useCart();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [shippingName, setShippingName] = useState<(typeof SHIPPING_RATES)[number]["name"]>("Ground");

  const lines = cart.items.flatMap((item) => {
    const product = productBySlug(item.slug);
    const size = sizeById(item.size);
    return product && size ? [{ ...item, product, size, cents: priceCents(size) * item.qty }] : [];
  });
  const subtotal = lines.reduce((n, line) => n + line.cents, 0);
  const pounds = cartPounds(cart.items);
  const overCap = pounds > MAX_ORDER_LB;
  const shipping = SHIPPING_RATES.find((rate) => rate.name === shippingName) ?? SHIPPING_RATES[0];

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/order-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(form.get("name") ?? ""),
          email: String(form.get("email") ?? ""),
          phone: String(form.get("phone") ?? ""),
          street: String(form.get("street") ?? ""),
          city: String(form.get("city") ?? ""),
          state: String(form.get("state") ?? ""),
          zip: String(form.get("zip") ?? ""),
          shipping: shipping.name,
          notes: String(form.get("notes") ?? ""),
          website: String(form.get("website") ?? ""),
          items: cart.items,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (res.ok) {
        cart.clear();
        setSent(true);
        return;
      }
      setError(data.error ?? "Your order request could not be sent.");
    } catch {
      setError("Your order request could not be sent.");
    }
    setBusy(false);
  }

  if (sent) {
    return (
      <PageHero
        crumb="Cart"
        eyebrow="■ Order request"
        title="Order request sent."
        intro={
          <p role="status" style={{ margin: "0" } as CSSProperties}>
            {THANKS}
          </p>
        }
      >
        <div style={{ marginTop: "34px" } as CSSProperties}>
          <ButtonLink href="/shop/kava-root-powder">{"Back to the shop\u00a0→"}</ButtonLink>
        </div>
      </PageHero>
    );
  }

  return (
    <>
      <PageHero
        crumb="Cart"
        eyebrow="■ Your cart"
        title="Cart"
        intro={
          <p style={{ margin: "0" } as CSSProperties}>
            {"$60 per pound. A half pound is $30. Place an order request and we'll confirm the total, including tax, within 24 hours."}
          </p>
        }
      />
      <Section title={lines.length ? "Your kava" : "Your cart is empty"}>
        {lines.length === 0 ? (
          <ButtonLink href="/shop/kava-root-powder">{"Shop kava\u00a0→"}</ButtonLink>
        ) : (
          <div style={{ maxWidth: "760px" } as CSSProperties}>
            <ul style={{ margin: "0", padding: "0", listStyle: "none", borderTop: "2px solid #2a1d14" } as CSSProperties}>
              {lines.map((line) => (
                <li
                  key={`${line.slug}-${line.size.id}`}
                  style={
                    {
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "13px 21px",
                      padding: "16px 0",
                      borderBottom: "1px solid #d6c4a4",
                    } as CSSProperties
                  }
                >
                  <div style={{ flex: "1 1 220px" } as CSSProperties}>
                    <Link href={`/products/${line.slug}`} style={{ font: `400 22px/1.1 ${SERIF}`, textDecoration: "none" } as CSSProperties}>
                      {line.product.name}
                    </Link>
                    <p style={{ ...label, margin: "5px 0 0" } as CSSProperties}>{`${line.size.label} · ${formatUsd(priceCents(line.size))} each`}</p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", border: "2px solid #2a1d14", background: "#faf4e8" } as CSSProperties}>
                    <button type="button" aria-label={`Remove one ${line.product.name}, ${line.size.label}`} style={qtyButton} onClick={() => cart.setQty(line.slug, line.size.id, line.qty - 1)}>
                      {"−"}
                    </button>
                    <span aria-live="polite" style={{ minWidth: "34px", textAlign: "center", font: `600 16px/1 ${MONO}` } as CSSProperties}>
                      {line.qty}
                    </span>
                    <button
                      type="button"
                      aria-label={`Add one ${line.product.name}, ${line.size.label}`}
                      style={qtyButton}
                      disabled={line.qty >= MAX_QTY}
                      onClick={() => cart.setQty(line.slug, line.size.id, line.qty + 1)}
                    >
                      {"+"}
                    </button>
                  </div>
                  <strong style={{ minWidth: "90px", textAlign: "right", font: `600 17px/1 ${MONO}` } as CSSProperties}>{formatUsd(line.cents)}</strong>
                </li>
              ))}
            </ul>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "21px", marginTop: "21px" } as CSSProperties}>
              <p style={{ margin: "0", font: `600 20px/1 ${MONO}` } as CSSProperties}>
                {`Subtotal ${formatUsd(subtotal)}`}
                <span style={{ display: "block", marginTop: "8px", ...label } as CSSProperties}>{`${pounds} lb total`}</span>
              </p>
              {overCap ? (
                <button type="button" disabled className="l-product-h0" style={{ ...requestButton, cursor: "not-allowed", opacity: 0.5 } as CSSProperties}>
                  {"Place order request"}
                </button>
              ) : (
                <a href="#order-request" className="l-product-h0" style={{ ...requestButton, cursor: "pointer" } as CSSProperties}>
                  {"Place order request\u00a0→"}
                </a>
              )}
            </div>
            <p style={{ ...body, margin: "13px 0 0", fontSize: "14.5px" } as CSSProperties}>
              {`US shipping is ${SHIPPING_RATES.map((rate) => `${rate.name} ${formatUsd(rate.cents)}`).join(" or ")}. Tax is confirmed later.`}
            </p>
            {overCap && (
              <p role="alert" style={{ margin: "13px 0 0", padding: "13px", border: "1px solid #2a1d14", background: "oklch(0.92 0.021 228)", font: `500 14px/1.5 ${MONO}` } as CSSProperties}>
                {`Orders over ${MAX_ORDER_LB} lbs go through wholesale. Reduce your cart to ${MAX_ORDER_LB} lbs or less, or `}
                <Link href="/wholesale#inquire">{"start a wholesale inquiry"}</Link>
                {"."}
              </p>
            )}

            {!overCap && (
              <form id="order-request" onSubmit={submit} style={{ display: "grid", gap: "13px", marginTop: "34px" } as CSSProperties}>
                <h3 style={{ margin: "0", font: `400 32px/1.05 ${SERIF}`, letterSpacing: "-.01em" } as CSSProperties}>{"Order request"}</h3>
                <p style={{ ...body, margin: "0" } as CSSProperties}>{"US addresses only. We confirm tax when we reply with payment details."}</p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", gap: "13px" } as CSSProperties}>
                  <label style={field}>
                    {"Name *"}
                    <input required name="name" autoComplete="name" style={control} />
                  </label>
                  <label style={field}>
                    {"Email *"}
                    <input required type="email" name="email" autoComplete="email" style={control} />
                  </label>
                  <label style={{ ...field, gridColumn: "1 / -1" } as CSSProperties}>
                    {"Phone *"}
                    <input required type="tel" name="phone" autoComplete="tel" style={control} />
                  </label>
                  <label style={{ ...field, gridColumn: "1 / -1" } as CSSProperties}>
                    {"Street *"}
                    <input required name="street" autoComplete="shipping address-line1" style={control} />
                  </label>
                  <label style={field}>
                    {"City *"}
                    <input required name="city" autoComplete="shipping address-level2" style={control} />
                  </label>
                  <label style={field}>
                    {"State *"}
                    <select required name="state" autoComplete="shipping address-level1" defaultValue="" style={control}>
                      <option value="" disabled>
                        {"Select"}
                      </option>
                      {US_STATES.map(([abbr, name]) => (
                        <option key={abbr} value={abbr}>
                          {name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label style={field}>
                    {"ZIP *"}
                    <input required name="zip" autoComplete="shipping postal-code" inputMode="numeric" pattern="\d{5}(-\d{4})?" style={control} />
                  </label>
                </div>
                <fieldset style={{ margin: "0", padding: "12px 13px", border: "2px solid #2a1d14", background: "#faf4e8" } as CSSProperties}>
                  <legend style={{ ...label, padding: "0 6px" } as CSSProperties}>{"Shipping *"}</legend>
                  <div style={{ display: "grid", gap: "8px" } as CSSProperties}>
                    {SHIPPING_RATES.map((rate) => (
                      <label key={rate.name} style={{ display: "flex", alignItems: "center", gap: "10px", font: `500 16px/1.4 ${SANS}`, color: "#2a1d14" } as CSSProperties}>
                        <input
                          type="radio"
                          name="shipping-choice"
                          value={rate.name}
                          checked={shipping.name === rate.name}
                          onChange={() => setShippingName(rate.name)}
                          style={{ width: "18px", height: "18px", accentColor: "#a0482a" } as CSSProperties}
                        />
                        {`${rate.name} · ${formatUsd(rate.cents)}`}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <label style={field}>
                  {"Notes"}
                  <textarea name="notes" rows={3} style={{ ...control, font: `400 16px/1.5 ${SANS}`, resize: "vertical" } as CSSProperties}></textarea>
                </label>
                <label style={{ position: "absolute", left: "-9999px" } as CSSProperties} aria-hidden="true">
                  {"Leave this field empty"}
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                </label>
                <div style={{ padding: "13px 16px", border: "2px solid #2a1d14", background: "#faf4e8" } as CSSProperties}>
                  <ul style={{ margin: "0", padding: "0", listStyle: "none" } as CSSProperties}>
                    {lines.map((line) => (
                      <li key={`${line.slug}-${line.size.id}`} style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px 13px", padding: "6px 0", fontSize: "15.5px" } as CSSProperties}>
                        <span>{`${line.product.name} · ${line.size.label} × ${line.qty}`}</span>
                        <span style={{ font: `600 15px/1.4 ${MONO}` } as CSSProperties}>{formatUsd(line.cents)}</span>
                      </li>
                    ))}
                  </ul>
                  <p style={{ margin: "10px 0 0", font: `600 16px/1.4 ${MONO}` } as CSSProperties}>{`Subtotal ${formatUsd(subtotal)}`}</p>
                  <p style={{ margin: "6px 0 0", font: `600 16px/1.4 ${MONO}` } as CSSProperties}>{`Shipping ${shipping.name} ${formatUsd(shipping.cents)}`}</p>
                  <p style={{ ...label, margin: "8px 0 0" } as CSSProperties}>{"Tax is confirmed later."}</p>
                </div>
                <button type="submit" disabled={busy} className="l-product-h0" style={{ ...requestButton, cursor: busy ? "wait" : "pointer" } as CSSProperties}>
                  {busy ? "Sending…" : "Send order request\u00a0→"}
                </button>
                {error && (
                  <p role="alert" style={{ margin: "0", padding: "13px", border: "1px solid #2a1d14", background: "oklch(0.92 0.035 38)", font: `500 14px/1.5 ${MONO}` } as CSSProperties}>
                    {`${error} Call the bar at `}
                    <a href={BAR.tel}>{BAR.phone}</a>
                    {"."}
                  </p>
                )}
              </form>
            )}
          </div>
        )}
      </Section>
    </>
  );
}

export function CheckoutSuccess() {
  return (
    <PageHero
      crumb="Cart"
      eyebrow="■ Order request"
      title="Place an order request."
      intro={
        <p style={{ margin: "0" } as CSSProperties}>
          {"Online card checkout is paused. Add your kava to the cart and place an order request. We'll confirm the total and send payment details within 24 hours."}
        </p>
      }
    >
      <div style={{ marginTop: "34px" } as CSSProperties}>
        <ButtonLink href="/cart">{"Go to your cart\u00a0→"}</ButtonLink>
      </div>
    </PageHero>
  );
}
