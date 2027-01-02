// Four small games per topic, built from its own words, sentences and mistakes. Each finished game gives one star.
import { useMemo, useState, type ReactNode } from 'react'
import type { Row, Topic } from '../data/levels/types'
import { USAGE } from '../data/levels/usage'
import { moreRows } from '../data/levels/more'
import { shuffle } from '../lib/practice'
import { speak, speechSupported } from '../lib/speech'
import { useStore } from '../lib/store'
import { Bi } from '../lib/i18n'
import { BT } from './Doc'
import { Fr, SoundText } from './Sound'

export const GAMES = ['sprint', 'match', 'build', 'bug'] as const
type Game = (typeof GAMES)[number]
const INFO: Record<Game, { icon: string; en: string; np: string; how: { en: string; np: string } }> = {
  sprint: { icon: '⚡', en: 'Quiz sprint', np: 'क्विज दौड', how: { en: '10 questions, 3 hearts.', np: '१० प्रश्न, ३ मुटु।' } },
  match: { icon: '🧠', en: 'Memory cards', np: 'स्मृति कार्ड', how: { en: 'Find the 6 pairs.', np: '६ जोडी खोज्नुहोस्।' } },
  build: { icon: '🧱', en: 'Build the sentence', np: 'वाक्य बनाउने', how: { en: 'Put the words in order.', np: 'शब्द क्रममा राख्नुहोस्।' } },
  bug: { icon: '🐞', en: 'Catch the mistake', np: 'गल्ती समात्ने', how: { en: 'Right or wrong?', np: 'सही कि गलत?' } },
}
const sentences = (t: Topic): Row[] => [...t.ex, ...(USAGE[t.id] ?? []).map((u) => u.row), ...moreRows(t.id)]
const uniq = (rows: Row[]) => rows.filter((r, i) => rows.findIndex((x) => x[0] === r[0] || x[1] === r[1] || x[2] === r[2]) === i)

interface Q { kind: 'mean' | 'french' | 'listen' | 'correct'; row?: Row; answer: string; options: string[]; why?: { en: string; np: string }; np?: Record<string, string> }
/** Mixed questions. Wrong options always have a different meaning, so only one answer fits. */
export function sprintOf(topic: Topic, hear: boolean): Q[] {
  const all = uniq([...topic.table, ...sentences(topic)])
  const sen = uniq(sentences(topic))
  const from = shuffle(all)
  const opts = (r: Row, col: 0 | 1, pool: Row[]) => shuffle([r[col], ...shuffle(pool.filter((x) => x !== r)).slice(0, 3).map((x) => x[col])])
  const mk = (kind: 'mean' | 'french' | 'listen', r: Row): Q => {
    const col = kind === 'mean' ? 1 : 0
    // Compare sentences with sentences and words with words, or the length gives the answer away
    const same = (sen.includes(r) ? sen : all.filter((x) => !sen.includes(x)))
    return { kind, row: r, answer: r[col], options: opts(r, col, same.length >= 3 ? same : all), np: Object.fromEntries(all.map((x) => [x[1], x[2]])) }
  }
  const n = hear ? 3 : 4
  const out = [
    ...from.slice(0, n).map((r) => mk('mean', r)),
    ...from.slice(n, n * 2).map((r) => mk('french', r)),
    ...(hear ? shuffle(sen).slice(0, 2).map((r) => mk('listen', r)) : []),
    ...topic.wrong.slice(0, 2).map((w): Q => ({ kind: 'correct', answer: w.yes, options: shuffle([w.yes, w.no]), why: w.why })),
  ]
  return shuffle(out).slice(0, 10)
}

/** Words of a sentence; punctuation stays with the word before it. */
export const tilesOf = (fr: string) => fr.replace(/\s+([?!;:»—])/g, '\u00a0$1').replace(/«\s+/g, '«\u00a0').split(' ')

