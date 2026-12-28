// Level-wise section:
//   /levels  all levels   /levels/a1  topic list   /levels/a1/<topic>  one topic
//   /levels/a1/pictures  every memory picture on one page   /levels/a1/test  final test
import { useMemo, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { LEVELS, dueTopics, getLevel, levelOfTopic, nextTopic, topicKey, topicsOf, type LevelInfo } from '../data/levels'
import { MISSION, PLACES, USAGE } from '../data/levels/usage'
import { BOOK_PAGE, VIDEOS } from '../data/levels/videos'
import { WHY } from '../data/levels/why'
import type { Row, Topic } from '../data/levels/types'
import { useStore } from '../lib/store'
import { youtubeSearch } from '../data/tutorialLinks'
import { speak, speakAll } from '../lib/speech'
import { recognitionSupported } from '../lib/listen'
import { Bi } from '../lib/i18n'
import { BT, DocPage, DocTitle, Example, ExLine, H2, More, Note, P, PrevNext, Tabs, UL } from '../components/Doc'
import PicView, { Formula } from '../components/LevelPics'
import StoryPlay from '../components/StoryPlay'
import TopicGames, { GAMES } from '../components/TopicGames'
import AddToMy from '../components/AddToMy'
import TopicNote from '../components/TopicNote'
import BookPage from './BookPage'
import TypeCheck from '../components/TypeCheck'
import VideoBox from '../components/VideoBox'
import LinkGuide from '../components/LinkGuide'
import Icon from '../components/Icon'
import Quiz from '../components/Quiz'
import SayCheck from '../components/SayCheck'
import { Fr, SoundText, spoken } from '../components/Sound'
import a0Poster from '../data/posters/a0.json'

/** Questions in the final test: 30 for a big level, 20 for a small one */
const testSize = (l: LevelInfo) => (topicsOf(l).length >= 30 ? 30 : 20)
const passMark = (l: LevelInfo) => Math.ceil(testSize(l) * 0.85)
/** One colour per level, used on cards and topic headers */
const TONE: Record<string, { bar: string; soft: string }> = {
  a0: { bar: 'bg-emerald-700', soft: 'border-emerald-600' },
  a1: { bar: 'bg-sky-700', soft: 'border-sky-600' },
  a2: { bar: 'bg-violet-700', soft: 'border-violet-600' },
  b1: { bar: 'bg-amber-700', soft: 'border-amber-600' },
  b2: { bar: 'bg-rose-700', soft: 'border-rose-600' },
}
const shuffle = <X,>(a: X[]) => a.map((x) => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map((x) => x[1])

function useDone(level: LevelInfo) {
  const { progress } = useStore()
  return (id: string) => (progress.done[topicKey(level.id, id)] ?? []).length > 0
}

function Bar({ value, max }: { value: number; max: number }) {
  return (
    <div className="my-3">
      <div className="h-3 overflow-hidden rounded-full bg-fr-soft"><div className="h-full bg-green-600" style={{ width: `${max ? (value / max) * 100 : 0}%` }} /></div>
      <div className="mt-1 text-sm text-fr-mute">{value} / {max} <Bi en="topics learned" np="विषय सिकियो" /></div>
    </div>
  )
}

function RowTable({ rows }: { rows: Row[] }) {
  const { prefs } = useStore()
  return (
    <div className="my-4 overflow-x-auto rounded-lg border border-fr-line">
      <table className="w-full min-w-[30rem] text-left text-[15px]">
        <thead className="bg-bar text-white"><tr><th className="px-3 py-2">Français</th><th className="px-3 py-2">English</th><th className="px-3 py-2 font-np">नेपाली</th></tr></thead>
        <tbody>
          {rows.map(([fr, en, np]) => (
            <tr key={fr} className="border-t border-fr-line even:bg-fr-soft/60">
              <td className="px-3 py-2">
                <button lang="fr" onClick={() => speak(fr.replace(/[→/]/g, ','), prefs.slow)} className="inline-flex items-start gap-1.5 text-left font-semibold text-fr-link hover:underline">
                  <Icon name="sound" className="mt-1 size-4 shrink-0" /> {fr}
                </button>
                <SoundText fr={fr} className="block pl-5 text-sm" />
              </td>
              <td className="px-3 py-2">{en}</td>
              <td className="px-3 py-2 font-np">{np}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function AllLevels() {
  const { progress } = useStore()
  const next = nextTopic(progress.done)
  const [now] = useState(() => Date.now())
  const due = dueTopics(progress, now).length
  return (
    <DocPage>
      <DocTitle
        eyebrow="A0 → B2"
        title={{ en: 'French by level', np: 'स्तरअनुसार फ्रेन्च' }}
        lead={{ en: 'One clear path. Start at A0, press Next, and climb one step at a time.', np: 'एउटै स्पष्ट बाटो। A0 बाट सुरु गर्नुहोस्, Next थिच्नुहोस्, एक-एक पाइला चढ्नुहोस्।' }}
      />
      {next && (
        <Link to={`/levels/${next.level.id}/${next.topic.id}`} className={`my-4 flex items-center gap-4 rounded-xl p-5 text-white hover:opacity-95 ${TONE[next.level.id].bar}`}>
          <span className="text-4xl" aria-hidden="true">{next.topic.emoji}</span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold"><Bi en="Your next topic" np="तपाईंको अर्को विषय" /> · {next.level.code}</span>
            <span className="block font-display text-xl font-bold sm:text-2xl"><Bi en={next.topic.en} np={next.topic.np} /></span>
          </span>
          <span className="text-3xl" aria-hidden="true">❯</span>
        </Link>
      )}

      <div className="my-4 grid gap-3 sm:grid-cols-2">
        <Link to="/levels/review" className="card flex items-center gap-3 p-4 hover:border-fr-blue"><span className="text-3xl" aria-hidden="true">🔁</span><span className="flex-1"><span className="block font-semibold text-fr-link"><Bi en="Review today" np="आजको दोहोर्याइ" /></span><Bi en={`${due} topics to review`} np={`${due} विषय बाँकी`} /></span></Link>
        <Link to="/levels/book" className="card flex items-center gap-3 p-4 hover:border-fr-blue"><span className="text-3xl" aria-hidden="true">📕</span><span className="flex-1"><span className="block font-semibold text-fr-link"><Bi en="My book (PDF)" np="मेरो किताब (PDF)" /></span><Bi en="Read it here, page by page" np="यहीँ पाना-पाना पढ्नुहोस्" /></span></Link>
      </div>

      {/* Staircase: each level starts a little further right */}
      <div className="my-6 space-y-3">
        {LEVELS.map((l, i) => {
          const all = topicsOf(l)
          const n = all.filter((x) => progress.done[topicKey(l.id, x.id)]?.length).length
          return (
            <Link key={l.id} to={`/levels/${l.id}`} style={{ marginLeft: `${i * 3}%` }} className={`flex overflow-hidden rounded-xl border-2 bg-surface transition hover:shadow-md ${TONE[l.id].soft} ${all.length ? '' : 'border-dashed'}`}>
              <span className={`grid w-20 shrink-0 place-items-center font-display text-3xl font-bold text-white sm:w-24 ${TONE[l.id].bar}`}>{l.code}</span>
              <span className="min-w-0 flex-1 p-3 sm:p-4">
                <span className="mb-1 flex flex-wrap justify-between gap-x-3 text-sm font-semibold text-fr-mute">
                  <span>{l.nclc}</span>
                  <span>{all.length ? <Bi en={`${n} / ${all.length} topics`} np={`${n} / ${all.length} विषय`} /> : <Bi en="Plan and videos only" np="योजना र भिडियो मात्र" />}</span>
                </span>
                <BT t={l.can} />
              </span>
            </Link>
          )
        })}
      </div>

      <More t={{ en: '⏰ How to study one topic (45 minutes)', np: '⏰ एउटा विषय कसरी पढ्ने (४५ मिनेट)' }}>
      <ol className="my-3 list-decimal space-y-2 pl-6 leading-7 marker:font-bold marker:text-fr-link">
        {[
          { en: '15 min · Step 1, Learn: play the animation, read why, say the examples aloud.', np: '१५ मिनेट · चरण १, सिक्ने: एनिमेसन चलाउनुहोस्, किन पढ्नुहोस्, उदाहरण भन्नुहोस्।' },
          { en: '10 min · Step 2, Watch: one video. The PDF page shows the same topic.', np: '१० मिनेट · चरण २, हेर्ने: एउटा भिडियो। PDF पानामा उही विषय।' },
          { en: '15 min · Step 3, Practise: type and check, two games, then the quiz.', np: '१५ मिनेट · चरण ३, अभ्यास: टाइप र जाँच, दुई खेल, अनि क्विज।' },
          { en: '5 min · Step 4, Remember: write the rule in your own words.', np: '५ मिनेट · चरण ४, सम्झने: नियम आफ्नै शब्दमा लेख्नुहोस्।' },
          { en: 'Every day, before a new topic: "Review today" (5 min).', np: 'हरेक दिन, नयाँ विषयअघि: "आजको दोहोर्याइ" (५ मिनेट)।' },
        ].map((x) => <li key={x.en}><BT t={x} /></li>)}
      </ol>

      </More>
      <More t={{ en: '🌍 Best free help on other sites', np: '🌍 अरू साइटको निःशुल्क सहयोग' }}>
      <ul className="my-3 space-y-2 leading-7">
        {([
          ['https://www.youtube.com/@theperfectfrenchwithdylane', 'The perfect French with Dylane', { en: 'Best for you: short free videos in English, one rule at a time. They are linked in every topic.', np: 'तपाईंका लागि उत्तम: अङ्ग्रेजीमा छोटा निःशुल्क भिडियो, एक पटकमा एउटा नियम। हरेक विषयमा जोडिएका छन्।' }],
          ['https://www.lawlessfrench.com/', 'Lawless French', { en: 'Good for reading a rule again when it is still not clear.', np: 'नियम अझै नबुझिए फेरि पढ्न राम्रो।' }],
          ['https://mauril.ca/', 'Mauril (CBC / Radio-Canada)', { en: 'Good from A1: free listening practice with real Canadian French.', np: 'A1 बाट राम्रो: साँचो क्यानेडियन फ्रेन्च सुन्ने निःशुल्क अभ्यास।' }],
        ] as const).map(([url, name, why]) => (
          <li key={url}><a href={url} target="_blank" rel="noreferrer" className="font-semibold text-fr-link hover:underline">{name} ↗</a> <BT t={why} /></li>
        ))}
      </ul>
      </More>
      <PrevNext />
    </DocPage>
  )
}

function LevelHome({ level }: { level: LevelInfo }) {
  const { progress } = useStore()
  const isDone = useDone(level)
  const topics = topicsOf(level)

  if (!topics.length) {
    return (
      <DocPage>
        <DocTitle eyebrow={level.nclc} title={{ en: `${level.code}: the plan`, np: `${level.code}: योजना` }} lead={level.can} />
        <PrevNext />
        <Note tone="warn" label={<Bi en="Not written yet" np="अझै लेखिएको छैन" />}>
          <BT t={{ en: 'These topics have no lesson here yet, but most already have a video. Finish A2 first.', np: 'यी विषयका पाठ अझै छैनन्, तर धेरैको भिडियो छ। पहिले A2 सक्नुहोस्।' }} />{' '}
          <Link to="/levels/a2" className="font-semibold text-fr-link hover:underline">A2 ›</Link>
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
        <PrevNext />
      </DocPage>
    )
  }

  const next = topics.find((x) => !isDone(x.id))
  const best = progress.best[topicKey(level.id, 'test')]
  return (
    <DocPage>
      <DocTitle eyebrow={level.nclc} title={{ en: `${level.code} from zero`, np: `${level.code}: शून्यदेखि` }} lead={level.can} />
      <Bar value={topics.filter((x) => isDone(x.id)).length} max={topics.length} />
      <div className="my-4 flex flex-wrap gap-2">
        {next && <Link to={`/levels/${level.id}/${next.id}`} className="btn btn-primary">{next.emoji} <Bi en={`Next: ${next.en}`} np={`अर्को: ${next.np}`} /> ❯</Link>}
        <Link to={`/levels/${level.id}/pictures`} className="btn btn-secondary">🖼️ {level.id in POSTERS ? <Bi en="One-page poster" np="एक पानाको पोस्टर" /> : <Bi en="Memory pictures" np="सम्झने चित्र" />}</Link>
        <Link to={`/levels/${level.id}/test`} className="btn btn-secondary">🏁 <Bi en="Final test" np="अन्तिम परीक्षा" />{best !== undefined && ` · ${best}/${testSize(level)}`}</Link>
      </div>
      {level.groups.map((g) => (
        <More key={g.id} open={next ? g.topics.includes(next) : false} t={{ en: `${g.emoji} ${g.en} · ${g.topics.filter((x) => isDone(x.id)).length}/${g.topics.length}`, np: `${g.emoji} ${g.np} · ${g.topics.filter((x) => isDone(x.id)).length}/${g.topics.length}` }}>
          <div className="grid gap-3 sm:grid-cols-2">
            {g.topics.map((x) => (
              <Link key={x.id} to={`/levels/${level.id}/${x.id}`} className="card flex items-start gap-3 p-4 transition hover:border-fr-blue">
                <span className="text-3xl" aria-hidden="true">{x.emoji}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-fr-link" lang="fr">{topics.indexOf(x) + 1}. {x.fr}</span>
                  <SoundText fr={x.fr} className="block text-sm" />
                  <span className="block text-sm"><BT t={x} /></span>
                </span>
                <span className="shrink-0 text-right text-sm">
                  {isDone(x.id) && <span title="Done">✅</span>}
                  <span className="block" title="Games won">{'⭐'.repeat(Math.min(GAMES.length, progress.memo[`${topicKey(level.id, x.id)}:0`]?.length ?? 0))}</span>
                </span>
              </Link>
            ))}
          </div>
        </More>
      ))}
      {level.id === 'a1' && <Note label={<Bi en="More reading" np="थप पढ्न" />}>
        <a href="https://www.lawlessfrench.com/tag/a1/" target="_blank" rel="noreferrer" className="font-semibold text-fr-link hover:underline">Lawless French · A1 ↗</a>
      </Note>}
      <PrevNext />
    </DocPage>
  )
}

const STEPS = [
  { id: 'learn', icon: '📖', en: 'Learn', np: 'सिक्ने' },
  { id: 'watch', icon: '🎬', en: 'Watch and read', np: 'हेर्ने र पढ्ने' },
  { id: 'practise', icon: '🎮', en: 'Practise', np: 'अभ्यास' },
  { id: 'remember', icon: '🧠', en: 'Remember', np: 'सम्झने' },
] as const

const PLAY = [
  { id: 'type', icon: '⌨️', en: 'Type', np: 'टाइप' },
  { id: 'games', icon: '🎮', en: 'Games', np: 'खेल' },
  { id: 'quiz', icon: '✅', en: 'Quiz', np: 'क्विज' },
] as const

function LivePicture({ topic }: { topic: Topic }) {
  const [n, setN] = useState(0)
  return (
    <>
      <div key={n} className="pic-live"><PicView pic={topic.pic} /></div>
      <button onClick={() => setN(n + 1)} className="btn btn-ghost mt-2 text-sm">↻ <Bi en="Play the picture again" np="चित्र फेरि चलाउनुहोस्" /></button>
    </>
  )
}

function TopicPage({ level, topic }: { level: LevelInfo; topic: Topic }) {
  const { progress, markDone, reviewTopic } = useStore()
  const done = useDone(level)(topic.id)
  const topics = topicsOf(level)
  const key = topicKey(level.id, topic.id)
  const why = WHY[topic.id]
  const usage = USAGE[topic.id] ?? []
  const [step, setStep] = useState(0)
  const [play, setPlay] = useState<(typeof PLAY)[number]['id']>('type')
  const top = useRef<HTMLDivElement>(null)
  const open = (n: number) => {
    setStep(n)
    requestAnimationFrame(() => top.current?.scrollIntoView({ block: 'start' }))
  }
  // Typing practice uses the lesson sentences and the real-life ones
  const drill = useMemo(() => ({ ...topic, ex: [...topic.ex, ...(USAGE[topic.id] ?? []).map((u) => u.row)] }), [topic])
  const rev = progress.review[key]
  const id = STEPS[step].id
  return (
    <DocPage>
      <DocTitle eyebrow={`${level.code} · ${topics.indexOf(topic) + 1} / ${topics.length}${done ? ' · ✅' : ''}`} title={{ en: `${topic.emoji} ${topic.en}`, np: topic.np }} fr={topic.fr} lead={topic.what} />

      <div ref={top} role="tablist" aria-label="Steps" className="my-4 grid scroll-mt-28 grid-cols-2 gap-2 sm:grid-cols-4 print:hidden">
        {STEPS.map((x, n) => (
          <button key={x.id} id={`step-${x.id}`} role="tab" aria-selected={n === step} onClick={() => open(n)} className={`min-h-12 rounded-xl border-2 px-2 text-[15px] font-bold transition ${TONE[level.id].soft} ${n === step ? `${TONE[level.id].bar} text-white` : 'bg-surface hover:bg-fr-soft'}`}>
            {n + 1}. {x.icon} <Bi en={x.en} np={x.np} />
          </button>
        ))}
      </div>

      {id === 'learn' && (
        <div className="animate-slide-up">
          <H2 t={{ en: '✨ Watch it happen', np: '✨ कसरी बन्छ, हेर्नुहोस्' }} />
          <StoryPlay topic={topic} />

          <H2 t={{ en: '🔧 How it is formed', np: '🔧 कसरी बन्छ' }} />
          <Formula lines={topic.formula} />
          <ol className="my-3 list-decimal space-y-3 pl-6 text-[16px] leading-7 marker:font-bold marker:text-fr-link">
            {topic.how.map((x) => <li key={x.en}><BT t={x} /></li>)}
          </ol>
          <More t={{ en: '📋 Table with sound', np: '📋 आवाजसहित तालिका' }}><RowTable rows={topic.table} /></More>

          <H2 t={{ en: '❓ Why French does this', np: '❓ फ्रेन्चमा किन यस्तो' }} />
          <P t={topic.why} />
          {why && (
            <div className={`my-4 rounded-xl border-l-8 bg-fr-soft p-4 ${TONE[level.id].soft}`}>
              <div className="text-sm font-bold text-fr-mute"><Bi en="See it in an example" np="उदाहरणमा हेर्नुहोस्" /></div>
              <div className="my-1"><Fr fr={why[0]} className="font-display text-xl font-bold sm:text-2xl" /></div>
              <BT t={{ en: why[1], np: why[2] }} />
            </div>
          )}

          <H2 t={{ en: '🖼️ Picture to remember', np: '🖼️ सम्झने चित्र' }} />
          <LivePicture topic={topic} />
          {topic.pic.k === 'links' && <LinkGuide />}

          <H2 t={{ en: '💬 Examples', np: '💬 उदाहरण' }} />
          <Example>
            {topic.ex.map(([fr, en, np]) => <ExLine key={fr} fr={fr} t={{ en, np }} />)}
          </Example>

          <More t={{ en: '🌆 Where you will use it', np: '🌆 कहाँ प्रयोग हुन्छ' }}>
          <div className="grid gap-3 sm:grid-cols-3">
            {usage.map(({ place, row }) => (
              <button key={row[0]} onClick={() => speak(row[0])} className="card p-4 text-left transition hover:-translate-y-1 hover:border-fr-blue">
                <span className="flex items-center gap-2 text-sm font-bold text-fr-mute"><span className="text-3xl" aria-hidden="true">{PLACES[place].icon}</span> <Bi en={PLACES[place].en} np={PLACES[place].np} /></span>
                <span lang="fr" className="mt-2 block font-display text-lg font-bold text-fr-link">🔊 {row[0]}</span>
                <SoundText fr={row[0]} className="block text-sm" />
                <span className="mt-1 block text-[15px]"><BT t={{ en: row[1], np: row[2] }} /></span>
              </button>
            ))}
          </div>
          </More>
          {recognitionSupported() && (
            <div className="my-3 flex flex-wrap items-center gap-3">
              <span className="text-sm"><Bi en="Say the first example:" np="पहिलो उदाहरण भन्नुहोस्:" /></span>
              <SayCheck text={topic.ex[0][0]} />
            </div>
          )}
        </div>
      )}

      {id === 'watch' && (
        <div className="animate-slide-up">
          <H2 t={{ en: '🎬 Watch the lesson', np: '🎬 भिडियो पाठ' }} />
          <VideoBox id={topic.id} search={topic.en} />
          <H2 t={{ en: '📕 In your book', np: '📕 तपाईंको किताबमा' }} />
          <Link to={`/levels/book?page=${BOOK_PAGE[topic.id] ?? 1}`} className="card flex items-center gap-4 p-4 hover:border-fr-blue">
            <span className="text-4xl" aria-hidden="true">📕</span>
            <span className="flex-1"><span className="block font-semibold text-fr-link"><Bi en={`Open the PDF at page ${BOOK_PAGE[topic.id] ?? 1}`} np={`PDF को पाना ${BOOK_PAGE[topic.id] ?? 1} खोल्नुहोस्`} /></span><BT t={{ en: 'This page lists the topic. Tick it when you have finished.', np: 'यो पानामा विषयको सूची छ। सकेपछि चिन्ह लगाउनुहोस्।' }} /></span>
            <span aria-hidden="true">❯</span>
          </Link>
          {topic.more && <Link to={topic.more} className="btn btn-secondary my-4">📚 <Bi en="Longer lesson" np="लामो पाठ" /></Link>}
        </div>
      )}

      {id === 'practise' && (
        <div className="animate-slide-up">
          <Tabs tabs={PLAY} on={play} pick={setPlay} label="Practice" />
          {play === 'type' && <TypeCheck topic={drill} level={level.code} />}
          {play === 'games' && <TopicGames topic={topic} storeKey={key} />}
          {play === 'quiz' && <Quiz key={key} lessonId={key} questions={topic.quiz} onFinish={(score, total) => { markDone(key, 0); reviewTopic(key, score / total >= 0.6) }} />}
        </div>
      )}

      {id === 'remember' && (
        <div className="animate-slide-up">
          <H2 t={{ en: '🧠 The rule in one look', np: '🧠 एकै नजरमा नियम' }} />
          <Formula lines={topic.formula} />
          <Note tone="tip" label={<Bi en="Memory trick" np="सम्झने तरिका" />}><BT t={topic.memo} /></Note>
          <TopicNote key={key} storeKey={key} title={`${level.code} · ${topic.en}`} level={level.code} />
          <AddToMy key={`my-${key}`} topicId={topic.id} storeKey={key} title={`${level.code} · ${topic.en}`} />
          <H2 t={{ en: '💡 Tips and tricks', np: '💡 सुझाव र जुक्ति' }} />
          <UL items={topic.tips} />
          <H2 t={{ en: '⚠️ Common mistakes', np: '⚠️ सामान्य गल्ती' }} />
          <div className="space-y-3">
            {topic.wrong.map((w) => (
              <div key={w.no} className="rounded-xl border border-fr-line p-3">
                <div className="flex flex-wrap gap-x-5 gap-y-1 text-lg font-semibold" lang="fr">
                  <span className="text-fr-red">❌ {w.no}</span>
                  <span className="text-green-700 dark:text-green-400">✅ {w.yes}</span>
                </div>
                <Fr fr={w.yes} />
                <div className="mt-1 text-[15px]"><BT t={w.why} /></div>
              </div>
            ))}
          </div>
          <H2 t={{ en: '🎯 Mission for today', np: '🎯 आजको काम' }} />
          <P t={MISSION[topic.id]} />
          <H2 t={{ en: '🔁 Next review', np: '🔁 अर्को दोहोर्याइ' }} />
          <P t={rev
            ? { en: `Come back on ${new Date(rev.due).toLocaleDateString()}. The site puts this topic in "Review today" for you.`, np: `${new Date(rev.due).toLocaleDateString()} मा फर्कनुहोस्। यो विषय "आजको दोहोर्याइ" मा आफैँ आउँछ।` }
            : { en: 'Finish the quiz in step 3. The topic then comes back after 1, 2, 4, 8 and 16 days, just before you forget it.', np: 'तेस्रो चरणको क्विज सक्नुहोस्। त्यसपछि विषय १, २, ४, ८ र १६ दिनमा, बिर्सनुअघि नै फर्कन्छ।' }} />
        </div>
      )}

      {step < STEPS.length - 1
        ? <button onClick={() => open(step + 1)} className={`my-6 flex w-full items-center justify-center gap-2 rounded-xl p-4 text-lg font-bold text-white hover:opacity-90 ${TONE[level.id].bar}`} data-step><Bi en="Next step" np="अर्को चरण" />: {STEPS[step + 1].icon} <Bi en={STEPS[step + 1].en} np={STEPS[step + 1].np} /> ❯</button>
        : <PrevNext />}
    </DocPage>
  )
}

/** Learned topics come back just before they are forgotten: two questions from up to six topics. */
function Review() {
  const { progress, reviewTopic } = useStore()
  const [session] = useState(() => {
    const due = dueTopics(progress, Date.now())
    const six = shuffle(due).slice(0, 6)
    return { due: due.length, six, questions: six.flatMap((x) => shuffle(x.topic.quiz).slice(0, 2)) }
  })
  const missed = useRef(new Set<string>())
  const finish = () => session.six.forEach((x) => reviewTopic(x.key, !x.topic.quiz.some((q) => missed.current.has(q.question))))
  return (
    <DocPage>
      <DocTitle title={{ en: '🔁 Review today', np: '🔁 आजको दोहोर्याइ' }} lead={{ en: 'Short questions on topics you have learned, chosen on the day you are about to forget them.', np: 'सिकेका विषयका छोटा प्रश्न, बिर्सन लागेकै दिन।' }} />
      {session.six.length ? (
        <>
          <p className="my-3 font-semibold"><Bi en={`${session.due} topics to review`} np={`${session.due} विषय दोहोर्याउन बाँकी`} /></p>
          <div className="mb-4 flex flex-wrap gap-2">
            {session.six.map((x) => <Link key={x.key} to={`/levels/${x.level.id}/${x.topic.id}`} className="chip bg-fr-soft">{x.topic.emoji} {x.level.code} · <Bi en={x.topic.en} np={x.topic.np} /></Link>)}
          </div>
          <Quiz lessonId="lv-review" questions={session.questions} onAnswer={(q, ok) => { if (!ok) missed.current.add(q) }} onFinish={finish} />
        </>
      ) : (
        <Note tone="tip" label={<Bi en="Nothing to review now" np="अहिले दोहोर्याउन केही छैन" />}>
          <BT t={{ en: 'Learn a new topic and finish its quiz. It will come back here tomorrow.', np: 'नयाँ विषय सिकेर क्विज सक्नुहोस्। भोलि यहीँ आउँछ।' }} />{' '}
          <Link to="/levels" className="font-semibold text-fr-link hover:underline"><Bi en="Go to the levels" np="स्तरमा जानुहोस्" /> ›</Link>
        </Note>
      )}
    </DocPage>
  )
}

/** The whole level in one picture. The picture and the place of every word come from posters/<level>.html (node posters/render.mjs a0) */
interface PosterMap { height: number; cut: number; boxes: { n: string; en: string; np: string; words: { fr: string; x: number; y: number; w: number; h: number }[] }[] }
const POSTERS: Partial<Record<LevelInfo['id'], PosterMap & { alt: string }>> = {
  a0: { ...a0Poster, alt: 'A0 poster with 14 boxes: four faces of E, vowels, nose sounds, accents, c and g, letter teams, silent letters, vowels that crash, linking, rhythm, the polite order, tu or vous, numbers, rescue phrases. Below: a 10-minute daily plan and five common mistakes.' },
}
const askSound = (fr: string) => window.dispatchEvent(new CustomEvent('sound-pop', { detail: fr }))

function Poster({ level, height, cut, boxes, alt }: { level: LevelInfo; alt: string } & PosterMap) {
  const src = `${import.meta.env.BASE_URL}posters/${level.id}.png`
  const [at, setAt] = useState(0)
  const box = boxes[at]
  return (
    <section data-poster className="my-6 print:my-0">
      <div className="mb-4 flex flex-wrap gap-2 print:hidden">
        <a href={src} download={`French-${level.code}-poster.png`} className="btn btn-primary">⬇️ <Bi en="Download" np="डाउनलोड" /></a>
        <a href={src} target="_blank" rel="noreferrer" className="btn btn-secondary">🔍 <Bi en="Full size" np="ठूलो" /></a>
        <button onClick={() => window.print()} className="btn btn-secondary">🖨️ <Bi en="Print" np="प्रिन्ट" /></button>
      </div>
      <p className="mb-3 print:hidden">👆 <Bi en="Tap any French word on the picture to hear it." np="चित्रको कुनै पनि फ्रेन्च शब्द थिचेर सुन्नुहोस्।" /></p>
      <div className="relative overflow-hidden rounded-2xl border border-fr-line print:hidden">
        <img src={src} alt={alt} width={2400} height={height} className="block h-auto w-full" />
        {boxes.flatMap((b) => b.words.map((x, k) => (
          <button key={`${b.en}${k}`} type="button" data-asks data-spot={x.fr} onClick={() => askSound(x.fr)} aria-label={`Listen: ${x.fr}`} style={{ left: `${x.x}%`, top: `${x.y}%`, width: `${x.w}%`, height: `${x.h}%` }} className="absolute rounded hover:bg-amber-400/30 focus-visible:outline-2 focus-visible:outline-fr-blue" />
        )))}
      </div>
      {[[0, cut], [cut, height]].map(([from, to]) => (
        <div key={from} aria-hidden="true" className="hidden overflow-hidden print:block print:break-inside-avoid" style={{ aspectRatio: `2400 / ${to - from}`, breakBefore: from ? 'page' : undefined }}>
          <img src={src} alt="" className="w-full max-w-none" style={{ marginTop: `${(-from / 2400) * 100}%` }} />
        </div>
      ))}

      <div data-poster-words className="mt-6 print:hidden">
        <h2 className="mb-3 font-display text-2xl font-bold">🔊 <Bi en="Hear the words, box by box" np="बाकसअनुसार शब्द सुन्नुहोस्" /></h2>
        <div role="group" aria-label="Boxes" className="flex flex-wrap gap-2">
          {boxes.map((b, k) => <button key={b.en} type="button" data-box={k} aria-pressed={k === at} aria-label={b.en} onClick={() => setAt(k)} className={`size-11 rounded-full font-display text-lg font-bold ${k === at ? 'bg-fr-blue text-white' : 'bg-fr-soft hover:text-fr-link'}`}>{b.n || (/^\p{Extended_Pictographic}/u.exec(b.en)?.[0] ?? '•')}</button>)}
        </div>
        <div key={at} className="animate-slide-up mt-4 rounded-2xl bg-fr-soft p-4">
          <div className="mb-3 flex flex-wrap items-center gap-3"><b className="min-w-0 flex-1 text-lg"><Bi en={box.en} np={box.np} /></b><button type="button" onClick={() => speakAll(uniqueWords(box.words).map(spoken))} className="btn btn-primary">▶ <Bi en="Play all" np="सबै बजाउनुहोस्" /></button></div>
          <div className="grid gap-2 sm:grid-cols-2">{uniqueWords(box.words).map((fr) => <div key={fr} className="rounded-xl bg-surface px-3 py-2"><Fr fr={fr} className="text-lg font-semibold text-fr-link" /></div>)}</div>
        </div>
      </div>
    </section>
  )
}
const uniqueWords = (list: { fr: string }[]) => [...new Set(list.map((x) => x.fr))]

function Pictures({ level }: { level: LevelInfo }) {
  const { notes } = useStore()
  const noteOf = (id: string) => notes.find((n) => n.lessonId === topicKey(level.id, id))?.body
  const poster = POSTERS[level.id]
  const pictures = topicsOf(level).map((x) => (
    <section key={x.id} className="my-6 border-t border-fr-line pt-6">
      <h2 className="mb-3 font-display text-xl font-bold"><Link to={`/levels/${level.id}/${x.id}`} className="hover:underline">{x.emoji} <Bi en={x.en} np={x.np} /></Link></h2>
      <PicView pic={x.pic} />
      <Formula lines={x.formula} />
      <p className="mt-3 text-[15px]">💡 <BT t={x.memo} /></p>
      {noteOf(x.id) && <p className="mt-2 whitespace-pre-wrap rounded-lg border-l-4 border-amber-400 bg-amber-50 p-3 dark:bg-amber-400/10">📝 {noteOf(x.id)}</p>}
    </section>
  ))
  return (
    <DocPage>
      <div className={poster && 'print:hidden'}><DocTitle eyebrow={level.code} title={poster ? { en: `🖼️ ${level.code} on one page`, np: `🖼️ ${level.code} एउटै पानामा` } : { en: '🖼️ Memory pictures and my notes', np: '🖼️ सम्झने चित्र र मेरा नोट' }} lead={poster ? { en: 'Cover a box with your hand, say the rule aloud, then look.', np: 'एउटा बाकस हातले छोप्नुहोस्, नियम ठूलो स्वरमा भन्नुहोस्, अनि हेर्नुहोस्।' } : { en: 'All pictures of this level on one page. Look at a picture, say the rule aloud, then read the trick to check.', np: 'यो स्तरका सबै चित्र एउटै पानामा। चित्र हेर्नुहोस्, नियम ठूलो स्वरमा भन्नुहोस्, अनि जुक्ति पढेर जाँच्नुहोस्।' }} /></div>
      <PrevNext />
      {poster ? (
        <>
          <Poster level={level} {...poster} />
          <div className="print:hidden"><More t={{ en: `🖼️ The ${pictures.length} pictures one by one, with my notes`, np: `🖼️ ${pictures.length} चित्र एक-एक गरी, मेरा नोटसहित` }}>{pictures}</More></div>
        </>
      ) : pictures}
    </DocPage>
  )
}

function FinalTest({ level }: { level: LevelInfo }) {
  const { markDone } = useStore()
  const size = testSize(level)
  // One random question from each topic first, then a second one if the level has few topics
  const [questions] = useState(() => {
    const per = topicsOf(level).map((x) => shuffle(x.quiz))
    return shuffle([0, 1, 2].flatMap((n) => shuffle(per.map((q) => q[n]))).slice(0, size))
  })
  const key = topicKey(level.id, 'test')
  return (
    <DocPage>
      <DocTitle eyebrow={level.code} title={{ en: `🏁 ${level.code} final test`, np: `🏁 ${level.code} अन्तिम परीक्षा` }} lead={{ en: `${size} questions from different topics, new every time you open this page.`, np: `फरक विषयबाट ${size} प्रश्न, पाना खोल्दा हरेक पटक नयाँ।` }} />
      <PrevNext />
      <Quiz lessonId={key} questions={questions} onFinish={() => markDone(key, 0)} />
      <Note tone="tip">
        <BT t={{ en: `Aim for ${passMark(level)} or more, on two different days, before the next level. This checks grammar and words only: practise listening and speaking in the exam simulator too.`, np: `अर्को स्तरमा जानुअघि दुई फरक दिन ${passMark(level)} वा बढी ल्याउने लक्ष्य राख्नुहोस्। यसले व्याकरण र शब्द मात्र जाँच्छ: सुन्ने र बोल्ने अभ्यास परीक्षा सिमुलेटरमा पनि गर्नुहोस्।` }} />{' '}
        <Link to="/practice/exam" className="font-semibold text-fr-link hover:underline"><Bi en="Exam simulator" np="परीक्षा सिमुलेटर" /> ›</Link>
      </Note>
    </DocPage>
  )
}

export default function LevelsPage() {
  const { level: id, topic: topicId } = useParams()
  if (!id) return <AllLevels />
  if (id === 'book') return <BookPage />
  if (id === 'review') return <Review />
  const level = getLevel(id)
  if (!level) return <Navigate to="/levels" replace />
  if (!topicId) return <LevelHome level={level} />
  if (level.groups.length && topicId === 'pictures') return <Pictures level={level} />
  if (level.groups.length && topicId === 'test') return <FinalTest level={level} />
  const topic = topicsOf(level).find((x) => x.id === topicId)
  // The first five topics of A1 moved to A0: keep old links working
  const home = topic ? level : levelOfTopic(topicId)
  if (home && home !== level) return <Navigate to={`/levels/${home.id}/${topicId}`} replace />
  return topic ? <TopicPage key={topic.id} level={level} topic={topic} /> : <Navigate to={`/levels/${level.id}`} replace />
}
