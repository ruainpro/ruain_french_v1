// /my/build: how a combination is formed. Join (consonant + vowel) → choose the letters → build a word → practise.
import { useState, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SYLLABLES, VOWEL_COLS, plainCombo } from '../data/combos'
import { CHOICES, CUT_RULE, RECIPE, TRAINS, consonant, splitCell, whyConsonant, whyVowel, type Choice, type SylCell, type SylRow, type Train } from '../data/forming'
import type { Text } from '../data/levels/types'
import { PIC, TIP, VOWELS } from '../data/syllableArt'
import { Bi } from '../lib/i18n'
import { speak } from '../lib/speech'
import { shuffle } from '../lib/spelling'
import { WordStudy } from '../components/ComboWords'
import { syllableWords } from '../data/wordSets'
import { BT, DocPage, DocTitle, More, PrevNext, Tabs } from '../components/Doc'
import { Choices, GameBoard, Run, StepButton, type Done, type Result } from '../components/PracticeKit'
import { Fr } from '../components/Sound'

const TABS = [
  { id: 'join', icon: '🧲', en: 'Join', np: 'जोड्ने' },
  { id: 'letters', icon: '✍️', en: 'Which letter?', np: 'कुन अक्षर?' },
  { id: 'words', icon: '🚃', en: 'Make a word', np: 'शब्द बनाउने' },
  { id: 'practise', icon: '🎮', en: 'Practise', np: 'अभ्यास' },
] as const
type Tab = (typeof TABS)[number]['id']
const pdf = `${import.meta.env.BASE_URL}posters/forming.pdf`
const wait = (ms: number) => ({ animationDelay: `${ms}ms`, animationFillMode: 'both' as const })
const Marked = ({ m }: { m: string }) => <>{m.split(/[[\]]/).map((x, i) => (i % 2 ? <span key={i} className="text-fr-red">{x}</span> : x))}</>
const Np = ({ children }: { children: ReactNode }) => <span lang="ne" className="font-np">{children}</span>
const Listen = ({ fr }: { fr: string }) => <><button type="button" data-listen onClick={() => speak(fr)} className="btn btn-secondary">🔊 <Bi en="Listen" np="सुन्नुहोस्" /></button><button type="button" onClick={() => speak(fr, true)} aria-label="Listen slowly" className="btn btn-secondary">🐢</button></>

/* ---------- 1. Join ---------- */
const Block = ({ top, np, delay, cls = 'bg-surface' }: { top: ReactNode; np: string; delay: number; cls?: string }) => (
  <span className={`animate-drop min-w-0 rounded-2xl px-3 py-2 shadow-sm sm:px-5 ${cls}`} style={wait(delay)}>
    <span lang="fr" className="block font-display text-4xl font-bold leading-tight sm:text-6xl">{top}</span>
    <span className="block text-2xl font-bold sm:text-3xl"><Np>{np}</Np></span>
  </span>
)
const Sign = ({ children, delay }: { children: string; delay: number }) => <span aria-hidden="true" className="animate-pop text-3xl font-bold text-fr-mute" style={wait(delay)}>{children}</span>

