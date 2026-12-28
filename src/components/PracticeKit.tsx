// Shared parts of the practice step and the test of a skill lesson (spelling, silent letters …):
// activity board with stars, question runner, "say it, then check yourself", voice recorder, and the test report.
import { useEffect, useRef, useState, type InputHTMLAttributes, type ReactNode } from 'react'
import { COMBOS } from '../data/units/letters'
import type { Row, Text } from '../data/levels/types'
import { Bi } from '../lib/i18n'
import { useStore } from '../lib/store'
import { speak, speakAll } from '../lib/speech'
import { BT } from './Doc'
import { SoundText } from './Sound'

export type Done = (ok: number, total: number) => void
export interface Result<I> { item: I; ok: boolean; given: string }
const count = <I,>(r: Result<I>[]) => r.filter((x) => x.ok).length

/** Record your own voice and compare. The sound stays in this page and is gone when you leave. */
export function Recorder() {
  const [state, setState] = useState<'idle' | 'on' | 'blocked'>('idle')
  const [url, setUrl] = useState('')
  const rec = useRef<MediaRecorder | null>(null)
  const last = useRef('')
  const gone = useRef(false)
  useEffect(() => {
    gone.current = false
    return () => {
      gone.current = true
      if (rec.current?.state === 'recording') rec.current.stop()
      URL.revokeObjectURL(last.current)
    }
  }, [])
  if (typeof MediaRecorder === 'undefined' || !navigator.mediaDevices) return null
  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const off = () => stream.getTracks().forEach((x) => x.stop())
      if (gone.current) return off()
      const r = new MediaRecorder(stream)
      const parts: Blob[] = []
      const limit = setTimeout(() => r.state === 'recording' && r.stop(), 30000)
      r.ondataavailable = (e) => parts.push(e.data)
      r.onstop = () => {
        clearTimeout(limit)
        off()
        if (gone.current) return
        URL.revokeObjectURL(last.current)
        last.current = URL.createObjectURL(new Blob(parts, { type: r.mimeType }))
        setUrl(last.current)
        setState('idle')
      }
      rec.current = r
      r.start()
      setState('on')
    } catch {
      if (!gone.current) setState('blocked')
    }
  }
  return (
    <div data-recorder className="my-3 flex flex-wrap items-center gap-3">
      {state === 'on'
        ? <button type="button" data-stop onClick={() => rec.current?.stop()} className="btn animate-pulse bg-fr-red text-white">⏹ <Bi en="Stop" np="रोक्नुहोस्" /></button>
        : <button type="button" data-rec onClick={start} className="btn btn-secondary">🎙️ {url ? <Bi en="Record again" np="फेरि रेकर्ड" /> : <Bi en="Record my voice" np="मेरो आवाज रेकर्ड" />}</button>}
      {url && state !== 'on' && <audio controls src={url} aria-label="My recording" className="h-11 min-w-0 max-w-full flex-1" />}
      {state === 'blocked' && <span className="text-sm"><Bi en="🔒 Allow the microphone in your browser, then try again." np="🔒 ब्राउजरमा माइक्रोफोन अनुमति दिनुहोस्, अनि फेरि प्रयास गर्नुहोस्।" /></span>}
    </div>
  )
}

const KEYS = COMBOS.filter((c) => !['ü', 'ÿ'].includes(c.out)).map((c) => c.out)
/** `first`: extra keys before the accents, for example the apostrophe */
export function AccentKeys({ add, disabled, first = '' }: { add: (c: string) => void; disabled?: boolean; first?: string }) {
  return <div className="mt-2 flex flex-wrap gap-1" role="group" aria-label="Accent keys">{[...first, ...KEYS].map((c) => <button key={c} type="button" disabled={disabled} onMouseDown={(e) => e.preventDefault()} onClick={() => add(c)} className="min-h-10 min-w-9 rounded-lg border border-fr-line font-display text-lg hover:border-fr-blue disabled:opacity-40">{c}</button>)}</div>
}
/** Text box for French: the browser must not correct what the learner writes */
export const FrInput = (p: InputHTMLAttributes<HTMLInputElement>) => <input autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} {...p} className="w-full rounded-lg border border-fr-line bg-surface px-3 py-3 text-xl outline-none focus:border-fr-blue disabled:opacity-80" />

