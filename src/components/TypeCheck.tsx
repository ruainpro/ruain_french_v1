// "Type and check" box on every level topic (W3Schools "Try it Yourself" idea): type French, press Check, and see
// every word marked. Built from the topic's own example sentences, so new topics get it for free.
import { useMemo, useRef, useState, type FormEvent } from 'react'
import type { Row, Text, Topic } from '../data/levels/types'
import { gapOfMarks } from '../data/levels/more'
import { applyIssue, checkFrench, type Issue } from '../lib/frenchCheck'
import { speak } from '../lib/speech'
import { Bi } from '../lib/i18n'
import { BT } from './Doc'
import { AccentBar } from './exam/common'
import { openWritingPad } from './UnitBlocks'
import { Fr, SoundText } from './Sound'

type Mode = 'listen' | 'gap' | 'translate' | 'free'
const MODES: { id: Mode; icon: string; en: string; np: string }[] = [
  { id: 'gap', icon: '✏️', en: 'Fill the gap', np: 'खाली ठाउँ' },
  { id: 'listen', icon: '🎧', en: 'Listen and type', np: 'सुनेर लेख्ने' },
  { id: 'translate', icon: '🌐', en: 'Translate', np: 'अनुवाद' },
  { id: 'free', icon: '📝', en: 'Your own sentences', np: 'आफ्नै वाक्य' },
]

