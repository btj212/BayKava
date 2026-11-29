import type { MetadataRoute } from "next";

const DISALLOW = ["/cart", "/checkout/", "/api/", "/coming-soon"];

/** Named so the intent is explicit and survives any future blanket rule. */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOW },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: DISALLOW },
    ],
    sitemap: "https://baykava.com/sitemap.xml",
    host: "https://baykava.com",
  };
}