/** Answer buttons: green and red once `checked` */
export function Choices({ options, answer, given, checked, pick, label }: { options: string[]; answer: string; given: string; checked: boolean; pick: (o: string) => void; label?: (o: string) => ReactNode }) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {options.map((o) => <button key={o} type="button" data-opt={o} aria-pressed={given === o} disabled={checked} onClick={() => pick(o)} className={`min-h-14 rounded-xl border-2 px-3 text-lg font-semibold ${checked && o === answer ? 'animate-pop border-green-600 bg-green-600/15' : checked && o === given ? 'animate-shake border-fr-red bg-fr-red/10' : given === o ? 'border-fr-blue bg-fr-blue/10' : 'border-fr-line hover:border-fr-blue'}`}>{label ? label(o) : o}</button>)}
    </div>
  )
}
/** Submit button of a question: "Check" first in practice, "Next" after it and in a test */
export function StepButton({ next, ready }: { next: boolean; ready: boolean }) {
  return <button data-next={next ? '' : undefined} data-check={next ? undefined : ''} disabled={!ready} className="btn btn-primary mt-4 disabled:opacity-40">{next ? <><Bi en="Next" np="अर्को" /> ❯</> : <Bi en="Check" np="जाँच्नुहोस्" />}</button>
}

export function Score({ ok, total, again }: { ok: number; total: number; again: () => void }) {
  return (
    <div data-score className="animate-pop p-4 text-center">
      <div className="text-5xl" aria-hidden="true">{ok / total >= 0.8 ? '🏆' : '💪'}</div>
      <p className="my-2 font-display text-3xl font-bold">{ok} / {total}</p>
      <button type="button" data-again onClick={again} className="btn btn-primary"><Bi en="Play again" np="फेरि खेल्नुहोस्" /></button>
    </div>
  )
}

/** A series of questions, then a score, or whatever `end` draws. `live`: count the stars while playing */
export function Run<I>({ make, live, ask, heard, onEnd, end }: {
  make: () => I[]
  live: boolean
  ask: (item: I, next: (r: Result<I>) => void) => ReactNode
  /** Plays the sound of a question as soon as it opens */
  heard?: (item: I) => void
  onEnd: (r: Result<I>[]) => void
  end?: (r: Result<I>[], again: () => void) => ReactNode
}) {
  const [items, setItems] = useState(make)
  const [res, setRes] = useState<Result<I>[]>([])
  const i = res.length
  const again = () => { setItems(make()); setRes([]) }
  if (i >= items.length) return end ? end(res, again) : <Score ok={count(res)} total={res.length} again={again} />
  const next = (r: Result<I>) => {
    const all = [...res, r]
    setRes(all)
    if (all.length === items.length) onEnd(all)
    else heard?.(items[all.length])
  }
  return (
    <div data-run>
      <div className="mb-4 flex items-center gap-3 text-sm text-fr-mute"><span className="h-2 flex-1 overflow-hidden rounded-full bg-fr-soft"><span className="block h-full bg-fr-blue transition-all" style={{ width: `${(i / items.length) * 100}%` }} /></span><span>{i + 1} / {items.length}{live && ` · ⭐ ${count(res)}`}</span></div>
      <div key={i}>{ask(items[i], next)}</div>
    </div>
  )
}

