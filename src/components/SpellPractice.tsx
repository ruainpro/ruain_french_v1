// "How to spell in French": spelling chart, word list, six practice activities and a 20-question test.
// Practice explains each answer at once, the test explains at the end. The runner and the boards are in PracticeKit.tsx.
import { useState, type FormEvent, type ReactNode } from 'react'
import { spellOut } from '../data/units/letters'
import { CHART, FIELDS, PEOPLE, SPELL_GROUPS, SPELL_QUIZ, TAGS, type FormField, type SpellTag, type SpellWord } from '../data/units/spelling'
import { Bi } from '../lib/i18n'
import { speak } from '../lib/speech'
import { buildItems, grade, judgeItems, partDev, pickItems, sayText, sayVoice, shuffle, tagOf, type BuildItem, type Grade, type JudgeItem, type PickItem } from '../lib/spelling'
import type { QuizQuestion } from '../types'
import { BT, Tabs } from './Doc'
import { AccentKeys, Choices, FrInput, GameBoard, MissLine, Run, Score, SelfCheck, SkillTest, StepButton, type Done, type Result } from './PracticeKit'
import { SoundText } from './Sound'

/** A word as tiles: what you write, what you say, and the sound in Nepali letters */
function Chips({ word }: { word: string }) {
  return (
    <ol data-chips className="flex flex-wrap gap-1.5">
      {spellOut(word).map((p, i) => (
        <li key={i} className={`rounded-lg border-2 px-2 py-1 text-center ${/^deux |accent|tréma|cédille/.test(p.say) ? 'border-amber-500 bg-amber-400/20' : 'border-fr-line bg-surface'}`}>
          <span className="block font-display text-xl font-bold">{p.shown}</span>
          <span lang="fr" className="block text-xs">{p.say}</span>
          <SoundText fr={p.say} dev={partDev(p)} className="block text-xs" />
        </li>
      ))}
    </ol>
  )
}

/** The spelling chart: tap a sign to hear what to say */
export function SpellChart() {
  const [on, setOn] = useState('')
  return (
    <ul data-chart className="my-4 grid grid-cols-3 gap-2 sm:grid-cols-5">
      {CHART.map((c) => (
        <li key={c.sign}>
          <button onClick={() => { setOn(c.sign); speak(c.say) }} aria-label={`${c.en}: ${c.say}`} className={`h-full w-full rounded-xl border-2 px-1 py-2 transition ${on === c.sign ? 'scale-105 border-amber-500 bg-amber-400/20' : 'border-fr-line hover:border-fr-blue'}`}>
            <span key={on === c.sign ? 'on' : 'off'} className={`block font-display text-4xl font-bold text-fr-link ${on === c.sign ? 'animate-drop' : ''}`}>{c.sign}</span>
            <span lang="fr" className="mt-1 block text-sm font-semibold leading-tight">{c.say}</span>
            <SoundText fr={c.say} dev={c.dev} className="block text-xs" />
          </button>
        </li>
      ))}
    </ul>
  )
}

/** Many words, already spelled. One group at a time. */
export function SpellBank() {
  const [gid, setGid] = useState(SPELL_GROUPS[0].id)
  const [all, setAll] = useState(false)
  const words = SPELL_GROUPS.find((g) => g.id === gid)!.words
  return (
    <div data-bank>
      <Tabs tabs={SPELL_GROUPS} on={gid} pick={(id) => { setGid(id); setAll(false) }} label="Word groups" />
      <ul key={gid} className="animate-slide-up divide-y divide-fr-line">
        {(all ? words : words.slice(0, 3)).map((x) => (
          <li key={x.w} data-spelled={x.w} className="py-3">
            <div className="mb-2 flex items-center gap-3">
              <button onClick={() => speak(sayVoice(x.w))} aria-label={`Hear the spelling of ${x.w}`} className="grid size-10 shrink-0 place-items-center rounded-full bg-fr-soft hover:bg-fr-blue">🔊</button>
              <span className="min-w-0"><b lang="fr" className="text-lg text-fr-link [overflow-wrap:anywhere]">{x.w}</b> <span className="text-[15px]">{x.en} · <span className="font-np">{x.np}</span></span></span>
            </div>
            <Chips word={x.w} />
          </li>
        ))}
      </ul>
      {!all && words.length > 3 && <button data-all onClick={() => setAll(true)} className="btn btn-ghost">+ {words.length - 3} <Bi en="more words" np="थप शब्द" /></button>}
    </div>
  )
}

