"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { fixes, kit, steps } from "@/lib/content";
import { ButtonLink, MONO, PageHero, Photo, SERIF, Section, body } from "../ui";

export default function GuidePage() {
  return (
    <>
      <PageHero
        crumb="How to make kava"
        eyebrow="■ Our bar’s method · traditional grind"
        title="How to Make Kava"
        intro={
          <p style={{ margin: "0" } as CSSProperties}>
            {"This is how we prepare traditional-grind kava at Kava Bar. It works the same for Lawena, Waka and the whole root blend. Bay Kava sells traditional grind only."}
          </p>
        }
        aside={<Photo src="/images/serving-from-tanoa.webp" alt="Kava being served from a carved tanoa bowl into coconut shells" minHeight="320px" />}
      />

      <Section title="You’ll need">
        <ul style={{ margin: "0", padding: "0", listStyle: "none", borderTop: "2px solid #2a1d14", maxWidth: "40em" } as CSSProperties}>
          {kit.map((k) => (
            <li key={k.t} style={{ padding: "13px 0", borderBottom: "1px solid #d6c4a4", fontSize: "16px", fontWeight: 600 } as CSSProperties}>
              {k.t === "Traditional-grind kava root powder" ? <Link href="/shop/kava-root-powder">{k.t}</Link> : k.t}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="The method">
        <ol
          style={
            {
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,200px),1fr))",
              margin: "0",
              padding: "0",
              listStyle: "none",
              borderTop: "1px solid #2a1d14",
              borderLeft: "1px solid #2a1d14",
            } as CSSProperties
          }
        >
          {steps.map((s) => (
            <li key={s.t} style={{ padding: "21px", borderRight: "1px solid #2a1d14", borderBottom: "1px solid #2a1d14" } as CSSProperties}>
              <h3 style={{ margin: "0", font: `400 22px/1.1 ${SERIF}`, letterSpacing: "-.01em" } as CSSProperties}>{s.t}</h3>
              <p style={{ ...body, margin: "8px 0 0", fontSize: "16px" } as CSSProperties}>{s.b}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="If something’s off">
        <dl style={{ margin: "0", maxWidth: "40em" } as CSSProperties}>
          {fixes
            .filter((f) => f.a)
            .map((f) => (
              <div key={f.q} style={{ padding: "13px 0", borderBottom: "1px solid #d6c4a4" } as CSSProperties}>
                <dt style={{ font: `600 16px/1.4 var(--font-archivo),sans-serif` } as CSSProperties}>{f.q}</dt>
                <dd style={{ ...body, margin: "5px 0 0", fontSize: "16px" } as CSSProperties}>{f.a}</dd>
              </div>
            ))}
        </dl>
        <p style={{ margin: "34px 0 0", font: `500 12px/1.5 ${MONO}`, color: "#6a523d", textTransform: "uppercase" } as CSSProperties}>
          {"This guide is about preparation only. This site doesn’t give medical advice."}
        </p>
        <div style={{ marginTop: "21px" } as CSSProperties}>
          <ButtonLink href="/shop/kava-root-powder">{"Shop kava, $60 a pound\u00a0→"}</ButtonLink>
        </div>
      </Section>
    </>
  );
}
