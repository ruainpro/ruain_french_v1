// My learning › My course:  /my/unit/0.1  map   …/<lesson>?step=2  one lesson in 4 short steps (5 for a skill lesson)   …/games   …/test   …/summary
import { useState } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import { topicKey } from '../data/levels'
import { getUnit, lessonNo, unitKey } from '../data/units'
import { ELISION_SIGNS } from '../data/units/elision'
import { LIAISON_SIGNS } from '../data/units/liaison'
import { NOSE, type NoseId } from '../data/units/nasal'
import { SILENT_SIGNS } from '../data/units/silent'
import { LESSON_SIGNS } from '../data/units/wordbank'
import type { MarkId } from '../data/units/letters'
import type { Unit, UnitLesson } from '../data/units/types'
import { Bi } from '../lib/i18n'
import { speak } from '../lib/speech'
import { useStore } from '../lib/store'
import { useMy } from '../lib/useMy'
import { BT, DocPage, DocTitle, Example, ExLine, H2, More, Note, PrevNext, Tabs, UL } from '../components/Doc'
import { CrashMachine, ElisionGames, ElisionTest, ElisionText } from '../components/ElisionPractice'
import FrameStory from '../components/FrameStory'
import { AccentMixer, CounterDialog, LetterBoard, LetterGames, SpellTool } from '../components/LetterTools'
import { BridgeMachine, LiaisonGames, LiaisonTest, LiaisonText } from '../components/LiaisonPractice'
import { Mixer, Numbers, Traffic } from '../components/LinkGuide'
import MyPractice from '../components/MyPractice'
import { FaceLab, LetterMachine, NoseBoard, NoseGames, NoseSwitch, NoseTest, NoseText } from '../components/NosePractice'
import Quiz from '../components/Quiz'
import { AccentFinder, RuleList, RulesQuiz } from '../components/RuleBook'
import SayCheck from '../components/SayCheck'
import { AlarmClock, SilentGames, SilentTest, SilentText, SleepBoard } from '../components/SilentPractice'
import { SpellBank, SpellChart, SpellGames, SpellTest } from '../components/SpellPractice'
import TopicNote from '../components/TopicNote'
import Glance from '../components/Glance'
import UnitPoster, { LessonArt, LessonCard, lessonCard } from '../components/UnitSummary'
import WordExplorer from '../components/WordExplorer'
import WritePractice from '../components/WritePractice'
import VideoBox from '../components/VideoBox'
import { Fr, SoundText } from '../components/Sound'

const MIX: Record<string, MarkId> = { aigu: 'aigu', grave: 'grave', circonflexe: 'circ', 'trema-cedille': 'cedille' }
const useDone = (unit: Unit) => {
  const { progress } = useStore()
  return (id: string) => !!progress.done[unitKey(unit.id, id)]?.length
}

/** The road through the unit: one stop per lesson, then practice, test and summary */
function UnitMap({ unit }: { unit: Unit }) {
  const { progress } = useStore()
  const done = useDone(unit)
  const stops = [
    ...unit.lessons.map((l) => ({ id: l.id, sign: l.sign.length > 4 ? l.icon : l.sign, en: l.en, np: l.np, ok: done(l.id) })),
    ...(unit.letters ? [{ id: 'games', sign: '🎮', en: 'Practise', np: 'अभ्यास', ok: (progress.memo[`${unitKey(unit.id, 'games')}:0`]?.length ?? 0) > 0 }] : []),
    ...(unit.test.length ? [{ id: 'test', sign: '✅', en: 'Unit test', np: 'एकाइ परीक्षा', ok: done('test') }] : []),
    { id: 'summary', sign: '🏁', en: 'Summary in pictures', np: 'चित्रमा सारांश', ok: false },
  ]
  const next = unit.lessons.find((l) => !done(l.id))?.id ?? (done('test') || !unit.test.length ? 'summary' : 'test')
  const now = stops.find((s) => s.id === next)!
  return (
    <DocPage>
      <DocTitle eyebrow={<Bi en={unit.stage.en} np={unit.stage.np} />} title={{ en: `${unit.id} ${unit.en}`, np: unit.np }} lead={unit.goal} />
      <Link data-start to={`/my/unit/${unit.id}/${next}`} className="btn btn-primary my-5 min-h-13 px-6 text-lg">▶ <Bi en={`Start: ${now.en}`} np={`सुरु: ${now.np}`} /></Link>
      <ol data-map className="relative my-4 max-w-xl before:absolute before:bottom-8 before:left-8 before:top-8 before:border-l-4 before:border-dashed before:border-fr-line">
        {stops.map((s) => (
          <li key={s.id} className="relative py-2">
            <Link data-lesson={s.id} to={`/my/unit/${unit.id}/${s.id}`} aria-current={s.id === next ? 'step' : undefined} className="group flex items-center gap-4 rounded-2xl pr-3">
              <span lang="fr" className={`grid size-16 shrink-0 place-items-center rounded-full border-4 font-display text-xl font-bold transition group-hover:scale-110 ${s.ok ? 'border-green-700 bg-green-700 text-white' : s.id === next ? 'animate-glow border-amber-500 bg-amber-300 text-ink' : 'border-fr-line bg-surface text-fr-link'}`}>{s.ok ? '✓' : s.sign}</span>
              <span className="min-w-0 text-[17px] font-semibold group-hover:text-fr-link"><BT t={s} /></span>
            </Link>
          </li>
        ))}
      </ol>
    </DocPage>
  )
}

