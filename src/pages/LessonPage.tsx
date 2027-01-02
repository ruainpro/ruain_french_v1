// A lesson = one tutorial chapter, read top to bottom (W3Schools-style):
// title → goals → "On this page" → each section (explanation, Example, Note, Try it Yourself) → Exercise → Key points → Next ❯
import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { findPath } from '../data/course'
import type { Lesson, Section } from '../types'
import { useStore } from '../lib/store'
import { lessonRatio } from '../lib/progress'
import { speakAll } from '../lib/speech'
import { sectionTitle } from '../lib/titles'
import { Bi, T } from '../lib/i18n'
import { BT, DocPage, DocTitle, Example, ExLine, FrTag, H2, LT, Note, PrevNext } from '../components/Doc'
import { npOf } from '../data/np'
import VocabTable from '../components/VocabTable'
import TrySection from '../components/TrySection'
import FillExercise from '../components/FillExercise'
import Quiz from '../components/Quiz'
import WritePractice from '../components/WritePractice'
import type { Row } from '../data/levels/types'
import NotesPanel, { type PanelTab } from '../components/NotesPanel'
import { ResourceCard } from '../components/Resources'
import { FormulaBlocks } from '../components/Visual'
import NumberExplorer from '../components/NumberExplorer'
import NumberChart from '../components/NumberChart'
import SortGame from '../components/SortGame'
import StudyPlan from '../components/StudyPlan'
import { CompareView, ParseView } from '../components/Grammar'
import { LessonGlance } from '../components/Glance'
import Icon from '../components/Icon'
import { ExplainView, TasksView } from '../components/UnitBlocks'

function SectionBody({ s, i, lesson, onDone }: { s: Section; i: number; lesson: Lesson; onDone: () => void }) {
  const { prefs } = useStore()
  const title = sectionTitle(s).en
  switch (s.kind) {
    case 'cards':
      return (
        <>
          <VocabTable items={s.items} lessonId={lesson.id} />
          <TrySection lessonId={lesson.id} section={i} title={title} />
        </>
      )
    case 'table':
      return (
        <>
          {s.formula && <Example title={<Bi en="Pattern" np="ढाँचा" />}><FormulaBlocks formula={s.formula} /></Example>}
          <VocabTable items={s.items} lessonId={lesson.id} liaison={s.liaison} />
          {s.rule && <Note label={<T k="rule" />}><LT en={s.rule} np={s.ruleNp} /></Note>}
          <TrySection lessonId={lesson.id} section={i} title={title} />
        </>
      )
    case 'explain':
      return <ExplainView blocks={s.blocks} />
    case 'tasks':
      return <TasksView tasks={s.tasks} />
    case 'tips':
      return (
        <dl className="my-4 divide-y divide-fr-line rounded-lg border border-fr-line">
          {s.items.map((t) => (
            <div key={t.title} className="px-4 py-3">
              <dt className="font-semibold text-fr-link"><LT en={t.title} inline /></dt>
              <dd className="mt-0.5 text-[15px] leading-7">
                <LT en={t.text} np={t.np ?? npOf(t.text)} />
              </dd>
            </div>
          ))}
        </dl>
      )
    case 'dialogue':
      return (
        <>
          <Example title={<span className="flex items-center justify-between gap-2"><Bi en="Example: dialogue" np="उदाहरण: संवाद" /><button onClick={() => speakAll(s.lines.map((l) => l.fr), prefs.slow)} className="btn btn-secondary min-h-9 bg-surface text-sm"><Icon name="play" className="size-3.5" /> <T k="playAll" /></button></span>}>
            {s.lines.map((l, k) => (
              <div key={k} className="flex gap-2">
                <span className={`mt-2.5 w-16 shrink-0 truncate text-xs font-bold uppercase ${l.me ? 'text-fr-link' : 'text-fr-mute'}`}>{l.who}</span>
                <div className="min-w-0 flex-1"><ExLine fr={l.fr} t={{ en: l.en, np: l.np }} /></div>
              </div>
            ))}
          </Example>
          <TrySection lessonId={lesson.id} section={i} title={title} dialogue />
        </>
      )
    case 'parse':
      return <ParseView sentences={s.sentences} onDone={onDone} />
    case 'compare':
      return <CompareView rows={s.rows} onDone={onDone} />
    case 'plan':
      return <StudyPlan steps={s.steps} rules={s.rules} />
    case 'sort':
      return <div className="my-4"><SortGame groups={s.groups} items={s.items} onFinish={onDone} /></div>
    case 'explorer':
      return <div className="my-4"><NumberExplorer min={s.min} max={s.max} /></div>
    case 'numchart':
      return <NumberChart />
    case 'quiz':
      return <div className="my-4"><Quiz lessonId={lesson.id} questions={s.questions} onFinish={onDone} /></div>
    case 'summary':
      return (
        <Note tone="done" label={<T k="keyPoints" />}>
          <ul className="list-disc space-y-1.5 pl-5">{s.points.map((p, k) => <li key={p}><LT en={p} np={s.pointsNp?.[k]} /></li>)}</ul>
        </Note>
      )
  }
}

