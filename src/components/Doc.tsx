// Docs-page building blocks (W3Schools-style): one topic per page, short text, grey Example boxes,
// coloured Note boxes, "Try it Yourself »" buttons and ❮ Previous / Next ❯ navigation.
import { useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { neighboursOf } from '../data/sections'
import { useStore } from '../lib/store'
import { speak } from '../lib/speech'
import { npOf } from '../data/np'
import { Bi, T, type Key } from '../lib/i18n'
import Icon from './Icon'
import { SoundText } from './Sound'

export interface Text {
  en: string
  np: string
}

/** English text with Nepali under it (or one language, following the interface setting). */
export function BT({ t, className = '' }: { t: Text; className?: string }) {
  const { prefs } = useStore()
  if (prefs.uiLang === 'en') return <span className={className}>{t.en}</span>
  if (prefs.uiLang === 'np') return <span className={`font-np ${className}`}>{t.np}</span>
  return (
    <span className={className}>
      {t.en}
      <span className="mt-0.5 block font-np text-[0.92em] text-fr-mute">{t.np}</span>
    </span>
  )
}

/** Lesson text written in English: shows its Nepali translation (from data/np.ts) when one exists.
 *  `inline` keeps both languages on one line (for buttons and short labels). */
export function LT({ en, np, inline = false, className = '' }: { en: string; np?: string; inline?: boolean; className?: string }) {
  const { prefs } = useStore()
  const n = np ?? npOf(en)
  if (!n || prefs.uiLang === 'en') return <span className={className}>{en}</span>
  if (prefs.uiLang === 'np') return <span className={`font-np ${className}`}>{n}</span>
  if (inline) return <span className={className}>{en} <span className="font-np text-[0.85em] font-normal text-fr-mute">· {n}</span></span>
  return <BT t={{ en, np: n }} className={className} />
}

export function DocPage({ children }: { children: ReactNode }) {
  return <main className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-8 sm:py-8">{children}</main>
}

/** ❮ Previous  ·  Next ❯ following the sidebar order. */
export function PrevNext() {
  const { pathname, search } = useLocation()
  const { prev, next } = neighboursOf(pathname, search)
  return (
    <div className="prev-next mb-5 mt-10 flex items-center justify-between gap-2 print:hidden">
      {prev ? (
        <Link to={prev.path} title={prev.en} className="btn bg-bar text-white hover:opacity-90">❮ <T k="previous" /></Link>
      ) : <span />}
      {next && (
        <Link to={next.path} title={next.en} className="btn btn-primary">
          <T k="next" /> ❯
        </Link>
      )}
    </div>
  )
}

export function DocTitle({ title, lead, fr, eyebrow }: { title: Text; lead?: Text; fr?: string; eyebrow?: ReactNode }) {
  const { prefs } = useStore()
  return (
    <header className="mb-2">
      {eyebrow && <div className="eyebrow mb-1">{eyebrow}</div>}
      <h1 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
        <Bi en={title.en} np={title.np} />
      </h1>
      {prefs.uiLang === 'both' && title.np !== title.en && <div className="mt-1 font-np text-lg text-fr-mute">{title.np}</div>}
      {fr && <FrTag text={fr} className="mt-3" />}
      {lead && <p className="mt-4 text-[17px] leading-7"><BT t={lead} /></p>}
    </header>
  )
}

export function H2({ t, id }: { t: Text; id?: string }) {
  return (
    <h2 id={id} className="mb-3 mt-10 scroll-mt-28 font-display text-2xl font-bold"><Bi en={t.en} np={t.np} /></h2>
  )
}

/** A table cell that shows its column name when the table is stacked on a phone (see .stack-phone in index.css). */
export function Cell({ label, children }: { label?: ReactNode; children: ReactNode }) {
  return <>{label && <span className="cell-label">{label}</span>}<span className="min-w-0">{children}</span></>
}

/** Extra material, folded away until the learner wants it. */
export function More({ t, children, open = false }: { t: Text; children: ReactNode; open?: boolean }) {
  const [seen, setSeen] = useState(open)
  return (
    <details open={open} onToggle={(e) => e.currentTarget.open && setSeen(true)} data-more className="fold my-5 rounded-xl border border-fr-line">
      <summary className="flex min-h-12 items-center gap-3 px-4 py-3 font-semibold hover:text-fr-link"><span className="flex-1"><Bi en={t.en} np={t.np} /></span><span className="fold-arrow text-fr-mute" aria-hidden="true">❯</span></summary>
      {seen && <div className="px-4 pb-4">{children}</div>}
    </details>
  )
}

/** Tabs that show one thing at a time. */
export function Tabs<K extends string>({ tabs, on, pick, label }: { tabs: readonly { id: K; icon: string; en: string; np: string }[]; on: K; pick: (id: K) => void; label: string }) {
  return (
    <div role="tablist" aria-label={label} className="my-5 flex gap-1 overflow-x-auto rounded-xl bg-fr-soft p-1 print:hidden">
      {tabs.map((x) => <button key={x.id} role="tab" data-tab={x.id} aria-selected={x.id === on} onClick={() => pick(x.id)} className={`min-h-11 flex-1 rounded-lg px-1 py-1 text-sm font-semibold sm:px-3 sm:text-[15px] ${x.id === on ? 'bg-surface text-fr-link shadow-sm' : 'text-fr-mute hover:text-fr-link'}`}><span className="block sm:inline" aria-hidden="true">{x.icon}</span> <Bi en={x.en} np={x.np} /></button>)}
    </div>
  )
}

export function P({ t }: { t: Text }) {
  return <p className="my-3 text-[16px] leading-7"><BT t={t} /></p>
}

export function UL({ items }: { items: Text[] }) {
  return (
    <ul className="my-3 list-disc space-y-2 pl-6 text-[16px] leading-7 marker:text-fr-blue">
      {items.map((x) => <li key={x.en}><BT t={x} /></li>)}
    </ul>
  )
}

/** French text marked as French, with audio. */
export function FrTag({ text, className = '' }: { text: string; className?: string }) {
  const { prefs } = useStore()
  return (
    <button onClick={() => speak(text, prefs.slow)} className={`inline-flex max-w-full items-center gap-1.5 rounded-md bg-fr-soft px-2 py-1 text-left text-sm ${className}`}>
      <span className="rounded bg-surface px-1 text-xs font-bold text-fr-mute">FR</span>
      <span className="min-w-0 break-words font-medium">{text} <SoundText fr={text} className="block" /></span>
      <Icon name="sound" className="size-4 shrink-0 text-fr-link" />
    </button>
  )
}

const TONES = {
  note: { k: 'noteLabel', cls: 'border-fr-blue bg-fr-blue/5', icon: 'ℹ️' },
  tip: { k: 'tipLabel', cls: 'border-amber-400 bg-amber-50 dark:bg-amber-400/10', icon: '💡' },
  warn: { k: 'warnLabel', cls: 'border-fr-red bg-fr-red/5', icon: '⚠️' },
  done: { k: 'chapterDone', cls: 'border-green-600 bg-green-600/5', icon: '✅' },
} as const

export function Note({ tone = 'note', children, label }: { tone?: keyof typeof TONES; children: ReactNode; label?: ReactNode }) {
  const t = TONES[tone]
  return (
    <div className={`my-4 border-l-4 px-4 py-3 text-[15px] leading-7 ${t.cls}`}>
      <div className="mb-0.5 font-bold">{t.icon} {label ?? <T k={t.k as Key} />}</div>
      {children}
    </div>
  )
}

/** Grey "Example" box. */
export function Example({ children, title }: { children: ReactNode; title?: ReactNode }) {
  return (
    <div className="my-4 rounded-lg bg-fr-soft p-4 sm:p-5">
      <div className="mb-2 font-display text-lg font-bold">{title ?? <T k="example" />}</div>
      {children}
    </div>
  )
}

/** One example sentence: French (tap to hear) + English + Nepali. */
export function ExLine({ fr, t }: { fr: string; t: Text }) {
  const { prefs } = useStore()
  return (
    <div className="flex items-start gap-3 border-b border-fr-line py-2 last:border-0">
      <button onClick={() => speak(fr, prefs.slow)} className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-surface text-fr-link" aria-label={`Listen: ${fr}`}>
        <Icon name="sound" className="size-4" />
      </button>
      <div className="min-w-0">
        <div lang="fr" className="font-semibold text-fr-link">{fr}</div>
        <SoundText fr={fr} className="block text-sm" />
        {t.en && <div className="text-sm"><BT t={t} /></div>}
      </div>
    </div>
  )
}

export function TryIt({ to, onClick, label }: { to?: string; onClick?: () => void; label?: ReactNode }) {
  const cls = 'btn btn-primary my-2'
  const body = label ?? <T k="tryIt" />
  return to ? <Link to={to} className={cls}>{body}</Link> : <button onClick={onClick} className={cls}>{body}</button>
}

/** How to read the Nepali-letter pronunciation (🗣). */
export function DevGuide() {
  const rows: [string, Text][] = [
    ['◌ँ', { en: 'Nasal sound: let the air go through your nose. Four mouths: bon → बोँ (ohn), blanc → ब्लाँ (ahn), vingt → भेँ (an), un → अँ (uhn)', np: 'नाकबाट निस्कने आवाज। चार मुख: bon → बोँ (ohn), blanc → ब्लाँ (ahn), vingt → भेँ (an), un → अँ (uhn)' }],
    ['यु', { en: 'French u: round your lips as for "ऊ" and say "ई". tu → त्यु', np: 'फ्रेन्च u: "ऊ" जस्तै ओठ गोलो पारेर "ई" भन्नुहोस्। tu → त्यु' }],
    ['उ', { en: 'French eu / e: a short, relaxed "उ". deux → दु, le → लु', np: 'फ्रेन्च eu / e: छोटो, हल्का "उ"। deux → दु, le → लु' }],
    ['र', { en: 'French r is made in the throat, like a soft ग़.', np: 'फ्रेन्च r घाँटीबाट निस्कन्छ, नरम ग़ जस्तै।' }],
    ['भ', { en: 'French v: top teeth on the lower lip (like English v).', np: 'फ्रेन्च v: माथिको दाँत तलको ओठमा (अंग्रेजी v जस्तै)।' }],
    ['ज', { en: 'Used for both z and the soft j / g (as in "measure").', np: 'z र नरम j / g (जस्तै "measure") दुवैका लागि।' }],
  ]
  return (
    <Note label={<Bi en="🗣 How to read the Nepali pronunciation" np="🗣 नेपाली उच्चारण कसरी पढ्ने" />}>
      <ul className="my-1 space-y-1">
        {rows.map(([sym, t]) => (
          <li key={sym} className="flex gap-3">
            <span className="w-8 shrink-0 text-center font-np text-lg font-bold text-fr-link">{sym}</span>
            <BT t={t} />
          </li>
        ))}
      </ul>
      <p className="mt-2 text-sm text-fr-mute"><BT t={{ en: 'Nepali letters are a close guide, not perfect: French has a few sounds Nepali does not. Always press 🔊 and copy the audio.', np: 'नेपाली अक्षर नजिकको मार्गदर्शन मात्र हो: फ्रेन्चका केही आवाज नेपालीमा छैनन्। सधैं 🔊 थिचेर आवाजको नक्कल गर्नुहोस्।' }} /></p>
    </Note>
  )
}
