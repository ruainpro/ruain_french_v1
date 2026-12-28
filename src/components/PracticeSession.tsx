// One practice session: flashcards, matching game, or a question run (quiz / listening / spelling / builder / mock exam).
import { LT } from './Doc'
import { BigSayCheck } from './SayCheck'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useStore } from '../lib/store'
import { speak } from '../lib/speech'
import { entryDev } from '../lib/frenchNumbers'
import { Bi, T, useT, type Key } from '../lib/i18n'
import { checkSpelling, generate, shuffle, skillOf, type Item, type Mode, type Pool, type Q, type Skill } from '../lib/practice'
import { EntryPicture, MemoLine, hasPicture } from './Visual'
import SpeakButton from './SpeakButton'
import Icon from './Icon'
import { sayFor } from '../lib/devanagari'

const ACCENTS = ['é', 'è', 'ê', 'à', 'â', 'ç', 'î', 'ô', 'û', 'ù', 'œ', "'"]

/** Meaning in the learner's language(s). */
function Meaning({ it, className = '' }: { it: Pick<Item, 'en' | 'np'>; className?: string }) {
  const { prefs } = useStore()
  if (prefs.uiLang === 'en') return <span className={className}>{it.en}</span>
  if (prefs.uiLang === 'np') return <span className={`font-np ${className}`}>{it.np}</span>
  return (
    <span className={className}>
      {it.en}
      <span className="block font-np text-[0.85em] font-normal opacity-80">{it.np}</span>
    </span>
  )
}

function Shell({ title, progress, right, onExit, children }: { title: ReactNode; progress: number; right?: ReactNode; onExit: () => void; children: ReactNode }) {
  const t = useT()
  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-3 flex items-center gap-3">
        <button onClick={onExit} aria-label={t('quit')} title={t('quit')} className="grid size-10 shrink-0 place-items-center rounded-xl bg-fr-soft hover:brightness-95">
          <Icon name="close" />
        </button>
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-semibold text-fr-mute">{title}</div>
          <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-fr-soft">
            <div className="h-full rounded-full bg-gradient-to-r from-fr-blue to-fr-red transition-all" style={{ width: `${Math.round(progress * 100)}%` }} />
          </div>
        </div>
        {right}
      </div>
      {children}
    </div>
  )
}

/* ───────────── Flashcards: repeat until every card is "known" ───────────── */