/** Listen buttons, and the letters as text for when the sound is not clear */
function Hear({ word, lead = '', small }: { word: string; lead?: string; small?: boolean }) {
  const [text, setText] = useState(false)
  const say = (slow: boolean) => speak(`${lead}${sayVoice(word)}`, slow)
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" data-hear onClick={() => say(false)} className="btn btn-primary">🔊 {!small && <Bi en="Listen" np="सुन्नुहोस्" />}</button>
      <button type="button" onClick={() => say(true)} aria-label="Listen slowly" className="btn btn-secondary">🐢 {!small && <Bi en="Slowly" np="बिस्तारै" />}</button>
      {text ? <span lang="fr" className="font-semibold">« {sayText(word)} »</span> : <button type="button" onClick={() => setText(true)} className="btn btn-ghost text-sm">👁 <Bi en="Show text" np="लेखाइ हेर्नुहोस्" /></button>}
    </div>
  )
}

const GRADE: Record<Grade, { icon: string; en: string; np: string }> = {
  right: { icon: '✅', en: 'Correct!', np: 'सही!' },
  accent: { icon: '🟡', en: 'Right letters. Check the accent.', np: 'अक्षर ठिक छन्। accent हेर्नुहोस्।' },
  double: { icon: '🟡', en: 'Almost. One letter or two? Listen for « deux ».', np: 'झन्डै। एउटा कि दुई अक्षर? « deux » सुन्नुहोस्।' },
  wrong: { icon: '❌', en: 'Not yet. Compare with the answer.', np: 'अझै भएन। उत्तरसँग तुलना गर्नुहोस्।' },
}

/* ---------- One question ---------- */
type Item =
  | { kind: 'mcq'; q: QuizQuestion; tag: SpellTag }
  | ({ kind: 'pick' } & PickItem)
  | ({ kind: 'judge' } & JudgeItem)
  | ({ kind: 'build' } & BuildItem)
  | { kind: 'write'; word: SpellWord; tag: SpellTag }
const SAME = 'Same'
const DIFFERENT = 'Different'
const NP: Record<string, string> = { [SAME]: 'उस्तै', [DIFFERENT]: 'फरक' }
const heard = (x: Item) => (x.kind === 'pick' || x.kind === 'write' ? x.word.w : x.kind === 'judge' ? x.said : '')
const sayItem = (x: Item) => { const w = heard(x); if (w) speak(sayVoice(w)) }
const answerOf = (x: Item) => (x.kind === 'mcq' ? x.q.answer : x.kind === 'judge' ? (x.same ? SAME : DIFFERENT) : x.word.w)
const TASK: Record<Item['kind'], [en: string, np: string]> = {
  mcq: ['', ''],
  pick: ['Which spelling do you hear?', 'कुन हिज्जे सुनियो?'],
  judge: ['Is this word spelled aloud exactly as written?', 'लेखिएजस्तै हिज्जे गरियो?'],
  build: ['Tap what you say, in order.', 'भन्ने क्रममा थिच्नुहोस्।'],
  write: ['Write what you hear.', 'सुनेको लेख्नुहोस्।'],
}

