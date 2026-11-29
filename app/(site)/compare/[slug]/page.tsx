import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { COMPARISONS } from '@/lib/aeo/comparisons'
import { BUSINESS, SITE } from '@/lib/aeo/facts'
import { breadcrumbSchema, faqSchema, graph, organizationSchema } from '@/lib/aeo/schema'
import { Bullets, Cta, CtaRow, Hero, JsonLd, Note, Section, Sources, Table } from '@/components/aeo/ui'
import { rich } from '@/components/aeo/rich'

export const dynamicParams = false
export const generateStaticParams = () => COMPARISONS.map((c) => ({ slug: c.slug }))

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const c = COMPARISONS.find((x) => x.slug === slug)
  if (!c) return {}
  return {
    title: `${c.title} | Bay Kava`,
    description: c.description,
    alternates: { canonical: `${SITE}/compare/${c.slug}` },
    robots: { index: true, follow: true },
  }
}

export default async function ComparePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const c = COMPARISONS.find((x) => x.slug === slug)
  if (!c) notFound()
  const path = `/compare/${c.slug}`
  return (
    <>
      <JsonLd
        data={graph(
          organizationSchema(),
          faqSchema([{ q: c.title, a: c.answer }]),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Guides', path: '/guides' },
            { name: c.title, path },
          ]),
        )}
      />
      <Hero
        trail={[{ name: 'Home', href: '/' }, { name: 'Guides', href: '/guides' }, { name: `vs ${c.competitor}` }]}
        eyebrow={`Comparison · checked ${c.checked}`}
        title={c.title}
      >
        <p style={{ margin: 0 }}>{c.answer}</p>
      </Hero>
      <Section title="Side by side">
        <Table head={['', 'Bay Kava', c.competitor]} rows={c.rows.map((r) => r.map((x) => rich(x)))} />
      </Section>
      <Section title={`Where ${c.competitor} is the better choice`}>
        <Bullets items={c.whereTheyWin.map((x) => rich(x))} />
      </Section>
      <Section title="Where Bay Kava fits">
        <Bullets items={c.whereBayKavaFits.map((x) => rich(x))} />
      </Section>
      <Section title="Sources">
        <Sources items={c.sources} />
      </Section>
      <section style={{ padding: '0 clamp(21px,4cqi,55px)' }}>
        <Note>
          Written by {BUSINESS.identity}, so read it as a seller’s view. Every statement about {c.competitor} links to{' '}
          {c.competitor}’s own site as read on {c.checked}. Prices and terms change; check the linked page.
        </Note>
        <CtaRow>
          <Cta href="/wholesale#inquire" trade>
            Start a wholesale inquiry →
          </Cta>
          <Cta href="/shop/kava-root-powder">Shop kava, $60 a pound →</Cta>
        </CtaRow>
      </section>
    </>
  )
}
