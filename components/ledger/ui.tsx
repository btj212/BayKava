import type { CSSProperties, ReactNode } from "react";
import { Fragment } from "react";
import Link from "next/link";

export const SERIF = "var(--font-young-serif),Georgia,serif";
export const MONO = "var(--font-plex-mono),monospace";
export const SANS = "var(--font-archivo),sans-serif";
export const PAD_X = "clamp(21px,4cqi,55px)";
export const TEETH = "url(/brand/tapa-teeth.svg) 0 0/12px 6px round no-repeat";

export const label: CSSProperties = {
  font: `500 12px/1.4 ${MONO}`,
  letterSpacing: ".06em",
  textTransform: "uppercase",
  color: "#6a523d",
};

export const body: CSSProperties = { fontSize: "17px", lineHeight: "1.6", color: "#55402f", textWrap: "pretty" };

/** Breadcrumb, eyebrow, H1 and intro on an optional tinted band; `aside` sits to the right on wide screens. */
export function PageHero({
  crumb,
  eyebrow,
  title,
  intro,
  tint,
  children,
  aside,
}: {
  crumb: string;
  eyebrow: string;
  title: string;
  intro: ReactNode;
  tint?: string;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section style={{ display: "flex", flexWrap: "wrap", borderBottom: "2px solid #2a1d14", background: tint } as CSSProperties}>
      <div style={{ flex: "3 1 460px", padding: `clamp(21px,3cqi,34px) ${PAD_X} clamp(34px,5cqi,68px)` } as CSSProperties}>
        <nav aria-label="Breadcrumb" style={{ display: "flex", gap: "8px", ...label, fontSize: "12px", lineHeight: "1" } as CSSProperties}>
          <Link href="/" style={{ color: "#6a523d" } as CSSProperties}>
            {"Home"}
          </Link>
          <span aria-hidden="true">{"/"}</span>
          <span aria-current="page">{crumb}</span>
        </nav>
        <p style={{ ...label, margin: "clamp(34px,4cqi,55px) 0 13px" } as CSSProperties}>{eyebrow}</p>
        <h1 style={{ margin: "0", font: `400 clamp(40px,6.2cqi,89px)/1.02 ${SERIF}`, letterSpacing: "-.01em" } as CSSProperties}>{title}</h1>
        <div style={{ ...body, margin: "21px 0 0", maxWidth: "36em", fontSize: "clamp(16px,1.5cqi,18px)" } as CSSProperties}>{intro}</div>
        {children}
      </div>
      {aside && (
        <div
          style={
            {
              flex: "2 1 340px",
              display: "flex",
              alignItems: "center",
              padding: `clamp(34px,5cqi,68px) ${PAD_X}`,
              borderLeft: "1px solid #2a1d14",
            } as CSSProperties
          }
        >
          {aside}
        </div>
      )}
    </section>
  );
}

/** A page section headed by a row of tapa teeth instead of a plain rule. */
export function Section({ title, id, children, link }: { title: string; id?: string; children: ReactNode; link?: ReactNode }) {
  return (
    <section id={id} style={{ padding: `clamp(55px,7cqi,89px) ${PAD_X} 0` } as CSSProperties}>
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
            background: TEETH,
          } as CSSProperties
        }
      >
        <h2 style={{ margin: "0", font: `400 clamp(28px,3.6cqi,48px)/1.02 ${SERIF}`, letterSpacing: "-.01em" } as CSSProperties}>{title}</h2>
        {link}
      </div>
      {children}
    </section>
  );
}

/** Two-column fact table: label on the left, value on the right. */
export function FactTable({ rows, heading }: { rows: [string, ReactNode][]; heading?: string }) {
  return (
    <div style={{ width: "100%", border: "2px solid #2a1d14", background: "#faf4e8" } as CSSProperties}>
      {heading && (
        <p
          style={
            {
              margin: "0",
              padding: "10px 13px",
              background: "#2a1d14",
              color: "#efe5d3",
              font: `500 12px/1 ${MONO}`,
              letterSpacing: ".06em",
              textTransform: "uppercase",
            } as CSSProperties
          }
        >
          {heading}
        </p>
      )}
      <dl style={{ display: "grid", gridTemplateColumns: "minmax(110px,auto) 1fr", margin: "0" } as CSSProperties}>
        {rows.map(([k, val], i) => (
          <Fragment key={i}>
            <dt
              style={
                {
                  padding: "11px 13px",
                  borderTop: i ? "1px solid #d6c4a4" : "none",
                  borderRight: "1px solid #d6c4a4",
                  ...label,
                  lineHeight: "1.5",
                } as CSSProperties
              }
            >
              {k}
            </dt>
            <dd style={{ margin: "0", padding: "11px 13px", borderTop: i ? "1px solid #d6c4a4" : "none", fontSize: "15.5px", lineHeight: "1.5" } as CSSProperties}>
              {val}
            </dd>
          </Fragment>
        ))}
      </dl>
    </div>
  );
}

export function Photo({ src, alt, position = "50% 50%", minHeight = "380px", caption }: { src: string; alt: string; position?: string; minHeight?: string; caption?: string }) {
  return (
    <figure style={{ margin: "0", border: "2px solid #2a1d14" } as CSSProperties}>
      <div role="img" aria-label={alt} style={{ minHeight, background: `url(${src}) ${position}/cover no-repeat` } as CSSProperties}></div>
      {caption && (
        <figcaption style={{ padding: "8px 13px", borderTop: "2px solid #2a1d14", background: "#faf4e8", ...label } as CSSProperties}>{caption}</figcaption>
      )}
    </figure>
  );
}

export function ButtonLink({ href, children, color = "oklch(0.52 0.110 38)" }: { href: string; children: ReactNode; color?: string }) {
  const style = {
    display: "inline-flex",
    alignItems: "center",
    gap: "21px",
    minHeight: "55px",
    padding: "0 21px",
    background: color,
    color: "#ffffff",
    font: `700 15px/1 ${SANS}`,
    textTransform: "uppercase",
    textDecoration: "none",
  } as CSSProperties;
  return href.startsWith("/") ? (
    <Link href={href} style={style}>
      {children}
    </Link>
  ) : (
    <a href={href} style={style}>
      {children}
    </a>
  );
}
