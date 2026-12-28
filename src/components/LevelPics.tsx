// Memory pictures and colour blocks for the level-wise section.
import type { ReactNode } from 'react'
import type { Pic } from '../data/levels/types'
import { useStore } from '../lib/store'
import { isFrench } from '../lib/french'
import { speak } from '../lib/speech'
import { Bi } from '../lib/i18n'
import { BT } from './Doc'
import { BridgeRow } from './LinkGuide'
import { PICTURE_LINKS } from '../data/links'
import { SoundText, spoken } from './Sound'

export const ROLE: Record<string, { cls: string; en: string; np: string }> = {
  s: { cls: 'border-sky-500 bg-sky-500/10', en: 'who', np: 'को' },
  v: { cls: 'border-red-500 bg-red-500/10', en: 'verb', np: 'क्रिया' },
  n: { cls: 'border-violet-500 bg-violet-500/10', en: 'noun', np: 'नाम' },
  a: { cls: 'border-emerald-600 bg-emerald-600/10', en: 'describes / result', np: 'वर्णन / नतिजा' },
  x: { cls: 'border-amber-500 bg-amber-500/10', en: 'small word', np: 'सानो शब्द' },
  o: { cls: 'border-fr-line bg-fr-soft', en: 'the rest', np: 'बाँकी' },
}

/** A block with a real French word can be heard; endings and labels stay plain. */
function Tile({ text, className }: { text: string; className: string }) {
  const { prefs } = useStore()
  if (!isFrench(text)) return <span className={className}>{text}</span>
  return (
    <button type="button" data-fr onClick={() => speak(spoken(text), prefs.slow)} aria-label={`Listen: ${text}`} className={`${className} text-left hover:brightness-95`}>
      <span lang="fr">{text}</span>
      <SoundText fr={text} className="block font-sans text-sm opacity-90" />
    </button>
  )
}