function Flashcards({ items, title, onExit, onComplete }: { items: Item[]; title: ReactNode; onExit: () => void; onComplete: (pct: number) => void }) {
  const { prefs, recordAnswer } = useStore()
  const [queue, setQueue] = useState(() => shuffle(items))
  const [flipped, setFlipped] = useState(false)
  const [reverse, setReverse] = useState(false)
  const [firstTry, setFirstTry] = useState(() => new Set<string>())
  const [missed, setMissed] = useState(() => new Set<string>())
  const finished = useRef(false)
  const card = queue[0]

  useEffect(() => {
    if (card && !reverse) speak(card.fr, prefs.slow)
  }, [card, reverse, prefs.slow])

  useEffect(() => {
    if (!card && !finished.current) {
      finished.current = true
      onComplete(Math.round((firstTry.size / items.length) * 100))
    }
  }, [card, firstTry, items.length, onComplete])

  if (!card)
    return (
      <Done emoji="🎉" k="perfect" onExit={onExit} onAgain={() => { finished.current = false; setQueue(shuffle(items)); setFirstTry(new Set()); setMissed(new Set()) }} />
    )

  const answer = (knew: boolean) => {
    recordAnswer(card.fr, knew)
    if (knew && !missed.has(card.fr)) setFirstTry((s) => new Set(s).add(card.fr))
    if (!knew) setMissed((s) => new Set(s).add(card.fr))
    setFlipped(false)
    setQueue((q) => (knew ? q.slice(1) : [...q.slice(1), q[0]]))
  }

  const front = reverse ? (
    <>
      {hasPicture(card) && <EntryPicture e={card} size="lg" />}
      <Meaning it={card} className="mt-4 block text-2xl font-semibold" />
    </>
  ) : (
    <>
      {hasPicture(card) && <EntryPicture e={card} size="lg" />}
      <div className="mt-4 font-display text-4xl font-bold text-fr-link sm:text-5xl">{card.fr}</div>
    </>
  )

  return (
    <Shell
      title={title}
      progress={1 - queue.length / items.length}
      onExit={onExit}
      right={<span className="text-sm font-semibold text-fr-mute">{queue.length} <T k="cardsLeft" /></span>}
    >
      <div className="mb-3 flex justify-center">
        <div className="flex rounded-xl bg-fr-soft p-1 text-sm font-semibold">
          <button onClick={() => { setReverse(false); setFlipped(false) }} aria-pressed={!reverse} className={`rounded-lg px-3 py-1.5 ${!reverse ? 'bg-surface shadow' : 'text-fr-mute'}`}>FR → EN/ने</button>
          <button onClick={() => { setReverse(true); setFlipped(false) }} aria-pressed={reverse} className={`rounded-lg px-3 py-1.5 ${reverse ? 'bg-surface shadow' : 'text-fr-mute'}`}>EN/ने → FR</button>
        </div>
      </div>
      <button
        onClick={() => { setFlipped((f) => !f); if (!flipped && reverse) speak(card.fr, prefs.slow) }}
        className="block min-h-80 w-full rounded-3xl border-2 border-fr-line bg-surface p-6 text-center shadow-xl shadow-fr-blue/5 transition hover:border-fr-blue/40 sm:p-10"
      >
        <div key={card.fr + flipped} className="animate-pop flex flex-col items-center">
          {front}
          {flipped ? (
            <div className="mt-5 w-full space-y-1 border-t border-fr-line pt-5">
              {reverse && <div className="font-display text-3xl font-bold text-fr-link">{card.fr}</div>}
              <div className="text-fr-mute">{sayFor(card)}<span className="font-np"> · {entryDev(card)}</span></div>
              {!reverse && <Meaning it={card} className="block text-xl font-semibold" />}
              <MemoLine e={card} className="mx-auto mt-3 inline-block" />
            </div>
          ) : (
            <div className="mt-6 text-sm text-fr-mute"><T k="tapToFlip" /></div>
          )}
        </div>
      </button>
      <div className="mt-3 flex justify-center"><SpeakButton text={card.fr} label /></div>
      {flipped && (
        <div className="animate-slide-up mt-4 grid grid-cols-2 gap-3">
          <button onClick={() => answer(false)} className="min-h-14 rounded-2xl border-2 border-fr-red font-semibold text-fr-red">↺ <T k="notYet" /></button>
          <button onClick={() => answer(true)} className="min-h-14 rounded-2xl bg-green-600 font-semibold text-white">✓ <T k="knowIt" /></button>
        </div>
      )}
    </Shell>
  )
}

/* ───────────── Match pairs ───────────── */

