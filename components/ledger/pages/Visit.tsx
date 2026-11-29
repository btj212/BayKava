"use client";

import type { CSSProperties } from "react";
import { Fragment } from "react";
import Link from "next/link";
import { BAR } from "@/lib/content";

export default function VisitPage() {
  return (
    <>
      <section
        style={
          {
            padding: "clamp(21px,3cqi,34px) clamp(21px,4cqi,55px) clamp(34px,4cqi,55px)",
            borderBottom: "2px solid #2a1d14",
            background: "oklch(0.92 0.028 110)",
          } as CSSProperties
        }
      >
        <nav
          aria-label="Breadcrumb"
          style={
            {
              display: "flex",
              gap: "8px",
              font: "500 12px/1 var(--font-plex-mono),monospace",
              letterSpacing: ".05em",
              textTransform: "uppercase",
              color: "#34402c",
            } as CSSProperties
          }
        >
          <Link href="/" style={{ color: "#34402c" } as CSSProperties}>
            {"Home"}
          </Link>
          <span aria-hidden="true">{"/"}</span>
          <span aria-current="page">{"Visit the Bar"}</span>
        </nav>{" "}
        <p
          style={
            {
              margin: "clamp(34px,4cqi,55px) 0 13px",
              font: "500 12px/1 var(--font-plex-mono),monospace",
              letterSpacing: ".06em",
              textTransform: "uppercase",
              color: "oklch(0.4 0.080 110)",
            } as CSSProperties
          }
        >
          {"■ The bar · San Bruno, California"}
        </p>{" "}
        <h1
          style={
            {
              margin: "0",
              maxWidth: "15ch",
              font: "400 clamp(42px,6.8cqi,96px)/1.02 var(--font-young-serif),Georgia,serif",
              letterSpacing: "-.01em",
            } as CSSProperties
          }
        >
          {"Kava Bar in San Bruno"}
        </h1>
      </section>{" "}
      <section style={{ display: "flex", flexWrap: "wrap", borderBottom: "2px solid #2a1d14" } as CSSProperties}>
        <div
          style={
            {
              flex: "1 1 380px",
              display: "flex",
              flexDirection: "column",
              gap: "34px",
              padding: "clamp(34px,4cqi,55px) clamp(21px,4cqi,55px)",
            } as CSSProperties
          }
        >
          <div>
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
              {"Address"}
            </p>
            <p
              style={
                {
                  margin: "0",
                  font: "400 clamp(26px,3cqi,40px)/1 var(--font-young-serif),Georgia,serif",
                  letterSpacing: "-.01em",
                } as CSSProperties
              }
            >
              {BAR.street}
              <br />
              {`${BAR.city}, ${BAR.region} ${BAR.zip}`}
            </p>
          </div>{" "}
          <div>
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
              {"Hours"}
            </p>
            <dl
              style={
                {
                  display: "grid",
                  gridTemplateColumns: "1fr auto",
                  margin: "0",
                  borderTop: "2px solid #2a1d14",
                  font: "500 14px/1 var(--font-plex-mono),monospace",
                  textTransform: "uppercase",
                } as CSSProperties
              }
            >
              {BAR.hours.map((d, i) => (
                <Fragment key={i}>
                  <dt style={{ padding: "10px 0", borderBottom: "1px solid #d6c4a4" } as CSSProperties}>{d.days}</dt>
                  <dd style={{ margin: "0", padding: "10px 0", borderBottom: "1px solid #d6c4a4", textAlign: "right" } as CSSProperties}>
                    {d.time}
                  </dd>
                </Fragment>
              ))}
            </dl>
          </div>{" "}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" } as CSSProperties}>
            <a
              href={BAR.maps}
              style={
                {
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "21px",
                  minHeight: "55px",
                  padding: "0 21px",
                  background: "oklch(0.52 0.088 110)",
                  color: "#ffffff",
                  font: "700 15px/1 var(--font-archivo),sans-serif",
                  textTransform: "uppercase",
                  textDecoration: "none",
                } as CSSProperties
              }
              className="l-visit-h0"
            >
              {"Get directions\u00a0→"}
            </a>
            <a
              href={BAR.tel}
              style={
                {
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: "55px",
                  padding: "0 21px",
                  border: "2px solid #2a1d14",
                  font: "700 15px/1 var(--font-archivo),sans-serif",
                  textTransform: "uppercase",
                  textDecoration: "none",
                } as CSSProperties
              }
            >
              {`Call ${BAR.phone}`}
            </a>
          </div>
        </div>{" "}
        <div
          role="img"
          aria-label="Kava being served from a carved tanoa bowl into coconut shells"
          style={
            {
              flex: "1.2 1 380px",
              position: "relative",
              minHeight: "460px",
              borderLeft: "1px solid #2a1d14",
              background: "url(/images/serving-from-tanoa.webp) 50% 50%/cover no-repeat",
            } as CSSProperties
          }
        ></div>
      </section>{" "}
      <section
        style={
          {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,240px),1fr))",
            borderBottom: "2px solid #2a1d14",
          } as CSSProperties
        }
      >
        <div
          role="img"
          aria-label="A tanoa of kava and coconut shells on a table in red light"
          style={
            {
              position: "relative",
              aspectRatio: "4/3",
              background: "url(/images/tanoa-red-light.jpg) 50% 55%/cover no-repeat",
            } as CSSProperties
          }
        ></div>{" "}
        <div
          role="img"
          aria-label="Guests gathered around tanoa bowls in the lounge at the bar"
          style={
            {
              position: "relative",
              aspectRatio: "4/3",
              borderLeft: "1px solid #2a1d14",
              background: "url(/images/lounge-gathering.jpg) 50% 42%/cover no-repeat",
            } as CSSProperties
          }
        ></div>{" "}
        <div
          role="img"
          aria-label="Lounge seating under a tapa cloth wall"
          style={
            {
              position: "relative",
              aspectRatio: "4/3",
              borderLeft: "1px solid #2a1d14",
              background: "url(/images/lounge-tapa-wall.webp) 30% 50%/cover no-repeat",
            } as CSSProperties
          }
        ></div>
      </section>{" "}
      <section style={{ padding: "clamp(55px,7cqi,89px) clamp(21px,4cqi,55px) 0" } as CSSProperties}>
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
            <h2
              style={
                {
                  margin: "13px 0 8px",
                  font: "400 22px/1.05 var(--font-young-serif),Georgia,serif",
                  letterSpacing: "-.01em",
                } as CSSProperties
              }
            >
              {"One bar, same team"}
            </h2>
            <p style={{ margin: "0", fontSize: "15.5px", lineHeight: "1.6", color: "#55402f" } as CSSProperties}>
              {"Bay Kava is the shop and supply name for the team behind Kava Bar."}
            </p>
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
            background: "oklch(0.92 0.035 38)",
          } as CSSProperties
        }
      >
        <h2
          style={
            {
              margin: "0",
              maxWidth: "20ch",
              font: "400 clamp(24px,3cqi,40px)/1 var(--font-young-serif),Georgia,serif",
              letterSpacing: "-.01em",
            } as CSSProperties
          }
        >
          {"Kava for home, $60 a pound."}
        </h2>
        <Link
          href="/shop/kava-root-powder"
          style={
            {
              display: "inline-flex",
              alignItems: "center",
              gap: "21px",
              minHeight: "55px",
              padding: "0 21px",
              background: "oklch(0.52 0.110 38)",
              color: "#ffffff",
              font: "700 15px/1 var(--font-archivo),sans-serif",
              textTransform: "uppercase",
              textDecoration: "none",
            } as CSSProperties
          }
          className="l-visit-h0"
        >
          {"Shop Kava\u00a0→"}
        </Link>
      </section>
    </>
  );
}
