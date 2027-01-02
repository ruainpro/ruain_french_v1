// The Vocabulary tab: /vocabulary (home), /vocabulary/today (review, then new words) and /vocabulary/:id (one theme: words, practise, test).
import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { getList, VOCAB_GROUPS } from '../data/vocab'
import type { VocabList } from '../data/vocab/animals'
import { VOCAB_GLANCE } from '../data/vocabGlance'
import { Bi } from '../lib/i18n'
import { normalize } from '../lib/progress'
import { shuffle } from '../lib/spelling'
import { dueWords, useStore } from '../lib/store'
import { useVocab } from '../lib/useVocab'
import { ask, cardOf, hasGender, lessonOf, newWords, reviewOf, type Kind, type Q } from '../lib/vocabTrain'
import { openWord } from '../lib/wordCard'
import { allItems, picOf, type Item } from '../lib/wordInfo'
import { DocPage, DocTitle, H2, More, PrevNext, Tabs, UL } from '../components/Doc'
import { GlanceOf } from '../components/Glance'
import { GameBoard, MissLine, Run, Score, SkillTest, type Done, type GameInfo } from '../components/PracticeKit'
import { Fr, SoundText } from '../components/Sound'
import VocabAsk, { GenderWord } from '../components/VocabAsk'
import VocabTrainer from '../components/VocabTrainer'
import WritePractice from '../components/WritePractice'

const itemsOf = (l: VocabList) => allItems.filter((w) => w.list === l)
const testKey = (id: string) => `vocab:${id}`

function Tiles({ words }: { words: Item[] }) {
  const { learned, known } = useVocab()
  const names = words.map((w) => w.fr)
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {words.map((w) => (
        <li key={w.fr} className="min-w-0">
          <button type="button" data-word={w.fr} onClick={() => openWord(w.fr, names)} className={`relative flex h-full w-full flex-col items-center rounded-2xl border-2 p-3 text-center transition hover:-translate-y-0.5 hover:border-fr-blue ${learned(w.fr) ? 'border-green-600/60' : 'border-fr-line'}`}>
            {learned(w.fr) && <span className="absolute right-2 top-2 text-green-700 dark:text-green-400" title="Learned">{known.has(w.fr) ? '✓' : '⭐'}</span>}
            <span className="text-4xl" aria-hidden="true">{picOf(w)}</span>
            <GenderWord fr={w.fr} g={w.g} className="mt-2 max-w-full font-display text-lg font-bold leading-tight [overflow-wrap:anywhere]" />
            <SoundText fr={w.fr} say={w.say} dev={w.dev} className="block text-sm" />
            <span className="mt-1 text-[15px] leading-snug">{w.en}<span className="block font-np">{w.np}</span></span>
          </button>
        </li>
      ))}
    </ul>
  )
}

const Bar = ({ n, of }: { n: number; of: number }) => <span className="block h-2 overflow-hidden rounded-full bg-fr-soft"><span className="block h-full rounded-full bg-green-600" style={{ width: `${(n / of) * 100}%` }} /></span>

