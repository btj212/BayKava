import type { CSSProperties, ReactNode } from 'react'

/**
 * Server components that reproduce the live site's inline-style system
 * exactly (values copied from the rendered HTML of /how-to-make-kava and
 * /wholesale). No client JavaScript, so every fact is in the HTML.
 * If the real repo already exports equivalents, swap these imports for those.
 */

const INK = '#2a1d14'
const BODY = '#55402f'
const MUTED = '#6a523d'
const RULE = '#d6c4a4'
const SERIF = 'var(--font-young-serif),Georgia,serif'
const MONO = 'var(--font-plex-mono),monospace'
const SANS = 'var(--font-archivo),sans-serif'
const PAD_X = 'clamp(21px,4cqi,55px)'
const TERRACOTTA = 'oklch(0.52 0.110 38)'
const TEAL = 'oklch(0.52 0.066 228)'

const mono: CSSProperties = {
  font: `500 12px/1.4 ${MONO}`,
  letterSpacing: '.06em',
  textTransform: 'uppercase',
  color: MUTED,
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}

export function Hero({
  trail,
  eyebrow,
  title,
  children,
}: {
  trail: { name: string; href?: string }[]
  eyebrow: string
  title: string
  children: ReactNode
}) {
  return (
    <section style={{ borderBottom: `2px solid ${INK}` }}>
      <div style={{ padding: `clamp(21px,3cqi,34px) ${PAD_X} clamp(34px,5cqi,68px)` }}>
        <nav
          aria-label="Breadcrumb"
          style={{ ...mono, display: 'flex', flexWrap: 'wrap', gap: 8, lineHeight: 1 }}
        >
          {trail.map((t, i) => (
            <span key={t.name} style={{ display: 'contents' }}>
              {i > 0 && <span aria-hidden="true">/</span>}
              {t.href ? (
                <a style={{ color: MUTED }} href={t.href}>
                  {t.name}
                </a>
              ) : (
                <span aria-current="page">{t.name}</span>
              )}
            </span>
          ))}
        </nav>
        <p style={{ ...mono, margin: 'clamp(34px,4cqi,55px) 0 13px' }}>■ {eyebrow}</p>
        <h1
          style={{
            margin: 0,
            font: `400 clamp(36px,5.2cqi,72px)/1.04 ${SERIF}`,
            letterSpacing: '-.01em',
            maxWidth: '18em',
            textWrap: 'balance',
          }}
        >
          {title}
        </h1>
        <div
          style={{
            fontSize: 'clamp(17px,1.6cqi,20px)',
            lineHeight: 1.6,
            color: BODY,
            textWrap: 'pretty',
            margin: '21px 0 0',
            maxWidth: '38em',
          }}
        >
          {children}
        </div>
      </div>
    </section>
  )
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section style={{ padding: `clamp(55px,7cqi,89px) ${PAD_X} 0` }}>
      <div
        style={{
          paddingTop: 21,
          marginBottom: 21,
          background: 'url(/brand/tapa-teeth.svg) 0 0/12px 6px round no-repeat',
        }}
      >
        <h2
          style={{
            margin: 0,
            font: `400 clamp(28px,3.6cqi,48px)/1.02 ${SERIF}`,
            letterSpacing: '-.01em',
          }}
        >
          {title}
        </h2>
      </div>
      {children}
    </section>
  )
}

export function P({ children }: { children: ReactNode }) {
  return (
    <p
      style={{
        fontSize: 16,
        lineHeight: 1.6,
        color: BODY,
        textWrap: 'pretty',
        margin: '0 0 13px',
        maxWidth: '40em',
      }}
    >
      {children}
    </p>
  )
}

export function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul
      style={{
        margin: 0,
        padding: 0,
        listStyle: 'none',
        borderTop: `2px solid ${INK}`,
        maxWidth: '40em',
      }}
    >
      {items.map((it, i) => (
        <li
          key={i}
          style={{
            padding: '13px 0',
            borderBottom: `1px solid ${RULE}`,
            fontSize: 16,
            lineHeight: 1.5,
            color: BODY,
          }}
        >
          {it}
        </li>
      ))}
    </ul>
  )
}