const STEPS = [
  { id: 'watch', icon: '🎬', en: 'Watch', np: 'हेर्ने' },
  { id: 'why', icon: '💡', en: 'Understand', np: 'बुझ्ने' },
  { id: 'try', icon: '🔤', en: 'Words', np: 'शब्द' },
  { id: 'quiz', icon: '✅', en: 'Quiz', np: 'क्विज' },
] as const
/** A lesson that trains a skill has a practice step before the test */
const SKILL_STEPS = [STEPS[0], { ...STEPS[1], en: 'Learn' }, STEPS[2], { id: 'practise', icon: '🎮', en: 'Practise', np: 'अभ्यास' }, { id: 'quiz', icon: '✅', en: 'Test', np: 'परीक्षा' }] as const
/** The nose-sound lessons share one set of tools */
const nose = (id: NoseId) => ({
  Games: (p: { storeKey: string }) => <NoseGames id={id} {...p} />,
  Test: (p: Omit<Parameters<typeof NoseTest>[0], 'id'>) => <NoseTest id={id} {...p} />,
  store: `nose-${id}`, signs: NOSE[id].signs, read: <NoseText id={id} />, extra: null,
  learn: <><H2 t={{ en: 'Press a face', np: 'अनुहार थिच्नुहोस्' }} /><FaceLab id={id} />{NOSE[id].next && <><H2 t={{ en: 'The next letter decides', np: 'पछिल्लो अक्षरले तय गर्छ' }} /><LetterMachine id={id} /></>}{NOSE[id].flip && <><H2 t={{ en: 'One small ending changes the word', np: 'सानो अन्त्यले शब्द बदल्छ' }} /><NoseSwitch id={id} /></>}</>,
})
/** Each skill lesson: practice board, full test, the name of their saved results, its visuals in Learn, and its word list, text and extras in Words */
const SKILLS = {
  spell: { Games: SpellGames, Test: SpellTest, store: 'spelling', signs: undefined, learn: <><H2 t={{ en: 'Tap and say', np: 'थिच्नुहोस् र भन्नुहोस्' }} /><SpellChart /></>, read: null, extra: null },
  silent: { Games: SilentGames, Test: SilentTest, store: 'silent', signs: SILENT_SIGNS, learn: <><H2 t={{ en: 'Who is sleeping?', np: 'को सुतेको छ?' }} /><SleepBoard /><H2 t={{ en: 'The e alarm clock', np: 'e अलार्म घडी' }} /><AlarmClock /></>, read: <SilentText />, extra: null },
  elision: { Games: ElisionGames, Test: ElisionTest, store: 'elision', signs: ELISION_SIGNS, learn: <><H2 t={{ en: 'Make two words meet', np: 'दुई शब्द भेटाउनुहोस्' }} /><CrashMachine /></>, read: <ElisionText />, extra: null },
  liaison: {
    Games: LiaisonGames, Test: LiaisonTest, store: 'liaison', signs: LIAISON_SIGNS, read: <LiaisonText />,
    learn: <><H2 t={{ en: 'The six sounds', np: 'छ आवाज' }} /><BridgeMachine /><More t={{ en: '🚦 When do I link? All cases', np: '🚦 कहिले जोड्ने? सबै अवस्था' }}><Traffic /></More></>,
    extra: <><More t={{ en: '🧪 Mix any two words', np: '🧪 दुई शब्द मिसाउनुहोस्' }}><Mixer /></More><More t={{ en: '🔢 Ages and times: 1 to 20', np: '🔢 उमेर र समय: १ देखि २०' }}><Numbers /></More></>,
  },
  'nose-on': nose('on'),
  'nose-an': nose('an'),
  'nose-in': nose('in'),
  'nose-un': nose('un'),
  'nose-ien': nose('ien'),
  'nose-oin': nose('oin'),
}
const TESTS = [
  { id: 'quick', icon: '⚡', en: 'Quick quiz · 10', np: 'छोटो क्विज · १०' },
  { id: 'full', icon: '🏅', en: 'Full test · 20', np: 'पूरा परीक्षा · २०' },
] as const

