// Easy reading: a list of short texts for a level, and one text in three steps: Read → Questions → Write.
import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { levelOfTopic, topicsOf, type LevelInfo } from '../data/levels'
import { readingsOf, readKey, type Reading } from '../data/levels/reading'
import type { Topic } from '../data/levels/types'
import { useStore } from '../lib/store'
import { speak, speakAll } from '../lib/speech'
import { itemOf, picOf, type Item } from '../lib/wordInfo'
import { openWord } from '../lib/wordCard'
import { Bi } from '../lib/i18n'
import { BT, More, Tabs } from './Doc'
import { Fr, SoundText, spoken } from './Sound'
import Quiz from './Quiz'
import TypeCheck from './TypeCheck'

/** Right answers needed (part of the questions) before a text counts as read */
const PASS = 0.6

export function ReadingList({ level }: { level: LevelInfo }) {
  const { progress } = useStore()
  const texts = readingsOf(level.id)
  const next = texts.find((r) => !progress.done[readKey(r)]?.length)
  return (
    <div data-readings>
      <ol className="my-4 grid gap-2 text-[15px] sm:grid-cols-3">
        {[
          { en: 'Read once without help.', np: 'पहिले मद्दतविना एक पटक पढ्नुहोस्।' },
          { en: 'Tap a line you do not know.', np: 'नबुझेको लाइन थिच्नुहोस्।' },
          { en: 'Listen and read aloud.', np: 'सुनेर ठूलो स्वरमा पढ्नुहोस्।' },
        ].map((x, i) => <li key={x.en} className="flex items-center gap-3 rounded-xl bg-fr-soft p-3"><b className="grid size-8 shrink-0 place-items-center rounded-full bg-fr-blue text-white">{i + 1}</b><BT t={x} /></li>)}
      </ol>
      <div className="grid gap-3 sm:grid-cols-2">
        {texts.map((r, i) => (
          <Link key={r.id} data-text={r.id} to={`/levels/${level.id}/reading?text=${r.id}`} className={`card flex items-start gap-3 p-4 transition hover:border-fr-blue ${r === next ? 'border-2 border-fr-blue' : ''}`}>
            <span className="text-4xl" aria-hidden="true">{r.emoji}</span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm text-fr-mute">{i + 1} · <BT t={r.kind} /></span>
              <span lang="fr" className="block font-display text-lg font-bold text-fr-link">{r.fr}</span>
              <SoundText fr={r.fr} className="block text-sm" />
              <BT t={r} />
            </span>
            {progress.done[readKey(r)]?.length ? <span title="Read">✅</span> : null}
          </Link>
        ))}
      </div>
    </div>
  )
}

