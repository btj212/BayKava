"use client";

import type { CSSProperties, FormEvent } from "react";
import { useState } from "react";
import Link from "next/link";
import { products, WHOLESALE_MIN_LB } from "@/lib/content";
import { ButtonLink, FactTable, MONO, PAD_X, PageHero, SANS, SERIF, Section, body } from "../ui";

const TRADE = "oklch(0.52 0.066 228)";

const field: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "5px",
  padding: "10px 13px",
  background: "#3a271a",
  font: `500 11px/1 ${MONO}`,
  letterSpacing: ".06em",
  textTransform: "uppercase",
  color: "#c9b28c",
};

const input: CSSProperties = {
  border: "none",
  background: "transparent",
  color: "#efe5d3",
  font: `500 17px/1.4 ${SANS}`,
  padding: "4px 0",
};

export default function WholesalePage() {
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = {
      name: String(form.get("name") ?? ""),
      business: String(form.get("business") ?? ""),
      email: String(form.get("email") ?? ""),
      message: String(form.get("message") ?? ""),
      sample: form.get("sample") === "yes",
      website: String(form.get("website") ?? ""),
    };
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/wholesale", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (res.ok) {
        setSentTo(payload.name.trim() || "there");
      } else {
        setError(data.error ?? "Your inquiry could not be sent.");
      }
    } catch {
      setError("Your inquiry could not be sent.");
    }
    setBusy(false);
  }

  return (
    <>
      <PageHero
        crumb="Wholesale"
        eyebrow="■ Wholesale · San Bruno, CA"
        title="Wholesale Kava for Bars and Retailers"
        tint="oklch(0.92 0.021 228)"
        intro={
          <p style={{ margin: "0" } as CSSProperties}>
            {`Orders of ${WHOLESALE_MIN_LB} lbs or more are eligible for wholesale, and qualified buyers can request a free sample. The kava is Lawena, Waka and a whole root blend from our family farm in Fiji, from plants aged over six years.`}
          </p>
        }
        aside={
          <FactTable
            heading="Terms at a glance"
            rows={[
              ["Minimum", `${WHOLESALE_MIN_LB} lbs`],
              ["Samples", "Free for qualified buyers"],
              ["Ships to", "US"],
              ["Payment", "ACH and credit cards"],
              ["Reply within", "24 hours"],
              [
                `Under ${WHOLESALE_MIN_LB} lbs`,
                <>
                  {"$60 per pound in the "}
                  <Link href="/shop/kava-root-powder">{"shop"}</Link>
                </>,
              ],
            ]}
          />
        }
      >
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "34px" } as CSSProperties}>
          <ButtonLink href="#inquire" color={TRADE}>
            {"Start a wholesale inquiry\u00a0→"}
          </ButtonLink>
        </div>
      </PageHero>

      <Section title="What we supply">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))", gap: "21px" } as CSSProperties}>
          {products.map((p) => (
            <Link
              key={p.slug}
              href={`/products/${p.slug}`}
              style={{ display: "block", padding: "21px", border: "2px solid #2a1d14", background: "#faf4e8", textDecoration: "none" } as CSSProperties}
            >
              <span style={{ display: "block", font: `400 26px/1.05 ${SERIF}`, letterSpacing: "-.01em" } as CSSProperties}>{p.name}</span>
              <span style={{ display: "block", marginTop: "8px", font: `500 12px/1.5 ${MONO}`, textTransform: "uppercase", color: "#6a523d" } as CSSProperties}>
                {`${p.part} · ${p.character}`}
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section title="How it works">
        <ol
          style={
            {
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))",
              margin: "0",
              padding: "0",
              listStyle: "none",
              borderTop: "1px solid #2a1d14",
              borderLeft: "1px solid #2a1d14",
            } as CSSProperties
          }
        >
          {[
            ["Tell us what you need", "Your business, which powders and how much. Tick the box if you’d like a free sample first."],
            ["We reply within 24 hours", "We get back to you to talk through the order and payment by ACH or credit card."],
            ["We ship it", "Wholesale orders ship within the US."],
          ].map(([t, b]) => (
            <li key={t} style={{ padding: "21px", borderRight: "1px solid #2a1d14", borderBottom: "1px solid #2a1d14" } as CSSProperties}>
              <h3 style={{ margin: "0", font: `400 22px/1.1 ${SERIF}`, letterSpacing: "-.01em" } as CSSProperties}>{t}</h3>
              <p style={{ ...body, margin: "8px 0 0", fontSize: "16px" } as CSSProperties}>{b}</p>
            </li>
          ))}
        </ol>
      </Section>

      <section
        id="inquire"
        style={
          {
            display: "flex",
            flexWrap: "wrap",
            marginTop: "clamp(55px,7cqi,89px)",
            borderTop: "2px solid #2a1d14",
            borderBottom: "2px solid #2a1d14",
            background: "#2a1d14",
            color: "#efe5d3",
          } as CSSProperties
        }
      >
        <div style={{ flex: "1 1 320px", padding: `clamp(34px,5cqi,68px) ${PAD_X}` } as CSSProperties}>
          <h2 style={{ margin: "0", font: `400 clamp(30px,4cqi,55px)/1.02 ${SERIF}`, letterSpacing: "-.01em" } as CSSProperties}>
            {"Start a wholesale inquiry"}
          </h2>
          <p style={{ margin: "21px 0 0", fontSize: "16px", lineHeight: "1.6", color: "#c9b28c" } as CSSProperties}>
            {`For orders of ${WHOLESALE_MIN_LB} lbs or more. Qualified buyers can request a free sample. We reply within 24 hours.`}
          </p>
        </div>
        <div style={{ flex: "1.4 1 420px", padding: `clamp(34px,5cqi,68px) ${PAD_X}`, borderLeft: "1px solid #55402f" } as CSSProperties}>
          {sentTo === null ? (
            <form
              onSubmit={submit}
              style={
                {
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,220px),1fr))",
                  gap: "2px",
                  border: "2px solid #efe5d3",
                  background: "#efe5d3",
                } as CSSProperties
              }
            >
              <label style={field}>
                {"Name *"}
                <input required name="name" autoComplete="name" style={input} />
              </label>
              <label style={field}>
                {"Business *"}
                <input required name="business" autoComplete="organization" style={input} />
              </label>
              <label style={{ ...field, gridColumn: "1/-1" } as CSSProperties}>
                {"Email *"}
                <input required type="email" name="email" autoComplete="email" style={input} />
              </label>
              <label
                style={
                  {
                    ...field,
                    gridColumn: "1/-1",
                    flexDirection: "row",
                    alignItems: "center",
                    gap: "13px",
                    minHeight: "52px",
                    cursor: "pointer",
                  } as CSSProperties
                }
              >
                <input type="checkbox" name="sample" value="yes" style={{ width: "20px", height: "20px", accentColor: "#efe5d3" } as CSSProperties} />
                {"Request a free sample"}
              </label>
              <label style={{ position: "absolute", left: "-9999px" } as CSSProperties} aria-hidden="true">
                {"Leave this field empty"}
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </label>
              <label style={{ ...field, gridColumn: "1/-1" } as CSSProperties}>
                {"Message"}
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Which powders, how much, and anything we should know"
                  style={{ ...input, font: `400 16px/1.5 ${SANS}`, resize: "vertical" } as CSSProperties}
                ></textarea>
              </label>
              <button
                type="submit"
                disabled={busy}
                className="l-wholesale-h2"
                style={
                  {
                    gridColumn: "1/-1",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    minHeight: "59px",
                    padding: "0 21px",
                    border: "none",
                    background: TRADE,
                    color: "#ffffff",
                    font: `400 17px/1 ${SERIF}`,
                    cursor: busy ? "wait" : "pointer",
                  } as CSSProperties
                }
              >
                {busy ? "Sending…" : "Send inquiry "}
                {!busy && <span aria-hidden="true">{"→"}</span>}
              </button>
              {error && (
                <p role="alert" style={{ gridColumn: "1/-1", margin: "0", padding: "13px", background: "#3a271a", color: "#efe5d3", fontSize: "15px", lineHeight: "1.5" } as CSSProperties}>
                  {`${error} Please try again, or `}
                  <Link href="/kava-bar-san-bruno" style={{ color: "#efe5d3" } as CSSProperties}>
                    {"visit Kava Bar"}
                  </Link>
                  {" in San Bruno."}
                </p>
              )}
            </form>
          ) : (
            <div role="status" style={{ padding: "21px", border: "2px solid #efe5d3" } as CSSProperties}>
              <p style={{ margin: "0", font: `400 28px/1.1 ${SERIF}`, letterSpacing: "-.01em" } as CSSProperties}>{`Thanks, ${sentTo}.`}</p>
              <p style={{ margin: "13px 0 0", fontSize: "16px", lineHeight: "1.6", color: "#c9b28c" } as CSSProperties}>
                {"Your inquiry has been sent. We reply within 24 hours."}
              </p>
              <button
                type="button"
                onClick={() => setSentTo(null)}
                style={
                  {
                    marginTop: "21px",
                    minHeight: "44px",
                    padding: "0 16px",
                    border: "1px solid #efe5d3",
                    background: "transparent",
                    color: "#efe5d3",
                    font: `500 12px/1 ${MONO}`,
                    textTransform: "uppercase",
                    cursor: "pointer",
                  } as CSSProperties
                }
              >
                {"Send another inquiry"}
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