/* ---------- Home ---------- */
const METHOD = [
  { en: 'Six new words at a time. Meet them, then choose, hear, use and write them.', np: 'एक पटकमा ६ नयाँ शब्द। चिन्ने, छान्ने, सुन्ने, प्रयोग गर्ने, लेख्ने।' },
  { en: 'Say every word aloud with its small word: un pain, une table.', np: 'हरेक शब्द सानो शब्दसहित ठूलो स्वरले भन्नुहोस्: un pain, une table।' },
  { en: 'Words come back after 1, 2, 4, 8 and 16 days, just before you forget them. Do the review first every day.', np: 'शब्द १, २, ४, ८ र १६ दिनपछि, बिर्सनुअघि नै फर्कन्छन्। हरेक दिन पहिले दोहोर्‍याउनुहोस्।' },
  { en: 'Tap a word to see its examples and its pattern. One pattern teaches you many words.', np: 'उदाहरण र बनावट हेर्न शब्द थिच्नुहोस्। एउटै बनावटले धेरै शब्द सिकाउँछ।' },
  { en: 'Write one true sentence about your own life with each hard word.', np: 'हरेक गाह्रो शब्दले आफ्नो जीवनको एउटा साँचो वाक्य लेख्नुहोस्।' },
]
function Home() {
  const { words, learned } = useVocab()
  const { progress } = useStore()
  const [q, setQ] = useState('')
  const due = dueWords(words).length
  const n = allItems.filter((w) => learned(w.fr)).length
  const key = normalize(q.trim())
  const found = key.length > 1 || /[\u0900-\u097f]/.test(key) ? allItems.filter((w) => normalize(`${w.fr} ${w.en} ${w.np}`).includes(key)).slice(0, 30) : []
  return (
    <>
      <DocTitle title={{ en: 'Vocabulary', np: 'शब्द भण्डार' }} lead={{ en: 'The words you need for life and work in Canada. Tap a word to see everything about it.', np: 'क्यानडामा बस्न र काम गर्न चाहिने शब्द। शब्द थिचेर त्यसको सबै कुरा हेर्नुहोस्।' }} />
      <Link to="/vocabulary/today" data-today className="my-6 flex items-center gap-4 rounded-2xl bg-fr-blue p-5 text-white hover:opacity-95">
        <span className="text-5xl" aria-hidden="true">☀️</span>
        <span className="min-w-0 flex-1"><span className="block font-display text-2xl font-bold"><Bi en="Today's words" np="आजका शब्द" /></span><span className="block">{due > 0 && <><Bi en={`${due} to review, then`} np={`${due} दोहोर्‍याउने, अनि`} /> </>}<Bi en="6 new words" np="६ नयाँ शब्द" /></span></span>
        <span className="text-3xl" aria-hidden="true">❯</span>
      </Link>
      <div className="mb-6"><p className="mb-1 font-semibold" data-total><Bi en={`${n} of ${allItems.length} words learned`} np={`${allItems.length} मध्ये ${n} शब्द सिकियो`} /></p><Bar n={n} of={allItems.length} /></div>
      <input type="search" name="find" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Find a word" placeholder="🔍 pain, bread, रोटी…" className="w-full rounded-xl border border-fr-line bg-surface px-4 py-3 text-lg outline-none focus:border-fr-blue" />
      {key.length > 1 || found.length ? <div className="mt-4" data-found>{found.length ? <Tiles words={found} /> : <p><Bi en="No such word in the themes. Try the" np="यो शब्द विषयमा छैन। हेर्नुहोस्:" /> <Link to="/words?tab=dictionary" className="text-fr-link underline"><Bi en="dictionary" np="शब्दकोश" /></Link></p>}</div> : VOCAB_GROUPS.map((g) => (
        <section key={g.id}>
          <H2 t={{ en: `${g.icon} ${g.en}`, np: g.np }} />
          <div className="grid gap-3 sm:grid-cols-2">
            {g.lists.map((l) => { const ws = itemsOf(l); const k = ws.filter((w) => learned(w.fr)).length; return (
              <Link key={l.id} to={`/vocabulary/${l.id}`} data-theme={l.id} className="flex items-center gap-4 rounded-2xl border-2 border-fr-line p-4 hover:border-fr-blue">
                <span className="text-4xl" aria-hidden="true">{l.emoji}</span>
                <span className="min-w-0 flex-1"><span className="block text-lg font-bold"><Bi en={l.en} np={l.np} /> {(progress.best[testKey(l.id)] ?? 0) >= 16 && '🏆'}</span><span className="mb-1 block text-sm text-fr-mute">{k} / {ws.length}</span><Bar n={k} of={ws.length} /></span>
              </Link>
            ) })}
          </div>
        </section>
      ))}
      <div className="mt-8"><More t={{ en: '🧠 How to learn words so they stay', np: '🧠 शब्द नबिर्सने तरिका' }}><UL items={METHOD} /></More></div>
    </>
  )
}

