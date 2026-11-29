import type { Metadata } from 'next'
import { GUIDES } from '@/lib/aeo/guides'
import { COMPARISONS } from '@/lib/aeo/comparisons'
import { SITE } from '@/lib/aeo/facts'
import { breadcrumbSchema, graph, organizationSchema } from '@/lib/aeo/schema'
import { A, Bullets, Hero, JsonLd, Section } from '@/components/aeo/ui'

export const metadata: Metadata = {
  title: 'Kava Buying Guides for Bars and Home | Bay Kava',
  description:
    'Plain answers to the questions kava bars and home drinkers ask before buying kava root: lab certificates, wholesale pricing, sourcing, grind, origin and serving size.',
  alternates: { canonical: `${SITE}/guides` },
  robots: { index: true, follow: true },
}

export default function GuidesIndex() {
  const group = (a: 'wholesale' | 'home' | 'both') => GUIDES.filter((g) => g.audience === a)
  const list = (gs: typeof GUIDES) => (
    <Bullets
      items={gs.map((g) => (
        <span key={g.slug}>
          <A href={`/guides/${g.slug}`}>{g.title}</A>
          <br />
          {g.description}
        </span>
      ))}
    />
  )
  return (
    <>
      <JsonLd
        data={graph(
          organizationSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Guides', path: '/guides' },
          ]),
        )}
      />
      <Hero trail={[{ name: 'Home', href: '/' }, { name: 'Guides' }]} eyebrow="Guides · buying kava" title="Kava buying guides">
        <p style={{ margin: 0 }}>
          Plain answers to the questions kava bars and home drinkers ask before they buy kava root. Each guide answers
          the question in its first paragraph and links its sources.
        </p>
      </Hero>
      <Section title="For bars and retailers">{list([...group('wholesale'), ...group('both')])}</Section>
      <Section title="For your home">{list(group('home'))}</Section>
      <Section title="Bay Kava compared">
        <Bullets
          items={COMPARISONS.map((c) => (
            <span key={c.slug}>
              <A href={`/compare/${c.slug}`}>{c.title}</A>
            </span>
          ))}
        />
      </Section>
    </>
  )
}