/** Words of the text that are in the Vocabulary tab, with their picture: a look at these first makes the text easy */
function keyWords(r: Reading): Item[] {
  const found = new Map<string, Item>()
  for (const { row } of r.lines) {
    for (const m of row[0].matchAll(/(?:(?:les?|la|une?|des) |l['’])\p{L}[\p{L}-]+|\p{L}[\p{L}-]{3,}/giu)) {
      const w = itemOf(m[0]) ?? itemOf(m[0].replace(/s$/, ''))
      if (w && picOf(w) !== '🔤') found.set(w.fr, w)
    }
  }
  return [...found.values()].slice(0, 6)
}

const STEPS = [
  { id: 'read', icon: '📖', en: 'Read', np: 'पढ्ने' },
  { id: 'ask', icon: '✅', en: 'Questions', np: 'प्रश्न' },
  { id: 'write', icon: '✍️', en: 'Write', np: 'लेख्ने' },
] as const
type Step = (typeof STEPS)[number]['id']
const SIZES = ['text-lg', 'text-xl', 'text-2xl', 'text-3xl']

function Lines({ r }: { r: Reading }) {
  const { prefs } = useStore()
  const [size, setSize] = useState(1)
  const [all, setAll] = useState(false)
  const [sounds, setSounds] = useState(true)
  const [open, setOpen] = useState<number[]>([])
  const [at, setAt] = useState(-1)
  const play = (slow: boolean) => speakAll(r.lines.map((l) => spoken(l.row[0])), slow || prefs.slow, setAt)
  const tap = (i: number) => {
    setAt(i)
    speak(spoken(r.lines[i].row[0]), prefs.slow, () => setAt((x) => (x === i ? -1 : x)))
    setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]))
  }
  const toggle = (on: boolean) => `btn ${on ? 'bg-fr-blue text-white' : 'btn-secondary'}`
  return (
    <div>
      <div className="my-4 flex flex-wrap items-center gap-2">
        <button type="button" data-play onClick={() => play(false)} className="btn btn-primary">▶ <Bi en="Listen" np="सुन्नुहोस्" /></button>
        <button type="button" onClick={() => play(true)} className="btn btn-secondary" aria-label="Listen slowly">🐢</button>
        <button type="button" data-meaning aria-pressed={all} onClick={() => setAll(!all)} className={toggle(all)}>👁️ <Bi en="Meaning" np="अर्थ" /></button>
        <button type="button" data-sounds aria-pressed={sounds} onClick={() => setSounds(!sounds)} className={toggle(sounds)}>🔤 <Bi en="Sounds" np="उच्चारण" /></button>
        <span className="ml-auto flex gap-1" role="group" aria-label="Text size">
          <button type="button" aria-label="Smaller text" disabled={!size} onClick={() => setSize(size - 1)} className="btn btn-ghost px-3 disabled:opacity-40">A−</button>
          <button type="button" aria-label="Larger text" disabled={size === SIZES.length - 1} onClick={() => setSize(size + 1)} className="btn btn-ghost px-3 text-xl disabled:opacity-40">A+</button>
        </span>
      </div>
      <p className="mb-3 text-sm text-fr-mute">👆 <BT t={{ en: 'Tap a line to hear it and see its meaning.', np: 'लाइन थिचेर सुन्नुहोस् र अर्थ हेर्नुहोस्।' }} /></p>
      <div className={`rounded-2xl border border-fr-line p-3 sm:p-5 ${r.talk ? 'space-y-3 bg-fr-soft/60' : 'space-y-1 bg-surface'}`}>
        {r.lines.map(({ row, second }, i) => {
          const shown = all || open.includes(i)
          return (
            <div key={row[0]} className={r.talk ? `flex ${second ? 'justify-end' : ''}` : ''}>
              <button
                type="button" data-line={i} data-fr aria-expanded={shown} onClick={() => tap(i)}
                className={`rounded-xl px-3 py-2 text-left transition ${r.talk ? `max-w-[92%] border ${second ? 'border-sky-600/40 bg-sky-500/10' : 'border-fr-line bg-surface'}` : 'block w-full hover:bg-fr-soft'} ${at === i ? 'bg-amber-300/40 ring-2 ring-amber-500' : ''}`}
              >
                <span lang="fr" className={`block font-semibold leading-relaxed ${SIZES[size]}`}>{row[0]}</span>
                {sounds && <SoundText fr={row[0]} className="block text-sm leading-6" />}
                {shown && <span data-shown className="mt-1 block text-[15px] text-green-800 dark:text-green-300"><BT t={{ en: row[1], np: row[2] }} /></span>}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function ReadingView({ r, level }: { r: Reading; level: LevelInfo }) {
  const { markDone, progress } = useStore()
  const [step, setStep] = useState<Step>('read')
  const [score, setScore] = useState<number | null>(null)
  const top = useRef<HTMLDivElement>(null)
  const words = useMemo(() => keyWords(r), [r])
  const texts = readingsOf(level.id)
  const next = texts[texts.indexOf(r) + 1]
  const go = (s: Step) => {
    setStep(s)
    requestAnimationFrame(() => top.current?.scrollIntoView({ block: 'start' }))
  }
  // The typing box works with a topic: here the "topic" is this text
  const drill = useMemo((): Topic => ({
    id: `read-${r.id}`, emoji: r.emoji, fr: r.fr, en: r.en, np: r.np, what: r, formula: [], how: [], why: r, table: [], ex: r.lines.map((l) => l.row),
    pic: { k: 'places' }, memo: r, tips: [], wrong: [], quiz: [],
  }), [r])
  const big = 'my-6 flex w-full items-center justify-center gap-2 rounded-xl bg-fr-blue p-4 text-lg font-bold text-white hover:opacity-90'
  return (
    <div ref={top} className="scroll-mt-24">
      <Tabs tabs={STEPS} on={step} pick={go} label="Reading steps" />
      {step === 'read' && (
        <div className="animate-slide-up">
          {words.length > 1 && (
            <section data-keywords className="my-4">
              <h2 className="mb-2 font-semibold">🔑 <Bi en="Look at these words first" np="पहिले यी शब्द हेर्नुहोस्" /></h2>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {words.map((w) => (
                  <button key={w.fr} type="button" onClick={() => openWord(w.fr, words.map((x) => x.fr))} className="card flex items-center gap-2 p-2 text-left hover:border-fr-blue">
                    <span className="text-3xl" aria-hidden="true">{picOf(w)}</span>
                    <span className="min-w-0"><span lang="fr" className="block font-semibold text-fr-link">{w.fr}</span><SoundText fr={w.fr} say={w.say} dev={w.dev} className="block text-xs" /><span className="block text-sm"><BT t={w} /></span></span>
                  </button>
                ))}
              </div>
            </section>
          )}
          <Lines r={r} />
          <More t={{ en: '🧩 The rules in this text', np: '🧩 यस पाठका नियम' }}>
            <ul className="space-y-2">
              {r.rules.map((id) => {
                const l = levelOfTopic(id)
                const x = l && topicsOf(l).find((y) => y.id === id)
                return x ? <li key={id}><Link to={`/levels/${l.id}/${id}`} className="inline-flex min-h-11 items-center font-semibold text-fr-link hover:underline">{x.emoji} {l.code} · <Bi en={x.en} np={x.np} /> ›</Link></li> : null
              })}
            </ul>
          </More>
          <button type="button" data-next onClick={() => go('ask')} className={big}><Bi en="Next: answer the questions" np="अर्को: प्रश्नको जवाफ" /> ❯</button>
        </div>
      )}
      {step === 'ask' && (
        <div className="animate-slide-up">
          <More t={{ en: '📖 Show the text again', np: '📖 पाठ फेरि देखाउनुहोस्' }}>
            <div lang="fr" className="space-y-1 text-lg leading-8">{r.lines.map((l) => <p key={l.row[0]}>{r.talk && '– '}{l.row[0]}</p>)}</div>
          </More>
          <Quiz lessonId={readKey(r)} questions={r.quiz} onFinish={(n, total) => { setScore(n / total); if (n / total >= PASS) markDone(readKey(r), 0) }} />
          {score !== null && (
            <div data-read-result className="my-4 rounded-xl bg-fr-soft p-4">
              <BT t={score >= PASS ? { en: '✅ You understood this text. Now write one like it.', np: '✅ तपाईंले यो पाठ बुझ्नुभयो। अब यस्तै एउटा लेख्नुहोस्।' } : { en: 'Read the text once more with the meaning on, then try again.', np: 'अर्थ खोलेर फेरि एक पटक पढ्नुहोस्, अनि प्रयास गर्नुहोस्।' }} />
            </div>
          )}
          <button type="button" data-next onClick={() => go(score !== null && score < PASS ? 'read' : 'write')} className={big}>{score !== null && score < PASS ? <Bi en="Read it again" np="फेरि पढ्नुहोस्" /> : <Bi en="Next: write" np="अर्को: लेख्ने" />} ❯</button>
        </div>
      )}
      {step === 'write' && (
        <div className="animate-slide-up">
          <TypeCheck topic={drill} level={level.code} task={r.task} />
          <More t={{ en: '👀 A model answer for "Your own sentences"', np: '👀 "आफ्नै वाक्य" को नमुना उत्तर' }}>
            <ul className="space-y-3">{r.model.map((m) => <li key={m[0]}><Fr fr={m[0]} className="text-lg font-semibold" /><div className="text-[15px]"><BT t={{ en: m[1], np: m[2] }} /></div></li>)}</ul>
          </More>
          {next
            ? <Link data-next to={`/levels/${level.id}/reading?text=${next.id}`} className={big}><span><Bi en="Next text" np="अर्को पाठ" />: {next.emoji} <span lang="fr">{next.fr}</span></span> ❯</Link>
            : <Link data-next to={`/levels/${level.id}?tab=ready`} className={big}>🏁 <Bi en={`Am I ready? ${level.code} check`} np={`${level.code} सकियो? जाँच्नुहोस्`} /> ❯</Link>}
        </div>
      )}
      {progress.done[readKey(r)]?.length ? <p className="text-sm text-fr-mute">✅ <Bi en="You have read this text." np="यो पाठ पढिसक्नुभयो।" /></p> : null}
      <p className="my-4"><Link to={`/levels/${level.id}/reading`} className="inline-flex min-h-11 items-center font-semibold text-fr-link hover:underline">❮&nbsp;<Bi en={`All ${level.code} texts`} np={`${level.code} का सबै पाठ`} /></Link></p>
    </div>
  )
}