function MatchGame({ items, title, onExit, onComplete }: { items: Item[]; title: ReactNode; onExit: () => void; onComplete: (pct: number) => void }) {
  const { recordAnswer } = useStore()
  const rounds = useMemo(() => {
    const list = shuffle(items).slice(0, 15)
    const out: Item[][] = []
    for (let i = 0; i < list.length; i += 5) out.push(list.slice(i, i + 5))
    return out
  }, [items])
  const [round, setRound] = useState(0)
  const [right, setRight] = useState<Item[]>(() => shuffle(rounds[0] ?? []))
  const [matched, setMatched] = useState<Set<string>>(new Set())
  const [sel, setSel] = useState<string | null>(null)
  const [wrong, setWrong] = useState<string | null>(null)
  const [mistakes, setMistakes] = useState(0)
  const [done, setDone] = useState(false)
  const left = rounds[round] ?? []
  const totalPairs = rounds.reduce((a, r) => a + r.length, 0)

  const pick = (fr: string) => {
    if (!sel) return
    if (fr === sel) {
      const next = new Set(matched).add(fr)
      setMatched(next)
      setSel(null)
      speak(fr)
      if (left.every((x) => next.has(x.fr))) {
        setTimeout(() => {
          if (round + 1 < rounds.length) {
            setRound(round + 1)
            setRight(shuffle(rounds[round + 1]))
            setMatched(new Set())
          } else {
            setDone(true)
            onComplete(Math.round((totalPairs / (totalPairs + mistakes)) * 100))
          }
        }, 500)
      }
    } else {
      recordAnswer(sel, false)
      setMistakes((m) => m + 1)
      setWrong(fr)
      setTimeout(() => setWrong(null), 500)
    }
  }

  if (done) return <Done emoji="🧩" k="perfect" extra={<p className="text-fr-mute"><T k="mistakes" />: {mistakes}</p>} onExit={onExit} />

  const btn = 'min-h-14 w-full rounded-xl border-2 px-3 py-2 text-left font-semibold transition'
  return (
    <Shell title={title} progress={(round + matched.size / Math.max(left.length, 1)) / rounds.length} onExit={onExit} right={<span className="text-sm font-semibold text-fr-red">✗ {mistakes}</span>}>
      <p className="mb-4 text-center text-fr-mute"><T k="matchTitle" /></p>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          {left.map((x) => (
            <button
              key={x.fr}
              disabled={matched.has(x.fr)}
              onClick={() => { setSel(x.fr); speak(x.fr) }}
              className={`${btn} font-display ${matched.has(x.fr) ? 'border-green-600 bg-green-50 text-green-700 opacity-60 dark:bg-green-500/10 dark:text-green-400' : sel === x.fr ? 'border-fr-blue bg-fr-soft' : 'border-fr-line bg-surface hover:border-fr-blue/50'}`}
            >
              {x.fr}
            </button>
          ))}
        </div>
        <div className="space-y-2">
          {right.map((x) => (
            <button
              key={x.fr}
              disabled={matched.has(x.fr)}
              onClick={() => pick(x.fr)}
              className={`${btn} ${matched.has(x.fr) ? 'border-green-600 bg-green-50 opacity-60 dark:bg-green-500/10' : wrong === x.fr ? 'border-fr-red bg-red-50 dark:bg-red-500/10' : 'border-fr-line bg-surface hover:border-fr-blue/50'}`}
            >
              <span className="flex items-center gap-2">
                {hasPicture(x) && !x.sentence && <span className="shrink-0"><EntryPicture e={x} size="sm" /></span>}
                <Meaning it={x} className="text-sm" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </Shell>
  )
}

/* ───────────── Question runner (quiz, listening, picture, spelling, builder, mock) ───────────── */

interface Answer {
  q: Q
  correct: boolean
  given: string
}

const SKILL_LABEL: Record<Skill, Key> = { listening: 'skillListening', reading: 'skillReading', writing: 'skillWriting', speaking: 'skillSpeaking', grammar: 'skillGrammar' }

function QuizRunner({ pool, mode, count, timed, title, onExit, onComplete }: { pool: Pool; mode: Mode; count: number; timed: boolean; title: ReactNode; onExit: () => void; onComplete: (pct: number) => void }) {
  const { prefs, recordAnswer, recordSkill } = useStore()
  const t = useT()
  const [seed, setSeed] = useState(0)
  const qs = useMemo(() => (seed >= 0 ? generate(pool, mode, count) : []), [pool, mode, count, seed])
  const [i, setI] = useState(0)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [picked, setPicked] = useState<string | null>(null)
  const [typed, setTyped] = useState('')
  const [built, setBuilt] = useState<number[]>([])
  const [spellResult, setSpellResult] = useState<'right' | 'accents' | 'wrong' | null>(null)
  const limit = qs.length * (mode === 'mock' ? 30 : 25)
  const [left, setLeft] = useState(limit)
  const finished = i >= qs.length || (timed && left <= 0)
  const reported = useRef(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const q = qs[i]

  // Timer
  useEffect(() => {
    if (!timed || finished) return
    const id = setInterval(() => setLeft((s) => s - 1), 1000)
    return () => clearInterval(id)
  }, [timed, finished])

  // Auto-play audio where hearing is the point
  useEffect(() => {
    if (!q || finished) return
    if (q.type === 'listen' || q.type === 'meaning') speak(q.answer, prefs.slow)
    if (q.type === 'given' && q.given?.listen) speak(q.given.listen, prefs.slow)
  }, [q, finished, prefs.slow])

  const score = answers.filter((a) => a.correct).length
  useEffect(() => {
    if (finished && !reported.current && qs.length) {
      reported.current = true
      onComplete(Math.round((score / qs.length) * 100))
    }
  }, [finished, score, qs.length, onComplete])

  if (qs.length === 0) return <Done emoji="🤷" k="nothingToPractise" onExit={onExit} />

  if (finished)
    return (
      <Results
        answers={answers}
        total={qs.length}
        timeUp={timed && left <= 0 && i < qs.length}
        onExit={onExit}
        onAgain={() => {
          reported.current = false
          setSeed((s) => s + 1)
          setI(0)
          setAnswers([])
          setPicked(null)
          setTyped('')
          setBuilt([])
          setSpellResult(null)
          setLeft(limit)
        }}
      />
    )

  const answered = picked !== null || spellResult !== null
  const commit = (given: string, correct: boolean) => {
    if (q.item) recordAnswer(q.item.fr, correct)
    recordSkill(skillOf(q), correct)
    setAnswers((a) => [...a, { q, correct, given }])
  }
  const choose = (key: string) => {
    if (answered) return
    setPicked(key)
    commit(key, key === q.answer)
    if (q.type !== 'given') speak(q.answer, prefs.slow)
  }
  const checkTyped = (text: string) => {
    if (answered || !text.trim()) return
    const r = checkSpelling(text, q.answer)
    setSpellResult(r)
    commit(text, r !== 'wrong')
    speak(q.answer, prefs.slow)
  }
  const next = () => {
    setPicked(null)
    setTyped('')
    setBuilt([])
    setSpellResult(null)
    setI((n) => n + 1)
  }
  const insertAccent = (c: string) => {
    const el = inputRef.current
    if (!el) return setTyped((v) => v + c)
    const s = el.selectionStart ?? typed.length
    const e = el.selectionEnd ?? typed.length
    setTyped(typed.slice(0, s) + c + typed.slice(e))
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(s + 1, s + 1) })
  }

  const it = q.item
  const mm = Math.floor(Math.max(left, 0) / 60)
  const ss = String(Math.max(left, 0) % 60).padStart(2, '0')

  const prompt: Record<string, { k: Key; body: ReactNode }> = {
    meaning: { k: 'chooseMeaning', body: it && <><div className="font-display text-4xl font-bold text-fr-link">{it.fr}</div><div className="mt-3 flex justify-center"><SpeakButton text={it.fr} /></div></> },
    french: { k: 'chooseFrench', body: it && <>{hasPicture(it) && !it.sentence && <div className="mb-3"><EntryPicture e={it} size="md" /></div>}<Meaning it={it} className="block text-2xl font-semibold" /></> },
    listen: { k: 'chooseHeard', body: it && <ListenButtons text={it.fr} /> },
    picture: { k: 'choosePicture', body: it && <EntryPicture e={it} size="lg" /> },
    spell: { k: 'chooseFrench', body: it && <>{hasPicture(it) && !it.sentence && <div className="mb-3"><EntryPicture e={it} size="md" /></div>}<Meaning it={it} className="block text-2xl font-semibold" /></> },
    speak: { k: 'sayThis', body: it && <><Meaning it={it} className="block text-xl font-semibold" /><div className="mt-3 font-display text-3xl font-bold text-fr-link">{it.fr}</div>{(prefs.showSay || prefs.showDev) && <div className="mt-1 text-fr-mute">{prefs.showSay && sayFor(it)}{prefs.showDev && <span className="font-np">{prefs.showSay && it.say ? ' · ' : ''}{entryDev(it)}</span>}</div>}<div className="mt-3 flex justify-center"><SpeakButton text={it.fr} /></div></> },
    build: { k: 'buildSentence', body: it && <Meaning it={it} className="block text-xl font-semibold" /> },
    given: { k: 'question', body: q.given && <><div className="font-display text-2xl font-semibold"><LT en={q.given.question} np={q.given.questionNp} /></div>{q.given.listen && <div className="mt-4"><ListenButtons text={q.given.listen} /></div>}</> },
  }
  const p = prompt[q.type]

  return (
    <Shell
      title={title}
      progress={i / qs.length}
      onExit={onExit}
      right={
        timed ? (
          <span className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 font-mono text-sm font-bold ${left < 30 ? 'bg-fr-red text-white' : 'bg-fr-soft'}`} aria-label="time left">
            <Icon name="clock" className="size-4" /> {mm}:{ss}
          </span>
        ) : (
          <span className="text-sm font-semibold text-fr-mute">{i + 1}/{qs.length}</span>
        )
      }
    >
      <div className="rounded-3xl border border-fr-line bg-surface p-5 shadow-lg shadow-fr-blue/5 sm:p-8">
        <div className="mb-1 flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-fr-mute">
          <T k={p.k} />
          {mode === 'mock' && <T k={SKILL_LABEL[skillOf(q)]} />}
        </div>
        <div key={i} className="animate-pop py-4 text-center">{p.body}</div>

        {/* Multiple choice */}
        {q.options && (
          <div className="grid gap-2.5 sm:grid-cols-2">
            {!answered && <Keys n={q.options.length} onPick={(n) => choose(q.options![n].key)} />}
            {q.options.map((o, n) => {
              const state = !answered ? 'border-fr-line hover:border-fr-blue/50' : o.key === q.answer ? 'border-green-600 bg-green-50 dark:bg-green-500/15' : o.key === picked ? 'border-fr-red bg-red-50 dark:bg-red-500/15' : 'border-fr-line opacity-50'
              return (
                <button key={o.key} onClick={() => choose(o.key)} className={`relative min-h-14 rounded-xl border-2 bg-surface px-3 py-2 text-lg font-semibold ${state}`}>
                  <span className="absolute left-2 top-1.5 hidden text-[10px] font-bold text-fr-mute sm:block" aria-hidden="true">{n + 1}</span>
                  {q.type === 'meaning' && o.item ? <Meaning it={o.item} className="text-base" /> : q.given ? <LT en={o.key} /> : o.key}
                </button>
              )
            })}
          </div>
        )}

        {/* Speaking */}
        {q.type === 'speak' && (
          <div className="space-y-3">
            <BigSayCheck key={i} text={q.answer} disabled={answered} onResult={(r) => { setPicked(r.heard || '…'); commit(r.heard, r.grade !== 'retry') }} />
            {!answered && (
              <div className="text-center">
                <button onClick={() => { setPicked(''); commit('', false) }} className="text-sm font-semibold text-fr-mute hover:underline"><Bi en="Skip (no microphone)" np="छाड्नुहोस् (माइक छैन)" /></button>
              </div>
            )}
          </div>
        )}

        {/* Spelling */}
        {q.type === 'spell' && (
          <form onSubmit={(e) => { e.preventDefault(); checkTyped(typed) }} className="space-y-3">
            <div className="flex justify-center"><SpeakButton text={q.answer} /></div>
            <input
              ref={inputRef}
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              disabled={answered}
              autoFocus
              autoCapitalize="none"
              autoComplete="off"
              spellCheck={false}
              placeholder={t('typeFrench')}
              className={`min-h-14 w-full rounded-xl border-2 bg-surface px-4 text-center font-display text-2xl outline-none ${spellResult === 'right' ? 'border-green-600' : spellResult === 'accents' ? 'border-amber-500' : spellResult === 'wrong' ? 'border-fr-red' : 'border-fr-line focus:border-fr-blue'}`}
            />
            {!answered && (
              <div className="flex flex-wrap justify-center gap-1">
                {ACCENTS.map((c) => (
                  <button type="button" key={c} onMouseDown={(e) => e.preventDefault()} onClick={() => insertAccent(c)} className="min-h-10 min-w-10 rounded-lg border border-fr-line bg-surface font-display text-lg hover:border-fr-blue">{c}</button>
                ))}
              </div>
            )}
            {!answered && (
              <div className="flex gap-2">
                <button type="button" onClick={() => setTyped(q.answer.slice(0, Math.max(typed.length + 1, 2)))} className="min-h-12 rounded-xl bg-fr-soft px-4 font-semibold">💡 <T k="hint" /></button>
                <button type="submit" className="min-h-12 flex-1 rounded-xl bg-fr-blue font-semibold text-white"><T k="check" /></button>
              </div>
            )}
          </form>
        )}

        {/* Sentence builder */}
        {q.type === 'build' && q.tokens && (
          <div className="space-y-4">
            <div className={`flex min-h-16 flex-wrap items-center gap-2 rounded-xl border-2 border-dashed p-3 ${spellResult === 'right' ? 'border-green-600' : spellResult ? 'border-fr-red' : 'border-fr-line'}`}>
              {built.map((ti, j) => (
                <button key={j} disabled={answered} onClick={() => setBuilt(built.filter((_, x) => x !== j))} className="rounded-lg bg-fr-blue px-3 py-2 font-display text-lg font-semibold text-white">
                  {q.tokens![ti]}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {q.tokens.map((tok, ti) => (
                <button
                  key={ti}
                  disabled={built.includes(ti) || answered}
                  onClick={() => { setBuilt([...built, ti]); speak(tok, prefs.slow) }}
                  className="rounded-lg border-2 border-fr-line bg-surface px-3 py-2 font-display text-lg font-semibold disabled:opacity-25"
                >
                  {tok}
                </button>
              ))}
            </div>
            {!answered && (
              <div className="flex gap-2">
                <button onClick={() => setBuilt([])} className="min-h-12 rounded-xl bg-fr-soft px-4 font-semibold"><T k="clear" /></button>
                <button
                  disabled={built.length !== q.tokens.length}
                  onClick={() => checkTyped(built.map((x) => q.tokens![x]).join(' '))}
                  className="min-h-12 flex-1 rounded-xl bg-fr-blue font-semibold text-white disabled:opacity-40"
                >
                  <T k="check" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Feedback */}
        {answered && (
          <div className="animate-slide-up mt-5 rounded-2xl bg-fr-soft/60 p-4" aria-live="polite">
            {(() => {
              const last = answers[answers.length - 1]
              if (spellResult === 'accents') return <p className="font-semibold text-amber-600">⚠️ <T k="almostAccents" /> <span className="font-display text-lg">{q.answer}</span></p>
              return last?.correct ? (
                <p className="font-semibold text-green-700 dark:text-green-400">✅ <T k="correct" /></p>
              ) : (
                <p className="font-semibold text-fr-red">❌ <T k="theAnswerIs" />: <span className="font-display text-lg text-ink">{q.answer}</span></p>
              )
            })()}
            {it && (
              <div className="mt-1 text-sm text-fr-mute">
                {it.fr} · {sayFor(it)} · <span className="font-np">{entryDev(it)}</span> · <Meaning it={it} className="inline" />
              </div>
            )}
            {it && <MemoLine e={it} className="mt-2" />}
            {q.given?.why && <div className="mt-2 text-sm">💡 <LT en={q.given.why} np={q.given.whyNp} /></div>}
            <button onClick={next} autoFocus className="mt-3 min-h-12 w-full rounded-xl bg-fr-blue font-semibold text-white">
              <T k="next" /> ›
            </button>
          </div>
        )}
      </div>
    </Shell>
  )
}

/** Keys 1–4 pick an answer (ignored while typing in a field). */
function Keys({ n, onPick }: { n: number; onPick: (i: number) => void }) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.metaKey || e.ctrlKey || e.altKey) return
      const i = '123456'.indexOf(e.key)
      if (i >= 0 && i < n) {
        e.preventDefault()
        onPick(i)
      }
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  })
  return null
}

function ListenButtons({ text }: { text: string }) {
  const { prefs } = useStore()
  return (
    <div className="flex justify-center gap-3">
      <button onClick={() => speak(text, prefs.slow)} className="grid size-20 place-items-center rounded-full bg-fr-blue text-white shadow-lg shadow-fr-blue/25 active:scale-95" aria-label="Play">
        <Icon name="sound" className="size-9" />
      </button>
      <button onClick={() => speak(text, true)} className="grid size-14 place-items-center self-center rounded-full bg-fr-soft text-2xl active:scale-95" aria-label="Play slowly" title="Slow">
        🐢
      </button>
    </div>
  )
}

function Done({ emoji, k, extra, onExit, onAgain }: { emoji: string; k: Key; extra?: ReactNode; onExit: () => void; onAgain?: () => void }) {
  return (
    <div className="mx-auto max-w-xl rounded-3xl border border-fr-line bg-surface p-10 text-center">
      <div className="text-6xl">{emoji}</div>
      <p className="mt-3 text-xl font-semibold"><T k={k} stack /></p>
      {extra}
      <div className="mt-6 flex justify-center gap-2">
        {onAgain && <button onClick={onAgain} className="min-h-11 rounded-xl bg-fr-soft px-4 font-semibold"><T k="practiseAgain" /></button>}
        <button onClick={onExit} className="min-h-11 rounded-xl bg-fr-blue px-5 font-semibold text-white"><T k="close" /></button>
      </div>
    </div>
  )
}

function Results({ answers, total, timeUp, onExit, onAgain }: { answers: Answer[]; total: number; timeUp: boolean; onExit: () => void; onAgain: () => void }) {
  const { isSaved, toggleWord } = useStore()
  const [savedMsg, setSavedMsg] = useState(false)
  const score = answers.filter((a) => a.correct).length
  const pct = Math.round((score / total) * 100)
  const wrong = answers.filter((a) => !a.correct)
  const skills = (['listening', 'reading', 'writing', 'speaking', 'grammar'] as Skill[])
    .map((s) => {
      const of = answers.filter((a) => skillOf(a.q) === s)
      return { s, n: of.length, ok: of.filter((a) => a.correct).length }
    })
    .filter((x) => x.n > 0)
  const msg: Key = pct >= 80 ? 'quizGreat' : pct >= 50 ? 'quizGood' : 'quizLow'
  const missedItems = wrong.map((a) => a.q.item).filter((x): x is Item => !!x && !x.sentence)

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div className="rounded-3xl border border-fr-line bg-surface p-6 text-center sm:p-8">
        {timeUp && <p className="mb-2 font-semibold text-fr-red">⏰ <T k="timeUp" /></p>}
        <div className="text-sm font-semibold uppercase tracking-wide text-fr-mute"><T k="yourResult" /></div>
        <div className="relative mx-auto mt-3 grid size-36 place-items-center rounded-full" style={{ background: `conic-gradient(${pct >= 80 ? '#16a34a' : pct >= 50 ? '#f59e0b' : 'var(--color-fr-red)'} ${pct * 3.6}deg, var(--color-fr-soft) 0)` }}>
          <div className="grid size-28 place-items-center rounded-full bg-surface">
            <div>
              <div className="font-display text-4xl font-bold">{pct}%</div>
              <div className="text-sm text-fr-mute">{score}/{total}</div>
            </div>
          </div>
        </div>
        <p className="mt-4 text-lg"><T k={msg} stack /></p>

        {skills.length > 1 && (
          <div className="mt-6 space-y-2 text-left">
            <div className="text-sm font-semibold text-fr-mute"><T k="bySkill" /></div>
            {skills.map((x) => (
              <div key={x.s}>
                <div className="flex justify-between text-sm"><T k={SKILL_LABEL[x.s]} /><span className="font-semibold">{x.ok}/{x.n}</span></div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-fr-soft"><div className="h-full rounded-full bg-fr-blue" style={{ width: `${(x.ok / x.n) * 100}%` }} /></div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button onClick={onAgain} className="min-h-11 rounded-xl bg-fr-blue px-5 font-semibold text-white">↺ <T k="practiseAgain" /></button>
          <button onClick={onExit} className="min-h-11 rounded-xl bg-fr-soft px-5 font-semibold"><T k="close" /></button>
        </div>
      </div>

      {wrong.length > 0 && (
        <div className="rounded-3xl border border-fr-line bg-surface p-5">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <h3 className="mr-auto font-display text-lg font-semibold"><T k="reviewMistakes" /> ({wrong.length})</h3>
            {missedItems.length > 0 && (
              <button
                onClick={() => {
                  missedItems.forEach((x) => !isSaved(x.fr) && toggleWord({ fr: x.fr, say: x.say, dev: x.dev, en: x.en, np: x.np, lessonId: x.lessonId }))
                  setSavedMsg(true)
                }}
                disabled={savedMsg}
                className="min-h-10 rounded-xl bg-fr-soft px-3 text-sm font-semibold disabled:opacity-60"
              >
                ⭐ <T k={savedMsg ? 'savedMissed' : 'saveMissed'} />
              </button>
            )}
          </div>
          <ul className="divide-y divide-fr-line">
            {wrong.map((a, j) => (
              <li key={j} className="flex items-center gap-3 py-3">
                <div className="min-w-0 flex-1">
                  {a.q.item ? (
                    <>
                      <div className="font-display text-lg font-semibold text-fr-link">{a.q.item.fr}</div>
                      <Meaning it={a.q.item} className="text-sm" />
                    </>
                  ) : (
                    <>
                      <div className="text-sm text-fr-mute">{a.q.given && <LT en={a.q.given.question} inline />}</div>
                      <div className="font-display text-lg font-semibold text-fr-link">{a.q.answer}</div>
                    </>
                  )}
                  <div className="text-xs text-fr-red line-through">{a.given}</div>
                </div>
                <SpeakButton text={a.q.item?.fr ?? a.q.given?.listen ?? a.q.answer} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

/* ───────────── Public component ───────────── */

export default function PracticeSession(props: { pool: Pool; mode: Mode; count: number; timed?: boolean; title: ReactNode; onExit: () => void; onComplete?: (pct: number) => void }) {
  const { pool, mode, count, timed = false, title, onExit } = props
  const cb = useRef(props.onComplete)
  useEffect(() => {
    cb.current = props.onComplete
  })
  const [onComplete] = useState(() => (pct: number) => cb.current?.(pct))
  const flashItems = useMemo(() => (count ? shuffle(pool.items).slice(0, count) : pool.items), [pool, count])

  if (mode === 'flash') return <Flashcards items={flashItems} title={title} onExit={onExit} onComplete={onComplete} />
  if (mode === 'match') return <MatchGame items={pool.items} title={title} onExit={onExit} onComplete={onComplete} />
  return <QuizRunner pool={pool} mode={mode} count={count} timed={timed || mode === 'mock'} title={title} onExit={onExit} onComplete={onComplete} />
}

/** Full-screen overlay for practice launched from inside a lesson. */
export function PracticeOverlay({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-fr-bg px-4 pb-[calc(env(safe-area-inset-bottom)+2rem)] pt-[calc(env(safe-area-inset-top)+1rem)]" role="dialog" aria-modal="true">
      {children}
    </div>
  )
}
