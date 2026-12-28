// Listening (CO) and reading (CE) sections of the simulator, in the real exam style:
// French question, 4 French answers, difficulty rising. Training = replay + explanations after each question.
// Exam conditions = audio plays ONCE, strict clock, results only at the end.
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { type Cefr, type McqItem, nclcFromPct } from '../../data/examBank'
import { useStore } from '../../lib/store'
import { speak } from '../../lib/speech'
import { Bi } from '../../lib/i18n'
import { BT } from '../Doc'
import Icon from '../Icon'
import { Clock, ExamShell, NclcBadge, useCountdown } from './common'
import { Fr } from '../Sound'

export interface McqResult {
  pct: number
  nclc: number
  answers: (number | null)[]
}

const LETTERS = ['A', 'B', 'C', 'D']
const PER_ITEM = { listening: 60, reading: 90 } // seconds, close to the real tests (TCF: 39 questions in 35 / 60 min)

/** Read the lines one after another (a short pause between speakers). */
function playLines(lines: string[], slow: boolean, onEnd?: () => void) {
  let i = 0
  const next = () => {
    if (i < lines.length) speak(lines[i++].replace(/^—\s*/, ''), slow, () => setTimeout(next, 350))
    else onEnd?.()
  }
  next()
}

function Document({ doc }: { doc: NonNullable<McqItem['doc']> }) {
  if (doc.kind === 'sms')
    return (
      <div className="mx-auto max-w-sm rounded-3xl bg-fr-soft p-4">
        <div className="mb-1 text-xs font-semibold text-fr-mute">{doc.from}</div>
        <div className="rounded-2xl rounded-tl-sm bg-surface px-4 py-3 text-[16px] leading-7 shadow-sm">{doc.body}</div>
      </div>
    )
  const style = {
    notice: 'border-4 border-double border-ink/30 text-center',
    ad: 'border-2 border-dashed border-amber-500 bg-amber-50 dark:bg-amber-400/10',
    email: 'border border-fr-line',
    letter: 'border border-fr-line font-serif',
    article: 'border-l-4 border-fr-blue',
    forum: 'border border-fr-line',
  }[doc.kind]
  return (
    <div className={`rounded-xl bg-surface p-4 sm:p-5 ${style}`} lang="fr">
      {doc.kind === 'email' && <div className="mb-2 border-b border-fr-line pb-2 text-xs text-fr-mute">✉️ {doc.from}</div>}
      {doc.kind === 'forum' && <div className="mb-2 text-xs font-semibold text-fr-mute">💬 {doc.from}</div>}
      {doc.title && <div className={`mb-2 font-display font-bold ${doc.kind === 'notice' ? 'text-xl tracking-wide' : 'text-lg'}`}>{doc.title}</div>}
      <div className="whitespace-pre-line text-[16px] leading-7">{doc.body}</div>
      {doc.kind === 'letter' && doc.from && <div className="mt-2 text-right text-sm italic text-fr-mute">{doc.from}</div>}
    </div>
  )
}