/** Label / value fact sheet, same pattern as "Terms at a glance". */
export function FactSheet({ rows }: { rows: { label: string; value: ReactNode }[] }) {
  return (
    <dl style={{ margin: 0, borderTop: `2px solid ${INK}`, maxWidth: '40em' }}>
      {rows.map((r) => (
        <div
          key={r.label}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '5px 21px',
            padding: '13px 0',
            borderBottom: `1px solid ${RULE}`,
          }}
        >
          <dt style={{ ...mono }}>{r.label}</dt>
          <dd style={{ margin: 0, font: `600 16px/1.4 ${SANS}`, textAlign: 'right' }}>{r.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div style={{ overflowX: 'auto', border: `1px solid ${INK}`, marginBottom: 21 }}>
      <table style={{ width: '100%', minWidth: 560, borderCollapse: 'collapse', fontSize: 15 }}>
        <thead>
          <tr>
            {head.map((h) => (
              <th
                key={h}
                scope="col"
                style={{
                  ...mono,
                  textAlign: 'left',
                  padding: '13px',
                  background: INK,
                  color: '#efe5d3',
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) =>
                j === 0 ? (
                  <th
                    key={j}
                    scope="row"
                    style={{
                      textAlign: 'left',
                      verticalAlign: 'top',
                      padding: 13,
                      borderTop: `1px solid ${RULE}`,
                      font: `600 15px/1.4 ${SANS}`,
                    }}
                  >
                    {c}
                  </th>
                ) : (
                  <td
                    key={j}
                    style={{
                      verticalAlign: 'top',
                      padding: 13,
                      borderTop: `1px solid ${RULE}`,
                      borderLeft: `1px solid ${RULE}`,
                      lineHeight: 1.5,
                      color: BODY,
                    }}
                  >
                    {c}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function QA({ items }: { items: { q: string; a: ReactNode }[] }) {
  return (
    <dl style={{ margin: 0, maxWidth: '40em', borderTop: `2px solid ${INK}` }}>
      {items.map((it) => (
        <div key={it.q} style={{ padding: '13px 0', borderBottom: `1px solid ${RULE}` }}>
          <dt style={{ font: `600 16px/1.4 ${SANS}` }}>{it.q}</dt>
          <dd
            style={{ fontSize: 16, lineHeight: 1.6, color: BODY, textWrap: 'pretty', margin: '5px 0 0' }}
          >
            {it.a}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export function Sources({ items }: { items: { label: string; url: string }[] }) {
  return (
    <ol style={{ margin: 0, paddingLeft: 21, maxWidth: '44em', fontSize: 14.5, lineHeight: 1.6, color: BODY }}>
      {items.map((s) => (
        <li key={s.url} style={{ padding: '3px 0' }}>
          <A href={s.url}>{s.label}</A>
        </li>
      ))}
    </ol>
  )
}

export function A({ href, children }: { href: string; children: ReactNode }) {
  const ext = href.startsWith('http')
  return (
    <a
      href={href}
      style={{ color: INK, textDecorationThickness: 1, textUnderlineOffset: 3 }}
      {...(ext ? { rel: 'noopener' } : {})}
    >
      {children}
    </a>
  )
}

export function Note({ children }: { children: ReactNode }) {
  return (
    <p style={{ margin: '34px 0 0', font: `500 12px/1.5 ${MONO}`, color: MUTED, textTransform: 'uppercase', maxWidth: '60em' }}>
      {children}
    </p>
  )
}

export function Cta({ href, children, trade }: { href: string; children: ReactNode; trade?: boolean }) {
  return (
    <a
      href={href}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 21,
        minHeight: 55,
        padding: '0 21px',
        background: trade ? TEAL : TERRACOTTA,
        color: '#ffffff',
        font: `700 15px/1 ${SANS}`,
        textTransform: 'uppercase',
        textDecoration: 'none',
      }}
    >
      {children}
    </a>
  )
}

export function CtaRow({ children }: { children: ReactNode }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 13, marginTop: 21 }}>{children}</div>
}
