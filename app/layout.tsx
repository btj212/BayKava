/**
 * HARNESS ONLY. Do not copy into the real project: it already has a layout.
 * This reproduces the live wrapper, header and footer closely enough to
 * build, render and check the AEO pages in isolation.
 */
import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import { SITE, BUSINESS } from '@/lib/aeo/facts'
import { AhrefsAnalytics } from '@/components/aeo/analytics'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: 'Bay Kava | Kava for Bars & Home',
}

const nav = [
  ['Shop', `${SITE}/shop/kava-root-powder`],
  ['Wholesale', `${SITE}/wholesale`],
  ['Guides', '/guides'],
  ['Our Quality', `${SITE}/our-quality`],
  ['Visit the Bar', `${SITE}/kava-bar-san-bruno`],
  ['Contact', '/contact'],
]

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <AhrefsAnalytics />
      </head>
      <body
        style={
          {
            margin: 0,
            '--font-archivo': 'Archivo, Arial',
            '--font-plex-mono': '"IBM Plex Mono", ui-monospace, monospace',
            '--font-young-serif': '"Young Serif", Georgia',
          } as React.CSSProperties
        }
      >
        <div
          style={{
            minHeight: '100vh',
            background: '#d9c9ab',
            fontFamily: 'var(--font-archivo),system-ui,sans-serif',
            color: '#2a1d14',
          }}
        >
          <div
            style={{
              containerType: 'inline-size',
              margin: '0 auto',
              maxWidth: 1440,
              background: '#efe5d3',
              boxShadow: '0 0 0 1px #c9bfad',
            }}
          >
            <header
              style={{
                background: '#3b2416',
                color: '#f1e6d0',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '8px 21px',
                padding: '13px clamp(21px,4cqi,55px)',
              }}
            >
              <a href="/" style={{ color: '#f1e6d0', textDecoration: 'none', font: '400 22px/1 var(--font-young-serif),Georgia,serif' }}>
                {BUSINESS.name}
              </a>
              <nav aria-label="Main" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 21px' }}>
                {nav.map(([n, h]) => (
                  <a key={n} href={h} style={{ color: '#f1e6d0', textDecoration: 'none', font: '600 15px/1 var(--font-archivo),sans-serif' }}>
                    {n}
                  </a>
                ))}
              </nav>
            </header>
            <div aria-hidden="true" style={{ height: 30, background: '#efe5d3 url(/brand/tapa-band.svg) 0 0/20px 30px round' }} />
            {children}
            <footer style={{ marginTop: 'clamp(55px,7cqi,89px)', background: '#2a1d14', color: '#c9b28c', padding: '21px clamp(21px,4cqi,55px)', font: '500 11.5px/1.5 var(--font-plex-mono),monospace', textTransform: 'uppercase' }}>
              Harness footer · {BUSINESS.street}, {BUSINESS.city} · {BUSINESS.hoursShort}
            </footer>
          </div>
        </div>
      </body>
    </html>
  )
}