/** "je#s + suis#v" → coloured blocks. */
export function Formula({ lines }: { lines: string[] }) {
  const used = new Set<string>()
  const parsed = lines.map((l) =>
    l.split(/\s([+=→])\s/).map((part, i) => {
      if (i % 2) return { op: part }
      const m = part.match(/^(.*)#([svnaxo])$/)
      if (m) used.add(m[2])
      return { text: m ? m[1] : part, role: m?.[2] ?? 'o' }
    }),
  )
  return (
    <div className="my-4 rounded-xl border border-fr-line p-4" data-formula>
      <div className="space-y-3">
        {parsed.map((l, i) => (
          <div key={i} className="flex flex-wrap items-center gap-2">
            {l.map((p, j) =>
              'op' in p ? (
                <span key={j} className="font-display text-xl font-bold text-fr-mute">{p.op}</span>
              ) : (
                <Tile key={j} text={p.text} className={`rounded-lg border-2 px-3 py-1.5 font-display text-lg font-semibold ${ROLE[p.role].cls}`} />
              ),
            )}
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-fr-mute">
        {Object.entries(ROLE).filter(([k]) => used.has(k)).map(([k, r]) => (
          <span key={k} className="inline-flex items-center gap-1.5">
            <span className={`size-3 rounded border-2 ${r.cls}`} /> <Bi en={r.en} np={r.np} />
          </span>
        ))}
      </div>
    </div>
  )
}

function Say({ fr, className = '', children }: { fr: string; className?: string; children?: ReactNode }) {
  const { prefs } = useStore()
  return (
    <button lang="fr" onClick={() => speak(fr.replace(/\(.*?\)|[↗🔇]/gu, ''), prefs.slow)} className={`hover:underline ${className}`}>
      {children ?? fr}
      <SoundText fr={fr.replace(/^-\S+:\s*/, '')} className="block font-sans text-sm no-underline" />
    </button>
  )
}

const PEOPLE = ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles']

function Boot({ forms, boot }: { forms: string[]; boot?: boolean }) {
  // Left column: je, tu, il. Right column: nous, vous, ils. The boot covers all but nous and vous.
  const cell = (i: number) => {
    const inside = i < 3 || i === 5
    const subject = PEOPLE[i].split(' / ')[0]
    const elide = subject === 'je' && /^[aeiouhéèê]/i.test(forms[i])
    return (
      <div key={i} className={`border-2 p-3 ${boot && inside ? 'border-amber-500 bg-amber-400/20' : 'border-fr-line bg-surface'}`}>
        <div className="text-xs text-fr-mute">{elide ? "j'" : PEOPLE[i]}</div>
        <Say fr={elide ? `j'${forms[i]}` : `${subject} ${forms[i]}`} className="font-display text-xl font-bold">{forms[i]}</Say>
      </div>
    )
  }
  return (
    <div className="mx-auto grid max-w-md grid-cols-2 gap-1">
      {[0, 3, 1, 4, 2, 5].map(cell)}
      {boot && <div className="col-span-2 mt-1 text-center text-sm text-fr-mute">🥾 <Bi en="Gold = inside the boot" np="सुनौलो = बुटभित्र" /></div>}
    </div>
  )
}

function Clock({ h, m }: { h: number; m: number }) {
  const hand = (deg: number, len: number) => {
    const a = ((deg - 90) * Math.PI) / 180
    return { x2: 50 + len * Math.cos(a), y2: 50 + len * Math.sin(a) }
  }
  return (
    <svg viewBox="0 0 100 100" className="mx-auto size-24" role="img" aria-label={`${h}:${String(m).padStart(2, '0')}`}>
      <path d="M50 4 A46 46 0 0 1 50 96 Z" className="fill-emerald-500/20" />
      <path d="M50 4 A46 46 0 0 0 50 96 Z" className="fill-amber-500/20" />
      <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="3" />
      {[...Array(12)].map((_, i) => {
        const p = hand(i * 30, 37)
        return <text key={i} x={p.x2} y={p.y2 + 3.5} textAnchor="middle" fontSize="10" fill="currentColor">{i || 12}</text>
      })}
      <line x1="50" y1="50" {...hand((h % 12) * 30 + m / 2, 20)} stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <line x1="50" y1="50" {...hand(m * 6, 30)} className="stroke-fr-red" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

/** A red ball and one or two blue boxes: where is the ball? */
const PLACES: { fr: string; en: string; np: string; ball: [number, number]; boxes?: number[]; hidden?: boolean; open?: boolean }[] = [
  { fr: 'dans', en: 'in', np: 'भित्र', ball: [50, 50], open: true },
  { fr: 'sur', en: 'on', np: 'माथि', ball: [50, 22] },
  { fr: 'sous', en: 'under', np: 'मुनि', ball: [50, 78] },
  { fr: 'devant', en: 'in front', np: 'अगाडि', ball: [56, 60] },
  { fr: 'derrière', en: 'behind', np: 'पछाडि', ball: [68, 30], hidden: true },
  { fr: 'à côté de', en: 'next to', np: 'छेउमा', ball: [80, 56] },
  { fr: 'entre', en: 'between', np: 'बीचमा', ball: [50, 56], boxes: [8, 64] },
  { fr: 'loin de', en: 'far from', np: 'टाढा', ball: [92, 56], boxes: [6] },
]

function Places() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {PLACES.map((p) => {
        const ball = <circle cx={p.ball[0]} cy={p.ball[1]} r="8" className="fill-fr-red" />
        return (
          <div key={p.fr} className="rounded-xl border border-fr-line bg-surface p-2 text-center">
            <svg viewBox="0 0 100 92" className="mx-auto h-20" aria-hidden="true">
              {p.hidden && ball}
              {(p.boxes ?? [34]).map((x) => (
                <rect key={x} x={x} y={p.boxes ? 38 : 32} width={p.boxes ? 28 : 34} height={p.boxes ? 28 : 36} rx="3" strokeWidth="3" className={`stroke-fr-blue ${p.open ? 'fill-transparent' : 'fill-sky-200 dark:fill-sky-900'}`} />
              ))}
              {!p.hidden && ball}
            </svg>
            <Say fr={p.fr} className="font-display text-lg font-bold" />
            <div className="text-sm text-fr-mute">{p.en} · <span className="font-np">{p.np}</span></div>
          </div>
        )
      })}
    </div>
  )
}

export default function PicView({ pic }: { pic: Pic }) {
  switch (pic.k) {
    case 'sandwich':
      return (
        <div className="mx-auto max-w-xs text-center font-display text-2xl font-bold">
          <div className="rounded-t-[3rem] bg-amber-300 py-4 text-amber-950">{pic.top}</div>
          <div className="-mx-2 h-3 rounded-full bg-green-500" />
          <div className="bg-red-500 py-4 text-white">{pic.mid}</div>
          <div className="-mx-2 h-3 rounded-full bg-yellow-300" />
          <div className="rounded-b-2xl bg-amber-300 py-3 text-amber-950">{pic.bottom}</div>
        </div>
      )
    case 'gender':
      return (
        <div className="grid grid-cols-2 gap-3">
          {([['m', '🔵', 'Masculine', 'पुलिङ्ग', 'border-sky-500 bg-sky-500/10'], ['f', '🔴', 'Feminine', 'स्त्रीलिङ्ग', 'border-rose-500 bg-rose-500/10']] as const).map(([k, icon, en, np, cls]) => (
            <div key={k} className={`rounded-xl border-2 p-3 ${cls}`}>
              <div className="mb-2 text-sm font-bold">{icon} {en} · <span className="font-np">{np}</span></div>
              {pic[k].map((w) => <div key={w} className="py-1"><Say fr={w.replace(/^-\S+:\s*/, '')} className="text-left font-display text-lg font-semibold">{w}</Say></div>)}
            </div>
          ))}
        </div>
      )
    case 'boot':
      return <Boot forms={pic.forms} boot={pic.boot} />
    case 'machine':
      return (
        <div className="space-y-2">
          {pic.rows.map(([a, b, out]) => (
            <div key={a + b} className="flex flex-wrap items-center gap-2 font-display text-lg font-semibold">
              <Tile text={a} className="rounded-lg border-2 border-sky-500 bg-sky-500/10 px-3 py-1.5" />
              <span>+</span>
              <Tile text={b} className="rounded-lg border-2 border-violet-500 bg-violet-500/10 px-3 py-1.5" />
              <span aria-hidden="true">⚙️ ➜</span>
              <Tile text={out} className="rounded-lg bg-emerald-700 px-3 py-1.5 text-white [&_[data-sound]]:text-white" />
            </div>
          ))}
        </div>
      )
    case 'timeline':
      return (
        <div className="grid grid-cols-3 text-center">
          {([['past', '⏪', 'Yesterday', 'हिजो'], ['now', '📍', 'Now', 'अहिले'], ['future', '⏩', 'Tomorrow', 'भोलि']] as const).map(([k, icon, en, np]) => (
            <div key={k} className="border-t-4 border-fr-blue px-1 pt-3">
              <div className="text-2xl">{icon}</div>
              <Say fr={pic[k]} className="font-display text-base font-bold sm:text-xl" />
              <div className="text-sm text-fr-mute">{en} · <span className="font-np">{np}</span></div>
            </div>
          ))}
        </div>
      )
    case 'scale':
      return (
        <div className="space-y-2">
          {pic.rows.map(([sign, fr, en, np], i) => (
            <div key={fr} className="flex items-center gap-4 rounded-xl border border-fr-line bg-surface p-3">
              <span className="w-8 text-center font-display text-3xl font-bold text-fr-link">{sign}</span>
              <span className="flex h-12 items-end gap-1" aria-hidden="true">
                <span className={`w-5 rounded-t bg-fr-blue ${['h-12', 'h-8', 'h-5'][i]}`} />
                <span className="h-8 w-5 rounded-t bg-fr-mute/50" />
              </span>
              <span><Say fr={fr} className="text-left font-display text-lg font-bold" /><span className="block text-sm text-fr-mute">{en} · <span className="font-np">{np}</span></span></span>
            </div>
          ))}
        </div>
      )
    case 'icons':
      return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {pic.items.map(([e, fr, en, np]) => (
            <div key={fr} className="rounded-xl border border-fr-line bg-surface p-3 text-center">
              <div className="text-4xl" aria-hidden="true">{e}</div>
              <Say fr={fr.replace(/^[BAGS] · /, '')} className="mt-1 font-display text-lg font-bold">{fr}</Say>
              <div className="text-sm text-fr-mute">{en}<span className="block font-np">{np}</span></div>
            </div>
          ))}
        </div>
      )
    case 'clock':
      return (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {pic.times.map(([h, m, fr]) => (
              <div key={fr} className="text-center">
                <Clock h={h} m={m} />
                <Say fr={`il est ${fr}`} className="mt-1 font-semibold">{fr}</Say>
              </div>
            ))}
          </div>
          <div className="mt-3 text-center text-sm">🟢 et (+) · 🟠 moins (−)</div>
        </>
      )
    case 'places':
      return <Places />
    case 'links':
      return <div className="grid gap-3">{PICTURE_LINKS.map((l) => <BridgeRow key={l.a + l.b} link={l} />)}</div>
    case 'tree':
      return (
        <div>
          <div className="mx-auto w-fit rounded-xl bg-bar px-4 py-2 text-center font-semibold text-white">🤔 {pic.q.en} <span className="block font-np text-sm opacity-80">{pic.q.np}</span></div>
          <div className="mx-auto h-5 w-0.5 bg-fr-mute" />
          <div className="grid gap-3 sm:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))]">
            {pic.branches.map((b, i) => (
              <div key={i} className="rounded-xl border border-fr-line border-t-4 border-t-fr-blue bg-surface p-3 text-center">
                <div className="text-sm"><BT t={b.on} /></div>
                <div className="my-1 text-fr-link">↓ <Say fr={b.fr} className="font-display text-2xl font-bold" /></div>
                <Say fr={b.ex} className="text-sm italic" />
              </div>
            ))}
          </div>
        </div>
      )
  }
}