function LessonView({ unit, lesson, n }: { unit: Unit; lesson: UnitLesson; n: number }) {
  const { markDone } = useStore()
  const { my, addItem } = useMy()
  const [params] = useSearchParams()
  const [passed, setPassed] = useState(false)
  const [test, setTest] = useState<(typeof TESTS)[number]['id']>('quick')
  const spell = lesson.tool === 'spell'
  const skill = lesson.tool && lesson.tool !== 'board' ? SKILLS[lesson.tool] : undefined
  const steps = skill ? SKILL_STEPS : STEPS
  const step = Math.min(steps.length, Math.max(1, Math.trunc(Number(params.get('step'))) || 1)) - 1
  const id = steps[step].id
  const key = unitKey(unit.id, lesson.id)
  const base = `/my/unit/${unit.id}`
  const title = `${unit.id} · ${lesson.en}`
  const kept = my.items.some((i) => i.kind === 'words' && i.title === title)
  const after = unit.lessons[unit.lessons.indexOf(lesson) + 1]
  const signs = LESSON_SIGNS[lesson.id]
  const card = lessonCard(lesson.id)
  const to = (k: number) => `${base}/${lesson.id}${k ? `?step=${k + 1}` : ''}`
  const pass = () => { setPassed(true); markDone(key, 0) }
  const wordList = (
    <>
      <ul className="divide-y divide-fr-line">
        {lesson.words.map(([fr, en, np]) => (
          <li key={fr} className="flex items-center gap-3 py-2.5">
            <button onClick={() => speak(fr)} aria-label={`Listen: ${fr}`} className="grid size-10 shrink-0 place-items-center rounded-full bg-fr-soft hover:bg-fr-blue">🔊</button>
            <span className="min-w-0 flex-1"><b lang="fr" className="text-lg text-fr-link">{fr}</b> <SoundText fr={fr} className="text-sm" /><span className="block text-[15px]">{en} · <span className="font-np">{np}</span></span></span>
            <SayCheck text={fr} />
          </li>
        ))}
      </ul>
      <button data-keep disabled={kept} onClick={() => addItem({ section: 'pronunciation', kind: 'words', title, ex: lesson.words.map((w) => w.join(' = ')).join('\n') })} className="btn btn-ghost mt-2 text-sm disabled:opacity-60">{kept ? <>✓ <Bi en="Kept in my notebook" np="मेरो कापीमा राखियो" /></> : <>➕ <Bi en="Keep in my notebook" np="मेरो कापीमा राख्नुहोस्" /></>}</button>
    </>
  )
  return (
    <DocPage>
      <DocTitle eyebrow={<Bi en={`Unit ${unit.id} · Lesson ${n}`} np={`एकाइ ${unit.id} · पाठ ${n}`} />} title={{ en: lesson.en, np: lesson.np }} />
      <nav aria-label="Steps" className={`my-5 grid gap-1.5 print:hidden ${skill ? 'grid-cols-5' : 'grid-cols-4'}`}>
        {steps.map((x, k) => (
          <Link key={x.id} data-go={x.id} to={to(k)} aria-current={k === step ? 'step' : undefined} className={`border-t-4 pt-2 text-center font-semibold sm:text-[15px] ${skill ? 'text-xs' : 'text-sm'} ${k === step ? 'border-fr-blue text-fr-link' : k < step ? 'border-green-600 text-fr-mute' : 'border-fr-line text-fr-mute hover:border-fr-blue'}`}><span className="block text-xl sm:inline sm:text-base" aria-hidden="true">{x.icon}</span> <Bi en={x.en} np={x.np} /></Link>
        ))}
      </nav>

      <div key={id} className="animate-slide-up">
        {id === 'watch' && (
          <>
            <p className="text-[17px] leading-7"><BT t={lesson.what} /></p>
            {card && <Glance combo={<><LessonArt id={lesson.id} /><p className="mt-2"><BT t={card.rule} /></p></>} ex={card.ex} trick={card.trick} wrong={lesson.wrong[0]} />}
            <FrameStory scenes={lesson.scenes} />
            <H2 t={{ en: 'Video', np: 'भिडियो' }} />
            <VideoBox only={lesson.video} search={lesson.video.title} />
            <More t={{ en: '📝 My note', np: '📝 मेरो नोट' }}><TopicNote storeKey={key} title={title} level="A0" /></More>
          </>
        )}

        {id === 'why' && (
          <>
            <H2 t={{ en: 'How it works', np: 'कसरी काम गर्छ' }} />
            <ol className="my-3 list-decimal space-y-3 pl-6 text-[17px] leading-7 marker:font-bold marker:text-fr-link">{lesson.how.map((x) => <li key={x.en}><BT t={x} /></li>)}</ol>
            {skill?.learn}
            <Note tone="note" label={<Bi en="Why?" np="किन?" />}><BT t={lesson.why} /></Note>
            <Note tone="tip" label={<Bi en="Memory trick" np="सम्झने तरिका" />}><BT t={lesson.trick} /></Note>
            <More t={{ en: '💡 More tips', np: '💡 थप सुझाव' }}><UL items={lesson.tips} /></More>
            <More t={{ en: '⚠️ Common mistakes', np: '⚠️ सामान्य गल्ती' }}>
              <ul className="divide-y divide-fr-line">
                {lesson.wrong.map((w) => <li key={w.no} className="py-3"><div className="flex flex-wrap gap-x-5 text-lg font-semibold" lang="fr"><span className="text-fr-red">❌ {w.no}</span><span className="text-green-700 dark:text-green-400">✅ {w.yes}</span></div><Fr fr={w.yes} /><BT t={w.why} /></li>)}
              </ul>
            </More>
          </>
        )}

        {id === 'try' && (
          <>
            {lesson.tool === 'board' && <LetterBoard />}
            {spell && <SpellTool />}
            {skill?.signs ? <><WordExplorer signs={skill.signs} /><H2 t={{ en: 'Read a short text', np: 'छोटो पाठ पढ्नुहोस्' }} />{skill.read}{skill.extra}</> : spell ? <><H2 t={{ en: 'Words, letter by letter', np: 'शब्द, एक-एक अक्षर' }} /><SpellBank /></> : <><H2 t={{ en: 'Listen and say', np: 'सुन्नुहोस् र भन्नुहोस्' }} />{wordList}</>}
            {skill?.signs ? null : spell
              ? <More t={{ en: '💬 Questions you will hear', np: '💬 सुनिने प्रश्न' }}>{lesson.ex.map(([fr, en, np]) => <ExLine key={fr} fr={fr} t={{ en, np }} />)}</More>
              : <Example title={<Bi en="In real life" np="साँचो जीवनमा" />}>{lesson.ex.map(([fr, en, np]) => <ExLine key={fr} fr={fr} t={{ en, np }} />)}</Example>}
            {spell && <More t={{ en: '🔤 Useful words', np: '🔤 उपयोगी शब्द' }}>{wordList}</More>}
            {spell && <More t={{ en: '🏥 At the clinic: a dialogue', np: '🏥 क्लिनिकमा: संवाद' }}><CounterDialog /></More>}
            {!skill?.signs && <More t={{ en: '✍️ Write these words, and add my own', np: '✍️ यी शब्द लेख्नुहोस्, आफ्ना पनि थप्नुहोस्' }}><WritePractice words={lesson.words} name={lesson.en} section="pronunciation" /></More>}
            {signs && lesson.id !== 'alphabet' && <More t={{ en: '📚 More words, by rule', np: '📚 थप शब्द, नियमअनुसार' }}><WordExplorer ids={signs} /></More>}
            {MIX[lesson.id] && <More t={{ en: '🧪 Mix a letter and an accent', np: '🧪 अक्षर र accent मिसाउनुहोस्' }}><AccentMixer start={MIX[lesson.id]} /></More>}
          </>
        )}

        {id === 'practise' && skill && <skill.Games storeKey={unitKey(unit.id, skill.store)} />}

        {id === 'quiz' && (
          <>
            {skill && <Tabs tabs={TESTS} on={test} pick={(t) => { setTest(t); setPassed(false) }} label="Tests" />}
            {skill && test === 'full'
              ? <skill.Test storeKey={unitKey(unit.id, `${skill.store}-test`)} onPass={pass} practise={<Link to={to(step - 1)} className="btn btn-secondary">🎮 <Bi en="Practise" np="अभ्यास" /></Link>} />
              : <Quiz lessonId={key} questions={lesson.quiz} onFinish={(ok, total) => { if (ok / total >= 0.75) pass(); else setPassed(false) }} />}
            {passed && <section data-passed className="my-6 max-w-md"><h2 className="mb-3 font-display text-2xl font-bold">🎉 <Bi en="Remember this picture" np="यो चित्र सम्झनुहोस्" /></h2><LessonCard lesson={lesson} n={n} /></section>}
            {!skill && <More t={{ en: '⌨️ More practice with these words', np: '⌨️ यी शब्दको थप अभ्यास' }}><MyPractice lines={lesson.words.map(([fr, en, np]) => ({ fr, en, np }))} name={lesson.en} section="pronunciation" /></More>}
          </>
        )}
      </div>

      <div className="mt-10 flex items-center justify-between gap-3 print:hidden">
        <Link to={step ? to(step - 1) : base} className="btn btn-ghost">❮ <Bi en="Back" np="पछाडि" /></Link>
        {step < steps.length - 1
          ? <Link data-step to={to(step + 1)} className="btn btn-primary min-h-13 px-6 text-lg"><Bi en={`Next: ${steps[step + 1].en}`} np={`अर्को: ${steps[step + 1].np}`} /> ❯</Link>
          : <Link data-step to={`${base}/${after?.id ?? (unit.letters ? 'games' : unit.test.length ? 'test' : 'summary')}`} className="btn btn-primary min-h-13 px-6 text-lg">{after ? <Bi en="Next lesson" np="अर्को पाठ" /> : unit.letters ? <Bi en="Practise" np="अभ्यास" /> : unit.test.length ? <Bi en="Unit test" np="एकाइ परीक्षा" /> : <Bi en="Summary" np="सारांश" />} ❯</Link>}
      </div>
    </DocPage>
  )
}