export default function LessonPage() {
  const { id = '' } = useParams()
  const { hash } = useLocation()
  const path = findPath(id)
  const lesson = path?.lesson
  const { progress, markDone, setLast, notes, resources } = useStore()
  const [panel, setPanel] = useState<PanelTab | null>(null)
  const [section, setSection] = useState(0)

  // Jump to #s-3 when the address has an anchor
  useEffect(() => {
    if (!hash) return
    const t = setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
    return () => clearTimeout(t)
  }, [hash, id])

  // Remember which section is on screen ("Continue where you left off")
  useEffect(() => {
    if (!lesson) return
    const heads = lesson.sections.map((_, i) => document.getElementById(`s-${i}`)).filter((x): x is HTMLElement => !!x)
    const io = new IntersectionObserver(
      (entries) => {
        const top = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (top) setSection(Number(top.target.id.slice(2)))
      },
      { rootMargin: '-20% 0px -60% 0px' },
    )
    heads.forEach((h) => io.observe(h))
    return () => io.disconnect()
  }, [lesson])
  useEffect(() => {
    if (lesson) setLast(lesson.id, section)
  }, [lesson, section, setLast])

  if (!path || !lesson) {
    return (
      <DocPage>
        <div className="py-16 text-center">
          <div className="text-5xl">{path ? '🚧' : '🤔'}</div>
          {path && <h1 className="mt-3 font-display text-2xl font-semibold"><Bi en={path.ref.en} np={path.ref.np} /></h1>}
          <p className="mt-2"><T k={path ? 'notReady' : 'notFound'} stack /></p>
          <Link to="/learn" className="btn btn-primary mt-4"><T k="backToCourse" /></Link>
        </div>
      </DocPage>
    )
  }

  const done = new Set(progress.done[lesson.id] ?? [])
  const ratio = lessonRatio(lesson, progress)
  const complete = ratio >= 1
  const noteCount = notes.filter((n) => n.lessonId === lesson.id).length
  const lessonLinks = resources.filter((r) => r.lessonId === lesson.id)
  const markAll = () => lesson.sections.forEach((_, i) => !done.has(i) && markDone(lesson.id, i))

  const toWrite = lesson.sections.flatMap((s): Row[] => (s.kind === 'cards' || s.kind === 'table' ? s.items.map((w) => [w.fr, w.en, w.np]) : []))
  return (
    <DocPage>
      <DocTitle
        eyebrow={<>{path.level.code} · <Bi en={path.unit.en} np={path.unit.np} /> · <T k="lesson" /> {path.number} · {lesson.minutes} min</>}
        title={{ en: lesson.titleEn, np: lesson.titleNp }}
        fr={lesson.title}
      />

      {/* Tools for this chapter */}
      <div className="mt-4 flex flex-wrap items-center gap-2 print:hidden">
        <button onClick={() => setPanel('notes')} className="btn btn-secondary min-h-9 text-sm">📝 <T k="notes" />{noteCount > 0 && <span className="rounded-full bg-fr-blue px-1.5 text-xs text-white">{noteCount}</span>}</button>
        <button onClick={() => setPanel('links')} className="btn btn-secondary min-h-9 text-sm">🔗 <T k="links" />{lessonLinks.length > 0 && <span className="rounded-full bg-fr-blue px-1.5 text-xs text-white">{lessonLinks.length}</span>}</button>
        <Link to={`/practice?scope=lesson&id=${lesson.id}`} className="btn btn-secondary min-h-9 text-sm">🎯 <T k="practice" /></Link>
        {lesson.id === 'a1-liaison' && <Link to="/my/unit/0.2/liaison?step=4" className="btn btn-secondary min-h-9 text-sm">🎮 <Bi en="Linking games" np="जोड्ने खेल" /></Link>}
        {(lesson.id === 'a1-alphabet' || lesson.id === 'a1-sons-nepalais') && <Link to="/my/unit/0.4" className="btn btn-secondary min-h-9 text-sm">👃 <Bi en="Nose sounds: on, an" np="नाके आवाज: on, an" /></Link>}
        <span className="ml-auto text-sm font-semibold text-fr-mute">{complete ? '✅ ' : ''}{Math.round(ratio * 100)}%</span>
      </div>
      <PrevNext />

      <LessonGlance key={lesson.id} lesson={lesson} />

      {/* On this page */}
      <nav aria-label="On this page" className="my-4 rounded-lg border border-fr-line px-4 py-3 print:hidden">
        <div className="eyebrow mb-1.5"><T k="onThisPage" /></div>
        <ol className="grid gap-x-6 gap-y-1 text-[15px] sm:grid-cols-2">
          {lesson.sections.map((s, i) => (
            <li key={s.title} className="flex min-w-0 items-start gap-2">
              <span className={`mt-1 grid size-4 shrink-0 place-items-center rounded-full text-[10px] ${done.has(i) ? 'bg-green-600 text-white' : 'bg-fr-line text-transparent'}`}><Icon name="check" className="size-2.5" /></span>
              <a href={`#s-${i}`} onClick={(e) => { e.preventDefault(); document.getElementById(`s-${i}`)?.scrollIntoView({ behavior: 'smooth' }) }} className="min-w-0 leading-snug text-fr-link hover:underline">
                {i + 1}. <Bi en={sectionTitle(s).en} np={sectionTitle(s).np} />
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {lesson.sections.map((s, i) => {
        const t = sectionTitle(s)
        const links = lessonLinks.filter((r) => r.section === i)
        return (
          <section key={s.title} aria-labelledby={`s-${i}`}>
            <H2 id={`s-${i}`} t={s.kind === 'quiz' ? { en: `Exercise: ${t.en}`, np: `अभ्यास: ${t.np}` } : t} />
            {t.fr && <FrTag text={t.fr} />}
            {s.intro && <p className="my-3 text-[16px] leading-7"><LT en={s.intro} np={s.introNp} /></p>}
            {s.simple && (
              <Note label={<>{s.simple.emoji ?? '🧠'} <T k="inSimpleWords" /></>}>
                <BT t={s.simple} />
              </Note>
            )}
            <SectionBody s={s} i={i} lesson={lesson} onDone={() => markDone(lesson.id, i)} />
            {links.length > 0 && (
              <div className="my-4 grid gap-2">
                <div className="eyebrow">🔗 <T k="sectionLinks" /></div>
                {links.map((r) => <ResourceCard key={r.id} r={r} compact />)}
              </div>
            )}
          </section>
        )
      })}

      <FillExercise key={lesson.id} lesson={lesson} />

      {toWrite.length > 3 && (
        <section data-writelesson className="print:hidden">
          <H2 t={{ en: '✍️ Write the words, and add your own', np: '✍️ शब्द लेख्नुहोस्, आफ्ना पनि थप्नुहोस्' }} />
          <WritePractice key={lesson.id} words={toWrite} name={lesson.titleEn} />
        </section>
      )}

      <hr className="my-8 border-fr-line" />
      {complete ? (
        <Note tone="done"><BT t={{ en: 'Great work! Review the Key points tomorrow, then continue with the next chapter.', np: 'राम्रो काम! भोलि मुख्य कुरा दोहोर्याउनुहोस्, अनि अर्को अध्याय जारी राख्नुहोस्।' }} /></Note>
      ) : (
        <button onClick={markAll} className="btn btn-secondary print:hidden"><Icon name="check" className="size-4" /> <T k="markComplete" /></button>
      )}
      <PrevNext />

      {panel && (
        <div className="fixed inset-0 z-40 print:hidden">
          <button className="absolute inset-0 bg-black/30" onClick={() => setPanel(null)} aria-label="Close" />
          <div className="absolute inset-y-0 right-0 w-full max-w-md">
            <NotesPanel lesson={lesson} section={section} tab={panel} setTab={setPanel} onClose={() => setPanel(null)} />
          </div>
        </div>
      )}
    </DocPage>
  )
}
