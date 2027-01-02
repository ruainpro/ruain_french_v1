// Every example of a level topic in one box: the basics, one group per reason (rule in colour), and real life.
// "Hide the French" turns the same box into a speaking exercise: read the meaning, say it, then look.
import { useMemo, useState } from 'react'
import type { Row, Topic, Text } from '../data/levels/types'
import { EXAMPLES } from '../data/levels/more'
import { PLACES, USAGE } from '../data/levels/usage'
import { speak, speakAll } from '../lib/speech'
import { Bi } from '../lib/i18n'
import { BT } from './Doc'
import SayCheck from './SayCheck'
import { SoundText, spoken } from './Sound'
import WritePractice from './WritePractice'
import { sectionOfTopic } from '../data/myLearning'

interface Line { marks: string; row: Row; place?: string }
interface Set { chip: string; icon?: string; label?: Text; why: Text; lines: Line[] }

/** One colour per group, for its chip, its edge and the marked letters */
const COLOURS = [
  { bar: 'bg-sky-700', edge: 'border-sky-600', ink: 'bg-sky-500/20 text-sky-900 dark:text-sky-200' },
  { bar: 'bg-rose-700', edge: 'border-rose-600', ink: 'bg-rose-500/20 text-rose-900 dark:text-rose-200' },
  { bar: 'bg-emerald-700', edge: 'border-emerald-600', ink: 'bg-emerald-500/20 text-emerald-900 dark:text-emerald-200' },
  { bar: 'bg-violet-700', edge: 'border-violet-600', ink: 'bg-violet-500/20 text-violet-900 dark:text-violet-200' },
  { bar: 'bg-amber-800', edge: 'border-amber-600', ink: 'bg-amber-500/25 text-amber-900 dark:text-amber-200' },
  { bar: 'bg-slate-700', edge: 'border-slate-500', ink: 'bg-slate-500/20' },
]

/** The marked parts of a group, short enough for a chip: « é », « au · aux » */
function chipOf(lines: Line[]) {
  const all = [...new Set(lines.flatMap((l) => [...l.marks.matchAll(/\[(.+?)\]/g)].map((m) => m[1].toLowerCase())))]
  const two = all.slice(0, 2).join(' · ')
  return two.length <= 18 ? two : all[0]
}

function Marked({ marks, ink }: { marks: string; ink: string }) {
  return <>{marks.split(/(\[.+?\])/).map((x, i) => (x[0] === '[' ? <mark key={i} data-mark className={`rounded px-0.5 ${ink}`}>{x.slice(1, -1)}</mark> : x))}</>
}

function Card({ line, n, ink, hide }: { line: Line; n: number; ink: string; hide: boolean }) {
  const [open, setOpen] = useState(false)
  const [fr, en, np] = line.row
  const place = line.place ? PLACES[line.place] : undefined
  return (
    <li data-line className="flex gap-3 p-3 sm:p-4">
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-fr-soft font-bold" aria-hidden="true">{place?.icon ?? n}</span>
      <div className="min-w-0 flex-1">
        {place && <div className="text-sm font-semibold text-fr-mute"><Bi en={place.en} np={place.np} /></div>}
        {hide && !open ? (
          <button data-look onClick={() => { setOpen(true); speak(spoken(fr)) }} className="btn btn-secondary my-1">🗣️ <Bi en="Say it in French, then look" np="फ्रेन्चमा भन्नुहोस्, अनि हेर्नुहोस्" /></button>
        ) : (
          <button data-play onClick={() => speak(spoken(fr))} className="block max-w-full text-left">
            <span lang="fr" className="font-display text-xl font-bold leading-snug hover:underline">🔊 <Marked marks={line.marks} ink={ink} /></span>
            <SoundText fr={fr} className="block" />
          </button>
        )}
        <div className="mt-1 text-[15px]"><BT t={{ en, np }} /></div>
      </div>
      {(!hide || open) && (
        <div className="flex shrink-0 flex-col gap-1.5">
          <button onClick={() => speak(spoken(fr), true)} aria-label={`Hear slowly: ${fr}`} className="grid size-11 place-items-center rounded-full bg-fr-soft text-lg hover:bg-fr-line">🐢</button>
          <SayCheck text={fr} />
        </div>
      )}
    </li>
  )
}