/* ---------- Today ---------- */
function Today() {
  const { words, learned, learn, reviewWord } = useVocab()
  const [go, setGo] = useState<'' | 'review' | 'new'>('')
  const [round, setRound] = useState(0)
  const due = dueWords(words)
  const fresh = newWords(allItems, learned)
  const exit = () => { setGo(''); setRound(round + 1) }
  const [midnight] = useState(() => new Date().setHours(0, 0, 0, 0))
  const today = words.filter((w) => w.addedAt >= midnight).length
  if (go === 'review') return <VocabTrainer key={`r${round}`} steps={false} make={() => due.slice(0, 15).map(reviewOf)} onWord={(c, ok) => reviewWord(c.fr, ok)} onExit={exit} />
  if (go === 'new') return <VocabTrainer key={`n${round}`} make={() => lessonOf(fresh.map(cardOf))} onWord={learn} onExit={exit} />
  return (
    <>
      <DocTitle title={{ en: "Today's words", np: 'आजका शब्द' }} lead={{ en: 'First the words you are about to forget, then new ones.', np: 'पहिले बिर्सन लागेका शब्द, अनि नयाँ।' }} />
      <div className="my-6 space-y-4">
        <section data-due className={`rounded-2xl border-2 p-5 ${due.length ? 'border-amber-500' : 'border-green-600'}`}>
          <h2 className="font-display text-xl font-bold">1. 🔁 <Bi en="Review" np="दोहोर्‍याउने" /></h2>
          {due.length ? <><p className="my-2"><Bi en={due.length === 1 ? '1 word is waiting.' : `${due.length} words are waiting.`} np={`${due.length} शब्द पर्खिरहेका छन्।`} /></p><button type="button" data-startreview onClick={() => setGo('review')} className="btn btn-primary"><Bi en="Start the review" np="दोहोर्‍याउन सुरु" /> ❯</button></> : <p className="mt-2">✅ <Bi en="Nothing to review now." np="अहिले दोहोर्‍याउने केही छैन।" /></p>}
        </section>
        <section data-new className="rounded-2xl border-2 border-fr-line p-5">
          <h2 className="font-display text-xl font-bold">2. 🌱 <Bi en="New words" np="नयाँ शब्द" /></h2>
          {fresh.length ? <><p className="my-2 text-[15px]">{today > 0 && <><Bi en={`${today} new today.`} np={`आज ${today} नयाँ।`} /> </>}<Bi en="Next:" np="अर्को:" /> <span lang="fr" className="font-semibold">{fresh.map((w) => `${picOf(w)} ${w.fr}`).join(' · ')}</span></p><button type="button" data-startnew onClick={() => setGo('new')} className={`btn ${due.length ? 'btn-secondary' : 'btn-primary'}`}><Bi en={`Learn ${fresh.length} new words`} np={`${fresh.length} नयाँ शब्द सिक्ने`} /> ❯</button></> : <p className="mt-2">🏆 <Bi en="You have met every word here." np="यहाँका सबै शब्द सिक्नुभयो।" /></p>}
        </section>
      </div>
      <p><Bi en="Want to choose the theme yourself?" np="विषय आफैँ छान्ने?" /> <Link to="/vocabulary" className="font-semibold text-fr-link underline"><Bi en="All themes" np="सबै विषय" /></Link></p>
    </>
  )
}

