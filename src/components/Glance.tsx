// "At a glance": the graphic at the top of every section. Four colours, always in the same order: combination, example, trick, mistake.
// On a phone it shows one panel at a time.
import { useState, type ReactNode } from 'react'
import type { GlanceData } from '../data/glance'
import type { Row, Text } from '../data/levels/types'
import type { Lesson } from '../types'
import { Bi } from '../lib/i18n'
import { lessonGoals } from '../lib/titles'
import { npOf } from '../data/np'
import { BT } from './Doc'
import { Formula, ROLE } from './LevelPics'
import { Fr } from './Sound'
import { FormulaBlocks, formulaLines } from './Visual'

const LOOK = {
  combo: { icon: '🧩', en: 'Combination', np: 'जोडी', bar: 'bg-sky-700', edge: 'border-sky-600' },
  ex: { icon: '💬', en: 'Example', np: 'उदाहरण', bar: 'bg-green-700', edge: 'border-green-600' },
  trick: { icon: '💡', en: 'Trick', np: 'जुक्ति', bar: 'bg-amber-700', edge: 'border-amber-600' },
  wrong: { icon: '⚠️', en: 'Mistake', np: 'गल्ती', bar: 'bg-rose-700', edge: 'border-rose-600' },
}
type PanelId = keyof typeof LOOK

export default function Glance({ combo, ex, trick, wrong, point, first }: {
  combo: ReactNode
  ex: Row
  trick: Text
  wrong?: { no: string; yes: string; why: Text }
  /** Shown instead of a mistake */
  point?: Text
  /** Another name for the first panel */
  first?: Text & { icon: string }
}) {
  const [on, setOn] = useState<PanelId>('combo')
  const look = (id: PanelId) => (id === 'combo' && first ? { ...LOOK.combo, ...first } : id === 'wrong' && !wrong ? { ...LOOK.wrong, icon: '🔑', en: 'Remember', np: 'सम्झनुहोस्' } : LOOK[id])
  const body: Record<PanelId, ReactNode> = {
    combo,
    ex: <><Fr fr={ex[0]} className="font-display text-2xl font-bold" /><p className="mt-1">{ex[1]} · <span className="font-np">{ex[2]}</span></p></>,
    trick: <p className="text-[17px] leading-7"><BT t={trick} /></p>,
    wrong: wrong ? (
      <>
        <p data-nopop className="text-lg font-semibold text-fr-red">❌ <span className="line-through decoration-2">{wrong.no}</span></p>
        <div className="my-1 flex gap-1 text-lg font-semibold text-green-700 dark:text-green-400">✅ <Fr fr={wrong.yes} /></div>
        <p className="text-[15px]"><BT t={wrong.why} /></p>
      </>
    ) : point && <p className="text-[17px] leading-7"><BT t={point} /></p>,
  }
  const ids = (Object.keys(LOOK) as PanelId[]).filter((id) => body[id])
  return (
    <section data-glance aria-label="At a glance" className="my-5">
      <h2 className="mb-3 font-display text-xl font-bold">🗺️ <Bi en="At a glance" np="एकै नजरमा" /></h2>
      <div className="relative mb-3 flex justify-between before:absolute before:inset-x-8 before:top-6 before:border-t-4 before:border-dashed before:border-fr-line sm:hidden" role="group" aria-label="Parts">
        {ids.map((id) => { const l = look(id); return (
          <button key={id} data-glancego={id} aria-pressed={on === id} onClick={() => setOn(id)} className="relative flex w-20 flex-col items-center gap-1 text-xs font-semibold">
            <span className={`grid size-12 place-items-center rounded-full border-4 text-xl ${l.edge} ${on === id ? `${l.bar} scale-110` : 'bg-surface'}`} aria-hidden="true">{l.icon}</span>
            <Bi en={l.en} np={l.np} />
          </button>
        ) })}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {ids.map((id, i) => { const l = look(id); return (
          <div key={`${id}${on === id}`} data-glancepanel={id} style={{ animationDelay: `${i * 0.12}s` }} className={`animate-drop min-w-0 overflow-hidden rounded-2xl border-2 bg-surface ${l.edge} ${on === id ? '' : 'max-sm:hidden'}`}>
            <h3 className={`px-4 py-2 font-bold text-white ${l.bar}`}><span aria-hidden="true">{l.icon}</span> <Bi en={l.en} np={l.np} /></h3>
            <div className="p-4 [&_[data-formula]]:my-0 [&_[data-formula]]:border-0 [&_[data-formula]]:p-0">{body[id]}</div>
          </div>
        ) })}
      </div>
    </section>
  )
}
export const GlanceOf = ({ g }: { g: GlanceData }) => <Glance combo={<Formula lines={g.formula} />} ex={g.ex} trick={g.trick} wrong={g.wrong} />

