/** HARNESS ONLY. Index of what the kit adds, plus the schema for existing pages. */
import { GUIDES } from '@/lib/aeo/guides'
import { COMPARISONS } from '@/lib/aeo/comparisons'
import { barGraph, homeGraph, productGraph, shopGraph, wholesaleGraph } from '@/lib/aeo/schema'
import { A, Bullets, Hero, JsonLd, Section } from '@/components/aeo/ui'

export default function Harness() {
  return (
    <main>
      {[homeGraph(), barGraph(), wholesaleGraph(), shopGraph(), productGraph('lawena'), productGraph('waka'), productGraph('whole-root-blend')].map((g, i) => (
        <JsonLd key={i} data={g} />
      ))}
      <Hero trail={[{ name: 'Harness' }]} eyebrow="AEO kit · preview harness" title="Bay Kava AEO kit">
        <p style={{ margin: 0 }}>Preview of the pages this kit adds. This index page is not part of the kit.</p>
      </Hero>
      <Section title="Pages">
        <Bullets
          items={[
            <A key="g" href="/guides">/guides</A>,
            <A key="c" href="/contact">/contact</A>,
            <A key="l" href="/llms.txt">/llms.txt</A>,
            <A key="r" href="/robots.txt">/robots.txt</A>,
            <A key="s" href="/sitemap.xml">/sitemap.xml</A>,
            ...GUIDES.map((g) => <A key={g.slug} href={`/guides/${g.slug}`}>{g.title}</A>),
            ...COMPARISONS.map((c) => <A key={c.slug} href={`/compare/${c.slug}`}>{c.title}</A>),
          ]}
        />
      </Section>
    </main>
  )
}
