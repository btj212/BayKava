"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { BAR } from "@/lib/content";
import { useVals } from "./vals";
import { TapaBand } from "./Tapa";
import type { ReactNode } from "react";

export default function Shell({ children }: { children: ReactNode }) {
  const v = useVals();
  return (
    <div
      className="bk-l"
      style={
        {
          minHeight: "100vh",
          background: "#d9c9ab",
          fontFamily: "var(--font-archivo),system-ui,sans-serif",
          color: "#2a1d14",
        } as CSSProperties
      }
    >
      <div
        style={
          {
            containerType: "inline-size",
            margin: "0 auto",
            maxWidth: "1440px",
            background: "#efe5d3",
            boxShadow: "0 0 0 1px #c9bfad",
          } as CSSProperties
        }
      >
        <div
          style={
            {
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: "5px 21px",
              padding: "8px clamp(21px,4cqi,55px)",
              background: "#2a1a0f",
              color: "#f1e6d0",
              borderBottom: "1px solid #f1e6d0",
              font: "500 11.5px/1.4 var(--font-plex-mono),monospace",
              letterSpacing: ".05em",
              textTransform: "uppercase",
            } as CSSProperties
          }
        >
          <Link href="/kava-bar-san-bruno" style={{ color: "#f1e6d0" } as CSSProperties}>
            {`Kava Bar · ${BAR.street}, ${BAR.city}`}
          </Link>
          <span style={{ whiteSpace: "nowrap" } as CSSProperties}>{BAR.hoursShort}</span>
        </div>
        <div className="bk-wide">
          <header style={{ background: "#3b2416", color: "#f1e6d0", display: "flex", alignItems: "stretch" } as CSSProperties}>
            <Link
              href="/"
              aria-label="Bay Kava home"
              style={
                {
                  display: "flex",
                  alignItems: "center",
                  gap: "13px",
                  padding: "0 clamp(21px,3cqi,34px) 0 clamp(21px,4cqi,55px)",
                  borderRight: "1px solid #f1e6d0",
                  color: "#f1e6d0",
                  textDecoration: "none",
                } as CSSProperties
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/mark-on-dark.svg" alt="" width={46} height={30} style={{ display: "block", width: "46px", height: "30px" } as CSSProperties} />
              <span style={{ font: "400 22px/1 var(--font-young-serif),Georgia,serif", whiteSpace: "nowrap" } as CSSProperties}>{"Bay Kava"}</span>
            </Link>{" "}
            <nav aria-label="Main" style={{ display: "flex", flex: "1", whiteSpace: "nowrap" } as CSSProperties}>
              <Link
                href="/shop/kava-root-powder"
                style={
                  {
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "21px clamp(13px,1.8cqi,21px)",
                    borderRight: "1px solid #6b4a33",
                    color: "#f1e6d0",
                    textDecoration: "none",
                    font: "600 15px/1 var(--font-archivo),sans-serif",
                    background: `${v.navC.shop}`,
                  } as CSSProperties
                }
              >
                <span aria-hidden="true" style={{ width: "9px", height: "9px", background: "oklch(0.52 0.110 38)" } as CSSProperties}></span>
                {"Shop"}
              </Link>{" "}
              <Link
                href="/wholesale"
                style={
                  {
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "21px clamp(13px,1.8cqi,21px)",
                    borderRight: "1px solid #6b4a33",
                    color: "#f1e6d0",
                    textDecoration: "none",
                    font: "600 15px/1 var(--font-archivo),sans-serif",
                    background: `${v.navC.wholesale}`,
                  } as CSSProperties
                }
              >
                <span
                  aria-hidden="true"
                  style={{ width: "9px", height: "9px", background: "oklch(0.52 0.066 228)" } as CSSProperties}
                ></span>
                {"Wholesale"}
              </Link>{" "}
              <Link
                href="/our-quality"
                style={
                  {
                    display: "flex",
                    alignItems: "center",
                    padding: "21px clamp(13px,1.8cqi,21px)",
                    borderRight: "1px solid #6b4a33",
                    color: "#f1e6d0",
                    textDecoration: "none",
                    font: "600 15px/1 var(--font-archivo),sans-serif",
                    background: `${v.navC.quality}`,
                  } as CSSProperties
                }
              >
                {"Our Quality"}
              </Link>{" "}
              <Link
                href="/our-story"
                style={
                  {
                    display: "flex",
                    alignItems: "center",
                    padding: "21px clamp(13px,1.8cqi,21px)",
                    borderRight: "1px solid #6b4a33",
                    color: "#f1e6d0",
                    textDecoration: "none",
                    font: "600 15px/1 var(--font-archivo),sans-serif",
                    background: `${v.navC.story}`,
                  } as CSSProperties
                }
              >
                {"Our Story"}
              </Link>{" "}
              <Link
                href="/kava-bar-san-bruno"
                style={
                  {
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "21px clamp(13px,1.8cqi,21px)",
                    borderRight: "1px solid #6b4a33",
                    color: "#f1e6d0",
                    textDecoration: "none",
                    font: "600 15px/1 var(--font-archivo),sans-serif",
                    background: `${v.navC.visit}`,
                  } as CSSProperties
                }
              >
                <span
                  aria-hidden="true"
                  style={{ width: "9px", height: "9px", background: "oklch(0.52 0.088 110)" } as CSSProperties}
                ></span>
                {"Visit the Bar"}
              </Link>
            </nav>{" "}
            <Link
              href="/cart"
              style={
                {
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "0 clamp(21px,4cqi,55px) 0 21px",
                  borderLeft: "1px solid #f1e6d0",
                  background: "#f1e6d0",
                  color: "#3b2416",
                  textDecoration: "none",
                  font: "500 13px/1 var(--font-plex-mono),monospace",
                  letterSpacing: ".06em",
                  whiteSpace: "nowrap",
                } as CSSProperties
              }
            >
              {"CART · "}
              {v.cart}
            </Link>
          </header>
        </div>
        <div className="bk-narrow">
          <header style={{ background: "#3b2416", color: "#f1e6d0", display: "flex", alignItems: "stretch" } as CSSProperties}>
            <Link
              href="/"
              aria-label="Bay Kava home"
              style={
                {
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "13px 16px",
                  color: "#f1e6d0",
                  textDecoration: "none",
                } as CSSProperties
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/mark-on-dark.svg" alt="" width={39} height={26} style={{ display: "block", width: "39px", height: "26px" } as CSSProperties} />
              <span style={{ font: "400 19px/1 var(--font-young-serif),Georgia,serif", whiteSpace: "nowrap" } as CSSProperties}>{"Bay Kava"}</span>
            </Link>{" "}
            <Link
              href="/cart"
              style={
                {
                  marginLeft: "auto",
                  display: "flex",
                  alignItems: "center",
                  padding: "0 13px",
                  borderLeft: "1px solid #f1e6d0",
                  color: "#f1e6d0",
                  textDecoration: "none",
                  font: "500 13px/1 var(--font-plex-mono),monospace",
                  whiteSpace: "nowrap",
                } as CSSProperties
              }
            >
              <span className="bk-sr">{"Cart, "}</span>
              {v.cart}
            </Link>{" "}
            <button
              onClick={v.toggleMenu}
              aria-expanded={v.menuAria}
              style={
                {
                  minWidth: "76px",
                  minHeight: "52px",
                  border: "none",
                  background: "#f1e6d0",
                  color: "#3b2416",
                  font: "500 13px/1 var(--font-plex-mono),monospace",
                  letterSpacing: ".06em",
                  cursor: "pointer",
                } as CSSProperties
              }
              type="button"
            >
              {v.menuLabel}
            </button>
          </header>{" "}
          {v.menuOpen && (
            <>
              <nav
                aria-label="Main"
                style={{ background: "#3b2416", display: "flex", flexDirection: "column", borderBottom: "2px solid #f1e6d0" } as CSSProperties}
              >
                <Link
                  href="/shop/kava-root-powder"
                  style={
                    {
                      display: "flex",
                      alignItems: "center",
                      gap: "13px",
                      minHeight: "58px",
                      padding: "0 16px",
                      borderBottom: "1px solid #6b4a33",
                      color: "#f1e6d0",
                      textDecoration: "none",
                      font: "400 22px/1 var(--font-young-serif),Georgia,serif",
                      letterSpacing: "-.01em",
                    } as CSSProperties
                  }
                >
                  <span style={{ width: "11px", height: "11px", background: "oklch(0.52 0.110 38)" } as CSSProperties}></span>
                  {"Shop"}
                </Link>{" "}
                <Link
                  href="/wholesale"
                  style={
                    {
                      display: "flex",
                      alignItems: "center",
                      gap: "13px",
                      minHeight: "58px",
                      padding: "0 16px",
                      borderBottom: "1px solid #6b4a33",
                      color: "#f1e6d0",
                      textDecoration: "none",
                      font: "400 22px/1 var(--font-young-serif),Georgia,serif",
                      letterSpacing: "-.01em",
                    } as CSSProperties
                  }
                >
                  <span style={{ width: "11px", height: "11px", background: "oklch(0.52 0.066 228)" } as CSSProperties}></span>
                  {"Wholesale"}
                </Link>{" "}
                <Link
                  href="/our-quality"
                  style={
                    {
                      display: "flex",
                      alignItems: "center",
                      gap: "13px",
                      minHeight: "58px",
                      padding: "0 16px 0 40px",
                      borderBottom: "1px solid #6b4a33",
                      color: "#f1e6d0",
                      textDecoration: "none",
                      font: "400 22px/1 var(--font-young-serif),Georgia,serif",
                      letterSpacing: "-.01em",
                    } as CSSProperties
                  }
                >
                  {"Our Quality"}
                </Link>{" "}
                <Link
                  href="/our-story"
                  style={
                    {
                      display: "flex",
                      alignItems: "center",
                      gap: "13px",
                      minHeight: "58px",
                      padding: "0 16px 0 40px",
                      borderBottom: "1px solid #6b4a33",
                      color: "#f1e6d0",
                      textDecoration: "none",
                      font: "400 22px/1 var(--font-young-serif),Georgia,serif",
                      letterSpacing: "-.01em",
                    } as CSSProperties
                  }
                >
                  {"Our Story"}
                </Link>{" "}
                <Link
                  href="/kava-bar-san-bruno"
                  style={
                    {
                      display: "flex",
                      alignItems: "center",
                      gap: "13px",
                      minHeight: "58px",
                      padding: "0 16px",
                      borderBottom: "1px solid #6b4a33",
                      color: "#f1e6d0",
                      textDecoration: "none",
                      font: "400 22px/1 var(--font-young-serif),Georgia,serif",
                      letterSpacing: "-.01em",
                    } as CSSProperties
                  }
                >
                  <span style={{ width: "11px", height: "11px", background: "oklch(0.52 0.088 110)" } as CSSProperties}></span>
                  {"Visit the Bar"}
                </Link>{" "}
                <Link
                  href="/how-to-make-kava"
                  style={
                    {
                      display: "flex",
                      alignItems: "center",
                      minHeight: "50px",
                      padding: "0 16px 0 40px",
                      color: "#f1e6d0",
                      font: "500 13px/1 var(--font-plex-mono),monospace",
                      letterSpacing: ".06em",
                      textTransform: "uppercase",
                    } as CSSProperties
                  }
                >
                  {"How to make kava\u00a0→"}
                </Link>
              </nav>
            </>
          )}
        </div>
        <TapaBand />
        <main>{children}</main>
        <div style={{ marginTop: "clamp(55px,7cqi,89px)" } as CSSProperties}>
          <TapaBand />
        </div>
        <footer style={{ background: "#2a1d14", color: "#efe5d3" } as CSSProperties}>
          <div
            style={
              {
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,170px),1fr))",
                gap: "34px 21px",
                padding: "clamp(34px,5cqi,55px) clamp(21px,4cqi,55px)",
              } as CSSProperties
            }
          >
            <div>
              <p style={{ margin: "0" } as CSSProperties}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/logo-lockup-on-dark.svg"
                  alt="Bay Kava"
                  width={190}
                  height={34}
                  style={{ display: "block", width: "190px", height: "auto" } as CSSProperties}
                />
              </p>
              <p style={{ margin: "13px 0 0", fontSize: "14.5px", lineHeight: "1.5", color: "#c9b28c" } as CSSProperties}>
                {"Kava for your bar."}
                <br />
                {"Kava for your home."}
              </p>
            </div>{" "}
            <div style={{ display: "grid", alignContent: "start", gap: "10px", fontSize: "15px" } as CSSProperties}>
              <p
                style={
                  {
                    margin: "0 0 5px",
                    font: "500 11.5px/1 var(--font-plex-mono),monospace",
                    letterSpacing: ".08em",
                    textTransform: "uppercase",
                    color: "#c9b28c",
                  } as CSSProperties
                }
              >
                {"Shop"}
              </p>
              <Link href="/shop/kava-root-powder" style={{ color: "#efe5d3", textDecoration: "none" } as CSSProperties}>
                {"Kava root powder"}
              </Link>
              <Link href="/how-to-make-kava" style={{ color: "#efe5d3", textDecoration: "none" } as CSSProperties}>
                {"How to make kava"}
              </Link>
              <Link href="/guides" style={{ color: "#efe5d3", textDecoration: "none" } as CSSProperties}>
                {"Buying guides"}
              </Link>
            </div>{" "}
            <div style={{ display: "grid", alignContent: "start", gap: "10px", fontSize: "15px" } as CSSProperties}>
              <p
                style={
                  {
                    margin: "0 0 5px",
                    font: "500 11.5px/1 var(--font-plex-mono),monospace",
                    letterSpacing: ".08em",
                    textTransform: "uppercase",
                    color: "#c9b28c",
                  } as CSSProperties
                }
              >
                {"Trade"}
              </p>
              <Link href="/wholesale" style={{ color: "#efe5d3", textDecoration: "none" } as CSSProperties}>
                {"Wholesale program"}
              </Link>
              <Link href="/wholesale#inquire" style={{ color: "#efe5d3", textDecoration: "none" } as CSSProperties}>
                {"Request information"}
              </Link>
            </div>{" "}
            <div style={{ display: "grid", alignContent: "start", gap: "10px", fontSize: "15px" } as CSSProperties}>
              <p
                style={
                  {
                    margin: "0 0 5px",
                    font: "500 11.5px/1 var(--font-plex-mono),monospace",
                    letterSpacing: ".08em",
                    textTransform: "uppercase",
                    color: "#c9b28c",
                  } as CSSProperties
                }
              >
                {"About"}
              </p>
              <Link href="/our-quality" style={{ color: "#efe5d3", textDecoration: "none" } as CSSProperties}>
                {"Our quality"}
              </Link>
              <Link href="/our-story" style={{ color: "#efe5d3", textDecoration: "none" } as CSSProperties}>
                {"Our story"}
              </Link>
              <Link href="/kava-bar-san-bruno" style={{ color: "#efe5d3", textDecoration: "none" } as CSSProperties}>
                {"Visit the bar"}
              </Link>
              <Link href="/contact" style={{ color: "#efe5d3", textDecoration: "none" } as CSSProperties}>
                {"Contact"}
              </Link>
            </div>{" "}
            <div style={{ display: "grid", alignContent: "start", gap: "10px", fontSize: "15px" } as CSSProperties}>
              <p
                style={
                  {
                    margin: "0 0 5px",
                    font: "500 11.5px/1 var(--font-plex-mono),monospace",
                    letterSpacing: ".08em",
                    textTransform: "uppercase",
                    color: "#c9b28c",
                  } as CSSProperties
                }
              >
                {"The bar"}
              </p>
              <span>{BAR.street}</span>
              <span>{`${BAR.city}, ${BAR.region} ${BAR.zip}`}</span>
              <span>{BAR.hoursShort}</span>
            </div>
          </div>{" "}
          <div
            style={
              {
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                gap: "8px 21px",
                padding: "13px clamp(21px,4cqi,55px)",
                borderTop: "1px solid #55402f",
                font: "500 11.5px/1.5 var(--font-plex-mono),monospace",
                textTransform: "uppercase",
                color: "#c9b28c",
              } as CSSProperties
            }
          >
            <span>
              {`© ${new Date().getFullYear()} Bay Kava · San Bruno, California`}
            </span>
            <span>{"baykava.com"}</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
