"use client";

import type { CSSProperties } from "react";
import { Fragment } from "react";
import Link from "next/link";
import { Ph } from "@/components/Placeholder";
import { useVals } from "../vals";
import { useState } from "react";
import { FRESH_GROUND, PRICE_PER_LB, offer, products } from "@/lib/content";
import { useCart } from "@/components/CartProvider";
import { SIZES, formatUsd, priceCents } from "@/lib/shop";

const usd = (n: number) => `$${n.toFixed(2)}`;

export default function ProductPage({ slug }: { slug: string }) {
  const v = useVals();
  const p = products.find((x) => x.slug === slug) ?? products[0];
  const size = SIZES[v.size] ?? SIZES[0];
  const cart = useCart();
  const [added, setAdded] = useState(false);
  const addToCart = () => {
    cart.add(p.slug, size.id, v.qty);
    setAdded(true);
  };
  const specs = [
    { k: "Plant part", v: p.part, ph: "" },
    { k: "Character", v: p.character, ph: "" },
    { k: "Price", v: `${usd(PRICE_PER_LB)} per lb · ½ lb ${usd(PRICE_PER_LB / 2)}`, ph: "" },
    ...v.facts,
  ];
  return (
    <>
      <section style={{ padding: "clamp(21px,3cqi,34px) clamp(21px,4cqi,55px) 0" } as CSSProperties}>
        <nav
          aria-label="Breadcrumb"
          style={
            {
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              font: "500 12px/1.4 var(--font-plex-mono),monospace",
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
          <Link href="/shop/kava-root-powder" style={{ color: "#6a523d" } as CSSProperties}>
            {"Shop"}
          </Link>
          <span aria-hidden="true">{"/"}</span>
          <span aria-current="page">{p.name}</span>
        </nav>
      </section>{" "}
      <section
        style={
          {
            display: "flex",
            flexWrap: "wrap",
            marginTop: "21px",
            borderTop: "2px solid #2a1d14",
            borderBottom: "2px solid #2a1d14",
          } as CSSProperties
        }
      >
        <div style={{ flex: "1 1 440px", display: "flex", flexDirection: "column", borderRight: "1px solid #2a1d14" } as CSSProperties}>
          <div
            style={
              {
                position: "relative",
                aspectRatio: "1/1",
                background: `#ffffff url(${p.photo}) center/80% no-repeat`,
              } as CSSProperties
            }
            role="img"
            aria-label={`${p.name} kava root powder`}
          ></div>
        </div>{" "}
        <div
          style={
            {
              flex: "1 1 380px",
              display: "flex",
              flexDirection: "column",
              gap: "21px",
              padding: "clamp(21px,3cqi,34px) clamp(21px,4cqi,55px)",
            } as CSSProperties
          }
        >
          <p
            style={
              {
                margin: "0",
                font: "500 12px/1.4 var(--font-plex-mono),monospace",
                letterSpacing: ".05em",
                textTransform: "uppercase",
                color: "#6a523d",
              } as CSSProperties
            }
          >
            {`${p.format} · Fiji`}
          </p>{" "}
          <h1
            style={
              {
                margin: "0",
                font: "400 clamp(36px,4.6cqi,64px)/1.02 var(--font-young-serif),Georgia,serif",
                letterSpacing: "-.01em",
              } as CSSProperties
            }
          >
            {p.name}
          </h1>{" "}
          <p style={{ margin: "-8px 0 0", fontSize: "17px", color: "#55402f" } as CSSProperties}>
            {`Kava root powder · ${p.part} · ${p.character.toLowerCase()} · grown in Fiji`}
          </p>{" "}
          <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#2a1d14", textWrap: "pretty" } as CSSProperties}>
            {`${offer} ${FRESH_GROUND}`}
          </p>{" "}
          <p style={{ margin: "0", display: "flex", alignItems: "baseline", gap: "13px" } as CSSProperties}>
            <strong style={{ font: "600 34px/1 var(--font-plex-mono),monospace" } as CSSProperties}>
              {formatUsd(priceCents(size))}
            </strong>
            <span
              style={{ font: "500 13px var(--font-plex-mono),monospace", textTransform: "uppercase", color: "#6a523d" } as CSSProperties}
            >
              {`/ ${size.label}`}
            </span>
          </p>{" "}
          <div>
            <p
              style={
                {
                  margin: "0 0 8px",
                  font: "500 11.5px/1 var(--font-plex-mono),monospace",
                  letterSpacing: ".06em",
                  textTransform: "uppercase",
                } as CSSProperties
              }
            >
              {"Size"}
            </p>
            <div role="radiogroup" aria-label="Size" style={{ display: "flex", flexWrap: "wrap", gap: "8px" } as CSSProperties}>
              {v.sizes.map((z, i) => (
                <Fragment key={i}>
                  <button
                    onClick={z.pick}
                    role="radio"
                    aria-checked={i === v.size}
                    style={
                      {
                        minHeight: "48px",
                        padding: "0 21px",
                        border: "2px solid #2a1d14",
                        cursor: "pointer",
                        font: "500 14px/1 var(--font-plex-mono),monospace",
                        background: `${z.bg}`,
                        color: `${z.fg}`,
                      } as CSSProperties
                    }
                    type="button"
                  >
                    {z.t}
                  </button>
                </Fragment>
              ))}
            </div>
            <p style={{ margin: "8px 0 0", font: "500 12px/1.5 var(--font-plex-mono),monospace", color: "#6a523d" } as CSSProperties}>
              {`Base price ${usd(PRICE_PER_LB)} per lb. ½ lb is priced pro rata from it.`}
            </p>
          </div>{" "}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" } as CSSProperties}>
            <div style={{ display: "flex", alignItems: "center", border: "2px solid #2a1d14", background: "#faf4e8" } as CSSProperties}>
              <button
                onClick={v.dec}
                aria-label="Decrease quantity"
                style={
                  {
                    width: "48px",
                    height: "55px",
                    border: "none",
                    background: "transparent",
                    font: "500 20px var(--font-plex-mono),monospace",
                    cursor: "pointer",
                    color: "#2a1d14",
                  } as CSSProperties
                }
                type="button"
              >
                {"−"}
              </button>
              <span
                aria-live="polite"
                style={{ minWidth: "34px", textAlign: "center", font: "600 17px/1 var(--font-plex-mono),monospace" } as CSSProperties}
              >
                {v.qty}
              </span>
              <button
                onClick={v.inc}
                aria-label="Increase quantity"
                style={
                  {
                    width: "48px",
                    height: "55px",
                    border: "none",
                    background: "transparent",
                    font: "500 20px var(--font-plex-mono),monospace",
                    cursor: "pointer",
                    color: "#2a1d14",
                  } as CSSProperties
                }
                type="button"
              >
                {"+"}
              </button>
            </div>{" "}
            <button
              onClick={addToCart}
              style={
                {
                  flex: "1 1 200px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  minHeight: "59px",
                  padding: "0 21px",
                  border: "2px solid #2a1d14",
                  background: "oklch(0.52 0.110 38)",
                  color: "#ffffff",
                  font: "400 17px/1 var(--font-young-serif),Georgia,serif",
                  cursor: "pointer",
                  letterSpacing: "-.01em",
                } as CSSProperties
              }
              className="l-product-h0"
              type="button"
            >
              {"Add to Cart "}
              <span aria-hidden="true">{"→"}</span>
            </button>
          </div>{" "}
          {added && (
            <>
              <p
                role="status"
                style={
                  {
                    margin: "0",
                    padding: "13px",
                    border: "1px solid #2a1d14",
                    background: "oklch(0.92 0.035 38)",
                    font: "500 13px/1.5 var(--font-plex-mono),monospace",
                  } as CSSProperties
                }
              >
                {`Added to your cart (${cart.count}). `}
                <Link href="/cart">{"View cart\u00a0→"}</Link>
              </p>
            </>
          )}{" "}
          <p style={{ margin: "0", font: "500 13px/1.5 var(--font-plex-mono),monospace", color: "#55402f" } as CSSProperties}>
            {"Place an order request from your cart. We'll confirm the total and send payment details within 24 hours."}
          </p>{" "}
          <div style={{ display: "grid", borderTop: "1px solid #2a1d14" } as CSSProperties}>
            <Link
              href="/how-to-make-kava"
              style={
                {
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "13px 0",
                  borderBottom: "1px solid #2a1d14",
                  textDecoration: "none",
                  font: "600 16px/1.3 var(--font-archivo),sans-serif",
                } as CSSProperties
              }
            >
              {"How to prepare this kava "}
              <span>{"→"}</span>
            </Link>{" "}
            <Link
              href="/wholesale"
              style={
                {
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "13px 0",
                  borderBottom: "1px solid #2a1d14",
                  textDecoration: "none",
                  font: "600 16px/1.3 var(--font-archivo),sans-serif",
                  color: "oklch(0.45 0.066 228)",
                } as CSSProperties
              }
            >
              <span>{"■ Buying 10 lbs or more? Wholesale"}</span>
              <span>{"→"}</span>
            </Link>
          </div>
        </div>
      </section>{" "}
      <section style={{ padding: "clamp(55px,7cqi,89px) clamp(21px,4cqi,55px) 0" } as CSSProperties}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "21px clamp(34px,4cqi,55px)" } as CSSProperties}>
          <div style={{ flex: "1 1 320px" } as CSSProperties}>
            <div style={{ paddingTop: "21px", background: "url(/brand/tapa-teeth.svg) 0 0/12px 6px round no-repeat" } as CSSProperties}>
              <h2
                style={
                  {
                    margin: "8px 0 0",
                    font: "400 clamp(28px,3.6cqi,48px)/1.02 var(--font-young-serif),Georgia,serif",
                    letterSpacing: "-.01em",
                  } as CSSProperties
                }
              >
                {"About this kava"}
              </h2>
            </div>
            <p style={{ margin: "21px 0 0", fontSize: "17px", lineHeight: "1.6", color: "#55402f", textWrap: "pretty" } as CSSProperties}>
              {p.blurb}
            </p>
          </div>{" "}
          <div style={{ flex: "1.3 1 400px" } as CSSProperties}>
            <p
              style={
                {
                  margin: "0 0 8px",
                  font: "500 11.5px/1 var(--font-plex-mono),monospace",
                  letterSpacing: ".06em",
                  textTransform: "uppercase",
                  color: "#6a523d",
                } as CSSProperties
              }
            >
              {"Spec sheet"}
            </p>
            <dl
              style={
                {
                  display: "grid",
                  gridTemplateColumns: "minmax(120px,auto) 1fr",
                  margin: "0",
                  border: "2px solid #2a1d14",
                  background: "#faf4e8",
                } as CSSProperties
              }
            >
              {specs.map((f, i) => (
                <Fragment key={i}>
                  <dt
                    style={
                      {
                        padding: "11px 13px",
                        borderBottom: "1px solid #d6c4a4",
                        borderRight: "1px solid #d6c4a4",
                        font: "500 12px/1.5 var(--font-plex-mono),monospace",
                        textTransform: "uppercase",
                        color: "#6a523d",
                      } as CSSProperties
                    }
                  >
                    {f.k}
                  </dt>
                  <dd
                    style={
                      {
                        margin: "0",
                        padding: "11px 13px",
                        borderBottom: "1px solid #d6c4a4",
                        fontSize: "15.5px",
                        lineHeight: "1.5",
                      } as CSSProperties
                    }
                  >
                    {f.v} <Ph>{f.ph}</Ph>
                  </dd>
                </Fragment>
              ))}
            </dl>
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
              justifyContent: "space-between",
              gap: "8px 21px",
              paddingTop: "21px",
              marginBottom: "21px",
              background: "url(/brand/tapa-teeth.svg) 0 0/12px 6px round no-repeat",
            } as CSSProperties
          }
        >
          <div style={{ display: "flex", alignItems: "baseline", gap: "21px" } as CSSProperties}>
            <h2
              style={
                {
                  margin: "0",
                  font: "400 clamp(28px,3.6cqi,48px)/1.02 var(--font-young-serif),Georgia,serif",
                  letterSpacing: "-.01em",
                } as CSSProperties
              }
            >
              {"Preparing it"}
            </h2>
          </div>
          <Link
            href="/how-to-make-kava"
            style={{ font: "500 13px/1 var(--font-plex-mono),monospace", textTransform: "uppercase" } as CSSProperties}
          >
            {"Full method\u00a0→"}
          </Link>
        </div>{" "}
        <ol
          style={
            {
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,220px),1fr))",
              margin: "0",
              padding: "0",
              listStyle: "none",
              borderTop: "1px solid #2a1d14",
              borderLeft: "1px solid #2a1d14",
            } as CSSProperties
          }
        >
          <li style={{ padding: "21px", borderRight: "1px solid #2a1d14", borderBottom: "1px solid #2a1d14" } as CSSProperties}>
            <p style={{ margin: "13px 0 0", fontSize: "16px", lineHeight: "1.55" } as CSSProperties}>
              {"Powder into a fine strainer bag."}
            </p>
          </li>
          <li style={{ padding: "21px", borderRight: "1px solid #2a1d14", borderBottom: "1px solid #2a1d14" } as CSSProperties}>
            <p style={{ margin: "13px 0 0", fontSize: "16px", lineHeight: "1.55" } as CSSProperties}>
              {"Knead in a bowl of water."}
            </p>
          </li>
          <li style={{ padding: "21px", borderRight: "1px solid #2a1d14", borderBottom: "1px solid #2a1d14" } as CSSProperties}>
            <p style={{ margin: "13px 0 0", fontSize: "16px", lineHeight: "1.55" } as CSSProperties}>
              {"Wring out, discard the fibre, stir and serve."}
            </p>
          </li>
        </ol>
      </section>{" "}
      <section style={{ padding: "clamp(55px,7cqi,89px) clamp(21px,4cqi,55px) 0" } as CSSProperties}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,340px),1fr))", gap: "21px" } as CSSProperties}>
          <div style={{ border: "2px solid #2a1d14", background: "#efe5d3" } as CSSProperties}>
            <p
              style={
                {
                  margin: "0",
                  padding: "10px 13px",
                  borderBottom: "2px solid #2a1d14",
                  font: "600 12px/1 var(--font-plex-mono),monospace",
                  letterSpacing: ".06em",
                  textTransform: "uppercase",
                } as CSSProperties
              }
            >
              {"About this product"}
            </p>
            <p style={{ margin: "0", padding: "21px 13px 8px", fontSize: "15.5px", lineHeight: "1.6" } as CSSProperties}>
              {"This is kava root for preparing a drink. This site does not give medical advice or make health claims."}
            </p>
          </div>
        </div>
      </section>{" "}
      <section style={{ padding: "clamp(55px,7cqi,89px) clamp(21px,4cqi,55px) 0" } as CSSProperties}>
        <div
          style={
            {
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,220px),1fr))",
              borderTop: "2px solid #2a1d14",
            } as CSSProperties
          }
        >
          <div style={{ padding: "21px 21px 21px 0" } as CSSProperties}>
            <p
              style={
                {
                  margin: "0 0 8px",
                  font: "500 11.5px/1 var(--font-plex-mono),monospace",
                  letterSpacing: ".06em",
                  textTransform: "uppercase",
                } as CSSProperties
              }
            >
              {"Questions"}
            </p>
            <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#55402f" } as CSSProperties}>
              {"Ask about wholesale on the "}
              <Link href="/wholesale#inquire">{"wholesale page"}</Link>
              {", or visit "}
              <Link href="/kava-bar-san-bruno">{"Kava Bar"}</Link>
              {" in San Bruno."}
            </p>
          </div>{" "}
          <div style={{ padding: "21px 21px 21px 0" } as CSSProperties}>
            <p
              style={
                {
                  margin: "0 0 8px",
                  font: "500 11.5px/1 var(--font-plex-mono),monospace",
                  letterSpacing: ".06em",
                  textTransform: "uppercase",
                } as CSSProperties
              }
            >
              {"Reviews"}
            </p>
            <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#55402f" } as CSSProperties}>
              {"None yet. Only reviews of this exact product will appear here."}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
