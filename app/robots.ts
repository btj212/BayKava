import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/aeo/facts'

/**
 * Replaces the current robots.txt. Same disallows as today; adds explicit
 * allow groups for the AI crawlers so the intent is unambiguous and survives
 * any future blanket rule.
 */
const DISALLOW = ['/cart', '/checkout/', '/api/', '/coming-soon']
const AI_BOTS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: DISALLOW },
      { userAgent: AI_BOTS, allow: '/', disallow: DISALLOW },
    ],
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  }
}