/** For the extra lessons: built from what the lesson already has */
export function LessonGlance({ lesson }: { lesson: Lesson }) {
  let formula: string[] | undefined, ex: Row | undefined, trick: Text | undefined, point: Text | undefined
  for (const s of lesson.sections) {
    if (s.kind === 'table') formula ??= s.formula
    if (s.kind === 'dialogue') { const l = s.lines.find((x) => x.me) ?? s.lines[0]; ex = [l.fr, l.en, l.np] }
    if (s.kind === 'tips') { const x = s.items[0]; trick ??= { en: x.text, np: x.np ?? npOf(x.text) ?? x.text } }
    if (s.kind === 'summary') point ??= { en: s.points[0], np: s.pointsNp?.[0] ?? npOf(s.points[0]) ?? s.points[0] }
  }
  for (const s of lesson.sections) if (s.kind === 'cards' || s.kind === 'table') { const x = s.items[0]; ex ??= [x.fr, x.en, x.np]; const m = s.items.find((y) => y.memo); if (m) trick ??= { en: m.memo!, np: m.memoNp ?? m.memo! } }
  // Lessons without a tips block: the simple explanation, a note from the comparison, or the second key point
  for (const s of lesson.sections) {
    if (s.simple) trick ??= { en: s.simple.en, np: s.simple.np }
    if (s.kind === 'compare') { const r = s.rows.find((x) => x.note && x.noteNp) ?? s.rows[0]; ex ??= [r.fr, r.en, r.np]; if (r.note && r.noteNp) trick ??= { en: r.note, np: r.noteNp } }
  }
  for (const s of lesson.sections) if (s.kind === 'summary' && s.pointsNp?.[1]) trick ??= { en: s.points[1], np: s.pointsNp[1] }
  const goals = <ul className="list-disc space-y-1 pl-5">{lessonGoals(lesson).map((x) => <li key={x.en}><BT t={x} /></li>)}</ul>
  if (!ex || !trick) return <div className="my-5 rounded-2xl border-2 border-sky-600 p-4">{goals}</div>
  return <Glance first={{ icon: '🎯', en: 'You will learn', np: 'के सिकिन्छ' }} combo={<>{goals}{formula && <div className="mt-3"><FormulaBlocks formula={formulaLines(formula).slice(0, 2)} /></div>}</>} ex={ex} trick={trick} point={point} />
}

/** One small line of coloured blocks, for a card that is itself a link */
export function MiniFormula({ line }: { line: string }) {
  return (
    <span data-miniformula aria-hidden="true" className="mt-2 flex flex-wrap items-center gap-1 text-sm">
      {line.split(/\s([+=→])\s/).map((p, i) => {
        if (i % 2) return <span key={i} className="font-bold text-fr-mute">{p}</span>
        const m = p.match(/^(.*)#([svnaxo])$/)
        return <span key={i} className={`rounded-md border-2 px-1.5 font-semibold ${ROLE[m?.[2] ?? 'o'].cls}`}>{m ? m[1] : p}</span>
      })}
    </span>
  )
}
