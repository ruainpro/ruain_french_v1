// /my/combinations: every combination of French. Tabs: teams (chart → one card), syllables, practice, test.
// The open card is in the address (?team=…), so Back returns to the chart.
import { useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { COMBOS_ALL, GROUPS, READ_ALOUD, SYLLABLES, plainCombo, type Combo, type ComboGroup, type ComboGroupId } from '../data/combos'
import type { Row, Text } from '../data/levels/types'
import { MAKE, comboTest, whyOf, type ComboItem, type ComboKind } from '../lib/combos'
import { Bi } from '../lib/i18n'
import { speak, speakAll } from '../lib/speech'
import { grade, shuffle, type Grade } from '../lib/spelling'
import { BT, DocPage, DocTitle, More, PrevNext, Tabs } from '../components/Doc'
import { AccentKeys, Choices, FrInput, GameBoard, MissLine, Run, SelfCheck, SkillTest, StepButton, type Done, type Result } from '../components/PracticeKit'
import { Fr, SoundText, spoken } from '../components/Sound'
import { Marked, WordStudy } from '../components/ComboWords'
import { comboWords, syllableWords } from '../data/wordSets'

const TABS = [
  { id: 'teams', icon: '🧩', en: 'Teams', np: 'जोडी' },
  { id: 'syllables', icon: '🔡', en: 'Syllables', np: 'बाह्रखरी' },
  { id: 'practise', icon: '🎮', en: 'Practise', np: 'अभ्यास' },
  { id: 'test', icon: '✅', en: 'Test', np: 'परीक्षा' },
] as const
type Tab = (typeof TABS)[number]['id']
const TINT: Record<ComboGroupId, { bar: string; edge: string; soft: string }> = {
  vowels: { bar: 'bg-sky-700', edge: 'border-sky-600', soft: 'bg-sky-500/10' },
  nose: { bar: 'bg-amber-700', edge: 'border-amber-600', soft: 'bg-amber-500/10' },
  consonants: { bar: 'bg-violet-700', edge: 'border-violet-600', soft: 'bg-violet-500/10' },
  endings: { bar: 'bg-emerald-700', edge: 'border-emerald-600', soft: 'bg-emerald-500/10' },
  joins: { bar: 'bg-rose-700', edge: 'border-rose-600', soft: 'bg-rose-500/10' },
}
const say = (m: string) => spoken(plainCombo(m))
const groupOf = (c: Combo): ComboGroup => GROUPS.find((g) => g.id === c.group)!

const Sounds = ({ c }: { c: Combo }) => <><span className="font-np">{c.dev}</span> · <span lang="en" translate="no">{c.say}</span></>

/* ---------- One team ---------- */
/** The parts drop in one after the other, then the result appears */
function Forming({ c }: { c: Combo }) {
  const [run, setRun] = useState(0)
  const join = c.group === 'joins'
  const first = c.words[0]
  const tint = TINT[c.group]
  const late = (i: number) => ({ animationDelay: `${i * 0.35}s` })
  return (
    <div data-forming className={`my-4 overflow-hidden rounded-2xl border-2 ${tint.edge}`}>
      <div key={run} className="flex min-h-44 flex-wrap items-center justify-center gap-3 bg-gradient-to-br from-fr-blue/10 to-amber-400/20 p-4 text-center">
        {c.parts.map((p, i) => (
          <span key={i} className="contents">
            {i > 0 && <span className="animate-drop text-3xl text-fr-mute" style={late(i)} aria-hidden="true">+</span>}
            {join
              ? <button data-part onClick={() => speak(spoken(p))} aria-label={`Listen: ${p}`} style={late(i)} className="animate-drop rounded-xl border-2 border-fr-line bg-surface px-3 py-2 hover:border-fr-blue"><span lang="fr" className="block font-display text-2xl font-bold sm:text-3xl">{p}</span><SoundText fr={p} className="block text-sm" /></button>
              : <span data-part style={late(i)} className="animate-drop rounded-xl border-2 border-fr-line bg-surface px-3 py-2 font-display text-2xl font-bold sm:text-4xl">{p}</span>}
          </span>
        ))}
        <span className="animate-drop text-3xl text-fr-mute" style={late(c.parts.length)} aria-hidden="true">=</span>
        <button data-result onClick={() => speak(say(first[0]))} aria-label={`Listen: ${say(first[0])}`} style={late(c.parts.length + 0.6)} className={`animate-drop rounded-xl px-4 py-2 text-white hover:opacity-90 ${tint.bar}`}>
          {join
            ? <><span lang="fr" className="block font-display text-2xl font-bold sm:text-3xl">🔊 {plainCombo(first[0])}</span><SoundText fr={plainCombo(first[0])} className="block text-white!" /></>
            : <><span className="block font-np text-4xl font-bold sm:text-5xl">{c.dev}</span><span className="block text-lg" lang="en" translate="no">{c.say}</span></>}
        </button>
      </div>
      <div className="flex flex-wrap gap-2 p-3">
        {join && <button data-apart onClick={() => speakAll(c.parts.map(spoken))} className="btn btn-secondary">🔊 <Bi en="Apart" np="छुट्टाछुट्टै" /></button>}
        <button data-together onClick={() => speak(say(first[0]))} className="btn btn-primary">🔊 {join ? <Bi en="Together" np="सँगै" /> : <><Bi en="In a word:" np="शब्दमा:" /> <span lang="fr">{plainCombo(first[0])}</span></>}</button>
        <button onClick={() => speak(say(first[0]), true)} aria-label="Listen slowly" className="btn btn-secondary">🐢</button>
        <button data-replay onClick={() => setRun(run + 1)} className="btn btn-ghost ml-auto">↻ <Bi en="Show again" np="फेरि देखाउनुहोस्" /></button>
      </div>
    </div>
  )
}
const ROWS = [
  { k: 'how', icon: '👄', en: 'How to say it', np: 'कसरी भन्ने', cls: 'border-sky-600' },
  { k: 'why', icon: '❓', en: 'Why it happens', np: 'किन यस्तो', cls: 'border-violet-600' },
  { k: 'tip', icon: '💡', en: 'Trick', np: 'जुक्ति', cls: 'border-amber-600' },
] as const

function TeamCard({ c, to }: { c: Combo; to: (id?: string) => string }) {
  const g = groupOf(c)
  const i = COMBOS_ALL.indexOf(c)
  const prev = COMBOS_ALL[i - 1], next = COMBOS_ALL[i + 1]
  return (
    <article data-teamcard={c.id} className="animate-slide-up">
      <div className="mt-4 flex items-center justify-between gap-3">
        <Link data-chart to={to()} className="btn btn-secondary">❮ <Bi en="All teams" np="सबै जोडी" /></Link>
        <span className="text-sm font-semibold text-fr-mute">{g.icon} <Bi en={g.en} np={g.np} /> · {g.combos.indexOf(c) + 1}/{g.combos.length}</span>
      </div>
      <h2 className="mt-4 font-display text-4xl font-bold">{c.letters}</h2>
      <Forming c={c} />
      <div className="grid gap-3 md:grid-cols-3">
        {ROWS.map((r) => <div key={r.k} data-row={r.k} className={`rounded-xl border-l-8 bg-fr-soft p-4 ${r.cls}`}><h3 className="mb-1 font-bold">{r.icon} <Bi en={r.en} np={r.np} /></h3><BT t={c[r.k]} /></div>)}
      </div>
      <h3 className="mb-2 mt-6 font-display text-xl font-bold">💬 <Bi en="Examples" np="उदाहरण" /></h3>
      <WordStudy words={comboWords(c)} name={c.letters} say={c.say} section="pronunciation" />
      <div className="mt-3">
        <Link to={g.more.to} className="btn btn-ghost">📚 <Bi en={g.more.en} np={g.more.np} /></Link>
      </div>
      <div className="mt-8 flex items-center justify-between gap-3">
        {prev ? <Link to={to(prev.id)} className="btn btn-ghost">❮ {prev.letters}</Link> : <span />}
        {next ? <Link data-nextteam to={to(next.id)} className="btn btn-primary min-h-13 px-6 text-lg"><Bi en="Next:" np="अर्को:" /> {next.letters} ❯</Link> : <Link to="/my/combinations?tab=practise" className="btn btn-primary min-h-13 px-6 text-lg">🎮 <Bi en="Practise" np="अभ्यास" /> ❯</Link>}
      </div>
    </article>
  )
}

function Chart({ g, to }: { g: ComboGroup; to: (id?: string) => string }) {
  return (
    <div data-chartof={g.id} className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
      {g.combos.map((c) => (
        <Link key={c.id} data-tile={c.id} to={to(c.id)} className={`min-w-0 rounded-xl border-2 p-3 text-center transition hover:-translate-y-0.5 hover:shadow-md ${TINT[g.id].edge} ${TINT[g.id].soft}`}>
          <span className="block font-display text-xl font-bold">{c.letters}</span>
          <span className="block text-lg font-semibold text-fr-red">{c.dev ? <Sounds c={c} /> : <SoundText fr={plainCombo(c.words[0][0])} className="text-base font-semibold" />}</span>
          <span lang="fr" className="block text-sm"><Marked m={c.words[0][0]} /></span>
        </Link>
      ))}
    </div>
  )
}
/** Everything on one sheet, for revision and for paper */
function WholeTable() {
  return (
    <div data-whole>
      {GROUPS.map((g) => (
        <div key={g.id} className="mb-6">
          <h3 className="mb-1 font-display text-lg font-bold">{g.icon} <Bi en={g.en} np={g.np} /></h3>
          <ul className="divide-y divide-fr-line">
            {g.combos.map((c) => (
              <li key={c.id} className="py-2">
                <b className="font-display text-lg">{c.letters}</b>{c.dev && <span className="font-semibold text-fr-red"> = <Sounds c={c} /></span>}
                <span className="flex flex-wrap gap-x-5 gap-y-1">{c.words.map(([fr, en, np]) => <span key={fr} className="text-sm"><Fr fr={plainCombo(fr)} icon={false} under={false} className="text-base font-semibold text-fr-link"><Marked m={fr} /></Fr> {en} · <span className="font-np">{np}</span></span>)}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <button onClick={() => window.print()} className="btn btn-ghost print:hidden">🖨️ <Bi en="Print" np="प्रिन्ट" /></button>
    </div>
  )
}

/* ---------- Consonant + vowel ---------- */
function Syllables() {
  const [n, setN] = useState(0)
  const [v, setV] = useState('a')
  const r = SYLLABLES[n]
  const open = r.cells.find((x) => x.v === v) ?? r.cells[0]
  const words = r.cells.map((x) => say(x.word[0]))
  return (
    <div data-syllables>
      <p className="text-[17px] leading-7"><BT t={{ en: 'Nepali joins ब + ा = बा. French does the same: b + a = ba. Choose a consonant, then tap a box to hear a real word. More words appear below.', np: 'नेपालीमा ब + ा = बा। फ्रेन्चमा पनि b + a = ba। व्यञ्जन छान्नुहोस्, अनि कोठा थिचेर साँचो शब्द सुन्नुहोस्।' }} /></p>
      <Link to="/my/poster" data-toposter className="card mt-4 flex items-center gap-4 p-3 hover:border-fr-blue">
        <img src={`${import.meta.env.BASE_URL}posters/syllables-2.webp`} alt="" width={1690} height={1306} loading="lazy" className="h-auto w-28 shrink-0 rounded-lg border border-fr-line" />
        <span className="font-display text-lg font-bold text-fr-link">🖨️ <Bi en="Print it for your wall" np="भित्ताको लागि छाप्नुहोस्" /> ❯</span>
      </Link>
      <div className="my-4 flex flex-wrap gap-2" role="group" aria-label="Consonants">
        {SYLLABLES.map((x, i) => <button key={x.c} data-cons={x.c} aria-pressed={i === n} onClick={() => setN(i)} className={`min-h-11 rounded-xl border-2 px-3 font-bold ${i === n ? 'border-fr-blue bg-fr-blue text-white' : 'border-fr-line hover:border-fr-blue'}`}><span className="font-display text-lg">{x.c}</span> <span className="font-np text-sm">{x.dev}</span></button>)}
      </div>
      {r.note && <p className="mb-3 rounded-xl bg-amber-400/20 p-3 font-semibold">💡 <BT t={r.note} /></p>}
      <div key={r.c} className="animate-slide-up grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
        {r.cells.map((x) => (
          <button key={x.v} data-cell={x.letters} aria-pressed={x === open} onClick={() => { setV(x.v); speak(say(x.word[0])) }} aria-label={`Listen: ${plainCombo(x.word[0])}`} className={`min-w-0 rounded-xl border-2 p-3 text-center hover:border-fr-blue ${x === open ? 'border-fr-blue bg-fr-soft' : 'border-fr-line'}`}>
            <span className="block text-xs text-fr-mute">{r.c} + {x.v}</span>
            <span className="block font-display text-2xl font-bold">{x.letters}</span>
            <span className="block font-semibold text-fr-red"><span className="font-np text-xl">{x.dev}</span> · <span lang="en" translate="no">{x.say}</span></span>
            <span lang="fr" className="mt-1 block font-semibold">🔊 <Marked m={x.word[0]} /></span>
            <SoundText fr={plainCombo(x.word[0])} className="block text-sm" />
            <span className="block text-sm">{x.word[1]} · <span className="font-np">{x.word[2]}</span></span>
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button data-playrow onClick={() => speakAll(words)} className="btn btn-secondary">▶ <Bi en="Play all" np="सबै बजाउनुहोस्" /></button>
        <button onClick={() => speakAll(words, true)} aria-label="Play all slowly" className="btn btn-secondary">🐢</button>
        <button data-nextcons onClick={() => setN((n + 1) % SYLLABLES.length)} className="btn btn-primary ml-auto"><Bi en="Next consonant" np="अर्को व्यञ्जन" /> ❯</button>
      </div>
      <section data-sylwords={open.letters} className="animate-slide-up mt-6">
        <h3 className="mb-2 font-display text-xl font-bold">📚 <Bi en="Words with" np="यो भएका शब्द:" /> {open.letters} = <span className="font-np text-fr-red">{open.dev}</span></h3>
        <WordStudy words={syllableWords(r, open)} name={open.letters} say={open.say} section="pronunciation" />
      </section>
    </div>
  )
}

/* ---------- Questions ---------- */
const TASK: Record<ComboKind, Text> = {
  sound: { en: 'How do the coloured letters sound?', np: 'रङ लागेका अक्षरको आवाज कस्तो?' },
  letters: { en: 'Listen. Which letters are missing?', np: 'सुन्नुहोस्। कुन अक्षर छुटेका छन्?' },
  same: { en: 'Do the coloured letters sound the same?', np: 'रङ लागेका अक्षरको आवाज उस्तै हो?' },
  join: { en: 'The two parts meet. What is right?', np: 'दुई भाग भेटिए। कुन ठिक?' },
  write: { en: 'Listen and write the word.', np: 'सुनेर शब्द लेख्नुहोस्।' },
}
const MSG: Record<Grade, { icon: string } & Text> = {
  right: { icon: '✅', en: 'Correct!', np: 'सही!' },
  accent: { icon: '🟡', en: 'Right letters. Check the accent.', np: 'अक्षर ठिक छन्। accent हेर्नुहोस्।' },
  double: { icon: '🟡', en: 'Almost. Check the double letter.', np: 'झन्डै। दोहोरो अक्षर हेर्नुहोस्।' },
  wrong: { icon: '❌', en: 'Not yet. Look at the reason.', np: 'अझै भएन। कारण हेर्नुहोस्।' },
}
const heardAtStart = (x: ComboItem) => x.kind === 'letters' || x.kind === 'write'
const playItem = (x: ComboItem) => { if (heardAtStart(x)) speak(say(x.word[0])) }
const label = (o: string) => (o === 'same' ? <>🟰 <Bi en="the same" np="उस्तै" /></> : o === 'different' ? <>↔️ <Bi en="different" np="फरक" /></> : <span>{o}</span>)

const Solution = ({ x }: { x: ComboItem }) => (
  <div data-solution className="space-y-1">
    <div className="flex flex-wrap gap-x-6 gap-y-2">{[x.word, ...(x.other ? [x.other] : [])].map((w) => <div key={w[0]}><Fr fr={plainCombo(w[0])} className="text-2xl font-bold text-fr-link"><Marked m={w[0]} /></Fr><p className="text-[15px]">{w[1]} · <span className="font-np">{w[2]}</span></p></div>)}</div>
    {x.kind !== 'join' && <p className="font-semibold">{x.combo.letters} = <Sounds c={x.combo} /></p>}
    <p>💡 <BT t={whyOf(x)} /></p>
  </div>
)
function Ask({ item, live, onNext }: { item: ComboItem; live: boolean; onNext: (r: Result<ComboItem>) => void }) {
  const [given, setGiven] = useState('')
  const [checked, setChecked] = useState(false)
  const typed = item.kind === 'write'
  const mark: Grade = typed ? grade(given, item.answer) : given === item.answer ? 'right' : 'wrong'
  const finish = () => { setChecked(true); if (item.other) speakAll([item.word, item.other].map((w) => say(w[0]))); else speak(say(item.word[0])) }
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!given.trim()) return
    if (live && !checked) return finish()
    onNext({ item, ok: mark === 'right', given })
  }
  const choose = (o: string) => { if (checked) return; setGiven(o); if (live) finish() }
  return (
    <form onSubmit={submit} data-nopop data-ask={item.kind} data-answer={item.answer}>
      <p className="mb-3 text-lg font-semibold"><BT t={TASK[item.kind]} /></p>
      {item.show && <p lang="fr" className="mb-1 font-display text-4xl font-bold"><Marked m={item.show} /></p>}
      {item.kind === 'same' && <p lang="fr" className="mb-4 flex flex-wrap gap-x-8 font-display text-3xl font-bold"><span><Marked m={item.word[0]} /></span><span><Marked m={item.other![0]} /></span></p>}
      {item.parts && <p lang="fr" className="mb-1 font-display text-3xl font-bold">{item.parts[0]} <span className="text-fr-mute">+</span> {item.parts[1]}</p>}
      {item.kind !== 'same' && <p className="mb-4 text-fr-mute">{item.word[1]} · <span className="font-np">{item.word[2]}</span></p>}
      {heardAtStart(item) && <div className="mb-4 flex flex-wrap gap-2"><button type="button" data-hear onClick={() => speak(say(item.word[0]))} className="btn btn-primary">🔊 <Bi en="Listen" np="सुन्नुहोस्" /></button><button type="button" onClick={() => speak(say(item.word[0]), true)} aria-label="Listen slowly" className="btn btn-secondary">🐢</button></div>}
      {typed && <><FrInput name="combo" value={given} disabled={checked} onChange={(e) => setGiven(e.target.value)} aria-label="Write what you hear" /><AccentKeys disabled={checked} first="œ" add={(c) => setGiven((v) => v + c)} /></>}
      {item.options.length > 0 && <Choices options={item.options} answer={item.answer} given={given} checked={checked} pick={choose} label={label} />}
      {checked && <div role="status" className="animate-slide-up mt-4 rounded-xl bg-fr-soft p-4"><p className="mb-2 font-semibold">{MSG[mark].icon} <BT t={MSG[mark]} /></p><Solution x={item} /></div>}
      {(!live || checked || typed) && <StepButton next={checked || !live} ready={!!given.trim()} />}
    </form>
  )
}
const GAMES = [
  { id: 'sound', icon: '👀', en: 'See and say', np: 'हेरेर भन्ने', t: { en: 'Look at the team, not at single letters.', np: 'एक-एक अक्षर होइन, जोडी हेर्नुहोस्।' } },
  { id: 'same', icon: '🟰', en: 'Same sound?', np: 'उस्तै आवाज?', t: { en: 'Say both words aloud before you choose.', np: 'छान्नुअघि दुवै शब्द ठूलो स्वरमा भन्नुहोस्।' } },
  { id: 'letters', icon: '👂', en: 'Fill the gap', np: 'खाली ठाउँ', t: { en: 'One sound, one team. Which one fits?', np: 'एउटा आवाज, एउटा जोडी। कुन मिल्छ?' } },
  { id: 'join', icon: '🔗', en: 'Join two words', np: 'दुई शब्द जोड्ने', t: { en: 'Cut, change, link, or leave alone?', np: 'काट्ने, फेर्ने, जोड्ने कि छोड्ने?' } },
  { id: 'write', icon: '✍️', en: 'Listen and write', np: 'सुनेर लेख्ने', t: { en: 'The meaning helps you to choose the spelling.', np: 'अर्थले हिज्जे छान्न मद्दत गर्छ।' } },
  { id: 'read', icon: '🎙️', en: 'Read aloud', np: 'ठूलो स्वरमा पढ्ने', t: { en: 'Real sentences with many teams. Record yourself, then compare.', np: 'धेरै जोडी भएका वाक्य। रेकर्ड गरी तुलना गर्नुहोस्।' } },
] as const
const STORE = 'combos'
const Game = ({ kind, done }: { kind: ComboKind; done: Done }) => <Run live make={MAKE[kind]} heard={playItem} ask={(x, next) => <Ask item={x} live onNext={next} />} onEnd={(r) => done(r.filter((x) => x.ok).length, r.length)} />
const Practise = () => (
  <GameBoard games={GAMES} storeKey={STORE}>
    {(g, done) => (g in MAKE ? <Game key={g} kind={g as ComboKind} done={done} /> : (
      <SelfCheck<Row> done={done} make={() => shuffle(READ_ALOUD).slice(0, 5)} prompt={(r) => r[0]} play={(r, slow) => speak(r[0], slow)}
        answer={(r) => <><b lang="fr" className="text-2xl">{r[0]}</b><SoundText fr={r[0]} className="block" /><span className="block text-[15px]">{r[1]} · <span className="font-np">{r[2]}</span></span></>}
        task={{ en: 'Find the teams with your eyes, then read aloud.', np: 'पहिले आँखाले जोडी खोज्नुहोस्, अनि ठूलो स्वरमा पढ्नुहोस्।' }} question={{ en: 'Did it sound the same?', np: 'उस्तै सुनियो?' }} />
    ))}
  </GameBoard>
)
const Test = () => (
  <SkillTest<ComboItem> storeKey={`${STORE}-test`} make={comboTest} heard={playItem} ask={(x, next) => <Ask item={x} live={false} onNext={next} />} tags={GROUPS} tagOf={(x) => x.group} onPass={() => {}}
    miss={(r) => <><MissLine given={label(r.given)} answer={label(r.item.answer)} /><Solution x={r.item} /></>}
    passText={{ en: 'Excellent! You can read almost any French word now.', np: 'उत्कृष्ट! अब प्रायः जुनसुकै फ्रेन्च शब्द पढ्न सक्नुहुन्छ।' }}
    practise={<Link to="/my/combinations?tab=practise" className="btn btn-secondary">🎮 <Bi en="Practise" np="अभ्यास" /></Link>} />
)

export default function CombosPage() {
  const [params] = useSearchParams()
  const team = COMBOS_ALL.find((c) => c.id === params.get('team'))
  const tab: Tab = TABS.find((x) => x.id === params.get('tab'))?.id ?? 'teams'
  const [, setParams] = useSearchParams()
  const g = GROUPS.find((x) => x.id === (team?.group ?? params.get('part'))) ?? GROUPS[0]
  const to = (id?: string) => (id ? `/my/combinations?team=${encodeURIComponent(id)}` : `/my/combinations?part=${g.id}`)
  if (team) return <DocPage><TeamCard key={team.id} c={team} to={to} /></DocPage>
  return (
    <DocPage>
      <DocTitle title={{ en: '🧩 All combinations', np: 'सबै जोडी: अक्षर र शब्द' }} lead={{ en: 'French letters work in teams. See how each team is formed, how to say it, and why.', np: 'फ्रेन्च अक्षर जोडीमा काम गर्छन्। हरेक जोडी कसरी बन्छ, कसरी भन्ने र किन, हेर्नुहोस्।' }} />
      <Tabs tabs={TABS} on={tab} pick={(id) => setParams(id === 'teams' ? {} : { tab: id })} label="Combinations" />
      {tab === 'teams' && (
        <>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Kinds of teams">
            {GROUPS.map((x) => <Link key={x.id} data-part={x.id} aria-current={x === g ? 'true' : undefined} to={`/my/combinations?part=${x.id}`} className={`flex min-h-12 items-center gap-2 rounded-xl border-2 px-3 font-bold ${TINT[x.id].edge} ${x === g ? `${TINT[x.id].bar} text-white` : ''}`}>{x.icon} <Bi en={x.en} np={x.np} /> <span className="text-sm opacity-80">{x.combos.length}</span></Link>)}
          </div>
          <p className="my-4 text-[17px] font-semibold"><BT t={g.idea} /></p>
          <Chart key={g.id} g={g} to={to} />
          <Link data-start to={to(g.combos[0].id)} className="btn btn-primary mt-5 min-h-13 px-6 text-lg">▶ <Bi en="Start with the first one" np="पहिलोबाट सुरु" /></Link>
          <More t={{ en: '📋 Everything in one table', np: '📋 सबै एउटै तालिकामा' }}><WholeTable /></More>
        </>
      )}
      {tab === 'syllables' && <Syllables />}
      {tab === 'practise' && <Practise />}
      {tab === 'test' && <Test />}
      <PrevNext />
    </DocPage>
  )
}
