import type { MetadataRoute } from "next";
import { COMPARISONS } from "@/lib/aeo/comparisons";
import { GUIDES } from "@/lib/aeo/guides";
import { products } from "@/lib/content";
import { SEO } from "@/lib/metadata";

const BASE = "https://baykava.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = Object.values(SEO)
    .filter((s) => s.index)
    .map((s) => s.path);
  const productPaths = products.map((p) => `/products/${p.slug}`);
  const existing = [...pages, ...productPaths].map((path) => ({ url: `${BASE}${path === "/" ? "" : path}` }));
  return [
    ...existing,
    { url: `${BASE}/contact` },
    { url: `${BASE}/guides` },
    ...GUIDES.map((g) => ({ url: `${BASE}/guides/${g.slug}`, lastModified: g.updated })),
    ...COMPARISONS.map((c) => ({ url: `${BASE}/compare/${c.slug}`, lastModified: c.checked })),
  ];
}
