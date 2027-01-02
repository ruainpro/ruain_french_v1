// Quick read: made for a phone and a short break. Choose the minutes, swipe the cards, stop at any time.
// ?go=1 opens the saved deck on the full screen, so the phone's Back gesture closes it.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { getLevel, LEVELS, topicsOf } from '../data/levels'
import { readingsOf } from '../data/levels/reading'
import { cardsOf, isRead, loadDeck, minutesOf, partOf, plan, pocketKey, saveDeck, speechOf, type Deck, type PocketCard } from '../lib/pocket'
import { speak, speakAll } from '../lib/speech'
import { useStore } from '../lib/store'
import { useVocab } from '../lib/useVocab'
import { Bi } from '../lib/i18n'
import { isFrench } from '../lib/french'
import { BT, DocPage, DocTitle, H2, LT, More, Tabs } from '../components/Doc'
import { Formula } from '../components/LevelPics'
import { Fr, SoundText, spoken } from '../components/Sound'
import PhoneHelp from '../components/PhoneHelp'

const TIMES = [5, 10, 15, 30]
const shuffle = <X,>(a: X[]) => a.map((x) => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map((x) => x[1])

/* ---------- One card ---------- */
function Meaning({ row, on }: { row: readonly string[]; on: boolean }) {
  return on
    ? <span data-shown className="mt-2 block text-lg text-green-800 dark:text-green-300"><BT t={{ en: row[1], np: row[2] }} /></span>
    : <span className="mt-2 block text-sm text-fr-mute">👆 <Bi en="Tap to hear it and see the meaning" np="थिचेर सुन्नुहोस् र अर्थ हेर्नुहोस्" /></span>
}

/** A French line: tap to hear it and see what it means */
function Line({ row, show, big = false }: { row: readonly string[]; show: boolean; big?: boolean }) {
  const { prefs } = useStore()
  const [open, setOpen] = useState(false)
  return (
    <button type="button" data-fr data-tapline onClick={() => { speak(spoken(row[0]), prefs.slow); setOpen(true) }} className={`block w-full text-left ${big ? 'py-6' : 'border-b border-fr-line px-1 py-2.5'}`}>
      <span lang="fr" className={`block font-display font-bold leading-snug ${big ? 'text-4xl' : 'text-xl'}`}>{row[0]}</span>
      <SoundText fr={row[0]} className={`block ${big ? 'mt-3 text-xl leading-8' : 'text-[15px]'}`} />
      {(big || open || show) && <Meaning row={row} on={open || show} />}
    </button>
  )
}

function Ask({ q }: { q: Extract<PocketCard, { k: 'quiz' }>['q'] }) {
  const [options] = useState(() => shuffle(q.options))
  const [pick, setPick] = useState('')
  return (
    <div>
      <div className="mb-4 font-display text-2xl font-bold"><LT en={q.question} np={q.questionNp} /></div>
      <div className="grid gap-3">
        {options.map((o) => (
          <button key={o} type="button" data-option disabled={!!pick} onClick={() => setPick(o)} className={`min-h-14 rounded-2xl border-2 px-4 py-2 text-left text-lg font-semibold ${!pick ? 'border-fr-line bg-surface' : o === q.answer ? 'border-green-600 bg-green-600/10' : o === pick ? 'border-fr-red bg-fr-red/10' : 'border-fr-line opacity-50'}`}>
            {pick && o === q.answer && '✅ '}{pick === o && o !== q.answer && '❌ '}<LT en={o} />
          </button>
        ))}
      </div>
      {pick && q.why && <p className="mt-4 rounded-2xl bg-fr-soft p-4 text-base">💡 <LT en={q.why} np={q.whyNp} /></p>}
      {pick && isFrench(q.answer) && <div className="mt-3"><Fr fr={q.answer} className="font-semibold" /></div>}
    </div>
  )
}

function CardBody({ c, show, next }: { c: PocketCard; show: boolean; next: () => void }) {
  const { prefs } = useStore()
  const { learn } = useVocab()
  const [open, setOpen] = useState(false)
  const tag = (icon: string, en: string, np: string) => <p className="mb-3 text-sm font-semibold text-fr-mute">{icon} <Bi en={en} np={np} /></p>
  if (c.k === 'title') return (
    <div className="text-center">
      <div className="text-7xl" aria-hidden="true">{c.emoji}</div>
      <p className="mt-4 text-sm font-semibold text-fr-mute">{c.level} · <Bi en="Lesson" np="पाठ" /></p>
      <h2 className="mt-1 font-display text-3xl font-bold"><BT t={c.t} /></h2>
      <div className="mt-4"><Fr fr={c.fr} className="text-xl font-semibold text-fr-link" /></div>
      {c.what && <p className="mt-5 text-lg leading-8"><BT t={c.what} /></p>}
    </div>
  )
  if (c.k === 'rule') return (
    <div>{tag('🧩', 'How it is formed', 'कसरी बन्छ')}<Formula lines={c.formula} />
      <ol className="list-decimal space-y-3 pl-6 text-[17px] leading-7 marker:font-bold marker:text-fr-link">{c.how.map((t) => <li key={t.en}><BT t={t} /></li>)}</ol>
    </div>
  )
  if (c.k === 'why') return (
    <div className="space-y-6">
      <div>{tag('❓', 'Why', 'किन')}<p className="text-xl leading-8"><BT t={c.why} /></p></div>
      <div className="rounded-2xl border-2 border-amber-500/60 bg-amber-500/10 p-4">{tag('🧠', 'Trick to remember', 'सम्झने तरिका')}<p className="text-xl leading-8"><BT t={c.memo} /></p></div>
    </div>
  )
  if (c.k === 'table') return <div>{tag('📋', 'Tap a line to hear it', 'लाइन थिचेर सुन्नुहोस्')}{c.rows.map((r) => <Line key={r[0]} row={r} show={show} />)}</div>
  if (c.k === 'say') return <div>{tag('💬', 'Read it aloud first', 'पहिले ठूलो स्वरले पढ्नुहोस्')}<Line row={c.row} show={show} big /></div>
  if (c.k === 'wrong') return (
    <div>{tag('⚠️', 'Common mistakes', 'सामान्य गल्ती')}
      <div className="space-y-4">{c.rows.map((w) => (
        <div key={w.yes} className="rounded-2xl border border-fr-line p-4">
          <p lang="fr" className="text-lg text-fr-red line-through">{w.no}</p>
          <Fr fr={w.yes} className="text-xl font-bold text-green-700 dark:text-green-400" icon={false} />
          <p className="mt-1.5 text-base"><BT t={w.why} /></p>
        </div>
      ))}</div>
    </div>
  )
  if (c.k === 'quiz') return <div>{tag('✅', 'Quick question', 'छिटो प्रश्न')}<Ask q={c.q} /></div>
  if (c.k === 'text') return (
    <div>{tag('📖', 'Read, then tap a line for its meaning', 'पढ्नुहोस्, अनि अर्थका लागि लाइन थिच्नुहोस्')}
      <h2 className="mb-2 font-display text-2xl font-bold">{c.r.emoji} <BT t={c.r} /></h2>
      {c.r.lines.map((l, n) => <Line key={n} row={l.row} show={show} />)}
    </div>
  )
  const on = open || show
  const answer = (knew: boolean) => { learn(c.w, knew); next() }
  return (
    <div className="text-center">
      <button type="button" data-fr data-tapline onClick={() => { speak(spoken(c.w.fr), prefs.slow); setOpen(true) }} className="block w-full py-4">
        <span className="block text-7xl" aria-hidden="true">{c.w.pic}</span>
        <span lang="fr" className="mt-4 block font-display text-4xl font-bold">{c.w.fr}</span>
        <SoundText fr={c.w.fr} say={c.w.say} dev={c.w.dev} className="mt-2 block text-xl" />
        <Meaning row={['', c.w.en, c.w.np]} on={on} />
      </button>
      {on && c.w.ex[0] && <div className="mt-2 text-left"><Line row={c.w.ex[0]} show /></div>}
      {on && (
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button type="button" data-knew="0" onClick={() => answer(false)} className="btn min-h-14 border-2 border-amber-500 bg-amber-500/10"><Bi en="Not yet" np="अझै आएन" /></button>
          <button type="button" data-knew="1" onClick={() => answer(true)} className="btn min-h-14 border-2 border-green-600 bg-green-600/10"><Bi en="I know it" np="आउँछ" /></button>
        </div>
      )}
    </div>
  )
}

/* ---------- The deck ---------- */
function useAwake() {
  useEffect(() => {
    let lock: WakeLockSentinel | undefined
    let gone = false
    const ask = () => { if (document.visibilityState === 'visible') navigator.wakeLock?.request('screen').then((l) => { if (gone) void l.release(); else lock = l }).catch(() => {}) }
    ask()
    document.addEventListener('visibilitychange', ask)
    return () => { gone = true; document.removeEventListener('visibilitychange', ask); void lock?.release().catch(() => {}) }
  }, [])
}

function Player({ deck }: { deck: Deck }) {
  const { prefs, words, markDone } = useStore()
  const navigate = useNavigate()
  const [segs] = useState(deck.segs)
  // Words can change while the deck is open: the cards are fixed at the start
  const [cards] = useState(() => cardsOf(segs, words))
  const last = cards.length
  const [i, setI] = useState(Math.min(deck.i, last))
  const [show, setShow] = useState(false)
  const [auto, setAuto] = useState(false)
  const [left, setLeft] = useState(deck.mins * 60)
  const box = useRef<HTMLDivElement>(null)
  useAwake()

  const goTo = useCallback((n: number, smooth = true) => {
    const b = box.current
    b?.scrollTo({ left: Math.max(0, Math.min(last, n)) * b.clientWidth, behavior: smooth ? 'smooth' : 'instant' })
  }, [last])

  // Open at the saved card, and stay on it when the phone is turned
  const at = useRef(i)
  useEffect(() => { at.current = i }, [i])
  useEffect(() => {
    goTo(at.current, false)
    const turn = () => goTo(at.current, false)
    window.addEventListener('resize', turn)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('resize', turn); document.body.style.overflow = ''; if (typeof speechSynthesis !== 'undefined') speechSynthesis.cancel() }
  }, [goTo])

  // The place is saved at every card. A part counts as read when its last card was passed.
  useEffect(() => {
    saveDeck(i >= last ? null : { segs, i, mins: deck.mins })
    const before = cards[i - 1]
    if (before && before.seg !== cards[i]?.seg && before.seg[0] !== 'w') markDone(pocketKey(before.seg), 0)
  }, [i, last, segs, cards, deck.mins, markDone])

  useEffect(() => {
    if (!deck.mins) return
    const end = Date.now() + deck.mins * 60_000
    const t = setInterval(() => setLeft(Math.round((end - Date.now()) / 1000)), 1000)
    return () => clearInterval(t)
  }, [deck.mins])

  const card = cards[i] as PocketCard | undefined
  const listen = useCallback((slow = false) => { if (card) speakAll(speechOf(card), slow || prefs.slow) }, [card, prefs.slow])

  // Hands-free: says the French, waits for you to repeat, then turns the card
  useEffect(() => {
    if (!auto) return
    if (!card) { const t = setTimeout(() => setAuto(false)); return () => clearTimeout(t) }
    let t = 0
    let on = true
    const turn = (ms: number) => { if (on) { clearTimeout(t); t = window.setTimeout(() => goTo(i + 1), ms) } }
    const say = speechOf(card)
    if (say.length) speakAll(say, prefs.slow, (n) => { if (n < 0) turn(3000) })
    else turn(card.secs * 600)
    return () => { on = false; clearTimeout(t) }
  }, [auto, card, goTo, i, prefs.slow])

  const close = () => navigate('/pocket', { replace: true })
  const parts = useMemo(() => segs.filter((s) => s[0] !== 'w'), [segs])
  const time = `${Math.floor(Math.max(0, left) / 60)}:${String(Math.max(0, left) % 60).padStart(2, '0')}`
  const foot = 'grid min-h-14 place-items-center rounded-2xl font-semibold active:scale-95 disabled:opacity-30'
  return (
    <div data-deck data-at={i} role="dialog" aria-modal="true" aria-label="Quick read" className="fixed inset-0 z-50 flex flex-col bg-surface pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] pt-[env(safe-area-inset-top)]">
      <div className="flex items-center gap-3 px-3 py-2">
        <button type="button" data-close onClick={close} aria-label="Close" className="grid size-11 shrink-0 place-items-center rounded-full bg-fr-soft text-xl">✕</button>
        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-fr-soft"><div className="h-full rounded-full bg-green-600 transition-all" style={{ width: `${(i / last) * 100}%` }} /></div>
        <span className="text-sm font-semibold tabular-nums text-fr-mute">{Math.min(i + 1, last)} / {last}</span>
        {deck.mins > 0 && <span data-time className={`rounded-lg px-2 py-1 text-sm font-bold tabular-nums ${left <= 30 ? 'bg-fr-red text-white' : 'bg-fr-soft'}`}>⏱ {time}</span>}
      </div>
      {deck.mins > 0 && left <= 0 && i < last && <p role="status" className="mx-3 mb-1 rounded-xl bg-amber-500/15 px-3 py-2 text-center font-semibold">⏰ <Bi en="Break is over. Your place is saved." np="विश्राम सकियो। तपाईंको ठाउँ सुरक्षित छ।" /></p>}

      <div ref={box} data-cards onScroll={(e) => { const b = e.currentTarget; const n = Math.round(b.scrollLeft / b.clientWidth); if (n !== i) setI(n) }} className="scrollbar-none flex min-h-0 flex-1 snap-x snap-mandatory overflow-x-auto overscroll-contain">
        {cards.map((c, n) => (
          <section key={n} data-card={c.k} aria-hidden={n !== i} inert={n !== i} className="h-full w-full shrink-0 snap-center snap-always overflow-y-auto overscroll-y-contain px-5 py-4">
            {/* Only the cards next to this one are drawn: a long deck stays fast */}
            {Math.abs(n - i) < 3 && <div className="mx-auto flex min-h-full max-w-xl flex-col justify-center"><CardBody c={c} show={show} next={() => goTo(n + 1)} /></div>}
          </section>
        ))}
        <section data-card="end" inert={i < last} className="h-full w-full shrink-0 snap-center snap-always overflow-y-auto px-5 py-4">
          <div className="mx-auto flex min-h-full max-w-xl flex-col justify-center text-center">
            <div className="text-7xl" aria-hidden="true">🎉</div>
            <h2 className="mt-3 font-display text-3xl font-bold"><BT t={{ en: 'Well done!', np: 'स्याबास!' }} /></h2>
            {parts.length > 0 && <p className="mt-2 text-lg"><BT t={{ en: 'Take the quiz when you have time. It finishes the lesson.', np: 'समय हुँदा क्विज गर्नुहोस्। त्यसपछि पाठ पूरा हुन्छ।' }} /></p>}
            <div className="mt-5 space-y-3 text-left">
              {parts.map((s) => { const p = partOf(s); return p && <Link key={s} to={p.to} className="card flex min-h-14 items-center gap-3 px-4 py-2 font-semibold"><span className="text-3xl" aria-hidden="true">{p.emoji}</span><span className="flex-1"><Bi en={p.t.en} np={p.t.np} /></span><span className="text-sm text-fr-link">{p.kind === 'l' ? <Bi en="Lesson and quiz" np="पाठ र क्विज" /> : <Bi en="Questions" np="प्रश्न" />} ❯</span></Link> })}
            </div>
            <button type="button" onClick={close} className="btn btn-primary mt-6 min-h-14 text-lg"><Bi en="Read more" np="अझै पढ्ने" /></button>
          </div>
        </section>
      </div>

      {/* Everything you press is at the bottom, where the thumb is */}
      <div className="grid grid-cols-[1fr_1.2fr_1fr_1fr_1.6fr] gap-2 border-t border-fr-line bg-surface px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2">
        <button type="button" data-prev disabled={!i} onClick={() => goTo(i - 1)} aria-label="Previous card" className={`${foot} bg-fr-soft text-xl`}>❮</button>
        <button type="button" data-listen disabled={!card || !speechOf(card).length} onClick={() => listen()} aria-label="Listen" className={`${foot} bg-fr-soft text-2xl`}>🔊</button>
        <button type="button" data-show aria-pressed={show} onClick={() => setShow(!show)} aria-label="Show every meaning" className={`${foot} text-2xl ${show ? 'bg-fr-blue' : 'bg-fr-soft'}`}>👁️</button>
        <button type="button" data-auto aria-pressed={auto} disabled={!card} onClick={() => setAuto(!auto)} aria-label="Hands-free" className={`${foot} text-sm ${auto ? 'bg-fr-blue text-white' : 'bg-fr-soft'}`}>{auto ? '⏸' : '▶'} Auto</button>
        <button type="button" data-next disabled={i >= last} onClick={() => goTo(i + 1)} aria-label="Next card" className={`${foot} bg-fr-blue text-xl text-white`}>❯</button>
      </div>
    </div>
  )
}

