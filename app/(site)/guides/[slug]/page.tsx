import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { GUIDES } from '@/lib/aeo/guides'
import { BUSINESS, SITE } from '@/lib/aeo/facts'
import { articleSchema, breadcrumbSchema, faqSchema, graph, organizationSchema } from '@/lib/aeo/schema'
import { Cta, CtaRow, Hero, JsonLd, Note, QA, Section, Sources } from '@/components/aeo/ui'
import { Blocks, rich } from '@/components/aeo/rich'

export const dynamicParams = false
export const generateStaticParams = () => GUIDES.map((g) => ({ slug: g.slug }))

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const g = GUIDES.find((x) => x.slug === slug)
  if (!g) return {}
  return {
    title: `${g.title} | Bay Kava`,
    description: g.description,
    alternates: { canonical: `${SITE}/guides/${g.slug}` },
    robots: { index: true, follow: true },
    openGraph: { title: g.title, description: g.description, url: `${SITE}/guides/${g.slug}`, type: 'article' },
  }
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const g = GUIDES.find((x) => x.slug === slug)
  if (!g) notFound()
  const path = `/guides/${g.slug}`
  return (
    <>
      <JsonLd
        data={graph(
          organizationSchema(),
          articleSchema({
            path,
            headline: g.title,
            description: g.description,
            datePublished: g.published,
            dateModified: g.updated,
            citations: g.sources.map((s) => s.url),
          }),
          faqSchema([{ q: g.title, a: g.answer }, ...g.faq]),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Guides', path: '/guides' },
            { name: g.title, path },
          ]),
        )}
      />
      <Hero
        trail={[{ name: 'Home', href: '/' }, { name: 'Guides', href: '/guides' }, { name: g.eyebrow }]}
        eyebrow={g.eyebrow}
        title={g.title}
      >
        <p style={{ margin: 0 }}>{g.answer}</p>
      </Hero>
      {g.sections.map((s) => (
        <Section key={s.title} title={s.title}>
          <Blocks blocks={s.blocks} />
        </Section>
      ))}
      {g.faq.length > 0 && (
        <Section title="Related questions">
          <QA items={g.faq.map((f) => ({ q: f.q, a: rich(f.a) }))} />
        </Section>
      )}
      {g.sources.length > 0 && (
        <Section title="Sources">
          <Sources items={g.sources} />
        </Section>
      )}
      <section style={{ padding: '0 clamp(21px,4cqi,55px)' }}>
        <Note>
          Written by {BUSINESS.identity}. Last checked {g.updated}. This page is about buying and preparing kava. It
          doesn’t give medical advice.
        </Note>
        <CtaRow>
          {g.audience !== 'home' && (
            <Cta href="/wholesale#inquire" trade>
              Start a wholesale inquiry →
            </Cta>
          )}
          {g.audience !== 'wholesale' && <Cta href="/shop/kava-root-powder">Shop kava, $60 a pound →</Cta>}
        </CtaRow>
      </section>
    </>
  )
}
