// Tiny, safe Markdown renderer for notes (no HTML injection).
// Supports: # / ## / ### headings, - lists, 1. lists, - [ ] checkboxes, > quotes, **bold**, *italic*, `code`, ==highlight==.
import type { ReactNode } from 'react'

function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|==[^=]+==)/g).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) return <strong key={i}>{part.slice(2, -2)}</strong>
    if (part.startsWith('==') && part.endsWith('==') && part.length > 4)
      return <mark key={i} className="rounded bg-amber-200/70 px-0.5 text-inherit dark:bg-amber-400/30">{part.slice(2, -2)}</mark>
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2)
      return <code key={i} className="rounded bg-fr-soft px-1 py-0.5 text-[0.9em]">{part.slice(1, -1)}</code>
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>
    return part
  })
}

export default function Markdown({ text }: { text: string }) {
  const lines = text.split('\n')
  const out: ReactNode[] = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    const h = /^(#{1,3})\s+(.*)$/.exec(line)
    if (h) {
      const cls = h[1].length === 1 ? 'text-xl' : h[1].length === 2 ? 'text-lg' : 'text-base'
      out.push(<div key={i} role="heading" aria-level={h[1].length + 2} className={`mt-3 font-display font-semibold text-fr-link first:mt-0 ${cls}`}>{inline(h[2])}</div>)
      i++
      continue
    }
    if (/^\s*[-*]\s+/.test(line)) {
      const items: ReactNode[] = []
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        const content = lines[i].replace(/^\s*[-*]\s+/, '')
        const cb = /^\[( |x)\]\s*(.*)$/i.exec(content)
        items.push(
          cb ? (
            <li key={i} className="flex list-none items-start gap-2 -ml-5">
              <span aria-hidden="true">{cb[1].trim() ? '☑' : '☐'}</span>
              <span className={cb[1].trim() ? 'text-fr-mute line-through' : ''}>{inline(cb[2])}</span>
            </li>
          ) : (
            <li key={i}>{inline(content)}</li>
          ),
        )
        i++
      }
      out.push(<ul key={`ul${i}`} className="my-1 list-disc space-y-0.5 pl-5">{items}</ul>)
      continue
    }
    if (/^\s*\d+[.)]\s+/.test(line)) {
      const items: ReactNode[] = []
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) {
        items.push(<li key={i}>{inline(lines[i].replace(/^\s*\d+[.)]\s+/, ''))}</li>)
        i++
      }
      out.push(<ol key={`ol${i}`} className="my-1 list-decimal space-y-0.5 pl-5">{items}</ol>)
      continue
    }
    if (line.startsWith('>')) {
      const quote: string[] = []
      while (i < lines.length && lines[i].startsWith('>')) quote.push(lines[i++].replace(/^>\s?/, ''))
      out.push(
        <blockquote key={`q${i}`} className="my-2 rounded-r-lg border-l-4 border-fr-red bg-fr-soft/60 px-3 py-1.5">
          {quote.map((q, j) => <div key={j}>{inline(q)}</div>)}
        </blockquote>,
      )
      continue
    }
    if (line.trim() === '') {
      out.push(<div key={i} className="h-2" />)
      i++
      continue
    }
    out.push(<p key={i}>{inline(line)}</p>)
    i++
  }
  return <div className="space-y-0.5 break-words font-np leading-relaxed">{out}</div>
}
