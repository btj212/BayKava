"use client";

import type { CSSProperties } from "react";
import { Fragment } from "react";
import Link from "next/link";
import { Ph, Val } from "@/components/Placeholder";
import { useVals } from "../vals";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/CartProvider";
import { RETAIL_SENTENCE } from "@/lib/metadata";
import { FRESH_GROUND } from "@/lib/content";

export default function ShopPage() {
  const v = useVals();
  const cart = useCart();
  const router = useRouter();
  return (
    <>
      <section
        style={
          {
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            gap: "21px clamp(34px,4cqi,55px)",
            padding: "clamp(21px,3cqi,34px) clamp(21px,4cqi,55px) clamp(34px,4cqi,55px)",
            borderBottom: "2px solid #2a1d14",
          } as CSSProperties
        }
      >
        <nav
          aria-label="Breadcrumb"
          style={
            {
              flex: "1 1 100%",
              display: "flex",
              gap: "8px",
              font: "500 12px/1 var(--font-plex-mono),monospace",
              letterSpacing: ".05em",
              textTransform: "uppercase",
              color: "#6a523d",
            } as CSSProperties
          }
        >
          <Link href="/" style={{ color: "#6a523d" } as CSSProperties}>
            {"Home"}
          </Link>
          <span aria-hidden="true">{"/"}</span>
          <span aria-current="page">{"Shop"}</span>
        </nav>{" "}
        <h1
          style={
            {
              flex: "3 1 420px",
              margin: "0",
              font: "400 clamp(48px,8.4cqi,120px)/1.02 var(--font-young-serif),Georgia,serif",
              letterSpacing: "-.01em",
            } as CSSProperties
          }
        >
          {"Kava Root Powder"}
          <span style={{ color: "oklch(0.52 0.110 38)" } as CSSProperties}>{"."}</span>
        </h1>{" "}
        <div style={{ flex: "2 1 320px" } as CSSProperties}>
          <p
            style={
              {
                margin: "0",
                fontSize: "clamp(16px,1.4cqi,18px)",
                lineHeight: "1.55",
                color: "#55402f",
                textWrap: "pretty",
              } as CSSProperties
            }
          >
            {
              `${RETAIL_SENTENCE} ${FRESH_GROUND} Bay Kava sells traditional grind only.`
            }
          </p>{" "}
          <p style={{ margin: "13px 0 0", font: "500 12px/1.5 var(--font-plex-mono),monospace", color: "#6a523d" } as CSSProperties}>
            {"Add a bag to your cart and place an order request. We'll confirm the total and send payment details within 24 hours."}
          </p>
        </div>
      </section>{" "}
      <section style={{ padding: "clamp(34px,4cqi,55px) clamp(21px,4cqi,55px) 0" } as CSSProperties}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,280px),1fr))", gap: "21px" } as CSSProperties}>
          {v.products.map((p, i) => (
            <Fragment key={i}>
              <article
                style={{ display: "flex", flexDirection: "column", border: "2px solid #2a1d14", background: "#faf4e8" } as CSSProperties}
              >
                <Link
                  href={`/products/${p.slug}`}
                  aria-label={`View ${p.name}`}
                  style={
                    {
                      position: "relative",
                      display: "block",
                      aspectRatio: "4/5",
                      borderBottom: "2px solid #2a1d14",
                      background: `#ffffff url(${p.photo}) center/82% no-repeat`,
                    } as CSSProperties
                  }
                >
                </Link>{" "}
                <div style={{ padding: "13px 13px 0" } as CSSProperties}>
                  <h2
                    style={
                      {
                        margin: "0",
                        font: "400 22px/1.05 var(--font-young-serif),Georgia,serif",
                        letterSpacing: "-.01em",
                      } as CSSProperties
                    }
                  >
                    <Link href={`/products/${p.slug}`} style={{ textDecoration: "none" } as CSSProperties}>
                      {p.name}
                    </Link>
                  </h2>
                  <p style={{ margin: "8px 0 0", fontSize: "14.5px", lineHeight: "1.5", color: "#55402f" } as CSSProperties}>{p.blurb}</p>
                </div>{" "}
                <div
                  style={
                    {
                      display: "grid",
                      gridTemplateColumns: "auto 1fr",
                      margin: "13px 0 0",
                      font: "500 12px/1.3 var(--font-plex-mono),monospace",
                      textTransform: "uppercase",
                    } as CSSProperties
                  }
                >
                  <span style={{ padding: "7px 13px", borderTop: "1px solid #d6c4a4", color: "#6a523d", whiteSpace: "nowrap" } as CSSProperties}>{"Format"}</span>
                  <span style={{ padding: "7px 13px", borderTop: "1px solid #d6c4a4" } as CSSProperties}>{p.format}</span>
                  <span style={{ padding: "7px 13px", borderTop: "1px solid #d6c4a4", color: "#6a523d", whiteSpace: "nowrap" } as CSSProperties}>{"Part"}</span>
                  <span style={{ padding: "7px 13px", borderTop: "1px solid #d6c4a4" } as CSSProperties}>{p.part}</span>
                  <span style={{ padding: "7px 13px", borderTop: "1px solid #d6c4a4", color: "#6a523d", whiteSpace: "nowrap" } as CSSProperties}>{"Character"}</span>
                  <span style={{ padding: "7px 13px", borderTop: "1px solid #d6c4a4" } as CSSProperties}>{p.character}</span>
                  <span style={{ padding: "7px 13px", borderTop: "1px solid #d6c4a4", color: "#6a523d", whiteSpace: "nowrap" } as CSSProperties}>{"Origin"}</span>
                  <span style={{ padding: "7px 13px", borderTop: "1px solid #d6c4a4" } as CSSProperties}>
                    <Val>{p.origin}</Val>
                  </span>
                  <span style={{ padding: "7px 13px", borderTop: "1px solid #d6c4a4", color: "#6a523d", whiteSpace: "nowrap" } as CSSProperties}>{"Sizes"}</span>
                  <span style={{ padding: "7px 13px", borderTop: "1px solid #d6c4a4" } as CSSProperties}>{p.sizes}</span>
                </div>{" "}
                <div style={{ display: "flex", alignItems: "stretch", marginTop: "auto", borderTop: "2px solid #2a1d14" } as CSSProperties}>
                  <strong
                    style={
                      {
                        flex: "1",
                        display: "flex",
                        alignItems: "center",
                        padding: "0 13px",
                        font: "600 17px/1 var(--font-plex-mono),monospace",
                        whiteSpace: "nowrap",
                      } as CSSProperties
                    }
                  >
                    {p.price}
                  </strong>
                  <button
                    onClick={() => {
                      cart.add(p.slug, "1lb", 1);
                      router.push("/cart");
                    }}
                    aria-label={`Add ${p.name}, 1 lb, to cart`}
                    style={
                      {
                        minHeight: "48px",
                        padding: "0 21px",
                        border: "none",
                        borderLeft: "2px solid #2a1d14",
                        background: "oklch(0.52 0.110 38)",
                        color: "#ffffff",
                        font: "700 14px/1 var(--font-archivo),sans-serif",
                        textTransform: "uppercase",
                        letterSpacing: ".03em",
                        cursor: "pointer",
                      } as CSSProperties
                    }
                    className="l-shop-h0"
                    type="button"
                  >
                    {"Add to cart"}
                  </button>
                </div>
              </article>
            </Fragment>
          ))}
        </div>
      </section>{" "}
      <section style={{ padding: "clamp(55px,7cqi,89px) clamp(21px,4cqi,55px) 0" } as CSSProperties}>
        <div
          style={
            {
              display: "flex",
              flexWrap: "wrap",
              alignItems: "baseline",
              gap: "8px 21px",
              paddingTop: "21px",
              marginBottom: "13px",
              background: "url(/brand/tapa-teeth.svg) 0 0/12px 6px round no-repeat",
            } as CSSProperties
          }
        >
          <h2
            style={
              {
                margin: "0",
                font: "400 clamp(28px,3.6cqi,48px)/1.02 var(--font-young-serif),Georgia,serif",
                letterSpacing: "-.01em",
              } as CSSProperties
            }
          >
            {"Which kava should I choose?"}
          </h2>
        </div>{" "}
        <p style={{ margin: "0 0 21px", maxWidth: "44em", fontSize: "16px", lineHeight: "1.6", color: "#55402f" } as CSSProperties}>
          {
            "All three come from the same plants, aged over six years. The difference is the part of the plant: lawena from the basal stem, waka from the lateral roots, the blend from both."
          }
        </p>{" "}
        <div style={{ overflowX: "auto", border: "2px solid #2a1d14", background: "#faf4e8" } as CSSProperties}>
          <div style={{ minWidth: "760px" } as CSSProperties}>
            <div
              style={
                {
                  display: "grid",
                  gridTemplateColumns: "1.4fr 1fr 1.2fr 1fr .7fr",
                  background: "#2a1d14",
                  color: "#efe5d3",
                  font: "500 11.5px/1 var(--font-plex-mono),monospace",
                  letterSpacing: ".06em",
                  textTransform: "uppercase",
                } as CSSProperties
              }
            >
              <span style={{ padding: "13px" } as CSSProperties}>{"Product"}</span>
              <span style={{ padding: "13px" } as CSSProperties}>{"Plant part"}</span>
              <span style={{ padding: "13px" } as CSSProperties}>{"Character"}</span>
              <span style={{ padding: "13px" } as CSSProperties}>{"Origin"}</span>
              <span style={{ padding: "13px" } as CSSProperties}>{"Price"}</span>
            </div>{" "}
            {v.products.map((p, i) => (
              <Fragment key={i}>
                <div
                  style={
                    {
                      display: "grid",
                      gridTemplateColumns: "1.4fr 1fr 1.2fr 1fr .7fr",
                      borderTop: "1px solid #d6c4a4",
                      fontSize: "15px",
                    } as CSSProperties
                  }
                >
                  <Link href={`/products/${p.slug}`} style={{ padding: "13px", fontWeight: "700" } as CSSProperties}>
                    {p.name}
                  </Link>
                  <span style={{ padding: "13px" } as CSSProperties}>{p.part}</span>
                  <span style={{ padding: "13px", color: "#55402f" } as CSSProperties}>{p.character}</span>
                  <span style={{ padding: "13px" } as CSSProperties}>
                    <Val>{p.origin}</Val>
                  </span>
                  <span style={{ padding: "13px", fontFamily: "var(--font-plex-mono),monospace" } as CSSProperties}>{p.price}</span>
                </div>
              </Fragment>
            ))}
          </div>
        </div>
      </section>{" "}
      <section style={{ padding: "clamp(55px,7cqi,89px) clamp(21px,4cqi,55px) 0" } as CSSProperties}>
        <div
          style={
            {
              display: "flex",
              flexWrap: "wrap",
              alignItems: "baseline",
              gap: "8px 21px",
              paddingTop: "21px",
              marginBottom: "clamp(21px,3cqi,34px)",
              background: "url(/brand/tapa-teeth.svg) 0 0/12px 6px round no-repeat",
            } as CSSProperties
          }
        >
          <h2
            style={
              {
                margin: "0",
                font: "400 clamp(28px,3.6cqi,48px)/1.02 var(--font-young-serif),Georgia,serif",
                letterSpacing: "-.01em",
              } as CSSProperties
            }
          >
            {"Formats"}
          </h2>
        </div>{" "}
        <div
          style={
            {
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))",
              borderTop: "1px solid #2a1d14",
              borderLeft: "1px solid #2a1d14",
            } as CSSProperties
          }
        >
          {v.formats.map((f, i) => (
            <Fragment key={i}>
              <div
                style={
                  {
                    display: "flex",
                    flexDirection: "column",
                    gap: "13px",
                    padding: "21px",
                    borderRight: "1px solid #2a1d14",
                    borderBottom: "1px solid #2a1d14",
                  } as CSSProperties
                }
              >
                <span
                  style={
                    {
                      font: "500 11.5px/1 var(--font-plex-mono),monospace",
                      letterSpacing: ".06em",
                      textTransform: "uppercase",
                      color: "#6a523d",
                    } as CSSProperties
                  }
                >
                  {f.tag}
                </span>
                <h3
                  style={
                    {
                      margin: "0",
                      font: "400 24px/1 var(--font-young-serif),Georgia,serif",
                      letterSpacing: "-.01em",
                    } as CSSProperties
                  }
                >
                  {f.name}
                </h3>
                <p style={{ margin: "0", fontSize: "15.5px", lineHeight: "1.6", color: "#55402f" } as CSSProperties}>{f.body}</p>
                <p
                  style={
                    {
                      margin: "auto 0 0",
                      paddingTop: "13px",
                      borderTop: "1px solid #d6c4a4",
                      font: "500 12px/1.5 var(--font-plex-mono),monospace",
                      textTransform: "uppercase",
                    } as CSSProperties
                  }
                >
                  {"Needs: "}
                  {f.need}
                </p>
              </div>
            </Fragment>
          ))}
        </div>{" "}
        {v.extra && (
          <>
            <p style={{ margin: "13px 0 0", font: "12px/1.5 ui-monospace,Menlo,monospace", color: "#6a523d" } as CSSProperties}>
              <Ph>{"[Show micronized / instant only when genuinely stocked]"}</Ph>
            </p>
          </>
        )}
      </section>{" "}
      <section style={{ padding: "clamp(55px,7cqi,89px) clamp(21px,4cqi,55px) 0" } as CSSProperties}>
        <div
          style={
            {
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,240px),1fr))",
              gap: "2px",
              border: "2px solid #2a1d14",
              background: "#2a1d14",
            } as CSSProperties
          }
        >
          <Link
            href="/how-to-make-kava"
            style={
              {
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                padding: "21px",
                background: "#efe5d3",
                textDecoration: "none",
              } as CSSProperties
            }
            className="l-shop-h1"
          >
            <span
              style={
                { font: "400 20px/1.1 var(--font-young-serif),Georgia,serif", letterSpacing: "-.01em" } as CSSProperties
              }
            >
              {"How to make kava\u00a0→"}
            </span>
            <span style={{ fontSize: "15px", color: "#55402f" } as CSSProperties}>{"How our bar prepares traditional grind."}</span>
          </Link>{" "}
        </div>
      </section>{" "}
      <section style={{ padding: "clamp(55px,7cqi,89px) clamp(21px,4cqi,55px) 0" } as CSSProperties}>
        <div
          style={
            {
              display: "flex",
              flexWrap: "wrap",
              gap: "21px clamp(34px,4cqi,55px)",
              paddingTop: "21px",
              background: "url(/brand/tapa-teeth.svg) 0 0/12px 6px round no-repeat",
            } as CSSProperties
          }
        >
          <div style={{ flex: "1 1 260px" } as CSSProperties}>
            <h2
              style={
                {
                  margin: "8px 0 0",
                  font: "400 clamp(28px,3.6cqi,48px)/1.02 var(--font-young-serif),Georgia,serif",
                  letterSpacing: "-.01em",
                } as CSSProperties
              }
            >
              {"Buying questions"}
            </h2>
          </div>{" "}
          <div style={{ flex: "2 1 420px", borderTop: "1px solid #2a1d14" } as CSSProperties}>
            {v.faqShop.map((f, i) => (
              <Fragment key={i}>
                <details style={{ borderBottom: "1px solid #2a1d14" } as CSSProperties}>
                  <summary
                    style={
                      {
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "13px",
                        minHeight: "58px",
                        padding: "13px 0",
                        font: "600 17px/1.35 var(--font-archivo),sans-serif",
                      } as CSSProperties
                    }
                  >
                    {f.q}
                    <span aria-hidden="true" style={{ flex: "none", font: "500 18px/1 var(--font-plex-mono),monospace" } as CSSProperties}>
                      {"+"}
                    </span>
                  </summary>
                  <p
                    style={{ margin: "0 0 21px", maxWidth: "40em", fontSize: "16px", lineHeight: "1.6", color: "#55402f" } as CSSProperties}
                  >
                    {f.a} <Ph>{f.ph}</Ph>
                  </p>
                </details>
              </Fragment>
            ))}
          </div>
        </div>
      </section>{" "}
      <section
        style={
          {
            marginTop: "clamp(55px,7cqi,89px)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "21px",
            padding: "clamp(34px,4cqi,55px) clamp(21px,4cqi,55px)",
            borderTop: "2px solid #2a1d14",
            borderBottom: "2px solid #2a1d14",
            background: "oklch(0.92 0.021 228)",
          } as CSSProperties
        }
      >
        <div style={{ maxWidth: "620px" } as CSSProperties}>
          <p
            style={
              {
                margin: "0 0 8px",
                font: "500 12px/1 var(--font-plex-mono),monospace",
                letterSpacing: ".06em",
                textTransform: "uppercase",
                color: "oklch(0.42 0.060 228)",
              } as CSSProperties
            }
          >
            {"■ Trade"}
          </p>
          <h2
            style={
              {
                margin: "0",
                font: "400 clamp(26px,3cqi,40px)/1 var(--font-young-serif),Georgia,serif",
                letterSpacing: "-.01em",
              } as CSSProperties
            }
          >
            {"Buying for a bar or shop?"}
          </h2>
          <p style={{ margin: "13px 0 0", fontSize: "16px", lineHeight: "1.6", color: "#2f3a40" } as CSSProperties}>
            {"The $60 per pound price is for home buyers. Orders of 10 lbs or more are eligible for wholesale, and qualified buyers can request a free sample."}
          </p>
        </div>{" "}
        <Link
          href="/wholesale"
          style={
            {
              display: "inline-flex",
              alignItems: "center",
              gap: "21px",
              minHeight: "55px",
              padding: "0 21px",
              background: "oklch(0.52 0.066 228)",
              color: "#ffffff",
              font: "700 15px/1 var(--font-archivo),sans-serif",
              textTransform: "uppercase",
              textDecoration: "none",
            } as CSSProperties
          }
          className="l-shop-h0"
        >
          {"Wholesale Inquiries\u00a0→"}
        </Link>
      </section>
    </>
  );
}