function Ask({ item, live, onNext }: { item: Item; live: boolean; onNext: (r: Result<Item>) => void }) {
  const [given, setGiven] = useState('')
  const [built, setBuilt] = useState<number[]>([])
  const [checked, setChecked] = useState(false)
  const choices = item.kind === 'mcq' ? item.q.options : item.kind === 'pick' ? item.options : item.kind === 'judge' ? [SAME, DIFFERENT] : []
  const answer = answerOf(item)
  const said = item.kind === 'build' ? built.map((i) => item.tiles[i]).join(', ') : given
  const mark: Grade = item.kind === 'write' ? grade(given, answer) : (item.kind === 'build' ? said === item.answer.join(', ') : given === answer) ? 'right' : 'wrong'
  const ready = item.kind === 'build' ? built.length > 0 : !!given.trim()
  const submit = (e?: FormEvent) => {
    e?.preventDefault()
    if (checked || !live) return void (ready && onNext({ item, ok: mark === 'right', given: said }))
    if (ready) setChecked(true)
  }
  const choose = (o: string) => {
    if (checked) return
    setGiven(o)
    if (live) setChecked(true)
  }
  const word = item.kind === 'mcq' ? null : item.word
  return (
    <form onSubmit={submit} data-ask={item.kind} data-answer={item.kind === 'build' ? item.answer.join('|') : answer}>
      <p className="mb-3 text-lg font-semibold">{item.kind === 'mcq' ? <BT t={{ en: item.q.question, np: item.q.questionNp ?? '' }} /> : <BT t={{ en: TASK[item.kind][0], np: TASK[item.kind][1] }} />}</p>
      {(item.kind === 'judge' || item.kind === 'build') && <p className="mb-3"><b lang="fr" className="font-display text-4xl [overflow-wrap:anywhere]">{item.word.w}</b> <span className="text-fr-mute">{item.word.en} · <span className="font-np">{item.word.np}</span></span></p>}
      {heard(item) && <div className="mb-4"><Hear word={heard(item)} /></div>}
      {choices.length > 0 && <Choices options={choices} answer={answer} given={given} checked={checked} pick={choose} label={item.kind === 'judge' ? (o) => <Bi en={o} np={NP[o]} /> : undefined} />}
      {item.kind === 'build' && (
        <>
          <div data-built className="flex min-h-16 flex-wrap items-center gap-2 rounded-xl border-2 border-dashed border-fr-line p-2">
            {built.map((k, i) => <button key={k} type="button" disabled={checked} onClick={() => setBuilt(built.filter((x) => x !== k))} aria-label={`Remove ${item.tiles[k]}`} lang="fr" className={`animate-pop min-h-11 rounded-lg border-2 px-3 font-semibold ${checked ? (item.tiles[k] === item.answer[i] ? 'border-green-600 bg-green-600/15' : 'border-fr-red bg-fr-red/10') : 'border-fr-blue bg-fr-blue/10'}`}>{item.tiles[k]}</button>)}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">{item.tiles.map((x, k) => <button key={k} type="button" data-tile={x} disabled={checked || built.includes(k)} onClick={() => { setBuilt((b) => (b.includes(k) ? b : [...b, k])); speak(x === 'qu' ? 'ku' : x) }} lang="fr" className="min-h-11 rounded-lg border-2 border-fr-line px-3 font-semibold hover:border-fr-blue disabled:opacity-25">{x}</button>)}</div>
        </>
      )}
      {item.kind === 'write' && (
        <>
          <FrInput name="heard" value={given} disabled={checked} onChange={(e) => setGiven(e.target.value)} aria-label="Write what you hear" />
          <AccentKeys disabled={checked} add={(c) => setGiven(given + c)} />
        </>
      )}
      {checked && (
        <div role="status" className="animate-slide-up mt-4 rounded-xl bg-fr-soft p-4">
          <p className="mb-2 font-semibold">{GRADE[mark].icon} <BT t={GRADE[mark]} /></p>
          {word ? <><p className="mb-2"><b lang="fr" className="text-xl text-fr-link">{word.w}</b> · {word.en} · <span className="font-np">{word.np}</span></p><Chips word={word.w} />{item.kind === 'judge' && !item.same && <p className="mt-2 text-[15px]"><Bi en="The voice said:" np="आवाजले भन्यो:" /> <b lang="fr">« {sayText(item.said)} »</b> = {item.said}</p>}</> : item.kind === 'mcq' && <BT t={{ en: item.q.why ?? '', np: item.q.whyNp ?? '' }} />}
        </div>
      )}
      {(!live || checked || choices.length === 0) && <StepButton next={checked || !live} ready={ready} />}
    </form>
  )
}

/* ---------- Activities ---------- */
const Game = ({ make, done }: { make: () => Item[]; done: Done }) => <Run live make={make} heard={sayItem} ask={(x, next) => <Ask item={x} live onNext={next} />} onEnd={(r) => done(r.filter((x) => x.ok).length, r.length)} />

