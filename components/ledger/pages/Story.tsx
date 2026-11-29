"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { BAR } from "@/lib/content";
import { fijiFarmImages, fijiFarmVideo } from "@/lib/fiji-farm";
import { FactTable, PageHero, Photo, Section, body, label } from "../ui";

export default function StoryPage() {
  return (
    <>
      <PageHero
        crumb="Our story"
        eyebrow="■ Our story · San Bruno"
        title="From our family farm in Fiji to our bar in San Bruno."
        intro={
          <p style={{ margin: "0" } as CSSProperties}>
            {"Bay Kava is the shop and supply side of Kava Bar in San Bruno. The name is new; the team is the same."}
          </p>
        }
        aside={<Photo src="/images/owner-rakesh.jpg" alt="Rakesh, the owner, with tanoa bowls at the San Bruno bar" position="80% 40%" caption="Rakesh, the owner" />}
      />

      <Section title="The farm">
        <p style={{ ...body, margin: "0", maxWidth: "40em" } as CSSProperties}>
          {
            "Our kava is grown on our family farm in Fiji, and we have exclusive access to it. Every plant is aged over six years before it becomes Bay Kava. Plants of that age carry up to 50% more kavalactones than younger plants. The root ships from Fiji whole. Rakesh, the owner, grinds it fresh to order in San Bruno."
          }
        </p>
        <div
          style={
            {
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))",
              alignItems: "start",
              gap: "21px",
              marginTop: "34px",
            } as CSSProperties
          }
        >
          {fijiFarmImages.map((image) => (
            <figure key={image.src} style={{ margin: "0", border: "2px solid #2a1d14" } as CSSProperties}>
              <img
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading="lazy"
                decoding="async"
                style={{ display: "block", width: "100%", height: "auto" } as CSSProperties}
              />
              <figcaption
                style={
                  { padding: "8px 13px", borderTop: "2px solid #2a1d14", background: "#faf4e8", ...label } as CSSProperties
                }
              >
                {image.caption}
              </figcaption>
            </figure>
          ))}
        </div>
        <figure style={{ margin: "34px 0 0", maxWidth: "420px", border: "2px solid #2a1d14" } as CSSProperties}>
          <video
            controls
            playsInline
            preload="metadata"
            poster={fijiFarmVideo.poster}
            width={fijiFarmVideo.width}
            height={fijiFarmVideo.height}
            style={{ display: "block", width: "100%", height: "auto", background: "#2a1d14" } as CSSProperties}
          >
            <source src={fijiFarmVideo.src} type="video/mp4" />
          </video>
          <figcaption
            style={{ padding: "8px 13px", borderTop: "2px solid #2a1d14", background: "#faf4e8", ...label } as CSSProperties}
          >
            {fijiFarmVideo.caption}
          </figcaption>
        </figure>
      </Section>

      <Section title="The bar">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "21px clamp(34px,4cqi,55px)" } as CSSProperties}>
          <p style={{ ...body, flex: "1 1 320px", margin: "0" } as CSSProperties}>
            {"Before the online shop, there was the bar. Kava Bar is where Rakesh and the team prepare and serve kava in San Bruno. "}
            <Link href="/kava-bar-san-bruno">{"Visit Kava Bar\u00a0→"}</Link>
          </p>
          <div style={{ flex: "1 1 320px" } as CSSProperties}>
            <FactTable
              rows={[
                ["Owner", "Rakesh"],
                ["Bar", "Kava Bar"],
                ["Address", `${BAR.street}, ${BAR.city}, ${BAR.region} ${BAR.zip}`],
                ["Hours", BAR.hoursShort],
              ]}
            />
          </div>
        </div>
      </Section>

      <Section title="Where kava comes from">
        <p style={{ ...body, margin: "0", maxWidth: "40em" } as CSSProperties}>
          {"Kava has been grown, prepared and shared across the Pacific Islands for generations. Ours comes from our family farm in Fiji."}
        </p>
      </Section>
    </>
  );
}
