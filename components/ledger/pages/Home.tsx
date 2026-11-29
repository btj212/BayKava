"use client";

import type { CSSProperties } from "react";
import { Fragment } from "react";
import Link from "next/link";
import { Ph, Val } from "@/components/Placeholder";
import { useVals } from "../vals";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/CartProvider";
import { BAR } from "@/lib/content";
import { RETAIL_SENTENCE } from "@/lib/metadata";

export default function HomePage() {
  const v = useVals();
  const cart = useCart();
  const router = useRouter();
  return (
    <>
      <section style={{ display: "flex", flexWrap: "wrap", borderBottom: "2px solid #2a1d14" } as CSSProperties}>
        <div
          style={
            {
              flex: "7 1 480px",
              display: "flex",
              flexDirection: "column",
              padding: "clamp(34px,5cqi,68px) clamp(21px,4cqi,55px)",
            } as CSSProperties
          }
        >
          <p
            style={
              {
                margin: "0 0 21px",
                font: "500 12px/1.4 var(--font-plex-mono),monospace",
                letterSpacing: ".06em",
                textTransform: "uppercase",
                color: "#6a523d",
              } as CSSProperties
            }
          >
            {"Traditional-grind kava root · San Bruno, California"}
          </p>{" "}
          <h1
            style={
              {
                margin: "0",
                font: "400 clamp(42px,6.8cqi,96px)/1.02 var(--font-young-serif),Georgia,serif",
                letterSpacing: "-.01em",
              } as CSSProperties
            }
          >
            <span style={{ display: "block" } as CSSProperties}>{"Fijian kava, freshly ground to order"}</span>
            <span style={{ display: "block", color: "oklch(0.52 0.110 38)" } as CSSProperties}>{"from plants aged over six years."}</span>
          </h1>{" "}
          <p
            style={
              {
                margin: "clamp(21px,3cqi,34px) 0 0",
                maxWidth: "34em",
                fontSize: "clamp(17px,1.5cqi,19px)",
                lineHeight: "1.55",
                color: "#55402f",
                textWrap: "pretty",
              } as CSSProperties
            }
          >
            {
              RETAIL_SENTENCE
            }
          </p>{" "}
          <div
            style={
              {
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,240px),1fr))",
                gap: "2px",
                marginTop: "clamp(34px,4cqi,55px)",
                background: "#2a1d14",
                border: "2px solid #2a1d14",
              } as CSSProperties
            }
          >
            <Link
              href="/wholesale"
              style={
                {
                  display: "flex",
                  flexDirection: "column",
                  gap: "13px",
                  padding: "21px",
                  background: "oklch(0.52 0.066 228)",
                  color: "#ffffff",
                  textDecoration: "none",
                } as CSSProperties
              }
              className="l-home-h0"
            >
              <span
                style={
                  {
                    font: "500 11.5px/1 var(--font-plex-mono),monospace",
                    letterSpacing: ".08em",
                    textTransform: "uppercase",
                  } as CSSProperties
                }
              >
                {"For bars & retailers"}
              </span>
              <span
                style={
                  {
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    gap: "13px",
                    font: "400 clamp(22px,2.2cqi,28px)/1 var(--font-young-serif),Georgia,serif",
                    letterSpacing: "-.01em",
                  } as CSSProperties
                }
              >
                {"Wholesale Inquiries "}
                <span aria-hidden="true">{"→"}</span>
              </span>
            </Link>{" "}
            <Link
              href="/shop/kava-root-powder"
              style={
                {
                  display: "flex",
                  flexDirection: "column",
                  gap: "13px",
                  padding: "21px",
                  background: "oklch(0.52 0.110 38)",
                  color: "#ffffff",
                  textDecoration: "none",
                } as CSSProperties
              }
              className="l-home-h0"
            >
              <span
                style={
                  {
                    font: "500 11.5px/1 var(--font-plex-mono),monospace",
                    letterSpacing: ".08em",
                    textTransform: "uppercase",
                  } as CSSProperties
                }
              >
                {"For your home"}
              </span>
              <span
                style={
                  {
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    gap: "13px",
                    font: "400 clamp(22px,2.2cqi,28px)/1 var(--font-young-serif),Georgia,serif",
                    letterSpacing: "-.01em",
                  } as CSSProperties
                }
              >
                {"Shop Kava "}
                <span aria-hidden="true">{"→"}</span>
              </span>
            </Link>
          </div>
        </div>{" "}
        <div
          role="img"
          aria-label="Rakesh, the owner, with tanoa bowls at the San Bruno bar"
          style={
            {
              flex: "5 1 340px",
              position: "relative",
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              minHeight: "clamp(420px,46cqi,640px)",
              padding: "clamp(21px,3cqi,34px)",
              borderLeft: "1px solid #2a1d14",
              background: "url(/images/owner-rakesh.jpg) 80% 50%/cover no-repeat",
            } as CSSProperties
          }
        ></div>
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
              marginBottom: "clamp(21px,3cqi,34px)",
              background: "url(/brand/tapa-teeth.svg) 0 0/12px 6px round no-repeat",
            } as CSSProperties
          }
        >
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "8px 21px" } as CSSProperties}>
            <h2
              style={
                {
                  margin: "0",
                  font: "400 clamp(28px,3.6cqi,48px)/1.02 var(--font-young-serif),Georgia,serif",
                  letterSpacing: "-.01em",
                } as CSSProperties
              }
            >
              {"What we sell"}
            </h2>
          </div>
          <Link
            href="/shop/kava-root-powder"
            style={
              {
                font: "500 13px/1 var(--font-plex-mono),monospace",
                letterSpacing: ".05em",
                textTransform: "uppercase",
                whiteSpace: "nowrap",
              } as CSSProperties
            }
          >
            {"All kava\u00a0→"}
          </Link>
        </div>{" "}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,270px),1fr))", gap: "21px" } as CSSProperties}>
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
                      aspectRatio: "1/1",
                      borderBottom: "2px solid #2a1d14",
                      background: `#ffffff url(${p.photo}) center/82% no-repeat`,
                    } as CSSProperties
                  }
                >
                </Link>{" "}
                <div style={{ padding: "13px 13px 0" } as CSSProperties}>
                  <h3
                    style={
                      {
                        margin: "0",
                        font: "400 21px/1.05 var(--font-young-serif),Georgia,serif",
                        letterSpacing: "-.01em",
                      } as CSSProperties
                    }
                  >
                    <Link href={`/products/${p.slug}`} style={{ textDecoration: "none" } as CSSProperties}>
                      {p.name}
                    </Link>
                  </h3>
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
                    className="l-home-h0"
                    type="button"
                  >
                    {"Add to cart"}
                  </button>
                </div>
              </article>
            </Fragment>
          ))}
        </div>{" "}
        <p style={{ margin: "21px 0 0", fontSize: "15.5px", color: "#55402f" } as CSSProperties}>
          <span
            style={
              {
                display: "inline-block",
                width: "9px",
                height: "9px",
                marginRight: "8px",
                background: "oklch(0.52 0.066 228)",
              } as CSSProperties
            }
          ></span>
          {"Buying for a bar or shop? "}
          <Link href="/wholesale" style={{ fontWeight: "700" } as CSSProperties}>
            {"Wholesale starts at 10 lbs\u00a0→"}
          </Link>
        </p>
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
            {"Why our kava is different"}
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
          <div style={{ padding: "21px", borderRight: "1px solid #2a1d14", borderBottom: "1px solid #2a1d14" } as CSSProperties}>
            <h3
              style={
                {
                  margin: "21px 0 8px",
                  font: "400 21px/1.1 var(--font-young-serif),Georgia,serif",
                  letterSpacing: "-.01em",
                } as CSSProperties
              }
            >
              {"One farm, exclusive to us"}
            </h3>
            <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#55402f" } as CSSProperties}>
              {"Our kava is grown on our family farm in Fiji, and we have exclusive access to it."}
            </p>
          </div>{" "}
          <div style={{ padding: "21px", borderRight: "1px solid #2a1d14", borderBottom: "1px solid #2a1d14" } as CSSProperties}>
            <h3
              style={
                {
                  margin: "21px 0 8px",
                  font: "400 21px/1.1 var(--font-young-serif),Georgia,serif",
                  letterSpacing: "-.01em",
                } as CSSProperties
              }
            >
              {"Six years in the ground"}
            </h3>
            <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#55402f" } as CSSProperties}>
              {"Every plant is aged over six years, which gives it up to 50% more kavalactones than younger plants."}
            </p>
          </div>{" "}
          <div style={{ padding: "21px", borderRight: "1px solid #2a1d14", borderBottom: "1px solid #2a1d14" } as CSSProperties}>
            <h3
              style={
                {
                  margin: "21px 0 8px",
                  font: "400 21px/1.1 var(--font-young-serif),Georgia,serif",
                  letterSpacing: "-.01em",
                } as CSSProperties
              }
            >
              {"Stronger and more pure"}
            </h3>
            <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#55402f" } as CSSProperties}>
              {"The result is incredibly potent kava: much stronger and more pure than other kava."}
            </p>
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
            {"The bar behind the kava"}
          </h2>
        </div>{" "}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "21px clamp(34px,4cqi,55px)" } as CSSProperties}>
          <div
            role="img"
            aria-label="Guests gathered around tanoa bowls in the lounge at the bar"
            style={
              {
                flex: "1 1 320px",
                position: "relative",
                minHeight: "380px",
                border: "2px solid #2a1d14",
                background: "url(/images/lounge-gathering.jpg) 50% 42%/cover no-repeat",
              } as CSSProperties
            }
          ></div>{" "}
          <div style={{ flex: "1 1 380px", display: "flex", flexDirection: "column" } as CSSProperties}>
            <p style={{ margin: "0", fontSize: "clamp(18px,1.7cqi,21px)", lineHeight: "1.5", textWrap: "pretty" } as CSSProperties}>
              {
                "Before the online shop, there was the bar. Bay Kava is the new name for our shop and supply side, run by the same team."
              }
            </p>{" "}
            <p
              style={
                {
                  margin: "21px 0 8px",
                  font: "500 11.5px/1 var(--font-plex-mono),monospace",
                  letterSpacing: ".06em",
                  textTransform: "uppercase",
                  color: "#6a523d",
                } as CSSProperties
              }
            >
              {"Fact sheet"}
            </p>{" "}
            <div
              style={
                { display: "grid", gridTemplateColumns: "auto 1fr", borderTop: "2px solid #2a1d14", fontSize: "15.5px" } as CSSProperties
              }
            >
              <span
                style={
                  {
                    padding: "10px 21px 10px 0",
                    borderBottom: "1px solid #d6c4a4",
                    font: "500 12px/1.6 var(--font-plex-mono),monospace",
                    textTransform: "uppercase",
                    color: "#6a523d",
                  } as CSSProperties
                }
              >
                {"Owner"}
              </span>
              <span style={{ padding: "10px 0", borderBottom: "1px solid #d6c4a4" } as CSSProperties}>
                {"Rakesh"}
              </span>{" "}
              <span
                style={
                  {
                    padding: "10px 21px 10px 0",
                    borderBottom: "1px solid #d6c4a4",
                    font: "500 12px/1.6 var(--font-plex-mono),monospace",
                    textTransform: "uppercase",
                    color: "#6a523d",
                  } as CSSProperties
                }
              >
                {"Bar"}
              </span>
              <span style={{ padding: "10px 0", borderBottom: "1px solid #d6c4a4" } as CSSProperties}>
                {`${BAR.street}, ${BAR.city}`}
              </span>{" "}
              <span
                style={
                  {
                    padding: "10px 21px 10px 0",
                    borderBottom: "1px solid #d6c4a4",
                    font: "500 12px/1.6 var(--font-plex-mono),monospace",
                    textTransform: "uppercase",
                    color: "#6a523d",
                  } as CSSProperties
                }
              >
                {"Hours"}
              </span>
              <span style={{ padding: "10px 0", borderBottom: "1px solid #d6c4a4" } as CSSProperties}>
                {BAR.hoursShort}
              </span>{" "}
              <span
                style={
                  {
                    padding: "10px 21px 10px 0",
                    borderBottom: "1px solid #d6c4a4",
                    font: "500 12px/1.6 var(--font-plex-mono),monospace",
                    textTransform: "uppercase",
                    color: "#6a523d",
                  } as CSSProperties
                }
              >
                {"Bay Kava"}
              </span>
              <span style={{ padding: "10px 0", borderBottom: "1px solid #d6c4a4" } as CSSProperties}>
                {"The shop and supply name for the bar’s team"}
              </span>
            </div>{" "}
            <div
              style={
                {
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "13px 21px",
                  marginTop: "21px",
                  font: "500 13px/1 var(--font-plex-mono),monospace",
                  letterSpacing: ".05em",
                  textTransform: "uppercase",
                } as CSSProperties
              }
            >
              <Link href="/our-story">{"Our story\u00a0→"}</Link>
              <Link href="/kava-bar-san-bruno">{"Visit the bar\u00a0→"}</Link>
            </div>
          </div>
        </div>
      </section>{" "}
      {v.quotes && (
        <>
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
                {"From the trade"}
              </h2>
            </div>{" "}
            <blockquote
              style={
                {
                  margin: "0",
                  maxWidth: "26em",
                  font: "500 clamp(24px,3cqi,40px)/1.2 var(--font-archivo),sans-serif",
                  fontStretch: "100%",
                  letterSpacing: "-.01em",
                  textWrap: "balance",
                } as CSSProperties
              }
            >
              {"“"}
              <Ph>{"[An approved quote from a named bar or retailer, used with written permission.]"}</Ph>
              {"”"}
            </blockquote>{" "}
            <p
              style={
                {
                  margin: "21px 0 0",
                  font: "500 13px/1.4 var(--font-plex-mono),monospace",
                  textTransform: "uppercase",
                  color: "#6a523d",
                } as CSSProperties
              }
            >
              {"— "}
              <Ph>{"[Name]"}</Ph>
              {" · "}
              <Ph>{"[Business]"}</Ph>
              {" · "}
              <Ph>{"[City]"}</Ph>
            </p>
          </section>
        </>
      )}{" "}
      <section
        style={
          {
            marginTop: "clamp(55px,7cqi,89px)",
            display: "flex",
            flexWrap: "wrap",
            borderTop: "2px solid #2a1d14",
            borderBottom: "2px solid #2a1d14",
            background: "oklch(0.52 0.088 110)",
            color: "#ffffff",
          } as CSSProperties
        }
      >
        <div style={{ flex: "3 1 420px", padding: "clamp(34px,5cqi,68px) clamp(21px,4cqi,55px)" } as CSSProperties}>
          <p
            style={
              {
                margin: "0 0 13px",
                font: "500 12px/1 var(--font-plex-mono),monospace",
                letterSpacing: ".06em",
                textTransform: "uppercase",
              } as CSSProperties
            }
          >
            {"Visit the bar"}
          </p>{" "}
          <h2
            style={
              {
                margin: "0",
                font: "400 clamp(34px,5cqi,68px)/1.02 var(--font-young-serif),Georgia,serif",
                letterSpacing: "-.01em",
              } as CSSProperties
            }
          >
            {"630 San Mateo Ave,"}
            <br />
            {"San Bruno"}
          </h2>{" "}
          <p style={{ margin: "21px 0 0", fontSize: "16.5px", lineHeight: "1.6" } as CSSProperties}>
            {"Open Monday–Saturday 3–11pm, closed Sunday."}
          </p>{" "}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "13px", marginTop: "34px" } as CSSProperties}>
            <a
              href={BAR.maps}
              style={
                {
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "21px",
                  minHeight: "55px",
                  padding: "0 21px",
                  background: "#2a1d14",
                  color: "#ffffff",
                  font: "700 15px/1 var(--font-archivo),sans-serif",
                  textTransform: "uppercase",
                  textDecoration: "none",
                } as CSSProperties
              }
              className="l-home-h1"
            >
              {"Get directions\u00a0→"}
            </a>
            <Link
              href="/kava-bar-san-bruno"
              style={
                {
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: "55px",
                  padding: "0 21px",
                  border: "2px solid #ffffff",
                  color: "#ffffff",
                  font: "700 15px/1 var(--font-archivo),sans-serif",
                  textTransform: "uppercase",
                  textDecoration: "none",
                } as CSSProperties
              }
            >
              {"About the bar"}
            </Link>
          </div>
        </div>{" "}
        <div
          role="img"
          aria-label="A tanoa of kava and coconut shells on a table in red light"
          style={
            {
              flex: "2 1 300px",
              position: "relative",
              minHeight: "320px",
              borderLeft: "2px solid #2a1d14",
              background: "url(/images/tanoa-red-light.jpg) 50% 55%/cover no-repeat",
            } as CSSProperties
          }
        ></div>
      </section>
    </>
  );
}