const words = (s: string) =>
  s.toLowerCase().replace(/[’`]/g, "'").replace(/[.,!?;:«»"()…—–-]/g, ' ').split(/\s+/).filter(Boolean)
const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/æ/g, 'ae')

export interface Mark { w: string; s: 'ok' | 'accent' | 'missing' | 'extra' }
/** Line up what was typed with the answer, word by word (longest common subsequence). */
export function compareWords(input: string, answer: string): Mark[] {
  const a = words(input)
  const b = words(answer)
  const same = (x: string, y: string) => plain(x) === plain(y)
  const L = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0))
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) L[i][j] = same(a[i], b[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1])
  const out: Mark[] = []
  let i = 0
  let j = 0
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && same(a[i], b[j])) {
      out.push({ w: b[j], s: a[i] === b[j] ? 'ok' : 'accent' })
      i++
      j++
    } else if (j >= b.length || (i < a.length && L[i + 1][j] >= L[i][j + 1])) out.push({ w: a[i++], s: 'extra' })
    else out.push({ w: b[j++], s: 'missing' })
  }
  return out
}

/** The words each topic teaches: the first one found in a sentence is hidden. Other topics use the fallback below. */
const KEYS: Record<string, string> = {
  graphies: 'famille travail soleil attention', rythme: "m'appelle restaurant français train",
  etre: 'suis sommes es sont', nationalite: 'népalaise cuisinier canadienne faites', 'cest-ilest': "c'est il ce", avoir: "j'ai avez ont",
  articles: 'une des le la', pluriel: 'magasins journaux yeux bureaux', adjectifs: 'petite gentils vieil intéressant', demonstratifs: 'ce cette cet ces',
  'verbes-er': 'travaille cherchons parlez regardent', negation: 'jamais pas', questions: 'est viens parle', 'mots-questions': 'où pourquoi combien quelle',
  pronominaux: 'lève prépare couchons reposes', contractions: "au l'hôpital du", partitif: 'du de', 'verbes-ir-re': 'finis attendons remplissez part',
  'prendre-boire': 'prends prenez buvons mets', 'vouloir-pouvoir-devoir': 'voudrais pouvez dois voulons', 'futur-proche': 'vais va allons',
  'passe-compose': 'travaillé arrivé mangé compris', toniques: 'moi elle', imperatif: "tournez signez n'oublie prenez",
  'pc-avoir': 'travaillé reçu signé compris', 'pc-etre': 'arrivé née restés levée', imparfait: "j'habitais faisait jouais étions",
  'pc-ou-imparfait': 'dormais pris arrivé travaillais', 'futur-simple': 'appellerai neigera chercherai serons', conditionnel: "voudrais pourriez devriez j'aimerais",
  durees: 'depuis pendant dans arrivée', cod: "les l'avons la le", coi: "lui leur m'a", 'y-en': "j'y j'en en", relatifs: 'qui où que',
  superlatif: 'meilleur moins plus', adverbes: 'lentement déjà bien souvent',
}

/** The word to hide: one the topic teaches (it is in the formula or table), otherwise the longest word. */
export function gapOf(topic: Topic, fr: string) {
  const marked = gapOfMarks(fr)
  if (marked) return marked
  const taught = new Set(words([...topic.formula.map((f) => f.replace(/#\w/g, '')), ...topic.table.map((r) => r[0])].join(' ')))
  const all = [...fr.matchAll(/[\p{L}][\p{L}'’]*/gu)].map((m) => ({ w: m[0], at: m.index }))
  const at = (x: { w: string; at: number }) => ({ before: fr.slice(0, x.at), answer: x.w, after: fr.slice(x.at + x.w.length) })
  for (const k of (KEYS[topic.id] ?? '').split(' ')) {
    const hit = all.find((x) => x.w.toLowerCase() === k)
    if (hit) return at(hit)
  }
  // Names cannot be guessed, so a capital letter is only allowed on the first word
  const ok = all.filter((x, i) => x.w.length > 1 && (i === 0 || x.w[0] === x.w[0].toLowerCase()))
  const known = ok.filter((x) => taught.has(x.w.toLowerCase()))
  const pool = known.length ? known : ok
  return at(pool.reduce((p, x) => (x.w.length > p.w.length ? x : p), pool[0] ?? all[0]))
}

const MARK: Record<Mark['s'], string> = {
  ok: 'bg-green-600/15 text-green-800 dark:text-green-300',
  accent: 'bg-amber-500/25 text-amber-900 dark:text-amber-200',
  missing: 'bg-fr-red/15 text-fr-red underline decoration-2',
  extra: 'text-fr-mute line-through',
}

export default function TypeCheck({ topic, level, task }: { topic: Topic; level: string; task?: Text }) {
  const [mode, setMode] = useState<Mode>('gap')
  return (
    <div className="my-4 overflow-hidden rounded-xl border-2 border-emerald-600">
      <div role="tablist" className="flex flex-wrap gap-1 bg-emerald-700 p-1.5">
        {MODES.map((m) => (
          <button
            key={m.id} role="tab" aria-selected={mode === m.id} onClick={() => setMode(m.id)}
            className={`min-h-10 rounded-lg px-3 text-sm font-semibold ${mode === m.id ? 'bg-surface text-ink' : 'text-white hover:bg-white/15'}`}
          >
            {m.icon} <Bi en={m.en} np={m.np} />
          </button>
        ))}
      </div>
      {mode === 'free' ? <Free topic={topic} level={level} task={task} /> : <Drill key={mode} topic={topic} mode={mode} />}
    </div>
  )
}

function Drill({ topic, mode }: { topic: Topic; mode: Exclude<Mode, 'free'> }) {
  const ref = useRef<HTMLInputElement>(null)
  const [i, setI] = useState(0)
  const [value, setValue] = useState('')
  const [marks, setMarks] = useState<Mark[] | null>(null)
  const [shown, setShown] = useState(false)
  const [score, setScore] = useState<Record<number, boolean>>({})
  const row: Row = topic.ex[i]
  const gap = useMemo(() => gapOf(topic, row[0]), [topic, row])
  const answer = mode === 'gap' ? gap.answer : row[0]
  const right = !!marks && marks.every((m) => m.s === 'ok')
  const onlyAccents = !!marks && !right && marks.every((m) => m.s === 'ok' || m.s === 'accent')

  const go = (n: number) => {
    setI((n + topic.ex.length) % topic.ex.length)
    setValue('')
    setMarks(null)
    setShown(false)
    ref.current?.focus({ preventScroll: true })
  }
  const check = (e: FormEvent) => {
    e.preventDefault()
    if (!value.trim()) return
    const m = compareWords(value, answer)
    const good = m.every((x) => x.s === 'ok')
    setMarks(m)
    if (good) speak(row[0])
    setScore((s) => (i in s ? s : { ...s, [i]: good }))
  }
  const show = () => {
    setShown(true)
    setScore((s) => (i in s ? s : { ...s, [i]: false }))
    speak(row[0])
  }

  return (
    <form onSubmit={check} className="p-4 sm:p-5">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="text-[16px] font-semibold">
          {mode === 'listen' ? <BT t={{ en: "Press play and type what you hear.", np: "बजाउनुहोस् र सुनेको लेख्नुहोस्।" }} /> : <>🇬🇧 {row[1]}<div className="font-np">🇳🇵 {row[2]}</div></>}
        </div>
        <span className="shrink-0 text-sm text-fr-mute">{i + 1} / {topic.ex.length}</span>
      </div>
      {mode === 'listen' && (
        <div className="mb-3 flex flex-wrap gap-2">
          <button type="button" onClick={() => speak(row[0])} className="btn btn-primary">🔊 <Bi en="Play" np="बजाउनुहोस्" /></button>
          <button type="button" onClick={() => speak(row[0], true)} className="btn btn-secondary">🐢 <Bi en="Slow" np="बिस्तारै" /></button>
        </div>
      )}
      <div lang="fr" className="rounded-lg bg-fr-soft p-3 text-lg leading-10">
        {mode === 'gap' && <span>{gap.before}</span>}
        <input
          ref={ref} value={value} onChange={(e) => { setValue(e.target.value); setMarks(null) }}
          aria-label="Type your answer in French" placeholder={mode === 'gap' ? '…' : 'Écrivez en français…'}
          autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false}
          style={mode === 'gap' ? { width: `${gap.answer.length + 4}ch`, maxWidth: '100%' } : undefined}
          className={`rounded-md border-2 bg-surface px-2 leading-9 outline-none ${mode === 'gap' ? 'mx-1' : 'w-full'} ${right ? 'border-green-600' : onlyAccents ? 'border-amber-500' : marks ? 'border-fr-red' : 'border-fr-line focus:border-fr-blue'}`}
        />
        {mode === 'gap' && <span>{gap.after}</span>}
      </div>
      <div className="mt-2">
        <AccentBar target={() => ref.current} onInsert={(next, caret) => {
          setValue(next)
          setMarks(null)
          requestAnimationFrame(() => ref.current?.setSelectionRange(caret, caret))
        }} />
      </div>

      <div className="mt-3 min-h-7 space-y-2" aria-live="polite">
        {right && <p className="font-semibold text-green-700 dark:text-green-400">✅ <BT t={{ en: "Correct! Now say it aloud.", np: "सही! अब ठूलो स्वरमा भन्नुहोस्।" }} /></p>}
        {onlyAccents && <p className="font-semibold text-amber-700 dark:text-amber-400">🟡 <BT t={{ en: "The words are right. Fix the accents on the yellow ones.", np: "शब्द ठीक छन्। पहेँलो शब्दको accent मिलाउनुहोस्।" }} /></p>}
        {marks && !right && !onlyAccents && <p className="font-semibold text-fr-red">❌ <BT t={{ en: "Not yet. Look at the marked words and try again.", np: "अझै भएन। चिन्ह लागेका शब्द हेरेर फेरि प्रयास गर्नुहोस्।" }} /></p>}
        {marks && mode !== 'gap' && !right && (
          <>
            <p lang="fr" className="flex flex-wrap gap-1.5 text-lg">
              {marks.map((m, k) => <span key={k} className={`rounded px-1.5 ${MARK[m.s]}`}>{m.s === 'missing' && !shown ? '•'.repeat(Math.max(2, m.w.length)) : m.w}</span>)}
            </p>
            <p className="text-sm text-fr-mute"><BT t={{ en: "Green = right · yellow = accent · red dots = a word is missing here · crossed out = not in the answer", np: "हरियो = सही · पहेँलो = accent · रातो थोप्ला = यहाँ शब्द छुट्यो · काटिएको = उत्तरमा छैन" }} /></p>
            {mode === 'translate' && <p className="text-sm text-fr-mute"><BT t={{ en: "Another translation can also be correct. This box compares with one model answer.", np: "अर्को अनुवाद पनि सही हुन सक्छ। यहाँ एउटा नमुना उत्तरसँग मात्र तुलना हुन्छ।" }} /></p>}
          </>
        )}
        {(shown || right) && <p className="text-lg"><button type="button" lang="fr" onClick={() => speak(row[0])} className="font-semibold text-fr-link hover:underline">🔊 {row[0]}</button> <SoundText fr={row[0]} className="text-[15px]" /> <span className="text-[15px]">= {row[1]} · <span className="font-np">{row[2]}</span></span></p>}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="submit" className="btn bg-emerald-700 text-white hover:bg-emerald-800"><Bi en="Check" np="जाँच्नुहोस्" /> »</button>
        <button type="button" onClick={show} className="btn btn-secondary"><Bi en="Show answer" np="उत्तर हेर्नुहोस्" /></button>
        <button type="button" onClick={() => { setValue(''); setMarks(null); setShown(false) }} className="btn btn-ghost"><Bi en="Clear" np="मेट्नुहोस्" /></button>
        <span className="ml-auto flex items-center gap-1">
          {Object.keys(score).length > 0 && <span className="mr-2 text-sm text-fr-mute">⭐ {Object.values(score).filter(Boolean).length} / {topic.ex.length}</span>}
          <button type="button" onClick={() => go(i - 1)} className="btn btn-secondary px-3" aria-label="Previous sentence">❮</button>
          <button type="button" onClick={() => go(i + 1)} className="btn btn-secondary px-3" aria-label="Next sentence">❯</button>
        </span>
      </div>
    </form>
  )
}

function Free({ topic, level, task }: { topic: Topic; level: string; task?: Text }) {
  const ref = useRef<HTMLTextAreaElement>(null)
  const [text, setText] = useState('')
  const [issues, setIssues] = useState<Issue[] | null>(null)
  const change = (s: string) => { setText(s); setIssues(null) }
  return (
    <div className="p-4 sm:p-5">
      <p className="mb-2 font-semibold"><BT t={task ?? { en: `Write 3 true sentences using: ${topic.en}.`, np: `"${topic.np}" प्रयोग गरेर ३ साँचो वाक्य लेख्नुहोस्।` }} /></p>
      {!task && <p className="mb-2 text-sm text-fr-mute"><Bi en="Model:" np="नमुना:" /> <Fr fr={topic.ex[0][0]} className="font-semibold" under={false} /></p>}
      <textarea
        ref={ref} lang="fr" value={text} onChange={(e) => change(e.target.value)} rows={4} spellCheck={false}
        aria-label="Write your own French sentences" placeholder="Écrivez ici…"
        className="w-full rounded-lg border-2 border-fr-line bg-surface p-3 text-lg outline-none focus:border-fr-blue"
      />
      <AccentBar target={() => ref.current} onInsert={(next, caret) => {
        change(next)
        requestAnimationFrame(() => ref.current?.setSelectionRange(caret, caret))
      }} />
      <div className="mt-3 flex flex-wrap gap-2">
        <button className="btn bg-emerald-700 text-white hover:bg-emerald-800" onClick={() => text.trim() && setIssues(checkFrench(text))}><Bi en="Check" np="जाँच्नुहोस्" /> »</button>
        <button className="btn btn-secondary" onClick={() => text.trim() && speak(text)}>🔊 <Bi en="Read aloud" np="पढेर सुनाउनुहोस्" /></button>
        <button className="btn btn-ghost" onClick={() => change('')}><Bi en="Clear" np="मेट्नुहोस्" /></button>
        <button className="btn btn-ghost" onClick={() => openWritingPad({ fr: topic.fr, en: task?.en ?? `Write about yourself using: ${topic.en}.`, np: task?.np ?? `"${topic.np}" प्रयोग गरेर लेख्नुहोस्।`, level })}>↗ <Bi en="Open the big writing pad" np="ठूलो लेख्ने प्याड" /></button>
      </div>
      <div className="mt-3 space-y-2" aria-live="polite">
        {issues?.length === 0 && <p className="font-semibold text-green-700 dark:text-green-400">✅ <BT t={{ en: "No common beginner mistake found. This check does not see every error, so a teacher is still useful.", np: "सामान्य गल्ती भेटिएन। यसले सबै गल्ती देख्दैन, त्यसैले शिक्षक अझै उपयोगी छ।" }} /></p>}
        {issues?.map((x) => {
          const fixed = applyIssue(text, x)
          return (
            <div key={x.id} className="rounded-lg border-l-4 border-amber-500 bg-amber-500/10 p-3 text-[15px]">
              <div lang="fr" className="font-semibold"><span className="text-fr-red">{x.find}</span>{x.fix !== undefined && <> → <span className="text-green-700 dark:text-green-400">{x.fix || '∅'}</span></>}</div>
              <BT t={{ en: x.en, np: x.np }} />
              {fixed !== null && <div><button className="mt-2 rounded bg-emerald-700 px-3 py-1 text-sm font-semibold text-white" onClick={() => { setText(fixed); setIssues(checkFrench(fixed)) }}><Bi en="Fix it" np="सच्याउनुहोस्" /></button></div>}
            </div>
          )
        })}
      </div>
    </div>
  )
}