function Join() {
  const [n, setN] = useState(0)
  const [v, setV] = useState('a')
  const [again, setAgain] = useState(0)
  const r: SylRow = SYLLABLES[n]
  const x: SylCell = r.cells.find((c) => c.v === v) ?? r.cells[0]
  const [c, w] = splitCell(x.letters)
  const col = VOWEL_COLS.find((y) => y.v === x.v)!, face = VOWELS.find((y) => y[0] === x.v)!, tip = TIP[consonant(r)]
  const word = plainCombo(x.word[0])
  const next = () => { const i = r.cells.indexOf(x); if (i + 1 < r.cells.length) setV(r.cells[i + 1].v); else { const m = (n + 1) % SYLLABLES.length; setN(m); setV(SYLLABLES[m].cells[0].v) } }
  const steps: { icon: string; t: Text; body: ReactNode }[] = [
    { icon: '1', t: { en: 'Say the consonant', np: 'व्यञ्जन भन्नुहोस्' }, body: <BT t={{ en: tip[0], np: tip[1] }} /> },
    { icon: '2', t: { en: 'Add the vowel', np: 'स्वर थप्नुहोस्' }, body: <><BT t={{ en: `${face[5]}.`, np: `${face[6]}।` }} />{w.length > 1 && <span className="block"><BT t={whyVowel(x.v, w)} /></span>}</> },
    { icon: '3', t: { en: 'Why these letters?', np: 'किन यी अक्षर?' }, body: <BT t={whyConsonant(r, c, w)} /> },
    { icon: '4', t: { en: 'Use it in a word', np: 'शब्दमा प्रयोग' }, body: <span className="flex items-center gap-3"><span aria-hidden="true" className="text-4xl">{PIC[word]}</span><span><Fr fr={word} className="font-display text-xl font-bold"><Marked m={x.word[0]} /></Fr><span className="block">{x.word[1]} · <Np>{x.word[2]}</Np></span></span></span> },
  ]
  return (
    <div data-join={x.letters}>
      <div key={`${x.letters}${n}${again}`} className="overflow-hidden rounded-2xl border-2 border-fr-blue">
        <div data-stage className="flex flex-wrap items-center justify-center gap-2 bg-gradient-to-br from-fr-blue/10 to-amber-400/20 px-2 py-6 text-center sm:gap-4">
          <Block top={<span className="text-fr-link">{c}</span>} np={r.dev} delay={0} />
          <Sign delay={350}>+</Sign>
          <Block top={<span className="text-fr-red">{w}</span>} np={col.mark} delay={500} />
          <Sign delay={900}>=</Sign>
          <Block top={<><span className="text-fr-link">{c}</span><span className="text-fr-red">{w}</span></>} np={x.dev} delay={1100} cls="bg-surface ring-4 ring-amber-400" />
          <p className="w-full text-lg font-semibold">{x.letters} = <Np>{x.dev}</Np> · <span lang="en" translate="no">{x.say}</span></p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Listen fr={word} />
        <button type="button" onClick={() => setAgain((k) => k + 1)} aria-label="Show again" className="btn btn-secondary">↺</button>
        <button type="button" data-nextjoin onClick={next} className="btn btn-primary ml-auto"><Bi en="Next" np="अर्को" /> ❯</button>
      </div>
      <p className="mb-2 mt-5 font-semibold">1. <Bi en="Choose a consonant" np="व्यञ्जन छान्नुहोस्" /></p>
      <div role="group" aria-label="Consonants" className="flex flex-wrap gap-1.5">
        {SYLLABLES.map((s, i) => <button key={s.c} type="button" data-cons={consonant(s)} aria-pressed={i === n} aria-label={s.c} onClick={() => { setN(i); if (!s.cells.some((q) => q.v === v)) setV(s.cells[0].v) }} className={`min-h-11 min-w-11 rounded-xl border-2 px-2 font-bold ${i === n ? 'border-fr-blue bg-fr-blue text-white' : 'border-fr-line hover:border-fr-blue'}`}>{consonant(s)} <Np>{s.dev}</Np></button>)}
      </div>
      <p className="mb-2 mt-4 font-semibold">2. <Bi en="Choose a vowel" np="स्वर छान्नुहोस्" /></p>
      <div role="group" aria-label="Vowels" className="flex flex-wrap gap-1.5">
        {VOWELS.map(([q, dev]) => { const has = r.cells.some((k) => k.v === q); return <button key={q} type="button" data-vowel={q} disabled={!has} title={has ? undefined : 'Rare in French'} aria-pressed={q === x.v} onClick={() => setV(q)} className={`min-h-11 min-w-11 rounded-xl border-2 px-2 font-bold disabled:opacity-30 ${q === x.v ? 'border-fr-red bg-fr-red text-white' : 'border-fr-line hover:border-fr-red'}`}>{q} <Np>{dev}</Np></button> })}
      </div>
      <ol key={`s${x.letters}${n}${again}`} className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-fr-line bg-fr-line sm:grid-cols-2">
        {steps.map((s, i) => <li key={s.icon} data-step={s.icon} className="animate-slide-up bg-surface p-4" style={wait(i < 3 ? i * 500 : 1500)}><p className="mb-1 font-bold"><span className="mr-2 inline-grid size-7 place-items-center rounded-full bg-fr-blue text-sm text-white">{s.icon}</span><Bi en={s.t.en} np={s.t.np} /></p>{s.body}</li>)}
      </ol>
      <section data-sylwords={x.letters} className="mt-6">
        <h3 className="mb-2 font-display text-xl font-bold">📚 <Bi en="Words with" np="यो भएका शब्द:" /> {x.letters} = <Np>{x.dev}</Np></h3>
        <WordStudy words={syllableWords(r, x)} name={x.letters} say={x.say} section="pronunciation" />
      </section>
    </div>
  )
}