export default function TopicGames({ topic, storeKey }: { topic: Topic; storeKey: string }) {
  const { progress, markMemo } = useStore()
  const [game, setGame] = useState<Game | null>(null)
  const [round, setRound] = useState(0)
  const won = progress.memo[`${storeKey}:0`] ?? []
  const win = () => { if (game) markMemo(storeKey, 0, game) }
  const again = () => setRound((r) => r + 1)
  const Play = game && { sprint: Sprint, match: Match, build: Build, bug: Bug }[game]
  return (
    <div className="my-4 rounded-2xl border-2 border-violet-600 p-3 sm:p-4" data-games>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {GAMES.map((g) => (
          <button key={g} onClick={() => { setGame(g); again() }} aria-pressed={game === g} className={`rounded-xl border-2 p-3 text-left transition hover:-translate-y-0.5 ${game === g ? 'border-violet-600 bg-violet-600/10' : 'border-fr-line hover:border-violet-600'}`}>
            <span className="flex justify-between text-2xl"><span>{INFO[g].icon}</span><span className={won.includes(g) ? '' : 'opacity-25 grayscale'}>⭐</span></span>
            <span className="block font-semibold"><Bi en={INFO[g].en} np={INFO[g].np} /></span>
            <span className="block text-sm text-fr-mute"><BT t={INFO[g].how} /></span>
          </button>
        ))}
      </div>
      {Play && <div className="mt-4 border-t border-fr-line pt-4"><Play key={`${game}-${round}`} topic={topic} win={win} again={again} /></div>}
    </div>
  )
}

interface P { topic: Topic; win: () => void; again: () => void }
function End({ ok, again, children }: { ok: boolean; again: () => void; children?: ReactNode }) {
  return (
    <div className="animate-pop py-6 text-center" data-end={ok ? 'win' : 'lose'}>
      <div className="text-6xl" aria-hidden="true">{ok ? '🎉' : '💪'}</div>
      <p className="mt-2 font-display text-2xl font-bold">{ok ? <Bi en="Well done! You won a star." np="स्याबास! एउटा तारा जित्नुभयो।" /> : <Bi en="Good try. Once more!" np="राम्रो प्रयास। फेरि एक पटक!" />}</p>
      {children && <div className="mt-1 text-fr-mute">{children}</div>}
      <button onClick={again} className="btn btn-primary mt-4"><Bi en="Play again" np="फेरि खेल्नुहोस्" /></button>
    </div>
  )
}

