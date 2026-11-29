/** Inline links use [label](url). Rendered by components/aeo/rich.tsx. */
export type Block =
  | { p: string }
  | { bullets: string[] }
  | { table: { head: string[]; rows: string[][] } }
  | { facts: { label: string; value: string }[] }

export type Source = { label: string; url: string }

export type Guide = {
  slug: string
  /** H1. Phrased as the buyer's question. */
  title: string
  eyebrow: string
  /** Meta description. */
  description: string
  /** First paragraph: the direct answer. Plain text, also used in FAQPage schema. */
  answer: string
  audience: 'wholesale' | 'home' | 'both'
  sections: { title: string; blocks: Block[] }[]
  faq: { q: string; a: string }[]
  sources: Source[]
  published: string
  updated: string
}

export type Comparison = {
  slug: string
  competitor: string
  competitorUrl: string
  title: string
  description: string
  answer: string
  /** Rows: attribute, Bay Kava, competitor. Competitor cells must carry a link. */
  rows: [string, string, string][]
  whereTheyWin: string[]
  whereBayKavaFits: string[]
  sources: Source[]
  checked: string
}