/* ---------- 2. Which letter? ---------- */
function Letters() {
  const [on, setOn] = useState(CHOICES[0].id)
  const c: Choice = CHOICES.find((x) => x.id === on)!
  return (
    <div data-choice={c.id}>
      <p className="mb-3 text-[17px]"><BT t={{ en: 'One sound can have several spellings. The next letter decides. Choose a sound.', np: 'एउटै आवाज धेरै तरिकाले लेखिन्छ। पछिको अक्षरले निर्णय गर्छ। आवाज छान्नुहोस्।' }} /></p>
      <div role="group" aria-label="Sounds" className="flex flex-wrap gap-2">
        {CHOICES.map((x) => <button key={x.id} type="button" data-sound-id={x.id} aria-pressed={x.id === on} onClick={() => setOn(x.id)} className={`min-h-12 min-w-16 rounded-xl border-2 px-3 text-lg font-bold ${x.id === on ? 'border-fr-blue bg-fr-blue text-white' : 'border-fr-line hover:border-fr-blue'}`}><Np>{x.dev}</Np> · {x.say}</button>)}
      </div>
      <div key={c.id} className="mt-5 space-y-3">
        {c.lanes.map((l, i) => (
          <div key={l.write} data-lane={l.write} className="animate-slide-up grid grid-cols-[1fr_auto_auto] items-center gap-3 rounded-2xl border-2 border-fr-line p-3 sm:grid-cols-[1fr_auto_auto_1.2fr] sm:gap-5" style={wait(i * 250)}>
            <span className="font-semibold"><BT t={l.next} /></span>
            <span aria-hidden="true" className="text-3xl text-fr-mute">➜</span>
            <span lang="fr" className="min-w-20 rounded-xl bg-amber-400/25 px-3 py-1 text-center font-display text-4xl font-bold text-fr-red">{l.write}</span>
            <span className="col-span-3 flex items-center gap-3 sm:col-span-1"><span aria-hidden="true" className="text-3xl">{l.pic}</span><span><Fr fr={plainCombo(l.word[0])} className="font-display text-xl font-bold"><Marked m={l.word[0]} /></Fr><span className="block text-[15px]">{l.word[1]} · <Np>{l.word[2]}</Np></span></span></span>
          </div>
        ))}
        <p className="rounded-xl bg-amber-400/20 p-3 text-[17px] font-semibold">💡 <BT t={c.idea} /></p>
      </div>
    </div>
  )
}