function Sprint({ topic, win, again }: P) {
  const { recordSkill } = useStore()
  const [qs] = useState(() => sprintOf(topic, speechSupported()))
  const [i, setI] = useState(0)
  const [hearts, setHearts] = useState(3)
  const [combo, setCombo] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  if (hearts <= 0) return <End ok={false} again={again} />
  if (i >= qs.length) return <End ok again={again}>{'❤️'.repeat(hearts)}</End>
  const q = qs[i]
  const choose = (o: string) => {
    if (picked) return
    setPicked(o)
    const ok = o === q.answer
    recordSkill(q.kind === 'listen' ? 'listening' : 'reading', ok)
    setCombo(ok ? combo + 1 : 0)
    if (ok && q.row) speak(q.row[0].replace(/[→≠/]/g, ','))
  }
  const next = () => {
    if (picked !== q.answer) setHearts(hearts - 1)
    else if (i + 1 >= qs.length) win()
    // The last question may be wrong and still finish with hearts left
    if (picked !== q.answer && i + 1 >= qs.length && hearts > 1) win()
    setPicked(null)
    setI(i + 1)
  }
  return (
    <div>
      <div className="mb-3 flex items-center gap-3 text-sm font-semibold">
        <span>{'❤️'.repeat(hearts)}{'🤍'.repeat(3 - hearts)}</span>
        <span className="h-2 flex-1 overflow-hidden rounded-full bg-fr-soft"><span className="block h-full bg-violet-600 transition-all" style={{ width: `${(i / qs.length) * 100}%` }} /></span>
        <span>{combo > 1 ? `🔥 ${combo}` : `${i + 1} / ${qs.length}`}</span>
      </div>
      <div key={i} className="animate-slide-up">
        <p className="text-sm text-fr-mute">
          {q.kind === 'mean' ? <Bi en="What does it mean?" np="अर्थ के हो?" /> : q.kind === 'french' ? <Bi en="How do you say it in French?" np="फ्रेन्चमा कसरी भनिन्छ?" /> : q.kind === 'listen' ? <Bi en="What do you hear?" np="के सुनियो?" /> : <Bi en="Which one is correct?" np="कुन सही हो?" />}
        </p>
        <div className="mb-3 font-display text-xl font-bold sm:text-2xl">
          {q.kind === 'mean' && <span lang="fr">{q.row![0]}</span>}
          {q.kind === 'french' && <BT t={{ en: q.row![1], np: q.row![2] }} />}
          {q.kind === 'listen' && <button onClick={() => speak(q.row![0])} className="btn btn-primary">🔊 <Bi en="Play" np="बजाउनुहोस्" /></button>}
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {q.options.map((o) => (
            <button key={o} onClick={() => choose(o)} data-ok={o === q.answer} lang={q.kind === 'mean' ? undefined : 'fr'}
              className={`min-h-14 rounded-xl border-2 px-3 py-2 text-left font-semibold ${!picked ? 'border-fr-line hover:border-violet-600' : o === q.answer ? 'animate-pop border-green-600 bg-green-600/15' : o === picked ? 'border-fr-red bg-fr-red/10' : 'border-fr-line opacity-50'}`}>
              {q.kind === 'mean' ? <BT t={{ en: o, np: q.np?.[o] ?? o }} /> : o}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-3 min-h-11" aria-live="polite">
        {picked && (
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex-1">{picked === q.answer ? '✅' : '❌'} {q.why ? <BT t={q.why} /> : q.row && <><Fr fr={q.row[0]} className="font-bold" under={false} /> = {q.row[1]} · <span className="font-np">{q.row[2]}</span></>}</span>
            <button onClick={next} data-next className="btn btn-primary"><Bi en="Next" np="अर्को" /> ❯</button>
          </div>
        )}
      </div>
    </div>
  )
}

function Match({ topic, win, again }: P) {
  const [cards] = useState(() => {
    const rows = uniq([...topic.table, ...sentences(topic)])
    const short = shuffle(rows.filter((r) => r[0].length < 32))
    const six = (short.length >= 6 ? short : rows).slice(0, 6)
    return shuffle(six.flatMap((r, k) => [{ k, fr: true, r }, { k, fr: false, r }]))
  })
  const [open, setOpen] = useState<number[]>([])
  const [found, setFound] = useState<number[]>([])
  const [moves, setMoves] = useState(0)
  const pairs = cards.length / 2
  if (found.length === pairs) return <End ok again={again}><Bi en={`${moves} moves`} np={`${moves} चाल`} /></End>
  const flip = (i: number) => {
    if (open.length === 2 || open.includes(i) || found.includes(cards[i].k)) return
    if (cards[i].fr) speak(cards[i].r[0].replace(/[→≠/]/g, ','))
    if (!open.length) return setOpen([i])
    setOpen([open[0], i])
    setMoves(moves + 1)
    const same = cards[open[0]].k === cards[i].k
    setTimeout(() => {
      setOpen([])
      if (same) {
        setFound((f) => [...f, cards[i].k])
        if (found.length + 1 === pairs) win()
      }
    }, same ? 700 : 1300)
  }
  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
      {cards.map((c, i) => {
        const up = open.includes(i) || found.includes(c.k)
        return (
          <button key={i} onClick={() => flip(i)} data-pair={c.k} aria-label={up ? undefined : `Card ${i + 1}`} className="h-28 [perspective:600px]">
            <span className={`relative block size-full transition-transform duration-300 [transform-style:preserve-3d] ${up ? '[transform:rotateY(180deg)]' : ''}`}>
              <span className="absolute inset-0 grid place-items-center rounded-xl bg-gradient-to-br from-violet-600 to-fr-blue text-3xl text-white [backface-visibility:hidden]">⚜️</span>
              <span className={`absolute inset-0 grid place-items-center overflow-hidden rounded-xl border-2 p-1 text-[13px] font-semibold leading-tight [backface-visibility:hidden] [transform:rotateY(180deg)] ${found.includes(c.k) ? 'border-green-600 bg-green-600/15' : 'border-violet-600 bg-surface'}`}>
                {up && (c.fr ? <span lang="fr">🇫🇷 {c.r[0]}<SoundText fr={c.r[0]} className="block text-[11px]" /></span> : <BT t={{ en: c.r[1], np: c.r[2] }} />)}
              </span>
            </span>
          </button>
        )
      })}
    </div>
  )
}

function Build({ topic, win, again }: P) {
  const [rows] = useState(() => shuffle(sentences(topic).filter((r) => { const n = tilesOf(r[0]).length; return n >= 3 && n <= 10 })).slice(0, 5))
  const [i, setI] = useState(0)
  const [slip, setSlip] = useState(0)
  const row = rows[i]
  const tiles = useMemo(() => {
    if (!row) return []
    const t = tilesOf(row[0])
    let s = shuffle(t)
    for (let k = 0; k < 5 && s.join(' ') === t.join(' '); k++) s = shuffle(t)
    return s
  }, [row])
  const [put, setPut] = useState<number[]>([])
  if (!row) return <End ok again={again}>{slip ? <Bi en={`${slip} slips`} np={`${slip} पटक चुक्नुभयो`} /> : <Bi en="Perfect!" np="उत्कृष्ट!" />}</End>
  const full = put.length === tiles.length
  const ok = full && put.map((k) => tiles[k]).join(' ') === tilesOf(row[0]).join(' ')
  const add = (k: number) => {
    if (put.includes(k)) return
    const next = [...put, k]
    setPut(next)
    if (next.length === tiles.length) {
      if (next.map((x) => tiles[x]).join(' ') === tilesOf(row[0]).join(' ')) speak(row[0])
      else setSlip(slip + 1)
    }
  }
  return (
    <div>
      <div className="mb-3 flex justify-between gap-3 font-semibold"><BT t={{ en: row[1], np: row[2] }} /><span className="text-sm text-fr-mute">{i + 1} / {rows.length}</span></div>
      <div lang="fr" className={`flex min-h-16 flex-wrap items-center gap-2 rounded-xl border-2 border-dashed p-3 ${ok ? 'border-green-600 bg-green-600/10' : full ? 'animate-shake border-fr-red' : 'border-fr-line'}`}>
        {put.map((k) => <button key={k} disabled={ok} onClick={() => setPut(put.filter((x) => x !== k))} className="animate-pop rounded-lg border-2 border-violet-600 bg-surface px-3 py-2 font-semibold">{tiles[k]}</button>)}
      </div>
      <div lang="fr" className="mt-3 flex min-h-14 flex-wrap gap-2">
        {tiles.map((w, k) => <button key={k} data-tile={w} onClick={() => add(k)} disabled={put.includes(k)} className="rounded-lg border-2 border-fr-line bg-fr-soft px-3 py-2 font-semibold hover:border-violet-600 disabled:opacity-20">{w}</button>)}
      </div>
      <div className="mt-3 min-h-11" aria-live="polite">
        {ok && <div className="mb-3"><Fr fr={row[0]} className="font-semibold" /></div>}
        {ok && <button data-next onClick={() => { if (i + 1 >= rows.length) win(); setPut([]); setI(i + 1) }} className="btn btn-primary">✅ <Bi en="Next" np="अर्को" /> ❯</button>}
        {full && !ok && <span className="font-semibold text-fr-red"><Bi en="Not this order. Tap a word above to take it out." np="यो क्रम होइन। माथिको शब्द थिचेर निकाल्नुहोस्।" /></span>}
      </div>
    </div>
  )
}

function Bug({ topic, win, again }: P) {
  const [items] = useState(() => shuffle([
    ...topic.wrong.flatMap((w) => [{ fr: w.no, ok: false, fix: w.yes, why: w.why }, { fr: w.yes, ok: true, fix: w.yes, why: w.why }]),
    ...shuffle(topic.ex).slice(0, 2).map((r) => ({ fr: r[0], ok: true, fix: r[0], why: { en: r[1], np: r[2] } })),
  ]))
  const [i, setI] = useState(0)
  const [said, setSaid] = useState<boolean | null>(null)
  const [good, setGood] = useState(0)
  const pass = Math.ceil(items.length * 0.8)
  if (i >= items.length) return <End ok={good >= pass} again={again}>{good} / {items.length}</End>
  const x = items[i]
  const right = said === x.ok
  const answer = (v: boolean) => { if (said === null) { setSaid(v); if (v === x.ok) setGood(good + 1) } }
  return (
    <div className="text-center">
      <div className="text-sm text-fr-mute">{i + 1} / {items.length}</div>
      <div key={i} lang="fr" className="animate-slide-up py-6 font-display text-2xl font-bold sm:text-3xl">{x.fr}</div>
      {said === null ? (
        <div className="flex justify-center gap-3">
          <button data-ok={!x.ok} onClick={() => answer(false)} className="btn border-2 border-fr-red px-6 text-fr-red">🐞 <Bi en="Mistake" np="गल्ती" /></button>
          <button data-ok={x.ok} onClick={() => answer(true)} className="btn border-2 border-green-600 px-6 text-green-700 dark:text-green-400">✅ <Bi en="Correct" np="सही" /></button>
        </div>
      ) : (
        <div aria-live="polite" className="animate-slide-up space-y-3">
          <p className="font-semibold">{right ? '👏' : '❌'} {!x.ok && <span lang="fr" className="text-green-700 dark:text-green-400">→ {x.fix}</span>}</p>
          <Fr fr={x.fix} />
          <p><BT t={x.why} /></p>
          <button data-next onClick={() => { if (i + 1 >= items.length && good >= pass) win(); setSaid(null); setI(i + 1) }} className="btn btn-primary"><Bi en="Next" np="अर्को" /> ❯</button>
        </div>
      )}
    </div>
  )
}