const PLAY = [
  { id: 'games', icon: '🎮', en: 'Games', np: 'खेल' },
  { id: 'spell', icon: '🗣️', en: 'Spelling', np: 'हिज्जे' },
  { id: 'words', icon: '📚', en: 'Words', np: 'शब्द' },
  { id: 'mix', icon: '🧪', en: 'Accents', np: 'accent' },
] as const
function PractisePage({ unit, start }: { unit: Unit; start: (typeof PLAY)[number]['id'] }) {
  const [tab, setTab] = useState(start)
  return (
    <DocPage>
      <DocTitle title={{ en: '🎮 Practise', np: 'अभ्यास' }} lead={{ en: 'Five minutes a day. Win a ⭐ in each game.', np: 'दिनको पाँच मिनेट। हरेक खेलमा ⭐ जित्नुहोस्।' }} />
      <Tabs tabs={PLAY} on={tab} pick={setTab} label="Practice" />
      {tab === 'games' && <LetterGames storeKey={unitKey(unit.id, 'games')} />}
      {tab === 'spell' && <SpellGames storeKey={unitKey(unit.id, 'spelling')} />}
      {tab === 'words' && <WordExplorer />}
      {tab === 'mix' && <AccentMixer />}
      <PrevNext />
    </DocPage>
  )
}

