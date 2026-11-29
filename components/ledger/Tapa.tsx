import type { CSSProperties } from "react";

/** Bark-cloth band framing the page under the header and above the footer. SVG tiles, not gradients, so diagonals stay crisp. */
export function TapaBand() {
  return (
    <div
      aria-hidden="true"
      style={{ height: "30px", background: "#efe5d3 url(/brand/tapa-band.svg) 0 0/20px 30px round" } as CSSProperties}
    />
  );
}