export default function ExampleLab({ topic }: { topic: Topic }) {
  const sets = useMemo<Set[]>(() => {
    const plain = (row: Row, place?: string): Line => ({ marks: row[0], row, place })
    const usage = USAGE[topic.id] ?? []
    return [
      { chip: '', icon: '💬', label: { en: 'Basics', np: 'आधार' }, why: { en: 'Start with these. Listen, then repeat aloud.', np: 'यहाँबाट सुरु। सुन्नुहोस्, अनि ठूलो स्वरमा दोहोर्याउनुहोस्।' }, lines: topic.ex.map((r) => plain(r)) },
      ...(EXAMPLES[topic.id] ?? []).map((g) => ({ chip: g.chip ?? chipOf(g.rows), why: g.why, lines: g.rows })),
      ...(usage.length ? [{ chip: '', icon: '🌆', label: { en: 'Real life', np: 'दैनिक जीवन' }, why: { en: 'The same rule in places you go every week.', np: 'हरेक हप्ता जाने ठाउँमा यही नियम।' }, lines: usage.map((u) => plain(u.row, u.place)) }] : []),
    ]
  }, [topic])
  const [at, setAt] = useState(0)
  const [seen, setSeen] = useState([0])
  const [hide, setHide] = useState(false)
  const [write, setWrite] = useState(false)
  const pick = (n: number) => { setAt(n); setSeen((s) => (s.includes(n) ? s : [...s, n])) }
  const set = sets[at]
  const c = COLOURS[at % COLOURS.length]
  return (
    <div data-examples className={`my-4 overflow-hidden rounded-xl border-2 ${c.edge}`}>
      <div role="tablist" aria-label="Examples" className="flex flex-wrap gap-1.5 border-b border-fr-line bg-fr-soft p-2">
        {sets.map((s, n) => (
          <button key={n} role="tab" data-set={n} aria-selected={n === at} onClick={() => pick(n)} className={`min-h-11 rounded-lg px-3 font-bold ${n === at ? `${COLOURS[n % COLOURS.length].bar} text-white` : 'bg-surface hover:bg-fr-line'}`}>
            {s.icon && `${s.icon} `}{s.label ? <Bi en={s.label.en} np={s.label.np} /> : <span lang="fr">{s.chip}</span>}
            {seen.includes(n) && n !== at && <span className="text-green-700 dark:text-green-400"> ✓</span>}
          </button>
        ))}
      </div>
      <div key={`${at}${hide}`} className="animate-slide-up">
        <div data-why className="px-4 pt-4 text-[17px] font-semibold"><BT t={set.why} /></div>
        <div className="flex flex-wrap gap-2 px-4 pt-3">
          <button data-playall onClick={() => speakAll(set.lines.map((l) => spoken(l.row[0])))} className="btn btn-secondary text-sm">▶ <Bi en="Play all" np="सबै बजाउनुहोस्" /></button>
          <button data-writeset aria-pressed={write} onClick={() => setWrite(!write)} className="btn btn-secondary text-sm">{write ? <>📖 <Bi en="Read them" np="पढ्नुहोस्" /></> : <>✍️ <Bi en="Write them" np="लेख्नुहोस्" /></>}</button>
          <button data-hide aria-pressed={hide} hidden={write} onClick={() => setHide(!hide)} className="btn btn-ghost text-sm">{hide ? <>👁️ <Bi en="Show the French" np="फ्रेन्च देखाउनुहोस्" /></> : <>🙈 <Bi en="Hide the French and test me" np="फ्रेन्च लुकाएर जाँच्नुहोस्" /></>}</button>
        </div>
        {write ? <div className="p-3 sm:p-4"><WritePractice words={set.lines.map((l): Row => [l.marks, l.row[1], l.row[2]])} name={`${topic.en} · ${set.label?.en ?? set.chip}`} section={sectionOfTopic(topic.id)} /></div> : <ol className="divide-y divide-fr-line">
          {set.lines.map((l, i) => <Card key={l.row[0]} line={l} n={i + 1} ink={c.ink} hide={hide} />)}
        </ol>}
      </div>
      {at < sets.length - 1 && (
        <button data-nextset onClick={() => pick(at + 1)} className={`flex w-full items-center justify-center gap-2 p-3 font-bold text-white hover:opacity-90 ${COLOURS[(at + 1) % COLOURS.length].bar}`}>
          <Bi en="More examples" np="थप उदाहरण" />: {sets[at + 1].label ? <Bi en={sets[at + 1].label!.en} np={sets[at + 1].label!.np} /> : <span lang="fr">{sets[at + 1].chip}</span>} ❯
        </button>
      )}
    </div>
  )
}
