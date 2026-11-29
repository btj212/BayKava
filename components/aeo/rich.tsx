import type { ReactNode } from 'react'
import type { Block } from '@/lib/aeo/types'
import { A, Bullets, FactSheet, P, Table } from './ui'

/** Turns "text [label](url) text" into text and links. Nothing else is parsed. */
export function rich(s: string): ReactNode[] {
  const out: ReactNode[] = []
  const re = /\[([^\]]+)\]\(([^)]+)\)/g
  let last = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index))
    out.push(
      <A key={m.index} href={m[2]}>
        {m[1]}
      </A>,
    )
    last = m.index + m[0].length
  }
  if (last < s.length) out.push(s.slice(last))
  return out
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        if ('p' in b) return <P key={i}>{rich(b.p)}</P>
        if ('bullets' in b) return <Bullets key={i} items={b.bullets.map((x) => rich(x))} />
        if ('facts' in b)
          return <FactSheet key={i} rows={b.facts.map((f) => ({ label: f.label, value: rich(f.value) }))} />
        return <Table key={i} head={b.table.head} rows={b.table.rows.map((r) => r.map((c) => rich(c)))} />
      })}
    </>
  )
}