/** Say it before you see it, then judge yourself: browsers cannot reliably mark single letters */
export function SelfCheck<X>({ make, prompt, task, play, answer, question, done }: { make: () => X[]; prompt: (x: X) => ReactNode; task: Text; play: (x: X, slow: boolean) => void; answer: (x: X) => ReactNode; question: Text; done: Done }) {
  const [list, setList] = useState(make)
  const [i, setI] = useState(0)
  const [ok, setOk] = useState(0)
  const [shown, setShown] = useState(false)
  if (i >= list.length) return <Score ok={ok} total={list.length} again={() => { setList(make()); setI(0); setOk(0) }} />
  const x = list[i]
  const next = (good: boolean) => {
    const sum = ok + (good ? 1 : 0)
    setOk(sum)
    setShown(false)
    setI(i + 1)
    if (i + 1 === list.length) done(sum, list.length)
  }
  return (
    <div data-saygame>
      <div className="text-sm text-fr-mute">{i + 1} / {list.length} · ⭐ {ok}</div>
      <p className="my-3 font-display text-3xl font-bold [overflow-wrap:anywhere] sm:text-4xl" lang="fr">{prompt(x)}</p>
      <p className="mb-2"><BT t={task} /></p>
      <Recorder key={i} />
      {!shown ? <button data-show onClick={() => { setShown(true); play(x, false) }} className="btn btn-primary">👁 <Bi en="Show the answer" np="उत्तर हेर्नुहोस्" /></button> : (
        <div className="animate-slide-up rounded-xl bg-fr-soft p-4">
          {answer(x)}
          <button onClick={() => play(x, true)} className="btn btn-ghost my-2">🐢 <Bi en="Slowly" np="बिस्तारै" /></button>
          <p className="mb-2 font-semibold"><Bi en={question.en} np={question.np} /></p>
          <div className="flex flex-wrap gap-2"><button data-got onClick={() => next(true)} className="btn bg-green-700 text-white">✓ <Bi en="Yes" np="हो" /></button><button onClick={() => next(false)} className="btn btn-secondary">↻ <Bi en="Not yet" np="अझै भएन" /></button></div>
        </div>
      )}
    </div>
  )
}

/** Read a short text aloud, then show the letters that are silent or hidden */
export function RevealText({ rows, clean, mark, show, icon = '✂️' }: { icon?: string; rows: Row[]; clean: (m: string) => string; mark: (m: string) => ReactNode; show: Text }) {
  const [shown, setShown] = useState(false)
  return (
    <div data-story className="rounded-2xl border border-fr-line p-4">
      <div className="mb-3 flex flex-wrap gap-2"><button data-reveal aria-pressed={shown} onClick={() => setShown(!shown)} className="btn btn-primary">{shown ? <>🙈 <Bi en="Hide the marks" np="चिन्ह लुकाउनुहोस्" /></> : <>{icon} <Bi en={show.en} np={show.np} /></>}</button><button onClick={() => speakAll(rows.map((r) => clean(r[0])))} className="btn btn-secondary">🔊 <Bi en="Read it to me" np="पढेर सुनाउनुहोस्" /></button></div>
      <ul className="divide-y divide-fr-line">
        {rows.map(([m, en, np]) => <li key={m}><button onClick={() => speak(clean(m))} className="w-full py-2 text-left"><b lang="fr" className="text-lg text-fr-link">🔊 {shown ? mark(m) : clean(m)}</b><SoundText fr={clean(m)} className="block text-sm" /><span className="block text-[15px]">{en} · <span className="font-np">{np}</span></span></button></li>)}
      </ul>
    </div>
  )
}

export interface GameInfo { id: string; icon: string; en: string; np: string; t: Text }
/** Six activities with stars. Opens on the first one that has no star yet. */
export function GameBoard({ games, storeKey, children }: { games: readonly GameInfo[]; storeKey: string; children: (id: string, done: Done) => ReactNode }) {
  const { progress, markMemo } = useStore()
  const won = progress.memo[`${storeKey}:0`] ?? []
  const [g, setG] = useState(() => (games.find((x) => !won.includes(x.id)) ?? games[0]).id)
  const game = games.find((x) => x.id === g)!
  return (
    <div data-skillgames>
      <p className="font-semibold" data-stars>⭐ {games.filter((x) => won.includes(x.id)).length} / {games.length} · <Bi en="from easy to hard" np="सजिलोदेखि गाह्रो" /></p>
      <div className="my-4 grid grid-cols-2 gap-2 sm:grid-cols-3" role="group" aria-label="Activities">
        {games.map((x) => <button key={x.id} data-pick={x.id} aria-pressed={x.id === g} onClick={() => setG(x.id)} className={`min-h-16 rounded-xl border-2 px-2 py-2 font-bold ${x.id === g ? 'border-fr-blue bg-fr-blue text-white' : 'border-fr-line hover:border-fr-blue'}`}><span className="block text-2xl" aria-hidden="true">{won.includes(x.id) ? '⭐' : x.icon}</span><Bi en={x.en} np={x.np} /></button>)}
      </div>
      <div key={g} className="animate-slide-up rounded-2xl border-2 border-fr-blue p-4">
        <div className="mb-4 text-fr-mute"><BT t={game.t} /></div>
        {children(g, (ok, total) => { if (ok / total >= 0.8) markMemo(storeKey, 0, g) })}
      </div>
    </div>
  )
}