/* ---------- 3. Make a word ---------- */
/** le(t): the letters in brackets are silent */
const Car = ({ s }: { s: string }) => <>{s.split(/[()]/).map((x, i) => (i % 2 ? <span key={i} className="text-fr-mute line-through decoration-2">{x}</span> : x))}</>
const TINTS = ['border-blue-600 bg-blue-500/10', 'border-rose-600 bg-rose-500/10', 'border-purple-600 bg-purple-500/10']
const Cars = ({ w }: { w: Train }) => (
  <div data-cars className="flex flex-wrap items-center justify-center gap-1.5">
    {w.cars.map(([s, dev], i) => <span key={i} className="flex items-center gap-1.5">{i > 0 && <Sign delay={i * 450 + 150}>+</Sign>}<span className={`animate-drop rounded-2xl border-4 px-3 py-1 text-center ${TINTS[i]}`} style={wait(i * 450)}><span lang="fr" className="block font-display text-3xl font-bold sm:text-5xl"><Car s={s} /></span><span className="block text-2xl font-bold"><Np>{dev}</Np></span></span></span>)}
  </div>
)
function Words() {
  const [i, setI] = useState(0)
  const w = TRAINS[i]
  return (
    <div data-train={w.fr}>
      <p className="mb-3 text-[17px]">✂️ <BT t={CUT_RULE} /></p>
      <div role="group" aria-label="Words" className="flex flex-wrap gap-1.5">{TRAINS.map((x, k) => <button key={x.fr} type="button" data-pick={x.fr} aria-label={x.fr} aria-pressed={k === i} onClick={() => setI(k)} className={`size-11 rounded-xl border-2 text-2xl ${k === i ? 'border-fr-blue bg-fr-blue/15' : 'border-fr-line hover:border-fr-blue'}`}>{x.pic}</button>)}</div>
      <div key={w.fr} className="mt-5 space-y-4 rounded-2xl border-2 border-fr-blue bg-gradient-to-br from-fr-blue/10 to-amber-400/20 p-4 text-center">
        <Cars w={w} />
        <div className="animate-pop" style={wait(w.cars.length * 450 + 200)}>
          <p aria-hidden="true" className="text-5xl">{w.pic}</p>
          <Fr fr={w.fr} className="font-display text-4xl font-bold text-fr-link" small="text-lg text-center" />
          <p>{w.en} · <Np>{w.np}</Np></p>
        </div>
        <p className="rounded-xl bg-surface p-3 font-semibold">💡 <BT t={w.tip} /></p>
      </div>
      <div className="mt-3 flex flex-wrap gap-2"><Listen fr={w.fr} /><button type="button" data-nexttrain onClick={() => setI((i + 1) % TRAINS.length)} className="btn btn-primary ml-auto"><Bi en="Next word" np="अर्को शब्द" /> ({i + 1}/{TRAINS.length}) ❯</button></div>
    </div>
  )
}