const writeItems = (n: number, group?: string): Item[] => shuffle(SPELL_GROUPS.filter((g) => !group || g.id === group).flatMap((g) => g.words)).slice(0, n).map((word) => ({ kind: 'write', word, tag: tagOf(word.w) }))
function WriteGame({ done }: { done: Done }) {
  const [g, setG] = useState('')
  return (
    <>
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Choose words">
        {[{ id: '', icon: '🎲', en: 'Mix', np: 'मिसावट' }, ...SPELL_GROUPS].map((x) => <button key={x.id} data-set={x.id} aria-pressed={g === x.id} onClick={() => setG(x.id)} className={`chip border ${g === x.id ? 'border-fr-blue bg-fr-blue text-white' : 'border-fr-line hover:border-fr-blue'}`}>{x.icon} <Bi en={x.en} np={x.np} /></button>)}
      </div>
      <Game key={g} make={() => writeItems(6, g)} done={done} />
    </>
  )
}

/** You are the clerk: a client spells five things, you fill in the form */
function FormGame({ done }: { done: Done }) {
  const [n, setN] = useState(() => Math.floor(Math.random() * PEOPLE.length))
  const [v, setV] = useState<Partial<Record<FormField, string>>>({})
  const [at, setAt] = useState<FormField>('prenom')
  const [checked, setChecked] = useState(false)
  const p = PEOPLE[n]
  const marks = FIELDS.map((f) => grade(v[f.id] ?? '', p[f.id]))
  const ok = marks.filter((m) => m === 'right').length
  const check = (e: FormEvent) => {
    e.preventDefault()
    if (checked) return
    setChecked(true)
    done(ok, FIELDS.length)
  }
  return (
    <form onSubmit={check} data-form data-person={n} className="space-y-5">
      {FIELDS.map((f, i) => (
        <div key={f.id}>
          <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2"><label htmlFor={`f-${f.id}`}><b lang="fr">{f.fr}</b> <span className="text-sm text-fr-mute">{f.en} · <span className="font-np">{f.np}</span></span></label><Hear key={n} small word={p[f.id]} lead={`${f.lead} : `} /></div>
          <FrInput id={`f-${f.id}`} name={f.id} value={v[f.id] ?? ''} disabled={checked} onFocus={() => setAt(f.id)} onChange={(e) => setV({ ...v, [f.id]: e.target.value })} />
          {checked && <div className="mt-2" role="status">{GRADE[marks[i]].icon} <b lang="fr" className="text-fr-link">{p[f.id]}</b>{marks[i] !== 'right' && <div className="mt-2"><Chips word={p[f.id]} /></div>}</div>}
        </div>
      ))}
      {checked
        ? <Score ok={ok} total={FIELDS.length} again={() => { setN((n + 1) % PEOPLE.length); setV({}); setAt('prenom'); setChecked(false) }} />
        : <><AccentKeys add={(c) => setV({ ...v, [at]: (v[at] ?? '') + c })} /><button data-check disabled={!Object.values(v).some((x) => x?.trim())} className="btn btn-primary disabled:opacity-40"><Bi en="Check the form" np="फारम जाँच्नुहोस्" /></button></>}
    </form>
  )
}