/* ---------- One theme ---------- */
const GAMES: GameInfo[] = [
  { id: 'mean', icon: '💡', en: 'Meaning', np: 'अर्थ', t: { en: 'Choose what the word means.', np: 'शब्दको अर्थ छान्नुहोस्।' } },
  { id: 'hear', icon: '👂', en: 'Listen and choose', np: 'सुनेर छान्ने', t: { en: 'Hear the word and choose it.', np: 'शब्द सुनेर छान्नुहोस्।' } },
  { id: 'gender', icon: '🎨', en: 'un or une?', np: 'un कि une?', t: { en: 'Blue for un, red for une. Look at the ending.', np: 'un निलो, une रातो। अन्त्य हेर्नुहोस्।' } },
  { id: 'gap', icon: '🧩', en: 'Fill the gap', np: 'खाली ठाउँ', t: { en: 'Choose the word that completes the sentence.', np: 'वाक्य पूरा गर्ने शब्द छान्नुहोस्।' } },
  { id: 'dict', icon: '🎧', en: 'Listen and write', np: 'सुनेर लेख्ने', t: { en: 'Hear the word and write it.', np: 'शब्द सुनेर लेख्नुहोस्।' } },
  { id: 'write', icon: '✍️', en: 'Write the French', np: 'फ्रेन्च लेख्ने', t: { en: 'See the meaning and write the word with le, la or l\'.', np: 'अर्थ हेरेर le, la वा l\' सहित लेख्नुहोस्।' } },
]
function Game({ kind, words, done }: { kind: Kind; words: Item[]; done: Done }) {
  const pool = useMemo(() => words.map(cardOf).filter((c) => kind !== 'gender' || hasGender(c)), [words, kind])
  const ok = (r: { ok: boolean }[]) => r.filter((x) => x.ok).length
  return <Run<Q> live make={() => shuffle(pool).slice(0, 8).map((c) => ask(c, kind))} ask={(q, next) => <VocabAsk q={q} next={next} />} onEnd={(r) => done(ok(r), r.length)} end={(r, again) => <Score ok={ok(r)} total={r.length} again={again} />} />
}

const TAGS = [{ id: 'mean', icon: '💡', en: 'Meaning', np: 'अर्थ' }, { id: 'hear', icon: '👂', en: 'Listening', np: 'सुनाइ' }, { id: 'gap', icon: '🧩', en: 'In a sentence', np: 'वाक्यमा' }, { id: 'write', icon: '✍️', en: 'Writing', np: 'लेखाइ' }]
/** 20 questions, a different word each time while there are enough */
const makeTest = (words: Item[]): Q[] => {
  const kinds: Kind[] = [...Array<Kind>(6).fill('mean'), ...Array<Kind>(5).fill('hear'), ...Array<Kind>(5).fill('gap'), ...Array<Kind>(4).fill('write')]
  const a = shuffle(words)
  const b = shuffle(words)
  return kinds.map((k, i) => ask(cardOf(i < a.length ? a[i] : b[i - a.length]), k))
}
const T_TABS = [{ id: 'words', icon: '📖', en: 'Words', np: 'शब्द' }, { id: 'practise', icon: '🎮', en: 'Practise', np: 'अभ्यास' }, { id: 'test', icon: '✅', en: 'Test', np: 'परीक्षा' }] as const