/* ---------- 4. Practise ---------- */
interface Q { ask: Text; show: ReactNode; options: string[]; answer: string; fr: string; why: Text; mean: [string, string] }
const pick = <X,>(a: readonly X[]) => a[Math.floor(Math.random() * a.length)]
/** The same letter can be right for the eye only when a rule decides, so these are fair wrong answers */
const RIVAL: Record<string, string> = { 'c:c': 'qu', 'c:qu': 'c', 'g:g': 'gu', 'g:gu': 'g', 's:ç': 'c', 'j:ge': 'g' }
const STARTS = SYLLABLES.map((row) => ({ row, cells: row.cells.filter((c) => c.word[0].startsWith('[')) })).filter((s) => s.cells.length > 0)
const joinQ = (): Q => {
  const { row, cells } = pick(STARTS), x = pick(cells)
  const [c, w] = splitCell(x.letters), rule = RIVAL[`${consonant(row)}:${c}`]
  const wrong = new Set<string>()
  if (rule && !(c === 'qu' && !/^[eéèêi]/.test(w))) wrong.add(rule + w)
  for (const o of shuffle(row.cells.filter((k) => k.dev !== x.dev))) if (wrong.size < 3) wrong.add(o.letters)
  wrong.delete(x.letters)
  return { ask: { en: 'Which letters make this sound?', np: 'कुन अक्षरले यो आवाज बनाउँछ?' }, show: <p className="text-3xl font-bold"><Np>{row.dev} + {VOWEL_COLS.find((k) => k.v === x.v)!.mark} = {x.dev}</Np> <span className="text-xl text-fr-mute">{x.say}</span><span className="mt-2 block text-2xl">{PIC[plainCombo(x.word[0])]} <span lang="fr">___{x.word[0].split(']')[1]}</span></span></p>, options: shuffle([x.letters, ...wrong]), answer: x.letters, fr: plainCombo(x.word[0]), why: c.length > 1 || rule || w.length === 1 ? whyConsonant(row, c, w) : whyVowel(x.v, w), mean: [x.word[1], x.word[2]] }
}
const RULES = CHOICES.flatMap((c) => c.lanes.map((l) => ({ c, l })))
const letterQ = ({ c, l }: (typeof RULES)[number]): Q => {
  const [a, b] = l.word[0].split('['), [mid, end] = b.split(']'), rest = mid.slice(l.write.length)
  return { ask: { en: 'Which letter fits the gap?', np: 'खाली ठाउँमा कुन अक्षर?' }, show: <p className="text-3xl font-bold"><Np>{c.dev}</Np> <span className="text-xl text-fr-mute">{c.say}</span><span className="mt-2 block font-display text-4xl">{l.pic} <span lang="fr">{a}__{rest}{end}</span></span></p>, options: shuffle(c.lanes.length > 2 ? c.lanes.map((k) => k.write) : [...c.lanes.map((k) => k.write), c.id === 'k' ? 'k' : c.id === 'g' ? 'j' : 'ss']), answer: l.write, fr: plainCombo(l.word[0]), why: { en: `${l.next.en} ➜ ${l.write}. ${c.idea.en}`, np: `${l.next.np} ➜ ${l.write}। ${c.idea.np}` }, mean: [l.word[1], l.word[2]] }
}
const cutQ = (w: Train): Q => {
  const parts = w.cars.map((c) => c[0].replace(/[()]/g, '')), right = parts.join(' · '), wrong = new Set<string>()
  parts.slice(1).forEach((_, i) => [-1, 1].forEach((d) => {
    const at = parts.slice(0, i + 1).join('').length + d, before = parts.slice(0, i).join('').length, after = parts.slice(0, i + 2).join('').length
    if (at > before && at < after) wrong.add([...parts.slice(0, i), w.fr.slice(before, at), w.fr.slice(at, after), ...parts.slice(i + 2)].join(' · '))
  }))
  return { ask: { en: 'Where do you cut the word?', np: 'शब्द कहाँ काट्ने?' }, show: <p className="font-display text-4xl font-bold">{w.pic} <span lang="fr">{w.fr}</span></p>, options: shuffle([right, ...shuffle([...wrong]).slice(0, 3)]), answer: right, fr: w.fr, why: CUT_RULE, mean: [w.en, w.np] }
}
const MAKE: Record<string, () => Q[]> = {
  join: () => { const m = new Map<string, Q>(); while (m.size < 8) { const q = joinQ(); m.set(q.fr, q) } return [...m.values()] },
  letter: () => shuffle(RULES).slice(0, 8).map(letterQ),
  cut: () => shuffle(TRAINS).slice(0, 8).map(cutQ),
}
function Ask({ q, next }: { q: Q; next: (r: Result<Q>) => void }) {
  const [given, setGiven] = useState('')
  const done = given !== '', ok = given === q.answer
  return (
    <form data-nopop data-ask data-answer={q.answer} onSubmit={(e) => { e.preventDefault(); if (done) next({ item: q, ok, given }) }}>
      <p className="mb-3 text-lg font-semibold"><BT t={q.ask} /></p>
      <div className="mb-1">{q.show}</div>
      <p className="mb-4 text-fr-mute">{q.mean[0]} · <Np>{q.mean[1]}</Np></p>
      <Choices options={q.options} answer={q.answer} given={given} checked={done} pick={(o) => { if (!done) { setGiven(o); speak(q.fr) } }} label={(o) => <span lang="fr">{o}</span>} />
      {done && <div role="status" className="animate-slide-up mt-4 rounded-xl bg-fr-soft p-4"><p className="mb-2 font-semibold">{ok ? '✅' : '❌'} {ok ? <Bi en="Correct!" np="सही!" /> : <><Bi en="The answer is" np="सही उत्तर" /> <b lang="fr">{q.answer}</b></>}</p><Fr fr={q.fr} className="text-2xl font-bold text-fr-link" /><p>💡 <BT t={q.why} /></p></div>}
      {done && <StepButton next ready />}
    </form>
  )
}
const GAMES = [
  { id: 'join', icon: '🧲', en: 'Join', np: 'जोड्ने', t: { en: 'See the Nepali sound. Choose the French letters.', np: 'नेपाली आवाज हेर्नुहोस्। फ्रेन्च अक्षर छान्नुहोस्।' } },
  { id: 'letter', icon: '✍️', en: 'Which letter?', np: 'कुन अक्षर?', t: { en: 'Look at the letter after the gap.', np: 'खाली ठाउँ पछिको अक्षर हेर्नुहोस्।' } },
  { id: 'cut', icon: '✂️', en: 'Cut the word', np: 'शब्द काट्ने', t: { en: 'Clap once for each beat.', np: 'हरेक टुक्रामा एक ताली बजाउनुहोस्।' } },
] as const
const Practise = () => <GameBoard games={GAMES} storeKey="build">{(g, done: Done) => <Run key={g} live make={MAKE[g]} ask={(q, next) => <Ask q={q} next={next} />} onEnd={(r) => done(r.filter((x) => x.ok).length, r.length)} />}</GameBoard>

