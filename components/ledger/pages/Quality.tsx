"use client";

import type { CSSProperties } from "react";
import { ButtonLink, FactTable, PageHero, Section, body } from "../ui";

export default function QualityPage() {
  return (
    <>
      <PageHero
        crumb="Our quality"
        eyebrow="■ Our quality · Fiji"
        title="One Fiji farm. Plants aged over six years."
        intro={
          <p style={{ margin: "0" } as CSSProperties}>
            {"Every bag of Bay Kava comes from our family farm in Fiji, and we have exclusive access to it. Here is what we can tell you about the kava."}
          </p>
        }
        aside={
          <FactTable
            heading="Fact sheet"
            rows={[
              ["Source", "Our family farm, Fiji"],
              ["Plant age", "Over 6 years"],
              ["Kavalactones", "Up to 50% more than younger plants"],
              ["Format", "Traditional grind"],
              ["Products", "Lawena (basal stem), Waka (lateral root), whole root blend (both)"],
              ["Ingredients", "Kava root (Piper methysticum)"],
            ]}
          />
        }
      />

      <Section title="Why plant age matters">
        <p style={{ ...body, margin: "0", maxWidth: "40em" } as CSSProperties}>
          {"The plants are aged over six years, which gives them up to 50% more kavalactones than younger plants. That is what makes our kava incredibly potent, and much stronger and more pure than other kava."}
        </p>
      </Section>

      <Section title="Three cuts from the same plants">
        <p style={{ ...body, margin: "0", maxWidth: "40em" } as CSSProperties}>
          {"Lawena is ground from the basal stem: milder, smoother and usually lighter in colour. Waka is ground from the lateral roots: stronger, earthier and typically darker. The whole root blend is both, so it sits in the middle. All three are traditional grind at $60 per pound."}
        </p>
      </Section>

      <Section title="What a number doesn’t tell you">
        <p style={{ ...body, margin: "0", maxWidth: "40em" } as CSSProperties}>
          {"A kavalactone figure describes one property of the root. It doesn’t tell you how kava will affect you, and it isn’t a safety guarantee. This site doesn’t give medical advice."}
        </p>
        <div style={{ marginTop: "34px" } as CSSProperties}>
          <ButtonLink href="/shop/kava-root-powder">{"Shop kava\u00a0→"}</ButtonLink>
        </div>
      </Section>
    </>
  );
}