/** A test: no answers on the way, then the score, one bar per skill, and every mistake explained */
export function SkillTest<I>({ storeKey, make, ask, heard, tags, tagOf, miss, passText, onPass, practise }: {
  storeKey: string
  make: () => I[]
  ask: (item: I, next: (r: Result<I>) => void) => ReactNode
  heard?: (item: I) => void
  tags: readonly { id: string; icon: string; en: string; np: string }[]
  tagOf: (item: I) => string
  miss: (r: Result<I>) => ReactNode
  passText: Text
  onPass: () => void
  practise: ReactNode
}) {
  const { progress, saveScore } = useStore()
  const best = progress.best[storeKey]
  const need = (n: number) => Math.ceil(n * 0.8)
  return (
    <div data-skilltest data-nopop className="rounded-2xl border border-fr-line p-4 sm:p-5">
      <Run live={false} make={make} ask={ask} heard={heard} onEnd={(r) => { saveScore(storeKey, count(r)); if (count(r) >= need(r.length)) onPass() }} end={(r, again) => {
        const good = count(r) >= need(r.length)
        const wrong = r.filter((x) => !x.ok)
        return (
          <div data-report>
            <div className="text-center"><div className="text-5xl" aria-hidden="true">{good ? '🏆' : '💪'}</div><p className="my-2 font-display text-4xl font-bold">{count(r)} / {r.length}</p><p><BT t={good ? passText : { en: `You need ${need(r.length)} to pass. Practise the shortest bar, then try again.`, np: `उत्तीर्ण हुन ${need(r.length).toLocaleString('ne-NP')} चाहिन्छ। सबैभन्दा छोटो रेखा अभ्यास गरी फेरि प्रयास गर्नुहोस्।` }} /></p>{best !== undefined && <p className="text-sm text-fr-mute"><Bi en="Best" np="उत्कृष्ट" />: {best} / {r.length}</p>}</div>
            <ul className="my-5 space-y-2">
              {tags.map((x) => { const of = r.filter((y) => tagOf(y.item) === x.id); return of.length > 0 && <li key={x.id} data-skill={x.id} className="flex items-center gap-3 text-[15px]"><span className="w-36 shrink-0 font-semibold">{x.icon} <Bi en={x.en} np={x.np} /></span><span className="h-3 flex-1 overflow-hidden rounded-full bg-fr-soft"><span className="block h-full bg-green-600" style={{ width: `${(count(of) / of.length) * 100}%` }} /></span><span>{count(of)}/{of.length}</span></li> })}
            </ul>
            {wrong.length > 0 && <><h3 className="mb-2 font-display text-xl font-bold"><Bi en="Look at these again" np="यी फेरि हेर्नुहोस्" /></h3><ul className="divide-y divide-fr-line">{wrong.map((x, k) => <li key={k} data-miss className="space-y-1.5 py-3">{miss(x)}</li>)}</ul></>}
            <div className="mt-5 flex flex-wrap gap-2"><button data-again onClick={again} className="btn btn-primary">🔀 <Bi en="New test" np="नयाँ परीक्षा" /></button>{practise}</div>
          </div>
        )
      }} />
    </div>
  )
}
/** ❌ what you answered · ✅ the right answer */
export function MissLine({ given, answer }: { given: ReactNode; answer: ReactNode }) {
  return <p className="flex flex-wrap gap-x-5 font-semibold"><span className="text-fr-red">❌ {given}</span><span className="text-green-700 dark:text-green-400">✅ {answer}</span></p>
}