function Theme({ list }: { list: VocabList }) {
  const { learned, learn } = useVocab()
  const [params, setParams] = useSearchParams()
  const [training, setTraining] = useState(0)
  const [round, setRound] = useState(0)
  const all = useMemo(() => itemsOf(list), [list])
  const cat = list.categories.find((c) => c.id === params.get('part'))
  const tab = T_TABS.find((x) => x.id === params.get('tab'))?.id ?? 'words'
  const set = (k: string, v: string) => setParams((p) => { const n = new URLSearchParams(p); if (v) n.set(k, v); else n.delete(k); return n }, { replace: true, preventScrollReset: true })
  const words = useMemo(() => (cat ? all.filter((w) => w.cat === cat.id) : all), [all, cat])
  const fresh = newWords(words, learned)
  const n = all.filter((w) => learned(w.fr)).length
  const games = GAMES.filter((g) => g.id !== 'gender' || words.filter((w) => hasGender(cardOf(w))).length >= 5)
  if (training) return <VocabTrainer key={training} make={() => lessonOf((fresh.length ? fresh : shuffle(words).slice(0, 6)).map(cardOf))} onWord={learn} onExit={() => { setTraining(0); setRound(round + 1) }} />
  const shown = cat ? [cat] : list.categories
  const chip = (on: boolean) => `min-h-11 rounded-full border-2 px-4 text-[15px] font-semibold ${on ? 'border-fr-blue bg-fr-blue text-white' : 'border-fr-line hover:border-fr-blue'}`
  return (
    <>
      <DocTitle title={{ en: `${list.emoji} ${list.en}`, np: list.np }} eyebrow={<Link to="/vocabulary" className="hover:underline">❮ <Bi en="All themes" np="सबै विषय" /></Link>} />
      <Fr fr={list.fr} className="text-lg font-semibold" />
      <GlanceOf g={VOCAB_GLANCE[list.id]} />
      <div className="my-6 rounded-2xl bg-fr-soft p-4">
        <p className="mb-1 font-semibold" data-learned><Bi en={`${n} of ${all.length} words learned`} np={`${all.length} मध्ये ${n} शब्द सिकियो`} /></p><Bar n={n} of={all.length} />
        <button type="button" data-learn onClick={() => setTraining(round + 1)} className="btn btn-primary mt-4 w-full text-lg sm:w-auto">🧠 {fresh.length ? <Bi en={`Learn ${fresh.length} new words`} np={`${fresh.length} नयाँ शब्द सिक्ने`} /> : <Bi en="Train 6 words again" np="६ शब्द फेरि अभ्यास" />} ❯</button>
      </div>
      <div role="group" aria-label="Parts of this theme" className="flex flex-wrap gap-2">
        <button type="button" data-part="" aria-pressed={!cat} onClick={() => set('part', '')} className={chip(!cat)}><Bi en="All" np="सबै" /></button>
        {list.categories.map((c) => <button key={c.id} type="button" data-part={c.id} aria-pressed={cat === c} onClick={() => set('part', c.id)} className={chip(cat === c)}>{c.emoji} <Bi en={c.en} np={c.np} /></button>)}
      </div>
      <Tabs tabs={T_TABS} on={tab} pick={(id) => set('tab', id === 'words' ? '' : id)} label="Words, practice and test" />
      {tab === 'words' && shown.map((c) => <section key={c.id} data-cat={c.id}><h2 className="mb-3 mt-8 font-display text-xl font-bold">{c.emoji} <Bi en={c.en} np={c.np} /> <span lang="fr" className="text-base font-normal text-fr-mute">· {c.fr}</span></h2><Tiles words={words.filter((w) => w.cat === c.id)} /></section>)}
      {tab === 'practise' && (
        <div key={cat?.id ?? ''}>
          <GameBoard games={games} storeKey={`vocab:${list.id}${cat ? `:${cat.id}` : ''}`}>{(g, done) => <Game key={g} kind={g as Kind} words={words} done={done} />}</GameBoard>
          <div className="mt-6"><More t={{ en: '➕ Write the meaning, and add my own words', np: '➕ अर्थ लेख्ने र आफ्ना शब्द थप्ने' }}><WritePractice name={list.en} words={words.map((w) => [w.fr.split(' / ')[0], w.en, w.np])} /></More></div>
        </div>
      )}
      {tab === 'test' && (
        <SkillTest<Q>
          storeKey={testKey(list.id)} make={() => makeTest(all)} ask={(q, next) => <VocabAsk q={q} next={next} test />} tags={TAGS} tagOf={(q) => q.kind}
          miss={(r) => <><MissLine given={r.given || '—'} answer={r.item.kind === 'gap' ? r.item.answer : r.item.c.fr} /><p>{r.item.c.pic} {r.item.c.en} · <span className="font-np">{r.item.c.np}</span></p><button type="button" onClick={() => openWord(r.item.c.fr)} className="text-fr-link underline">🔎 <Bi en="All about it" np="पूरा जानकारी" /></button></>}
          passText={{ en: 'You know this theme. Keep the daily review.', np: 'यो विषय आयो। दैनिक दोहोर्‍याउन नछोड्नुहोस्।' }} onPass={() => {}}
          practise={<button type="button" onClick={() => set('tab', 'practise')} className="btn btn-secondary">🎮 <Bi en="Practise" np="अभ्यास" /></button>}
        />
      )}
    </>
  )
}

export default function VocabularyPage() {
  const { id } = useParams()
  const list = id ? getList(id) : undefined
  return (
    <DocPage>
      {id === 'today' ? <Today /> : list ? <Theme key={list.id} list={list} /> : <Home />}
      <PrevNext />
    </DocPage>
  )
}
