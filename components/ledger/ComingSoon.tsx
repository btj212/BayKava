import Link from "next/link";

const mono = "var(--font-plex-mono),monospace";

export default function ComingSoon() {
  return (
    <section style={{ borderBottom: "2px solid #2a1d14" }}>
      <div style={{ padding: "clamp(21px,3cqi,34px) clamp(21px,4cqi,55px) clamp(34px,5cqi,68px)" }}>
        <nav
          aria-label="Breadcrumb"
          style={{
            display: "flex",
            gap: 8,
            font: `500 12px/1 ${mono}`,
            letterSpacing: ".05em",
            textTransform: "uppercase",
            color: "#6a523d",
          }}
        >
          <Link href="/" style={{ color: "#6a523d" }}>
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Coming soon</span>
        </nav>
        <h1
          style={{
            margin: "clamp(34px,4cqi,55px) 0 0",
            font: "400 clamp(44px,7cqi,100px)/1.02 var(--font-young-serif),Georgia,serif",
            letterSpacing: "-.01em",
          }}
        >
          Coming soon.
        </h1>
        <p style={{ margin: "21px 0 0", maxWidth: "34em", fontSize: "clamp(16px,1.5cqi,18px)", lineHeight: 1.6, color: "#55402f" }}>
          This page isn’t published yet.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 34 }}>
          <Link
            href="/"
            className="l-cs-h0"
            style={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: 55,
              padding: "0 21px",
              background: "#2a1d14",
              color: "#efe5d3",
              font: `500 13px/1 ${mono}`,
              letterSpacing: ".06em",
              textTransform: "uppercase",
              textDecoration: "none",
            }}
          >
            Back to home →
          </Link>
          <Link
            href="/shop/kava-root-powder"
            style={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: 55,
              padding: "0 21px",
              border: "2px solid #2a1d14",
              font: `500 13px/1 ${mono}`,
              letterSpacing: ".06em",
              textTransform: "uppercase",
              textDecoration: "none",
            }}
          >
            Shop kava
          </Link>
        </div>
      </div>
    </section>
  );
}