const GAMES = [
  { id: 'pick', icon: '👂', en: 'Listen and choose', np: 'सुनेर छान्ने', t: { en: 'You hear the letters. Which word is it?', np: 'अक्षर सुन्नुहोस्। कुन शब्द हो?' } },
  { id: 'judge', icon: '🐞', en: 'Same or different?', np: 'उस्तै कि फरक?', t: { en: 'Catch a wrong accent, a missing double letter or a mixed-up G and J.', np: 'गलत accent, छुटेको दोहोरो अक्षर वा साटिएको G र J समात्नुहोस्।' } },
  { id: 'build', icon: '🧩', en: 'Build it', np: 'जोड्ने', t: { en: 'Put the spoken parts in order. Some tiles are traps.', np: 'बोल्ने भाग क्रममा राख्नुहोस्। केही टुक्रा झुक्याउने हुन्।' } },
  { id: 'write', icon: '✍️', en: 'Listen and write', np: 'सुनेर लेख्ने', t: { en: 'Someone spells. You write it down.', np: 'कसैले हिज्जे गर्छ। तपाईं लेख्नुहोस्।' } },
  { id: 'form', icon: '📋', en: 'Fill in the form', np: 'फारम भर्ने', t: { en: 'You work at the counter. A client spells their details.', np: 'तपाईं काउन्टरमा हुनुहुन्छ। ग्राहकले विवरण हिज्जे गर्छन्।' } },
  { id: 'say', icon: '🎙️', en: 'Say it yourself', np: 'आफैँ भन्ने', t: { en: 'See a word and spell it aloud. Record yourself, then compare.', np: 'शब्द हेरेर हिज्जे गर्नुहोस्। रेकर्ड गरेर तुलना गर्नुहोस्।' } },
] as const
export function SpellGames({ storeKey }: { storeKey: string }) {
  return (
    <GameBoard games={GAMES} storeKey={storeKey}>
      {(g, done) => (
        g === 'pick' ? <Game make={() => pickItems(6).map((x) => ({ kind: 'pick', ...x }))} done={done} />
          : g === 'judge' ? <Game make={() => judgeItems(8).map((x) => ({ kind: 'judge', ...x }))} done={done} />
            : g === 'build' ? <Game make={() => buildItems(5).map((x) => ({ kind: 'build', ...x }))} done={done} />
              : g === 'write' ? <WriteGame done={done} />
                : g === 'form' ? <FormGame done={done} />
                  : <SelfCheck done={done} make={() => shuffle(SPELL_GROUPS.flatMap((x) => x.words)).slice(0, 5)} prompt={(x) => x.w} play={(x, slow) => speak(sayVoice(x.w), slow)} answer={(x) => <Chips word={x.w} />} task={{ en: 'Spell it aloud. Start with « Ça s’écrit… ».', np: 'ठूलो स्वरमा हिज्जे गर्नुहोस्। « Ça s’écrit… » बाट सुरु।' }} question={{ en: 'Did you say every part?', np: 'सबै भाग भन्नुभयो?' }} />
      )}
    </GameBoard>
  )
}

/* ---------- Test: 20 questions, explained at the end ---------- */
const testItems = (): Item[] => [
  ...shuffle(SPELL_QUIZ).slice(0, 6).map(({ tag, ...q }): Item => ({ kind: 'mcq', tag, q: { ...q, options: shuffle(q.options) } })),
  ...pickItems(5).map((x): Item => ({ kind: 'pick', ...x })),
  ...judgeItems(4).map((x): Item => ({ kind: 'judge', ...x })),
  ...writeItems(5),
]
const tagFor = (x: Item): SpellTag => (x.kind === 'build' ? tagOf(x.word.w) : x.tag)
const label = (o: string) => (NP[o] ? <Bi en={o} np={NP[o]} /> : o)
export function SpellTest({ storeKey, onPass, practise }: { storeKey: string; onPass: () => void; practise: ReactNode }) {
  return <SkillTest storeKey={storeKey} make={testItems} heard={sayItem} ask={(x, next) => <Ask item={x} live={false} onNext={next} />} tags={TAGS} tagOf={tagFor} onPass={onPass} practise={practise}
    passText={{ en: 'You passed. You can spell in French!', np: 'उत्तीर्ण! तपाईं फ्रेन्चमा हिज्जे गर्न सक्नुहुन्छ!' }}
    miss={({ item, given }) => {
      const said = heard(item)
      return (
        <>
          {item.kind === 'mcq' ? <p><BT t={{ en: item.q.question, np: item.q.questionNp ?? '' }} /></p> : item.kind === 'judge' && <p lang="fr" className="font-semibold">{item.word.w}</p>}
          <MissLine given={label(given)} answer={label(answerOf(item))} />
          {item.kind === 'mcq' ? <p className="text-[15px]">💡 <BT t={{ en: item.q.why ?? '', np: item.q.whyNp ?? '' }} /></p> : <div className="flex flex-wrap items-center gap-2"><button onClick={() => speak(sayVoice(said))} aria-label={`Hear it again: ${said}`} className="grid size-10 place-items-center rounded-full bg-fr-soft">🔊</button><Chips word={said} /></div>}
        </>
      )
    }} />
}
