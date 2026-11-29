import type { Metadata } from 'next'
import { BUSINESS, SITE, WHOLESALE } from '@/lib/aeo/facts'
import { barSchema, breadcrumbSchema, graph, organizationSchema } from '@/lib/aeo/schema'
import { A, Cta, CtaRow, FactSheet, Hero, JsonLd, P, Section } from '@/components/aeo/ui'

export const metadata: Metadata = {
  title: 'Contact Bay Kava | Wholesale, Orders and the San Bruno Bar',
  description:
    'How to reach Bay Kava, the shop from Kava Bar San Bruno: wholesale inquiry form, order requests, and the bar at 630 San Mateo Ave, San Bruno, CA 94066.',
  alternates: { canonical: `${SITE}/contact` },
  robots: { index: true, follow: true },
}

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={graph(
          organizationSchema(),
          barSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        )}
      />
      <Hero trail={[{ name: 'Home', href: '/' }, { name: 'Contact' }]} eyebrow="Contact · San Bruno, California" title="Contact Bay Kava">
        <p style={{ margin: 0 }}>
          {BUSINESS.identity}. For wholesale, use the inquiry form and we reply within {WHOLESALE.replyWithin}. For
          anything else, call or come by the bar at {BUSINESS.street}, {BUSINESS.city}, {BUSINESS.region}{' '}
          {BUSINESS.postalCode}. The phone number is on the <A href="/kava-bar-san-bruno">bar page</A>.
        </p>
      </Hero>
      <Section title="How to reach us">
        <FactSheet
          rows={[
            { label: 'Wholesale (10 lbs or more)', value: <A href={WHOLESALE.inquireUrl}>Wholesale inquiry form</A> },
            { label: 'Phone', value: <A href="/kava-bar-san-bruno">On the bar page</A> },
            { label: 'In person', value: `${BUSINESS.barName}, ${BUSINESS.street}, ${BUSINESS.city}, ${BUSINESS.region} ${BUSINESS.postalCode}` },
            { label: 'Hours', value: BUSINESS.hoursText },
            { label: 'Retail orders', value: <A href="/shop/kava-root-powder">Order request from the cart</A> },
            { label: 'Owner', value: BUSINESS.owner },
          ]}
        />
        <CtaRow>
          <Cta href={WHOLESALE.inquireUrl} trade>
            Start a wholesale inquiry →
          </Cta>
          <Cta href={BUSINESS.mapsUrl}>Get directions →</Cta>
        </CtaRow>
      </Section>
      <Section title="Two names, one team">
        <P>
          Kava Bar is the bar. Bay Kava is the name for the same team’s shop and wholesale supply. If you have seen
          “Kava Bar, San Bruno” on a map or in a directory such as{' '}
          <A href={BUSINESS.kavafamListing}>KavaFam</A>, that is us.
        </P>
      </Section>
    </>
  )
}