function UnitTest({ unit }: { unit: Unit }) {
  const { markDone, reviewTopic } = useStore()
  const [passed, setPassed] = useState(false)
  const key = unitKey(unit.id, 'test')
  return (
    <DocPage>
      <DocTitle title={{ en: '✅ Unit test', np: 'एकाइ परीक्षा' }} lead={{ en: `${unit.test.length} questions. You pass with 80%.`, np: `${unit.test.length} प्रश्न। ८०% मा उत्तीर्ण।` }} />
      <div className="mt-6"><Quiz lessonId={key} questions={unit.test} onFinish={(ok, total) => {
        const good = ok / total >= 0.8
        setPassed(good)
        if (!good) return
        markDone(key, 0)
        // The level course has a short topic on the same subject: count it as learned, and let it come back for review
        const topic = topicKey(...unit.topic)
        markDone(topic, 0)
        reviewTopic(topic, true)
      }} /></div>
      {passed && <Link data-finished to={`/my/unit/${unit.id}/summary`} className="animate-pop my-6 flex max-w-2xl items-center gap-4 rounded-2xl bg-green-700 p-5 text-white hover:opacity-95"><span className="text-5xl" aria-hidden="true">🏆</span><span className="flex-1 font-display text-xl font-bold"><Bi en="You passed the unit test! See the summary in pictures" np="परीक्षा उत्तीर्ण! चित्रमा सारांश हेर्नुहोस्" /></span><span aria-hidden="true">❯</span></Link>}
      <PrevNext />
    </DocPage>
  )
}

