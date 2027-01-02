// One level, always in the same five steps: what to cover → lessons → read → practise → ready for the next level?
import { useMemo, useState, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { topicKey, topicsOf, type LevelInfo } from '../data/levels'
import { afterLevel, canId, gatesOf, GUIDE, passMark, percentOf, SKILLS, testSize, WORD_GOAL, type Gate } from '../data/levels/guide'
import { moreRows } from '../data/levels/more'
import { readingsOf, readKey } from '../data/levels/reading'
import type { Topic } from '../data/levels/types'
import { VIDEOS } from '../data/levels/videos'
import { youtubeSearch } from '../data/tutorialLinks'
import { getList } from '../data/vocab'
import { useStore } from '../lib/store'
import { useVocab } from '../lib/useVocab'
import { Bi } from '../lib/i18n'
import { BT, DocPage, DocTitle, H2, More, Note, PrevNext, Tabs } from '../components/Doc'
import { Fr, SoundText } from '../components/Sound'
import { MiniFormula } from '../components/Glance'
import { Recorder } from '../components/PracticeKit'
import { ReadingList } from '../components/ReadingBox'
import { GAMES } from '../components/TopicGames'
import TypeCheck from '../components/TypeCheck'
import Quiz from '../components/Quiz'
import { TONE } from '../lib/levelTone'

const TABS = [
  { id: 'cover', icon: '🗺️', en: 'What to cover', np: 'के सिक्ने' },
  { id: 'lessons', icon: '🎯', en: 'Lessons', np: 'पाठ' },
  { id: 'read', icon: '📖', en: 'Read', np: 'पढ्ने' },
  { id: 'practise', icon: '🎮', en: 'Practise', np: 'अभ्यास' },
  { id: 'ready', icon: '🏁', en: 'Ready?', np: 'तयार?' },
] as const
type Tab = (typeof TABS)[number]['id']
const shuffle = <X,>(a: X[]) => a.map((x) => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map((x) => x[1])

/** Lessons, texts, words and tests of a level, and how much of it is done */
export function useLevel(level: LevelInfo) {
  const { progress } = useStore()
  const { learned } = useVocab()
  const lists = GUIDE[level.id].words.map((id) => getList(id)!)
  const themes = lists.map((l) => ({ list: l, known: l.words.filter((w) => learned(w.fr)).length }))
  const total = lists.reduce((n, l) => n + l.words.length, 0)
  const gates = gatesOf(level, progress, themes.reduce((n, x) => n + x.known, 0), total)
  return { themes, total, gates, percent: percentOf(gates) }
}

interface Step { to: string; icon: string; t: { en: string; np: string } }
/** The one thing to do now. A text comes after every few lessons, so reading grows with grammar. */
function useNextStep(level: LevelInfo, themes: ReturnType<typeof useLevel>['themes'], gates: Gate[]): Step | undefined {
  const { progress } = useStore()
  const topics = topicsOf(level)
  const texts = readingsOf(level.id)
  const topic = topics.find((x) => !progress.done[topicKey(level.id, x.id)]?.length)
  const text = texts.find((r) => !progress.done[readKey(r)]?.length)
  const learned = topics.filter((x) => progress.done[topicKey(level.id, x.id)]?.length).length
  const read = texts.length - texts.filter((r) => !progress.done[readKey(r)]?.length).length
  if (text && (!topic || read < Math.floor((learned / topics.length) * texts.length))) return { to: `/levels/${level.id}/reading?text=${text.id}`, icon: text.emoji, t: { en: `Read: ${text.en}`, np: `पढ्नुहोस्: ${text.np}` } }
  if (topic) return { to: `/levels/${level.id}/${topic.id}`, icon: topic.emoji, t: { en: `Lesson: ${topic.en}`, np: `पाठ: ${topic.np}` } }
  const theme = themes.find((x) => x.known < Math.ceil(x.list.words.length * WORD_GOAL))
  const words = gates.find((g) => g.id === 'words')
  if (theme && words && words.have < words.need) return { to: `/vocabulary/${theme.list.id}`, icon: theme.list.emoji, t: { en: `Words: ${theme.list.en}`, np: `शब्द: ${theme.list.np}` } }
  const test = gates.find((g) => g.id === 'test')
  if (test && test.have < test.need) return { to: `/levels/${level.id}/test`, icon: '🏁', t: { en: `${level.code} final test`, np: `${level.code} अन्तिम परीक्षा` } }
  const after = afterLevel(level)
  return after && { to: `/levels/${after.id}`, icon: '🎉', t: { en: `Go on to ${after.code}`, np: `${after.code} मा जानुहोस्` } }
}

const Count = ({ have, need }: { have: number; need: number }) => <span className="shrink-0 text-sm font-semibold text-fr-mute">{have >= need ? '✅ ' : ''}{Math.min(have, need)} / {need}</span>

function Cover({ level, themes, total, start }: { level: LevelInfo; themes: ReturnType<typeof useLevel>['themes']; total: number; start: () => void }) {
  const { progress } = useStore()
  const g = GUIDE[level.id]
  const texts = readingsOf(level.id)
  const done = (id: string) => !!progress.done[topicKey(level.id, id)]?.length
  const bar = TONE[level.id].bar
  const parts: { key: string; icon: string; t: { en: string; np: string }; right?: ReactNode; body: ReactNode }[] = [
    ...level.groups.map((x) => ({
      key: x.id, icon: x.emoji, t: x, right: <Count have={x.topics.filter((y) => done(y.id)).length} need={x.topics.length} />,
      body: <span className="flex flex-wrap gap-1.5">{x.topics.map((y) => <Link key={y.id} data-topic={y.id} to={`/levels/${level.id}/${y.id}`} className={`inline-flex min-h-9 items-center rounded-lg px-2.5 text-[15px] hover:text-fr-link ${done(y.id) ? 'bg-green-600/15' : 'bg-fr-soft'}`}>{done(y.id) ? '✅ ' : ''}<Bi en={y.en} np={y.np} /></Link>)}</span>,
    })),
    ...(level.plan ? [{ key: 'plan', icon: '⚙️', t: { en: 'Grammar', np: 'व्याकरण' }, body: <ul className="space-y-1">{level.plan.map(([fr, en, np]) => <li key={fr}><b lang="fr">{fr}</b> · <BT t={{ en, np }} /></li>)}</ul> }] : []),
    ...(themes.length ? [{
      key: 'words', icon: '🔤', t: { en: `Words (${total})`, np: `शब्द (${total})` },
      body: <span className="flex flex-wrap gap-1.5">{themes.map((x) => <Link key={x.list.id} to={`/vocabulary/${x.list.id}`} className="inline-flex min-h-9 items-center rounded-lg bg-fr-soft px-2.5 text-[15px] hover:text-fr-link">{x.list.emoji}&nbsp;<Bi en={x.list.en} np={x.list.np} />&nbsp;<span className="text-sm text-fr-mute">{x.known}/{x.list.words.length}</span></Link>)}</span>,
    }] : []),
    ...(g.themes ? [{ key: 'themes', icon: '🔤', t: { en: 'Word themes', np: 'शब्दका विषय' }, body: <span className="flex flex-wrap gap-1.5">{g.themes.map((x) => <span key={x.en} className="inline-flex min-h-9 items-center rounded-lg px-2.5 text-[15px] bg-fr-soft"><Bi en={x.en} np={x.np} /></span>)}</span> }] : []),
    { key: 'texts', icon: '📖', t: { en: 'Easy reading', np: 'सजिलो पढाइ' }, right: <Count have={texts.filter((r) => progress.done[readKey(r)]?.length).length} need={texts.length} />, body: <span className="flex flex-wrap gap-1.5">{texts.map((r) => <Link key={r.id} data-cover-text={r.id} to={`/levels/${level.id}/reading?text=${r.id}`} className={`inline-flex min-h-9 items-center rounded-lg px-2.5 text-[15px] hover:text-fr-link ${progress.done[readKey(r)]?.length ? 'bg-green-600/15' : 'bg-fr-soft'}`}>{r.emoji}&nbsp;<Bi en={r.en} np={r.np} /></Link>)}</span> },
  ]
  return (
    <div className="animate-slide-up" data-cover>
      <H2 t={{ en: `🎯 At the end of ${level.code}, you can…`, np: `🎯 ${level.code} सकेपछि तपाईं…` }} />
      <div className="grid gap-3 sm:grid-cols-2">
        {SKILLS.map((s) => (
          <div key={s.id} data-skill={s.id} className={`flex items-start gap-3 rounded-2xl border-2 bg-surface p-4 ${s.tone}`}>
            <span className="text-4xl" aria-hidden="true">{s.icon}</span>
            <span><b className="block"><Bi en={s.en} np={s.np} /></b><BT t={g.can[s.id]} /></span>
          </div>
        ))}
      </div>

      <H2 t={{ en: '🗺️ What to cover, in order', np: '🗺️ के-के सिक्ने, क्रमैले' }} />
      <ol className="relative my-4 space-y-4">
        {parts.map((x, i) => (
          <li key={x.key} data-part={x.key} className="relative flex gap-3">
            {i < parts.length - 1 && <span aria-hidden="true" className="absolute -bottom-4 left-[1.3rem] top-11 w-1 rounded bg-fr-line" />}
            <span className={`grid size-11 shrink-0 place-items-center rounded-full text-xl text-white ${bar}`} aria-hidden="true">{x.icon}</span>
            <div className="min-w-0 flex-1 pt-1.5">
              <div className="mb-1.5 flex items-start justify-between gap-3"><b className="text-lg"><Bi en={x.t.en} np={x.t.np} /></b>{x.right}</div>
              {x.body}
            </div>
          </li>
        ))}
      </ol>

      <div className="my-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-fr-soft p-4">⏰ <BT t={{ en: `Usual study time: about ${g.hours} hours. At one hour a day, that is ${g.hours} days.`, np: `सामान्य समय: करिब ${g.hours} घण्टा। दिनको एक घण्टा पढे ${g.hours} दिन।` }} /></div>
        <div className="rounded-xl bg-fr-soft p-4">🧘 <b><Bi en="Leave for later:" np="पछिका लागि छोड्नुहोस्:" /></b> <BT t={g.later} /></div>
      </div>
      {g.units.length > 0 && (
        <p className="text-[15px]"><Bi en="Want more practice on these sounds? My learning:" np="यी आवाजमा थप अभ्यास? मेरो सिकाइ:" /> {g.units.map((u) => <Link key={u} to={`/my/unit/${u}`} className="mr-3 inline-flex min-h-11 items-center font-semibold text-fr-link hover:underline"><Bi en={`Unit ${u}`} np={`एकाइ ${u}`} /> ›</Link>)}</p>
      )}
      <button type="button" onClick={start} className={`my-5 w-full rounded-xl p-4 text-lg font-bold text-white hover:opacity-90 ${bar}`}>🎯 <Bi en="Open the lessons" np="पाठ खोल्नुहोस्" /> ❯</button>
    </div>
  )
}

function Lessons({ level }: { level: LevelInfo }) {
  const { progress } = useStore()
  const topics = topicsOf(level)
  const done = (id: string) => !!progress.done[topicKey(level.id, id)]?.length
  const next = topics.find((x) => !done(x.id))
  if (!topics.length) {
    return (
      <div className="animate-slide-up">
        <Note tone="warn" label={<Bi en="Not written yet" np="अझै लेखिएको छैन" />}>
          <BT t={{ en: 'These topics have no lesson here yet, but most already have a video. The reading texts of this level are ready.', np: 'यी विषयका पाठ अझै छैनन्, तर धेरैको भिडियो छ। यस स्तरका पढ्ने पाठ तयार छन्।' }} />
        </Note>
        <ul className="my-4 space-y-3">
          {(level.plan ?? []).map(([fr, en, np]) => (
            <li key={fr} className="card p-4">
              <Fr fr={fr} className="font-display text-lg font-bold" />
              <div><BT t={{ en, np }} /></div>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold">
                {(VIDEOS[fr] ?? []).map((v) => <a key={v.id} href={`https://youtu.be/${v.id}`} target="_blank" rel="noreferrer" className="text-fr-link hover:underline">🎬 {v.title} ↗</a>)}
                {!VIDEOS[fr] && <a href={youtubeSearch(`${fr} French lesson`)} target="_blank" rel="noreferrer" className="text-fr-link hover:underline">🔎 <Bi en="Search YouTube" np="YouTube मा खोज्नुहोस्" /> ↗</a>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    )
  }
  return (
    <div className="animate-slide-up">
      {level.groups.map((g) => {
        const n = g.topics.filter((x) => done(x.id)).length
        return (
          <More key={g.id} open={next ? g.topics.includes(next) : false} t={{ en: `${g.emoji} ${g.en} · ${n}/${g.topics.length}`, np: `${g.emoji} ${g.np} · ${n}/${g.topics.length}` }}>
            <div className="grid gap-3 sm:grid-cols-2">
              {g.topics.map((x) => (
                <Link key={x.id} to={`/levels/${level.id}/${x.id}`} className="card flex items-start gap-3 p-4 transition hover:border-fr-blue">
                  <span className="text-3xl" aria-hidden="true">{x.emoji}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-fr-link" lang="fr">{topics.indexOf(x) + 1}. {x.fr}</span>
                    <SoundText fr={x.fr} className="block text-sm" />
                    <span className="block text-sm"><BT t={x} /></span>
                    <MiniFormula line={x.formula[0]} />
                  </span>
                  <span className="shrink-0 text-right text-sm">
                    {done(x.id) && <span title="Done">✅</span>}
                    <span className="block" title="Games won">{'⭐'.repeat(Math.min(GAMES.length, progress.memo[`${topicKey(level.id, x.id)}:0`]?.length ?? 0))}</span>
                  </span>
                </Link>
              ))}
            </div>
          </More>
        )
      })}
    </div>
  )
}

const PLAY = [
  { id: 'mix', icon: '🎲', en: 'Mixed quiz', np: 'मिश्रित क्विज' },
  { id: 'type', icon: '⌨️', en: 'Write', np: 'लेख्ने' },
  { id: 'speak', icon: '🗣️', en: 'Speak', np: 'बोल्ने' },
  { id: 'words', icon: '🔤', en: 'Words', np: 'शब्द' },
] as const
type Play = (typeof PLAY)[number]['id']

/** Ten questions, the weakest lessons first. Lessons that were never opened come in only when nothing is learned yet. */
function Mixed({ level }: { level: LevelInfo }) {
  const { progress } = useStore()
  const [round, setRound] = useState(0)
  const [set] = useState(() => {
    const topics = topicsOf(level)
    const learned = topics.filter((x) => progress.done[topicKey(level.id, x.id)]?.length)
    const rate = (x: Topic) => (progress.best[topicKey(level.id, x.id)] ?? 0) / x.quiz.length
    const pool = learned.length ? shuffle(learned).sort((a, b) => rate(a) - rate(b)) : topics.slice(0, 5)
    return { some: learned.length, questions: [0, 1, 2, 3].flatMap((n) => pool.map((x) => x.quiz[n])).filter(Boolean) }
  })
  const questions = useMemo(() => (round >= 0 ? shuffle(set.questions.slice(0, 20)).slice(0, 10) : []), [set, round])
  return (
    <>
      <p className="my-3"><BT t={set.some ? { en: 'Ten questions from the lessons you have learned. Your weakest lessons come first.', np: 'सिकेका पाठबाट दस प्रश्न। कमजोर पाठ पहिले आउँछन्।' } : { en: 'Ten questions from the first lessons. They follow your own lessons once you finish a quiz.', np: 'पहिला पाठबाट दस प्रश्न। क्विज सकेपछि तपाईंकै पाठबाट आउँछन्।' }} /></p>
      <Quiz key={round} lessonId={`mix-${level.id}`} questions={questions} />
      <button type="button" onClick={() => setRound(round + 1)} className="btn btn-secondary my-4">🎲 <Bi en="New questions" np="नयाँ प्रश्न" /></button>
    </>
  )
}

function Write({ level }: { level: LevelInfo }) {
  const { progress } = useStore()
  // Twelve sentences from learned lessons, or from the texts of the level
  const [drill] = useState((): Topic => {
    const learned = topicsOf(level).filter((x) => progress.done[topicKey(level.id, x.id)]?.length)
    const from = learned.length ? learned.flatMap((x) => shuffle([...x.ex, ...moreRows(x.id)]).slice(0, 4)) : readingsOf(level.id).flatMap((r) => shuffle(r.lines).slice(0, 4).map((l) => l.row))
    const x = { en: `${level.code} sentences`, np: `${level.code} का वाक्य` }
    return { id: `drill-${level.id}`, emoji: '⌨️', fr: level.code, ...x, what: x, formula: [], how: [], why: x, table: [], ex: shuffle(from).slice(0, 12), pic: { k: 'places' }, memo: x, tips: [], wrong: [], quiz: [] }
  })
  const g = GUIDE[level.id]
  return <TypeCheck topic={drill} level={level.code} task={{ en: `Write 5 sentences. Goal of this level: ${g.can.write.en}`, np: `५ वाक्य लेख्नुहोस्। यस स्तरको लक्ष्य: ${g.can.write.np}` }} />
}

function Speak({ level }: { level: LevelInfo }) {
  const tasks = GUIDE[level.id].speak
  const [i, setI] = useState(0)
  const [shown, setShown] = useState(false)
  const go = (n: number) => { setI((n + tasks.length) % tasks.length); setShown(false) }
  return (
    <div data-speak className="my-4 rounded-2xl border-2 border-amber-500 p-4 sm:p-5">
      <div className="text-sm text-fr-mute">{i + 1} / {tasks.length}</div>
      <p className="my-2 text-xl font-semibold">🗣️ <BT t={tasks[i].ask} /></p>
      <p className="mb-3 text-[15px]"><BT t={{ en: 'Speak first. Then open the model, listen and say it again.', np: 'पहिले आफैँ बोल्नुहोस्। अनि नमुना खोलेर सुन्नुहोस् र फेरि भन्नुहोस्।' }} /></p>
      <Recorder key={i} />
      {shown
        ? <ul className="animate-slide-up my-4 space-y-3">{tasks[i].model.map((m) => <li key={m[0]}><Fr fr={m[0]} className="text-lg font-semibold" /><div className="text-[15px]"><BT t={{ en: m[1], np: m[2] }} /></div></li>)}</ul>
        : <button type="button" onClick={() => setShown(true)} className="btn btn-primary my-4">👀 <Bi en="Show a model" np="नमुना देखाउनुहोस्" /></button>}
      {tasks.length > 1 && <div className="flex gap-2"><button type="button" aria-label="Previous task" onClick={() => go(i - 1)} className="btn btn-secondary">❮</button><button type="button" aria-label="Next task" onClick={() => go(i + 1)} className="btn btn-secondary">❯</button></div>}
    </div>
  )
}

function Words({ themes }: { themes: ReturnType<typeof useLevel>['themes'] }) {
  return (
    <div className="my-4 grid gap-3 sm:grid-cols-2">
      {themes.map(({ list, known }) => (
        <Link key={list.id} to={`/vocabulary/${list.id}`} className="card flex items-center gap-3 p-4 hover:border-fr-blue">
          <span className="text-3xl" aria-hidden="true">{list.emoji}</span>
          <span className="min-w-0 flex-1"><b className="block text-fr-link"><Bi en={list.en} np={list.np} /></b><span className="mt-1.5 block h-2 overflow-hidden rounded-full bg-fr-soft"><span className="block h-full bg-green-600" style={{ width: `${(known / list.words.length) * 100}%` }} /></span></span>
          <span className="text-sm text-fr-mute">{known} / {list.words.length}</span>
        </Link>
      ))}
    </div>
  )
}

function Practise({ level, themes }: { level: LevelInfo; themes: ReturnType<typeof useLevel>['themes'] }) {
  const has = topicsOf(level).length > 0
  const tabs = PLAY.filter((x) => (x.id === 'mix' ? has : x.id === 'words' ? themes.length > 0 : true))
  const [play, setPlay] = useState<Play>(tabs[0].id)
  return (
    <div className="animate-slide-up">
      <Tabs tabs={tabs} on={play} pick={setPlay} label="Practice" />
      {play === 'mix' && <Mixed level={level} />}
      {play === 'type' && <Write level={level} />}
      {play === 'speak' && <Speak level={level} />}
      {play === 'words' && <Words themes={themes} />}
    </div>
  )
}

const GATE: Record<Gate['id'], { icon: string; t: (l: LevelInfo) => { en: string; np: string }; tab?: Tab; to?: (l: LevelInfo) => string }> = {
  topics: { icon: '🎯', t: () => ({ en: 'Finish the quiz of every lesson', np: 'हरेक पाठको क्विज सक्नुहोस्' }), tab: 'lessons' },
  read: { icon: '📖', t: () => ({ en: 'Read and understand every text', np: 'हरेक पाठ पढेर बुझ्नुहोस्' }), tab: 'read' },
  words: { icon: '🔤', t: () => ({ en: 'Know 7 out of 10 words of this level', np: 'यस स्तरका १० मध्ये ७ शब्द जान्नुहोस्' }), tab: 'practise' },
  can: { icon: '🙋', t: () => ({ en: 'Tick the four "I can" lines below', np: 'तलका चार "म सक्छु" मा चिन्ह लगाउनुहोस्' }) },
  test: { icon: '🏁', t: (l) => ({ en: `Pass the final test on two different days (${passMark(l)} / ${testSize(l)})`, np: `दुई फरक दिन अन्तिम परीक्षा पास गर्नुहोस् (${passMark(l)} / ${testSize(l)})` }), to: (l) => `/levels/${l.id}/test` },
}

function Ready({ level, gates, open }: { level: LevelInfo; gates: Gate[]; open: (t: Tab) => void }) {
  const { progress, toggleSyllabus } = useStore()
  const g = GUIDE[level.id]
  const left = gates.filter((x) => x.have < x.need).length
  const after = afterLevel(level)
  const written = topicsOf(level).length > 0
  return (
    <div className="animate-slide-up" data-ready>
      {left === 0 && written ? (
        <div className="my-4 rounded-2xl bg-green-600/15 p-6 text-center">
          <div className="text-6xl" aria-hidden="true">🏆</div>
          <p className="mt-2 text-xl font-bold"><BT t={{ en: `You have finished ${level.code}!`, np: `तपाईंले ${level.code} सक्नुभयो!` }} /></p>
          {after && <Link to={`/levels/${after.id}`} className="btn btn-primary mt-4"><Bi en={`Start ${after.code}`} np={`${after.code} सुरु गर्नुहोस्`} /> ❯</Link>}
        </div>
      ) : (
        <p className="my-4 text-lg"><BT t={{ en: `${left} ${left === 1 ? 'thing' : 'things'} left before ${after?.code ?? 'the exam'}.`, np: `${after?.code ?? 'परीक्षा'} अघि ${left} कुरा बाँकी।` }} /></p>
      )}
      <ul className="space-y-3">
        {gates.map((x) => {
          const info = GATE[x.id]
          const inner = (
            <>
              <span className="text-3xl" aria-hidden="true">{x.have >= x.need ? '✅' : info.icon}</span>
              <span className="min-w-0 flex-1 text-left"><BT t={info.t(level)} /><span className="mt-1.5 block h-2 overflow-hidden rounded-full bg-fr-soft"><span className="block h-full bg-green-600" style={{ width: `${Math.min(1, x.have / x.need) * 100}%` }} /></span></span>
              <span className="shrink-0 text-sm font-semibold text-fr-mute">{Math.min(x.have, x.need)} / {x.need}</span>
            </>
          )
          const cls = 'card flex w-full items-center gap-3 p-4'
          return (
            <li key={x.id} data-gate={x.id}>
              {info.to ? <Link to={info.to(level)} className={`${cls} hover:border-fr-blue`}>{inner}</Link> : info.tab ? <button type="button" onClick={() => open(info.tab!)} className={`${cls} hover:border-fr-blue`}>{inner}</button> : <div className={cls}>{inner}</div>}
            </li>
          )
        })}
      </ul>
      <H2 t={{ en: '🙋 I can do this', np: '🙋 म यो सक्छु' }} />
      <p className="mb-3 text-[15px]"><BT t={{ en: 'Tick a line only when you can do it without help.', np: 'मद्दतविना गर्न सकेपछि मात्र चिन्ह लगाउनुहोस्।' }} /></p>
      <ul className="space-y-2">
        {SKILLS.map((s) => {
          const id = canId(level.id, s.id)
          const on = progress.syllabus.includes(id)
          return <li key={s.id}><label className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border-2 p-3 ${on ? 'border-green-600 bg-green-600/10' : 'border-fr-line'}`}><input type="checkbox" data-can={s.id} checked={on} onChange={() => toggleSyllabus(id)} className="size-6 shrink-0 accent-green-700" /><span className="text-2xl" aria-hidden="true">{s.icon}</span><BT t={g.can[s.id]} /></label></li>
        })}
      </ul>
      {written && <p className="my-5"><Link to={`/levels/${level.id}/pictures`} className="btn btn-secondary">🖼️ <Bi en={`Revise ${level.code} in pictures`} np={`${level.code} चित्रमा दोहोर्याउनुहोस्`} /></Link></p>}
      {!written && <Note tone="warn"><BT t={{ en: 'The lessons of this level are not written yet, so this list cannot tell if you are ready. Ask a teacher, or take a full practice test.', np: 'यस स्तरका पाठ अझै लेखिएका छैनन्, त्यसैले यो सूचीले तयार हुनुहुन्छ कि छैन भन्न सक्दैन। शिक्षकलाई सोध्नुहोस् वा पूरा नमुना परीक्षा दिनुहोस्।' }} /> <Link to="/practice/exam" className="font-semibold text-fr-link hover:underline"><Bi en="Exam simulator" np="परीक्षा सिमुलेटर" /> ›</Link></Note>}
    </div>
  )
}

export default function LevelHome({ level }: { level: LevelInfo }) {
  const [params, setParams] = useSearchParams()
  const { themes, total, gates, percent } = useLevel(level)
  const next = useNextStep(level, themes, gates)
  const g = GUIDE[level.id]
  // A new level opens with the map; after the first lesson, with the lessons
  const begun = gates.some((x) => x.id === 'topics' && x.have > 0)
  const asked = params.get('tab')
  const tab = TABS.find((x) => x.id === asked)?.id ?? (begun ? 'lessons' : 'cover')
  const open = (id: Tab) => setParams({ tab: id }, { replace: true, preventScrollReset: true })
  const written = topicsOf(level).length > 0
  return (
    <DocPage>
      <DocTitle eyebrow={level.nclc} title={{ en: `${level.code}: ${g.one.en}`, np: `${level.code}: ${g.one.np}` }} />
      <div className="my-3" data-percent={percent}>
        <div className="h-3 overflow-hidden rounded-full bg-fr-soft"><div className="h-full bg-green-600 transition-all" style={{ width: `${percent}%` }} /></div>
        <div className="mt-1 text-sm text-fr-mute">{percent}% · <Bi en={`${level.code} done`} np={`${level.code} पूरा`} /></div>
      </div>
      {next && written && (
        <Link data-now to={next.to} className={`my-4 flex items-center gap-4 rounded-xl p-4 text-white hover:opacity-95 ${TONE[level.id].bar}`}>
          <span className="text-4xl" aria-hidden="true">{next.icon}</span>
          <span className="min-w-0 flex-1"><span className="block text-sm font-semibold"><Bi en="Do this now" np="अहिले यो गर्नुहोस्" /></span><span className="block text-xl font-bold"><Bi en={next.t.en} np={next.t.np} /></span></span>
          <span className="text-2xl" aria-hidden="true">❯</span>
        </Link>
      )}
      <Tabs tabs={TABS} on={tab} pick={open} label="Level steps" />
      {tab === 'cover' && <Cover level={level} themes={themes} total={total} start={() => open('lessons')} />}
      {tab === 'lessons' && <Lessons level={level} />}
      {tab === 'read' && <div className="animate-slide-up"><ReadingList level={level} /></div>}
      {tab === 'practise' && <Practise level={level} themes={themes} />}
      {tab === 'ready' && <Ready level={level} gates={gates} open={open} />}
      <PrevNext />
    </DocPage>
  )
}