export default function McqRunner({ kind, items, exam, title, onDone, onQuit, onContinue, inMock = false }: { kind: 'listening' | 'reading'; items: McqItem[]; exam: boolean; title: ReactNode; onDone: (r: McqResult) => void; onQuit: () => void; onContinue: () => void; inMock?: boolean }) {
  const { prefs, recordSkill } = useStore()
  const total = items.length * PER_ITEM[kind]
  const [i, setI] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>(() => items.map(() => null))
  const [checked, setChecked] = useState(false) // training: answer revealed
  const [plays, setPlays] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [showT, setShowT] = useState(false)
  const [finished, setFinished] = useState(false)
  const [left] = useCountdown(total, !finished)
  const reported = useRef(false)
  const item = items[i]
  const picked = answers[i]
  const canPlay = !exam || plays < 1

  const play = (slow = prefs.slow) => {
    if (!item.audio || !canPlay) return
    setPlays((n) => n + 1)
    setPlaying(true)
    playLines(item.audio, slow, () => setPlaying(false))
  }

  // New question: in exam mode play the recording automatically (like the real test).
  useEffect(() => {
    if (kind === 'listening' && exam && item?.audio) {
      const id = setTimeout(() => {
        setPlays(1)
        setPlaying(true)
        playLines(item.audio!, false, () => setPlaying(false))
      }, 600)
      return () => clearTimeout(id)
    }
  }, [i]) // oxlint-disable-line react-hooks/exhaustive-deps

  useEffect(() => () => { if ('speechSynthesis' in window) speechSynthesis.cancel() }, [])

  // Exam conditions: time up ends the section.
  const timeUp = exam && left <= 0
  const over = finished || timeUp

  const score = answers.filter((a, j) => a === items[j].answer).length
  const pct = Math.round((score / items.length) * 100)

  useEffect(() => {
    if (over && !reported.current) {
      reported.current = true
      if ('speechSynthesis' in window) speechSynthesis.cancel()
      onDone({ pct, nclc: nclcFromPct(pct), answers })
    }
  }, [over]) // oxlint-disable-line react-hooks/exhaustive-deps

  const choose = (n: number) => {
    if (over || (checked && !exam)) return
    setAnswers((a) => a.map((x, j) => (j === i ? n : x)))
    if (!exam) {
      setChecked(true)
      recordSkill(kind, n === item.answer)
    }
  }
  const next = () => {
    if (exam && picked !== null) recordSkill(kind, picked === item.answer)
    if (i + 1 >= items.length) setFinished(true)
    else {
      setI(i + 1)
      setChecked(false)
      setPlays(0)
      setShowT(false)
    }
  }

  // Keyboard: 1–4 or A–D to answer, Enter / → for next.
  useEffect(() => {
    if (over) return
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.metaKey || e.ctrlKey) return
      const k = e.key.toLowerCase()
      const n = '1234'.indexOf(k) >= 0 ? '1234'.indexOf(k) : 'abcd'.indexOf(k)
      if (n >= 0 && n < item.options.length) { e.preventDefault(); choose(n) }
      else if ((k === 'enter' || k === 'arrowright') && (exam ? picked !== null : checked)) { e.preventDefault(); next() }
      else if (k === ' ' && item.audio) { e.preventDefault(); play() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (over) return <McqReview kind={kind} items={items} answers={answers} timeUp={timeUp && !finished} onExit={onContinue} compact={inMock} />

  return (
    <ExamShell title={title} progress={i / items.length} onExit={onQuit} right={exam ? <Clock left={left} total={total} /> : <span className="text-sm font-semibold text-fr-mute">{i + 1}/{items.length}</span>}>
      <div key={i} data-nopop={exam || undefined} className="animate-pop space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="rounded-md bg-fr-blue px-2 py-0.5 font-bold text-white">{i + 1}/{items.length}</span>
          <span className="rounded-md bg-fr-soft px-2 py-0.5 font-bold">{item.level}</span>
          <span className="text-fr-mute"><BT t={item.context} /></span>
        </div>

        {kind === 'listening' && item.audio && (
          <div className="card flex flex-col items-center gap-3 p-6">
            <div className="flex items-center gap-3">
              <button onClick={() => play()} disabled={!canPlay} className={`grid size-20 place-items-center rounded-full text-white shadow-lg transition active:scale-95 disabled:opacity-40 ${playing ? 'animate-pulse bg-fr-red' : 'bg-fr-blue shadow-fr-blue/25'}`} aria-label="Play recording">
                <Icon name="sound" className="size-9" />
              </button>
              {!exam && <button onClick={() => play(true)} className="grid size-14 place-items-center rounded-full bg-fr-soft text-2xl active:scale-95" aria-label="Play slowly" title="Slow">🐢</button>}
            </div>
            <p className="text-center text-sm text-fr-mute">
              {exam
                ? plays === 0 ? <Bi en="The recording plays once, automatically. Read the question now." np="रेकर्डिङ एक पटक आफैं बज्छ। अहिले प्रश्न पढ्नुहोस्।" /> : <Bi en="Played once (real exam rule). Answer and move on." np="एक पटक बज्यो (परीक्षाको नियम)। उत्तर दिएर अघि बढ्नुहोस्।" />
                : <Bi en="Read the question and answers first, THEN play. Replay as often as you like in training." np="पहिले प्रश्न र उत्तर पढ्नुहोस्, अनि बजाउनुहोस्। तालिममा जति पटक पनि।" />}
            </p>
          </div>
        )}

        {kind === 'reading' && item.doc && <Document doc={item.doc} />}

        <div className="card p-4 sm:p-5">
          <div className="font-display text-xl font-semibold" lang="fr">{item.question}</div>
          {!exam && (
            showT ? <div className="mt-1 text-sm text-fr-mute"><BT t={item.questionT} /></div>
              : <button onClick={() => setShowT(true)} className="mt-1 text-xs font-semibold text-fr-link hover:underline"><Bi en="Show translation" np="अनुवाद हेर्नुहोस्" /></button>
          )}
          <div className="mt-4 grid gap-2">
            {item.options.map((o, n) => {
              const state = !exam && checked
                ? n === item.answer ? 'border-green-600 bg-green-50 dark:bg-green-500/15' : n === picked ? 'border-fr-red bg-red-50 dark:bg-red-500/15' : 'border-fr-line opacity-50'
                : picked === n ? 'border-fr-blue bg-fr-soft' : 'border-fr-line hover:border-fr-blue/50'
              return (
                <button key={n} onClick={() => choose(n)} className={`flex min-h-13 items-center gap-3 rounded-xl border-2 bg-surface px-3 py-2.5 text-left text-[16px] font-medium transition ${state}`} lang="fr">
                  <span className={`grid size-7 shrink-0 place-items-center rounded-md text-sm font-bold ${picked === n ? 'bg-fr-blue text-white' : 'bg-fr-soft'}`}>{LETTERS[n]}</span>
                  {o}
                </button>
              )
            })}
          </div>
          <p className="mt-3 hidden text-xs text-fr-mute sm:block">⌨️ <Bi en="Keys 1–4 or A–D to answer · Enter for next · Space to play" np="उत्तर: 1–4 वा A–D · अर्को: Enter · बजाउन: Space" /></p>
        </div>

        {!exam && checked && (
          <div className="animate-slide-up space-y-3 rounded-2xl bg-fr-soft/70 p-4" aria-live="polite">
            <p className={`font-semibold ${picked === item.answer ? 'text-green-700 dark:text-green-400' : 'text-fr-red'}`}>
              {picked === item.answer ? '✅ ' : '❌ '}
              {picked === item.answer ? <Bi en="Correct" np="सही" /> : <><Bi en="The answer is" np="सही उत्तर" /> {LETTERS[item.answer]} : <span lang="fr">{item.options[item.answer]}</span></>}
            </p>
            <Fr fr={item.options[item.answer]} />
            <div className="text-[15px]"><span className="font-semibold">💡 <Bi en="Why" np="किन" />: </span><BT t={item.why} /></div>
            <div className="border-l-4 border-amber-400 pl-3 text-[15px]"><span className="font-semibold">🪤 <Bi en="The trap" np="जाल" />: </span><BT t={item.trap} /></div>
            {item.audio && (
              <div className="rounded-xl bg-surface p-3 text-[15px] leading-7" lang="fr">
                <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-fr-mute"><Bi en="Transcript" np="लिखित पाठ" /></div>
                {item.audio.map((l) => <div key={l}>{l}</div>)}
              </div>
            )}
          </div>
        )}

        <button onClick={next} disabled={exam ? false : !checked} className="btn btn-primary min-h-12 w-full text-base">
          {i + 1 >= items.length ? <Bi en="Finish section" np="खण्ड सक्नुहोस्" /> : exam && picked === null ? <Bi en="Skip (no answer)" np="छाड्नुहोस् (उत्तर बिना)" /> : <Bi en="Next" np="अर्को" />} ›
        </button>
        {exam && picked === null && <p className="text-center text-xs text-fr-mute">🎯 <Bi en="Tip: never leave a blank. A guess has a 25 % chance; a blank has 0 %." np="सुझाव: खाली नछोड्नुहोस्। अनुमानमा २५% सम्भावना; खालीमा ०%।" /></p>}
      </div>
    </ExamShell>
  )
}

/** End of a listening / reading section: score, estimated NCLC, result per level and every question explained. */
export function McqReview({ kind, items, answers, timeUp, onExit, compact = false }: { kind: 'listening' | 'reading'; items: McqItem[]; answers: (number | null)[]; timeUp?: boolean; onExit?: () => void; compact?: boolean }) {
  const score = answers.filter((a, j) => a === items[j].answer).length
  const pct = Math.round((score / items.length) * 100)
  const levels = useMemo(() => {
    const order: Cefr[] = ['A1', 'A2', 'B1', 'B2', 'C1']
    return order.map((lv) => {
      const idx = items.map((it, j) => (it.level === lv ? j : -1)).filter((j) => j >= 0)
      return { lv, n: idx.length, ok: idx.filter((j) => answers[j] === items[j].answer).length }
    }).filter((x) => x.n > 0)
  }, [items, answers])
  const ceiling = [...levels].reverse().find((l) => l.ok / l.n >= 0.6)?.lv
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="card p-6 text-center">
        {timeUp && <p className="mb-2 font-semibold text-fr-red">⏰ <Bi en="Time’s up!" np="समय सकियो!" /></p>}
        <div className="eyebrow">{kind === 'listening' ? '🎧 Compréhension orale' : '📖 Compréhension écrite'}</div>
        <div className="mt-2 font-display text-5xl font-bold">{pct}%</div>
        <div className="text-fr-mute">{score}/{items.length}</div>
        <div className="mt-3 flex justify-center"><NclcBadge n={nclcFromPct(pct)} size="lg" /></div>
        <p className="mx-auto mt-2 max-w-md text-xs text-fr-mute"><Bi stack en="Estimate from these practice items, not an official score. Use it to track progress." np="यी अभ्यास प्रश्नबाट अनुमान मात्र, आधिकारिक होइन। प्रगति हेर्न प्रयोग गर्नुहोस्।" /></p>

        <div className="mt-5 space-y-2 text-left">
          <div className="text-sm font-semibold text-fr-mute"><Bi en="Result by level (questions get harder like the real test)" np="स्तर अनुसार नतिजा" /></div>
          {levels.map((l) => (
            <div key={l.lv} className="flex items-center gap-3">
              <span className="w-8 text-sm font-bold">{l.lv}</span>
              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-fr-soft"><div className={`h-full rounded-full ${l.ok / l.n >= 0.6 ? 'bg-green-600' : 'bg-fr-red'}`} style={{ width: `${(l.ok / l.n) * 100}%` }} /></div>
              <span className="w-10 text-right text-sm font-semibold">{l.ok}/{l.n}</span>
            </div>
          ))}
          <p className="pt-1 text-sm">
            {ceiling
              ? <Bi stack en={`You are solid up to ${ceiling}. Train the next level up: that is where your points are.`} np={`तपाईं ${ceiling} सम्म बलियो। माथिल्लो स्तर अभ्यास गर्नुहोस्: अंक त्यहीँ छ।`} />
              : <Bi stack en="Start with the A1–A2 items in training mode and read every explanation." np="तालिम मोडमा A1–A2 बाट सुरु गरी हरेक व्याख्या पढ्नुहोस्।" />}
          </p>
        </div>
        {onExit && <button onClick={onExit} className="btn btn-primary mt-5">{compact ? <Bi en="Next section ›" np="अर्को खण्ड ›" /> : <Bi en="Done" np="सकियो" />}</button>}
      </div>

      <div className="card divide-y divide-fr-line">
        <h3 className="p-4 font-display text-lg font-semibold"><Bi en="Review every question" np="हरेक प्रश्न हेर्नुहोस्" /></h3>
        {items.map((it, j) => {
          const ok = answers[j] === it.answer
          return (
            <div key={it.id}>
              <button onClick={() => setOpen(open === j ? null : j)} className="flex w-full items-center gap-3 p-4 text-left hover:bg-fr-soft/40" aria-expanded={open === j}>
                <span className={`grid size-7 shrink-0 place-items-center rounded-full text-sm font-bold text-white ${ok ? 'bg-green-600' : 'bg-fr-red'}`}>{ok ? '✓' : '✗'}</span>
                <span className="min-w-0 flex-1 truncate" lang="fr">{j + 1}. {it.question}</span>
                <span className="text-xs font-bold text-fr-mute">{it.level}</span>
              </button>
              {open === j && (
                <div className="space-y-2 px-4 pb-4 text-[15px]">
                  {it.audio && <div className="rounded-lg bg-fr-soft p-3 leading-7" lang="fr">{it.audio.map((l) => <div key={l}>{l}</div>)}<button onClick={() => playLines(it.audio!, false)} className="mt-1 text-sm font-semibold text-fr-link">🔊 <Bi en="Listen again" np="फेरि सुन्नुहोस्" /></button></div>}
                  {it.doc && <Document doc={it.doc} />}
                  <div lang="fr">✅ {LETTERS[it.answer]} : {it.options[it.answer]}</div>
                  {!ok && <div className="text-fr-red" lang="fr">✗ {answers[j] === null ? '—' : `${LETTERS[answers[j]!]} : ${it.options[answers[j]!]}`}</div>}
                  <div><span className="font-semibold">💡 </span><BT t={it.why} /></div>
                  <div className="border-l-4 border-amber-400 pl-3"><span className="font-semibold">🪤 </span><BT t={it.trap} /></div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