export default function BuildPage() {
  const [params, setParams] = useSearchParams()
  const tab: Tab = TABS.find((x) => x.id === params.get('tab'))?.id ?? 'join'
  return (
    <DocPage>
      <DocTitle title={{ en: '🏗️ How a combination is formed', np: 'जोडी कसरी बन्छ' }} lead={{ en: 'Watch the letters join, see why, then build it yourself.', np: 'अक्षर जोडिएको हेर्नुहोस्, कारण बुझ्नुहोस्, अनि आफैँ बनाउनुहोस्।' }} />
      <Tabs tabs={TABS} on={tab} pick={(id) => setParams(id === 'join' ? {} : { tab: id })} label="Steps" />
      {tab === 'join' && <Join />}
      {tab === 'letters' && <Letters />}
      {tab === 'words' && <Words />}
      {tab === 'practise' && <Practise />}
      <More t={{ en: '🖨️ Print it: 4 sheets for your wall', np: '🖨️ छाप्नुहोस्: भित्ताको लागि ४ पाना' }}>
        <ol className="mb-4 grid gap-2 sm:grid-cols-2">{RECIPE.map((s) => <li key={s.en} className="rounded-xl bg-fr-soft p-3">{s.icon} <b><Bi en={s.en} np={s.np} /></b><span className="block text-[15px]"><BT t={s.more} /></span></li>)}</ol>
        <div className="flex flex-wrap gap-2"><a data-pdf href={pdf} target="_blank" rel="noreferrer" className="btn btn-primary">🖨️ <Bi en="Open to print" np="छाप्न खोल्नुहोस्" /></a><a href={pdf} download="French-how-it-is-formed.pdf" className="btn btn-secondary">⬇️ <Bi en="Download" np="डाउनलोड" /></a></div>
      </More>
      <PrevNext />
    </DocPage>
  )
}
