import { Fragment, useEffect, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { findPath, neighbours } from '../data/course'
import type { Lesson, Section } from '../types'
import { useStore } from '../lib/store'
import { lessonRatio } from '../lib/progress'
import { Bi, T, type Key } from '../lib/i18n'
import NumberCards from '../components/NumberCards'
import WordTable from '../components/WordTable'
import Dialogue from '../components/Dialogue'
import Quiz from '../components/Quiz'
import NotesPanel, { type PanelTab } from '../components/NotesPanel'
import SectionMemorise from '../components/SectionMemorise'
import { ResourceCard } from '../components/Resources'
import { FormulaBlocks, SimpleBox } from '../components/Visual'
import Icon from '../components/Icon'
import NumberExplorer from '../components/NumberExplorer'
import Stepper from '../components/Stepper'
import LessonCover from '../components/LessonCover'
import SortGame from '../components/SortGame'
import StudyPlan from '../components/StudyPlan'

const SECTION_ICON: Record<Section['kind'], string> = {
  cards: '🃏', table: '📋', tips: '💡', dialogue: '💬', quiz: '✏️', summary: '📌', explorer: '🔢', sort: '🧺', plan: '🗺️',
}

/** Learn → Use → Test: groups the section tabs into the three phases of a lesson. */
const PHASE: Record<Section['kind'], { k: Key; n: number }> = {
  plan: { k: 'phaseLearn', n: 1 },
  cards: { k: 'phaseLearn', n: 1 }, table: { k: 'phaseLearn', n: 1 }, tips: { k: 'phaseLearn', n: 1 },
  dialogue: { k: 'phaseUse', n: 2 }, explorer: { k: 'phaseUse', n: 2 }, sort: { k: 'phaseUse', n: 2 },
  quiz: { k: 'phaseTest', n: 3 }, summary: { k: 'phaseTest', n: 3 },
}

function SectionView({ s, lesson, onQuizDone }: { s: Section; lesson: Lesson; onQuizDone: () => void }) {
  const { prefs } = useStore()
  switch (s.kind) {
    case 'cards':
      return <NumberCards items={s.items} lessonId={lesson.id} />
    case 'table':
      return (
        <div className="space-y-4">
          {s.formula && <FormulaBlocks formula={s.formula} />}
          <WordTable items={s.items} lessonId={lesson.id} liaison={s.liaison} />
          {s.rule && <div className="rounded-2xl border border-amber-300/60 bg-amber-50 p-4 dark:bg-amber-400/10">💡 <b><T k="rule" />:</b> {s.rule}</div>}
        </div>
      )
    case 'tips':
      return (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {s.items.map((t) => (
            <div key={t.title} className="rounded-2xl border border-fr-line bg-surface p-4">
              <h3 className="font-display text-lg font-semibold text-fr-link">{t.title}</h3>
              {(prefs.uiLang !== 'np' || !t.np) && <p className="text-[15px]">{t.text}</p>}
              {t.np && prefs.uiLang !== 'en' && <p className={`font-np text-[15px] ${prefs.uiLang === 'both' ? 'mt-2 border-t border-fr-line pt-2 text-fr-mute' : ''}`}>{t.np}</p>}
            </div>
          ))}
        </div>
      )
    case 'dialogue':
      return <Dialogue lines={s.lines} />
    case 'plan':
      return <StudyPlan steps={s.steps} rules={s.rules} />
    case 'sort':
      return <SortGame groups={s.groups} items={s.items} onFinish={onQuizDone} />
    case 'explorer':
      return <NumberExplorer min={s.min} max={s.max} />
    case 'quiz':
      return <Quiz lessonId={lesson.id} questions={s.questions} onFinish={onQuizDone} />
    case 'summary':
      return (
        <ul className="space-y-2 rounded-2xl border border-fr-line bg-surface p-5">
          {s.points.map((p) => (
            <li key={p} className="flex gap-3 font-np">
              <span className="mt-1 text-green-600"><Icon name="check" className="size-4" /></span>
              {p}
            </li>
          ))}
        </ul>
      )
  }
}

export default function LessonPage() {
  const { id = '' } = useParams()
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const path = findPath(id)
  const lesson = path?.lesson
  const { progress, markDone, setLast, notes, resources } = useStore()
  const [panel, setPanel] = useState<PanelTab | null>(null)

  const count = lesson?.sections.length ?? 0
  // No ?s= in the address → show the lesson cover first.
  const cover = params.get('s') === null
  const tab = Math.min(Math.max(Number(params.get('s')) || 0, 0), Math.max(count - 1, 0))
  const setTab = (i: number) => {
    setParams({ s: String(i) }, { replace: !cover })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    if (lesson && !cover) setLast(lesson.id, tab)
  }, [lesson, tab, cover, setLast])

  // Lock page scroll behind the phone study sheet
  useEffect(() => {
    if (!panel || window.innerWidth >= 1024) return
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [panel])

  if (!path || !lesson) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="text-5xl">{path ? '🚧' : '🤔'}</div>
        {path && <h1 className="mt-3 font-display text-2xl font-semibold">{path.ref.fr}</h1>}
        <p className="mt-2"><T k={path ? 'notReady' : 'notFound'} stack /></p>
        <Link to="/course" className="mt-4 inline-block font-semibold text-fr-link underline"><T k="backToCourse" /></Link>
      </main>
    )
  }

  if (cover) {
    return (
      <main>
        <LessonCover lesson={lesson} path={path} onStart={setTab} />
      </main>
    )
  }

  const s = lesson.sections[tab]
  const done = new Set(progress.done[lesson.id] ?? [])
  const ratio = lessonRatio(lesson, progress)
  const { prev, next } = neighbours(lesson.id)
  const noteCount = notes.filter((n) => n.lessonId === lesson.id).length
  const lessonLinks = resources.filter((r) => r.lessonId === lesson.id)
  const sectionLinks = lessonLinks.filter((r) => r.section === tab)
  const isLast = tab === count - 1
  const memorised = (i: number) => (progress.memo[`${lesson.id}:${i}`] ?? []).length >= 3

  const finishSection = () => {
    markDone(lesson.id, tab)
    if (!isLast) setTab(tab + 1)
  }
  const togglePanel = (t: PanelTab) => setPanel((p) => (p === t ? null : t))

  return (
    <main>
      {/* Header */}
      <section className="border-b border-fr-line bg-surface px-4 pb-5 pt-4">
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-fr-mute">
            <Link to="/course" className="hover:text-fr-link"><T k="course" /></Link>
            <Icon name="chevron" className="size-3.5" />
            <Link to={`/course?level=${path.level.id}`} className="hover:text-fr-link">{path.level.code}</Link>
            <Icon name="chevron" className="size-3.5" />
            <span className="truncate"><Bi en={path.unit.en} np={path.unit.np} /></span>
            <Icon name="chevron" className="size-3.5" />
            <Link to={`/lesson/${lesson.id}`} className="font-semibold hover:text-fr-link">🏠 <T k="overview" /></Link>
          </nav>
          <div className="mt-2 flex flex-wrap items-start gap-4">
            <div className="min-w-0 flex-1">
              <div className="text-sm font-semibold text-fr-red"><T k="lesson" /> {path.number} · {lesson.level} · {lesson.minutes} <T k="minutes" /></div>
              <h1 className="font-display text-3xl font-bold leading-tight sm:text-4xl">{lesson.title}</h1>
              <p className="mt-0.5 text-fr-mute"><Bi en={lesson.titleEn} np={lesson.titleNp} stack /></p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => togglePanel('notes')}
                aria-pressed={panel === 'notes'}
                className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-3 font-semibold transition ${panel === 'notes' ? 'bg-fr-blue text-white' : 'bg-fr-soft hover:brightness-95'}`}
              >
                📝 <T k="notes" />
                {noteCount > 0 && <span className={`rounded-full px-2 text-xs ${panel === 'notes' ? 'bg-white/25' : 'bg-fr-red text-white'}`}>{noteCount}</span>}
              </button>
              <button
                onClick={() => togglePanel('links')}
                aria-pressed={panel === 'links'}
                className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-3 font-semibold transition ${panel === 'links' ? 'bg-fr-blue text-white' : 'bg-fr-soft hover:brightness-95'}`}
              >
                🔗 <T k="links" />
                {lessonLinks.length > 0 && <span className={`rounded-full px-2 text-xs ${panel === 'links' ? 'bg-white/25' : 'bg-fr-red text-white'}`}>{lessonLinks.length}</span>}
              </button>
              <Link to={`/practice?scope=lesson&id=${lesson.id}`} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-fr-red px-3 font-semibold text-white">
                🎯 <T k="practiseLesson" />
              </Link>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-fr-soft">
              <div className="h-full rounded-full bg-green-600 transition-all" style={{ width: `${ratio * 100}%` }} />
            </div>
            <span className="text-sm font-semibold text-fr-mute">{Math.round(ratio * 100)}%</span>
          </div>
          {/* Phone / tablet: numbered outline of the lesson (desktop shows it in the sidebar) */}
          <details className="mt-3 rounded-2xl border border-fr-line bg-fr-bg/50 px-4 py-2 lg:hidden">
            <summary className="cursor-pointer py-1 font-semibold">🧭 <T k="outline" /> · {tab + 1}/{count}</summary>
            <div className="pb-2 pt-2">
              <Stepper
                size="sm"
                steps={lesson.sections.map((sec, i) => ({
                  key: sec.title,
                  label: sec.title,
                  state: i === tab ? 'current' : done.has(i) ? 'done' : 'todo',
                  onClick: () => setTab(i),
                }))}
              />
            </div>
          </details>
          {tab === 0 && (
            <details className="mt-3 text-[15px]" open>
              <summary className="cursor-pointer font-semibold"><T k="goals" /></summary>
              <ul className="mt-1 list-disc pl-5 text-fr-mute">
                {lesson.goals.map((g) => <li key={g}>{g}</li>)}
              </ul>
            </details>
          )}
        </div>
      </section>

      {/* Section tabs, grouped Learn → Use → Test */}
      <nav className="sticky top-[calc(env(safe-area-inset-top)+3.5rem)] z-20 border-b border-fr-line bg-fr-bg/95 backdrop-blur">
        <div className="scrollbar-none mx-auto flex max-w-6xl items-stretch gap-1 overflow-x-auto px-4" role="tablist" aria-label="Sections">
          {lesson.sections.map((sec, i) => {
            const phase = PHASE[sec.kind]
            const newPhase = i === 0 || PHASE[lesson.sections[i - 1].kind].n !== phase.n
            return (
              <Fragment key={sec.title}>
                {newPhase && (
                  <span className={`flex shrink-0 items-center gap-1 pr-1 text-[11px] font-bold uppercase tracking-wider text-fr-mute ${i > 0 ? 'ml-2 border-l border-fr-line pl-3' : ''}`}>
                    <span className="grid size-4 place-items-center rounded-full bg-fr-mute/20 text-[10px]">{phase.n}</span>
                    <T k={phase.k} />
                  </span>
                )}
                <button
                  role="tab"
                  aria-selected={i === tab}
                  onClick={() => setTab(i)}
                  className={`flex min-h-12 shrink-0 items-center gap-1.5 border-b-[3px] px-3 text-sm font-semibold ${i === tab ? 'border-fr-red text-fr-link' : 'border-transparent text-fr-mute hover:text-ink'}`}
                >
                  {done.has(i) ? (
                    <span className="grid size-5 place-items-center rounded-full bg-green-600 text-white"><Icon name="check" className="size-3" /></span>
                  ) : (
                    <span aria-hidden="true">{SECTION_ICON[sec.kind]}</span>
                  )}
                  <span>{i + 1}. {sec.title}</span>
                  {memorised(i) && <span title="Memorised" aria-label="Memorised">🏅</span>}
                </button>
              </Fragment>
            )
          })}
        </div>
      </nav>

      <div className={`mx-auto max-w-6xl px-4 py-6 sm:py-8 ${panel ? 'lg:grid lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-6' : ''}`}>
        <div className="min-w-0">
          <div className="mb-5">
            <div className="text-xs font-semibold uppercase tracking-wide text-fr-mute">
              <T k={PHASE[s.kind].k} /> · <T k="section" /> {tab + 1} / {count}
            </div>
            <h2 className="font-display text-3xl font-semibold">{s.title}</h2>
            {s.intro && <p className="mt-1 font-np text-fr-mute">{s.intro}</p>}
          </div>

          {s.simple && <SimpleBox simple={s.simple} />}

          <SectionView key={`${lesson.id}-${tab}`} s={s} lesson={lesson} onQuizDone={() => markDone(lesson.id, tab)} />

          {(s.kind === 'cards' || s.kind === 'table' || s.kind === 'dialogue') && (
            <SectionMemorise key={`m-${lesson.id}-${tab}`} lessonId={lesson.id} section={tab} title={s.title} dialogue={s.kind === 'dialogue'} />
          )}

          {sectionLinks.length > 0 && (
            <section className="mt-8">
              <h3 className="mb-2 flex items-center gap-2 font-display text-lg font-semibold">🔗 <T k="sectionLinks" /></h3>
              <div className="grid gap-2 sm:grid-cols-2">
                {sectionLinks.map((r) => <ResourceCard key={r.id} r={r} />)}
              </div>
            </section>
          )}

          <div className="mt-8 flex items-center justify-between gap-2">
            <button disabled={tab === 0} onClick={() => setTab(tab - 1)} className="min-h-11 rounded-xl bg-fr-soft px-4 font-semibold disabled:opacity-40">
              ‹ <T k="previous" />
            </button>
            <button onClick={finishSection} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-fr-blue px-5 font-semibold text-white">
              <Icon name="check" className="size-4" /> <T k={isLast ? 'finishLesson' : 'doneNext'} />{!isLast && ' ›'}
            </button>
          </div>

          {isLast && ratio >= 1 && (
            <div className="mt-6 rounded-2xl border border-green-600/40 bg-green-50 p-5 text-center dark:bg-green-500/10">
              <div className="text-4xl">🎉</div>
              <p className="mt-1 font-display text-xl font-semibold"><T k="lessonFinished" stack /></p>
              <Link to={`/practice?scope=lesson&id=${lesson.id}&mode=mock`} className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-xl bg-fr-red px-4 font-semibold text-white">
                ⏱️ <T k="modeMock" />
              </Link>
            </div>
          )}

          {(prev || next) && (
            <div className="mt-8 grid gap-3 border-t border-fr-line pt-6 sm:grid-cols-2">
              {prev ? (
                <Link to={`/lesson/${prev.ref.id}`} className="rounded-2xl border border-fr-line bg-surface p-4 hover:border-fr-blue/50">
                  <div className="text-xs font-semibold text-fr-mute">‹ <T k="prevLesson" /></div>
                  <div className="font-semibold">{prev.ref.fr}</div>
                </Link>
              ) : <span />}
              {next && (
                <button onClick={() => navigate(`/lesson/${next.ref.id}`)} className="rounded-2xl border border-fr-line bg-surface p-4 text-right hover:border-fr-blue/50">
                  <div className="text-xs font-semibold text-fr-mute"><T k="nextLesson" /> ›</div>
                  <div className="font-semibold">{next.ref.fr}</div>
                </button>
              )}
            </div>
          )}
        </div>

        {panel && <NotesPanel lesson={lesson} section={tab} tab={panel} setTab={setPanel} onClose={() => setPanel(null)} />}
      </div>
    </main>
  )
}