/* ---------- Start page ---------- */
const PICK = [
  { id: 'l', icon: '🎯', en: 'Lessons', np: 'पाठ' },
  { id: 'r', icon: '📖', en: 'Texts', np: 'पढ्ने पाठ' },
] as const

function Hub() {
  const { progress, words } = useStore()
  const navigate = useNavigate()
  const [saved] = useState(loadDeck)
  const [now] = useState(() => Date.now())
  const left = saved ? cardsOf(saved.segs, words) : []
  const now1 = left[saved?.i ?? 0]
  const here = now1 && partOf(now1.seg)
  const next = partOf(plan(5, progress, [], now)[0])
  const [level, setLevel] = useState(() => next?.to.split('/')[2] ?? 'a0')
  const [kind, setKind] = useState<'l' | 'r'>('l')
  const open = (segs: string[], mins: number, i = 0) => { saveDeck({ segs, i, mins }); navigate('/pocket?go=1') }
  const info = getLevel(level)!
  const list = kind === 'l' ? topicsOf(info).map((x) => ({ seg: `l:${level}/${x.id}`, x })) : readingsOf(level).map((x) => ({ seg: `r:${level}/${x.id}`, x }))
  return (
    <DocPage>
      <DocTitle eyebrow="A0 → B2" title={{ en: '⚡ Quick read', np: '⚡ छिटो पढाइ' }} lead={{ en: 'How long is your break? Swipe the cards. Stop any time: your place is saved.', np: 'विश्राम कति लामो छ? कार्ड सार्नुहोस्। जहिले पनि रोक्नुहोस्: ठाउँ सुरक्षित रहन्छ।' }} />
      {saved && (
        <button type="button" data-continue onClick={() => open(saved.segs, saved.mins, saved.i)} className="mt-4 flex w-full items-center gap-4 rounded-2xl bg-green-700 p-5 text-left text-white">
          <span className="text-4xl" aria-hidden="true">{here?.emoji ?? '🔤'}</span>
          <span className="min-w-0 flex-1"><span className="block text-sm font-semibold"><Bi en="Continue" np="जारी राख्नुहोस्" /> · {saved.i + 1} / {left.length}</span><span className="block font-display text-xl font-bold">{here ? <Bi en={here.t.en} np={here.t.np} /> : <Bi en="Words" np="शब्द" />}</span></span>
          <span className="text-2xl" aria-hidden="true">❯</span>
        </button>
      )}
      <div className="my-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {TIMES.map((m) => (
          <button key={m} type="button" data-mins={m} onClick={() => open(plan(m, progress, words, Date.now()), m)} className={`min-h-24 rounded-2xl font-display ${!saved && m === 5 ? 'bg-fr-blue text-white' : 'bg-fr-soft'}`}>
            <span className="block text-4xl font-bold">{m}</span><span className="block text-sm font-semibold"><Bi en="minutes" np="मिनेट" /></span>
          </button>
        ))}
      </div>
      {next && <p className="text-[15px]">👉 <Bi en="Next for you" np="अब तपाईंका लागि" />: <b>{next.emoji} <Bi en={next.t.en} np={next.t.np} /></b></p>}

      <PhoneHelp />

      <H2 t={{ en: 'Or choose yourself', np: 'वा आफैँ छान्नुहोस्' }} />
      <div className="flex gap-2" role="group" aria-label="Level">
        {LEVELS.filter((l) => topicsOf(l).length || readingsOf(l.id).length).map((l) => <button key={l.id} type="button" data-lv={l.id} aria-pressed={l.id === level} onClick={() => { setLevel(l.id); if (!topicsOf(l).length) setKind('r') }} className={`min-h-12 flex-1 rounded-xl font-display text-lg font-bold ${l.id === level ? 'bg-fr-blue text-white' : 'bg-fr-soft'}`}>{l.code}</button>)}
      </div>
      {topicsOf(info).length > 0 && <Tabs tabs={PICK} on={kind} pick={setKind} label="What to read" />}
      <ul className="mt-3 divide-y divide-fr-line">
        {list.map(({ seg, x }) => (
          <li key={seg}><button type="button" data-seg={seg} onClick={() => open([seg], 0)} className="flex min-h-14 w-full items-center gap-3 py-2 text-left">
            <span className="text-2xl" aria-hidden="true">{x.emoji}</span>
            <span className="min-w-0 flex-1 font-semibold"><Bi en={x.en} np={x.np} /></span>
            <span className="shrink-0 text-sm text-fr-mute">{isRead(seg, progress.done) ? '✅ ' : ''}{minutesOf(cardsOf([seg]))} min</span>
          </button></li>
        ))}
      </ul>
      <More t={{ en: '💡 How to learn in a short break', np: '💡 छोटो विश्राममा कसरी सिक्ने' }}>
        <ol className="list-decimal space-y-2 pl-6 leading-7 marker:font-bold marker:text-fr-link">
          {[
            { en: 'Read the French aloud or in a whisper before you tap.', np: 'थिच्नुअघि फ्रेन्च ठूलो वा सानो स्वरले पढ्नुहोस्।' },
            { en: 'Guess the meaning, then tap to check.', np: 'अर्थ अनुमान गर्नुहोस्, अनि थिचेर जाँच्नुहोस्।' },
            { en: 'Take one sentence back with you, and say it in your head three times.', np: 'एउटा वाक्य मनमा लिएर जानुहोस्, र तीन पटक मनमनै भन्नुहोस्।' },
            { en: 'At home, do the quiz of what you read.', np: 'घरमा, पढेको कुराको क्विज गर्नुहोस्।' },
            { en: 'Keep the phone for your breaks, and follow the phone rules of your workplace.', np: 'फोन विश्राममा मात्र चलाउनुहोस्, र कामको ठाउँको फोन नियम मान्नुहोस्।' },
          ].map((t) => <li key={t.en}><BT t={t} /></li>)}
        </ol>
      </More>
    </DocPage>
  )
}

export default function PocketPage() {
  const [q] = useSearchParams()
  const go = q.get('go') === '1'
  const [deck, setDeck] = useState<Deck | null>(() => (go ? loadDeck() : null))
  const [was, setWas] = useState(go)
  if (go !== was) { setWas(go); setDeck(go ? loadDeck() : null) }
  if (go && !deck) return <Navigate to="/pocket" replace />
  return deck ? <main><Player deck={deck} /></main> : <Hub />
}