const SUM = [
  { id: 'pictures', icon: '🖼️', en: 'Pictures', np: 'चित्र' },
  { id: 'rules', icon: '📋', en: 'All rules', np: 'सबै नियम' },
  { id: 'finder', icon: '🧭', en: 'Accent finder', np: 'accent खोजी' },
  { id: 'quiz', icon: '✅', en: 'Quiz', np: 'क्विज' },
] as const
function SummaryPage({ unit, start }: { unit: Unit; start: (typeof SUM)[number]['id'] }) {
  const { progress, toggleSyllabus } = useStore()
  const done = useDone(unit)
  const [tab, setTab] = useState(start)
  const n = unit.lessons.filter((l) => done(l.id)).length
  const best = progress.best[unitKey(unit.id, 'test')]
  return (
    <DocPage>
      <DocTitle title={{ en: `🏁 Unit ${unit.id} summary`, np: `एकाइ ${unit.id} को सारांश` }} />
      <p data-result className="mt-4 flex flex-wrap gap-x-6 gap-y-1 font-semibold">
        <span>{n === unit.lessons.length ? '🏆' : '📘'} {n} / {unit.lessons.length} <Bi en="lessons" np="पाठ" /></span>
        {unit.test.length > 0 && <span>✅ <Bi en="Test" np="परीक्षा" />: {best === undefined ? <Bi en="not done yet" np="बाँकी" /> : `${best} / ${unit.test.length}`}</span>}
      </p>
      <Tabs tabs={SUM.filter((x) => x.id !== 'finder' || unit.letters)} on={tab} pick={setTab} label="Summary" />
      {tab === 'pictures' && (
        <>
          {unit.id === '0.4' && <NoseBoard />}
          <UnitPoster unit={unit} />
          <button onClick={() => window.print()} className="btn btn-ghost print:hidden">🖨️ <Bi en="Print for my wall" np="भित्तामा टाँस्न प्रिन्ट" /></button>
          <H2 t={{ en: 'Can I do it?', np: 'के म सक्छु?' }} />
          <ul className="space-y-3">
            {unit.checks.map((c) => <li key={c.id}><label className="flex cursor-pointer items-start gap-3"><input type="checkbox" checked={progress.syllabus.includes(c.id)} onChange={() => toggleSyllabus(c.id)} className="mt-1 size-5 shrink-0" /><span><BT t={c.t} /></span></label></li>)}
          </ul>
        </>
      )}
      {tab === 'rules' && <RuleList unit={unit.id} />}
      {tab === 'finder' && <AccentFinder />}
      {tab === 'quiz' && <RulesQuiz unit={unit.id} storeKey={unitKey(unit.id, 'rules')} />}
      <PrevNext />
    </DocPage>
  )
}

export default function UnitPage() {
  const { unit: id, page } = useParams()
  const unit = getUnit(id)
  if (!unit) return <Navigate to="/my" replace />
  if (!page) return <UnitMap unit={unit} />
  const n = unit.lessons.findIndex((l) => l.id === page)
  if (n >= 0) return <LessonView key={page} unit={unit} lesson={unit.lessons[n]} n={lessonNo(unit, n)} />
  // …/words and …/rules are older addresses of what is now a tab
  if (unit.letters && (page === 'games' || page === 'words')) return <PractisePage key={page} unit={unit} start={page} />
  if (unit.test.length && page === 'test') return <UnitTest unit={unit} />
  if (page === 'summary' || page === 'rules') return <SummaryPage key={page} unit={unit} start={page === 'rules' ? 'rules' : 'pictures'} />
  return <Navigate to={`/my/unit/${unit.id}`} replace />
}
