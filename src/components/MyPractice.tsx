// Practice made from the learner's own lines in a section: flashcards, choose the meaning, listen and type.
import { useMemo, useState, type FormEvent } from 'react'
import { Bi } from '../lib/i18n'
import type { Row } from '../data/levels/types'
import type { Line } from '../lib/my'
import { speak } from '../lib/speech'
import { BT } from './Doc'
import { compareWords } from './TypeCheck'
import { SoundText } from './Sound'
import WritePractice from './WritePractice'

const MODES = [
  { id: 'cards', icon: '🃏', en: 'Flashcards', np: 'फ्ल्यासकार्ड' },
  { id: 'choose', icon: '✅', en: 'Choose the meaning', np: 'अर्थ छान्ने' },
  { id: 'type', icon: '⌨️', en: 'Listen and type', np: 'सुनेर लेख्ने' },
  { id: 'write', icon: '✍️', en: 'Write, and add my own', np: 'लेख्ने, आफ्ना थप्ने' },
] as const
type Mode = (typeof MODES)[number]['id']
const ROUND = 10
const shuffle = <X,>(a: X[]) => a.map((x) => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map((x) => x[1])
const meaning = (l: Line) => [l.en, l.np].filter(Boolean).join(' · ')

function Round({ lines, mode, again }: { lines: Line[]; mode: Mode; again: (only?: Line[]) => void }) {
  const [i, setI] = useState(0)
  const [ok, setOk] = useState(0)
  const [missed, setMissed] = useState<Line[]>([])
  const [shown, setShown] = useState(false)
  const [pick, setPick] = useState('')
  const [text, setText] = useState('')
  const l = lines[i]
  const [pool] = useState(() => [...new Set(lines.map(meaning))])
  const options = useMemo(() => (l ? shuffle([meaning(l), ...shuffle(pool.filter((m) => m !== meaning(l))).slice(0, 3)]) : []), [l, pool])

  const next = (good: boolean) => {
    if (good) setOk(ok + 1)
    else setMissed([...missed, l])
    setI(i + 1); setShown(false); setPick(''); setText('')
  }
  if (!l)
    return (
      <div className="animate-pop p-4 text-center" data-result>
        <div className="text-5xl" aria-hidden="true">{missed.length ? '💪' : '🏆'}</div>
        <p className="my-2 font-display text-2xl font-bold">{ok} / {lines.length}</p>
        <div className="flex flex-wrap justify-center gap-2">
          <button onClick={() => again()} className="btn btn-primary"><Bi en="New round" np="नयाँ राउन्ड" /></button>
          {missed.length > 0 && <button onClick={() => again(missed)} className="btn btn-secondary"><Bi en={`Repeat the ${missed.length} missed`} np={`छुटेका ${missed.length} दोहोर्‍याउनुहोस्`} /></button>}
        </div>
      </div>
    )
  const marks = compareWords(text, l.fr)
  const right = marks.length > 0 && marks.every((m) => m.s === 'ok' || m.s === 'accent')
  const check = (e: FormEvent) => { e.preventDefault(); if (text.trim()) setShown(true) }
  const listen = <button type="button" onClick={() => speak(l.fr)} className="btn btn-secondary">🔊 <Bi en="Listen" np="सुन्नुहोस्" /></button>
  const answer = <p className="mt-3"><span lang="fr" className="font-display text-xl font-bold text-fr-link">{l.fr}</span> <SoundText fr={l.fr} /><span className="block">{meaning(l)}</span></p>

  return (
    <div>
      <div className="text-sm text-fr-mute">{i + 1} / {lines.length}</div>
      {mode === 'cards' && (
        <div className="text-center">
          <p lang="fr" className="my-4 break-words font-display text-3xl font-bold text-fr-link">{l.fr}</p>
          {listen}
          {!shown ? <button onClick={() => setShown(true)} className="btn btn-primary ml-2"><Bi en="Show the meaning" np="अर्थ देखाउनुहोस्" /></button> : (
            <div className="animate-pop">
              <p className="my-3 text-xl">{meaning(l) || '—'}</p>
              <button onClick={() => next(false)} className="btn btn-ghost">🔁 <Bi en="Not yet" np="अझै आएन" /></button>{' '}
              <button onClick={() => next(true)} className="btn btn-primary">👍 <Bi en="I knew it" np="थाहा थियो" /></button>
            </div>
          )}
        </div>
      )}
      {mode === 'choose' && (
        <div>
          <p className="my-3 flex flex-wrap items-center gap-3"><span lang="fr" className="break-words font-display text-2xl font-bold text-fr-link">{l.fr}</span>{listen}</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {options.map((o) => (
              <button key={o} disabled={!!pick} onClick={() => setPick(o)} data-ok={o === meaning(l)} className={`min-h-12 rounded-lg border-2 px-3 py-2 text-left ${pick && o === meaning(l) ? 'border-green-600 bg-green-600/10' : pick === o ? 'border-fr-red bg-fr-red/10' : 'border-fr-line hover:border-fr-blue'}`}>
                {pick && o === meaning(l) ? '✅ ' : pick === o ? '❌ ' : ''}{o}
              </button>
            ))}
          </div>
          {pick && <button onClick={() => next(pick === meaning(l))} className="btn btn-primary mt-3"><Bi en="Next" np="अर्को" /> ❯</button>}
        </div>
      )}
      {mode === 'type' && (
        <form onSubmit={check}>
          <p className="my-3 flex flex-wrap items-center gap-3">{listen}<span>{meaning(l)}</span></p>
          <input name="typed" value={text} disabled={shown} onChange={(e) => setText(e.target.value)} lang="fr" autoComplete="off" autoCapitalize="off" spellCheck={false} aria-label="Type in French" placeholder="Écrivez en français…" className="w-full rounded-lg border border-fr-line bg-surface px-3 py-3 text-lg outline-none focus:border-fr-blue" />
          {!shown ? <button className="btn btn-primary mt-3"><Bi en="Check" np="जाँच्नुहोस्" /></button> : (
            <div role="status">
              <p className="mt-3 flex flex-wrap gap-2 text-lg font-semibold" lang="fr">
                {marks.map((m, n) => <span key={n} className={m.s === 'ok' ? 'text-green-700 dark:text-green-400' : m.s === 'accent' ? 'text-amber-700 dark:text-amber-400' : m.s === 'extra' ? 'text-fr-red line-through' : 'text-fr-red underline'}>{m.w}</span>)}
              </p>
              <p className="mt-1">{right ? (marks.some((m) => m.s === 'accent') ? <BT t={{ en: 'Right words. Look at the accents in orange.', np: 'शब्द ठिक छन्। सुन्तला रङका accent हेर्नुहोस्।' }} /> : <BT t={{ en: 'Correct!', np: 'सही!' }} />) : <BT t={{ en: 'Not quite. Compare with the answer.', np: 'पूरै मिलेन। उत्तरसँग तुलना गर्नुहोस्।' }} />}</p>
              {answer}
              <button type="button" onClick={() => next(right)} className="btn btn-primary mt-3"><Bi en="Next" np="अर्को" /> ❯</button>
            </div>
          )}
        </form>
      )}
    </div>
  )
}

/** `name`: with it, the learner can also write and save similar words of their own */
export default function MyPractice({ lines, name, section }: { lines: Line[]; name?: string; section?: string }) {
  const [mode, setMode] = useState<Mode>('cards')
  const [round, setRound] = useState<{ n: number; only?: Line[] }>({ n: 0 })
  const usable = useMemo(() => {
    const seen = new Set<string>()
    const unique = lines.filter((l) => !seen.has(l.fr) && !!seen.add(l.fr))
    return mode === 'type' ? unique : unique.filter(meaning)
  }, [lines, mode])
  // A new round draws new lines; adding a line elsewhere does not disturb the round in progress
  const deck = useMemo(() => round.only ?? shuffle(usable).slice(0, ROUND), [round, usable])
  const few = mode === 'choose' && new Set(usable.map(meaning)).size < 2
  return (
    <div className="my-4 rounded-xl border-2 border-fr-blue p-4" data-practice>
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Practice type">
        {MODES.filter((m) => m.id !== 'write' || name).map((m) => (
          <button key={m.id} data-mode={m.id} aria-pressed={m.id === mode} onClick={() => { setMode(m.id); setRound({ n: round.n + 1 }) }} className={`min-h-10 rounded-lg border px-3 text-sm font-semibold ${m.id === mode ? 'border-fr-blue bg-fr-blue text-white' : 'border-fr-line hover:border-fr-blue'}`}>{m.icon} <Bi en={m.en} np={m.np} /></button>
        ))}
      </div>
      {mode === 'write' && name ? <WritePractice words={lines.map((l): Row => [l.fr, l.en, l.np])} name={name} section={section} /> : !deck.length || few
        ? <BT t={{ en: 'Add a few words or examples with their meaning to this section, then practise them here.', np: 'यो खण्डमा अर्थसहित केही शब्द वा उदाहरण थप्नुहोस्, अनि यहाँ अभ्यास गर्नुहोस्।' }} />
        : <Round key={`${mode}${round.n}`} lines={deck} mode={mode} again={(only) => setRound({ n: round.n + 1, only })} />}
    </div>
  )
}
