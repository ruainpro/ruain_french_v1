// Course map: level tabs (A1, A2, B1, B2) → units → lessons.
import { Link, useSearchParams } from 'react-router-dom'
import { course, findPath } from '../data/course'
import { getLesson } from '../data/lessons'
import { useStore } from '../lib/store'
import { lessonRatio, lessonStatus } from '../lib/progress'
import { Bi, T } from '../lib/i18n'
import Icon from '../components/Icon'
import StatusDot from '../components/StatusDot'

export default function CoursePage() {
  const [params, setParams] = useSearchParams()
  const { progress } = useStore()
  const level = course.find((l) => l.id === params.get('level')) ?? course[0]

  return (
    <main className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <h1 className="font-display text-3xl font-bold sm:text-4xl"><T k="course" /></h1>

      {/* Level tabs */}
      <div role="tablist" aria-label="Levels" className="scrollbar-none -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-1">
        {course.map((l) => {
          const active = l.id === level.id
          return (
            <button
              key={l.id}
              role="tab"
              aria-selected={active}
              onClick={() => setParams({ level: l.id }, { replace: true })}
              className={`flex min-h-14 shrink-0 items-center gap-3 rounded-2xl border px-4 text-left transition ${active ? 'border-fr-blue bg-fr-blue text-white shadow-lg shadow-fr-blue/20' : 'border-fr-line bg-surface hover:border-fr-blue/50'}`}
            >
              <span className="font-display text-2xl font-bold">{l.code}</span>
              <span className="text-sm leading-tight">
                <Bi en={l.en} np={l.np} stack />
                <span className={`block text-xs ${active ? 'opacity-80' : 'text-fr-mute'}`}>{l.nclc}</span>
              </span>
            </button>
          )
        })}
      </div>

      {/* Level actions */}
      {level.units.some((u) => u.lessons.some((l) => getLesson(l.id))) && (
        <div className="mt-4 flex flex-wrap gap-2">
          <Link to={`/practice?scope=level&id=${level.id}&mode=mock`} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-fr-deep px-4 font-semibold text-white">
            ⏱️ <T k="levelTest" /> · {level.code}
          </Link>
          <Link to={`/practice?scope=level&id=${level.id}&mode=flash`} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-fr-soft px-4 font-semibold">
            🃏 <T k="modeFlash" />
          </Link>
          <Link to={`/notes?tab=library`} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-fr-soft px-4 font-semibold">
            🔗 <T k="library" />
          </Link>
        </div>
      )}

      {/* Units */}
      <div role="tabpanel" className="mt-6 space-y-6">
        {level.units.map((unit, ui) => {
          const ready = unit.lessons.filter((l) => getLesson(l.id)).length
          return (
            <section key={unit.id} className="overflow-hidden rounded-3xl border border-fr-line bg-surface">
              <header className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-fr-line bg-fr-soft/40 px-5 py-4">
                <span className="grid size-11 place-items-center rounded-xl bg-fr-red font-display text-lg font-bold text-white">{ui + 1}</span>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold uppercase tracking-wide text-fr-mute"><T k="unit" /> {ui + 1} · {unit.fr}</div>
                  <h2 className="font-display text-xl font-semibold"><Bi en={unit.en} np={unit.np} /></h2>
                </div>
                <span className="text-sm text-fr-mute">{ready}/{unit.lessons.length} <T k="lessonsReady" /></span>
                {ready > 0 && (
                  <Link to={`/practice?scope=unit&id=${unit.id}&mode=mock`} className="inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-fr-red px-3 text-sm font-semibold text-white">
                    ⏱️ <T k="unitTest" />
                  </Link>
                )}
              </header>
              <ul className="py-2">
                {unit.lessons.map((ref, li) => {
                  const n = findPath(ref.id)?.number
                  const lesson = getLesson(ref.id)
                  const status = lessonStatus(lesson, progress)
                  const ratio = lessonRatio(lesson, progress)
                  const body = (
                    <>
                      <span className="relative z-[1]">
                        {status === 'new' ? (
                          <span className="grid size-8 place-items-center rounded-full bg-fr-soft text-sm font-bold text-fr-mute ring-4 ring-surface">{li + 1}</span>
                        ) : status === 'progress' ? (
                          <span className="grid size-8 place-items-center rounded-full bg-fr-deep text-sm font-bold text-white ring-4 ring-fr-blue/20 dark:bg-fr-blue">{li + 1}</span>
                        ) : (
                          <span className="block rounded-full ring-4 ring-surface"><StatusDot status={status} ratio={ratio} size="size-8" /></span>
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-semibold text-fr-mute"><T k="lesson" /> {n}{lesson && <> · {lesson.minutes} <T k="minutes" /></>}</div>
                        <div className="font-display text-lg font-semibold">{ref.fr}</div>
                        <div className="text-sm text-fr-mute">
                          <Bi en={ref.en} np={ref.np} stack />
                        </div>
                      </div>
                      {lesson ? (
                        <span className="flex items-center gap-2 text-sm font-semibold">
                          {status === 'done' && <span className="hidden text-green-700 sm:inline dark:text-green-400"><T k="completed" /></span>}
                          {status === 'progress' && <span className="hidden text-fr-red sm:inline">{Math.round(ratio * 100)}%</span>}
                          {progress.best[ref.id] !== undefined && <span className="rounded-full bg-fr-soft px-2 py-0.5 text-xs">🏆 {progress.best[ref.id]}</span>}
                          <Icon name="chevron" className="size-5 text-fr-mute" />
                        </span>
                      ) : (
                        <span className="rounded-full bg-fr-soft px-3 py-1 text-xs font-semibold text-fr-mute"><T k="comingSoon" /></span>
                      )}
                    </>
                  )
                  return (
                    <li key={ref.id} className="relative">
                      {/* connector line between the numbered circles */}
                      <span className="absolute bottom-0 left-[35px] top-0 w-0.5 bg-fr-line" aria-hidden="true" style={li === 0 ? { top: '50%' } : undefined} />
                      {lesson ? (
                        <Link to={`/lesson/${ref.id}`} className="relative flex items-center gap-4 px-5 py-3 transition hover:bg-fr-soft/50">{body}</Link>
                      ) : (
                        <div className="relative flex items-center gap-4 px-5 py-3 opacity-60">{body}</div>
                      )}
                    </li>
                  )
                })}
                <li className="relative">
                  <span className="absolute left-[35px] top-0 h-1/2 w-0.5 bg-fr-line" aria-hidden="true" />
                  {ready > 0 ? (
                    <Link to={`/practice?scope=unit&id=${unit.id}&mode=mock`} className="relative flex items-center gap-4 px-5 py-3 transition hover:bg-fr-soft/50">
                      <span className="relative z-[1] grid size-8 place-items-center rounded-full bg-fr-red text-base ring-4 ring-surface">🏁</span>
                      <span className="min-w-0 flex-1">
                        <T k="finalTest" className="block font-display text-lg font-semibold" />
                        <T k="finalTestHelp" className="block text-sm text-fr-mute" />
                      </span>
                      {progress.practice[`unit:${unit.id}|mock`] !== undefined && <span className="rounded-full bg-fr-soft px-2 py-0.5 text-xs font-semibold">🏆 {progress.practice[`unit:${unit.id}|mock`]}%</span>}
                      <Icon name="chevron" className="size-5 text-fr-mute" />
                    </Link>
                  ) : (
                    <div className="relative flex items-center gap-4 px-5 py-3 opacity-50">
                      <span className="relative z-[1] grid size-8 place-items-center rounded-full bg-fr-soft text-base ring-4 ring-surface">🏁</span>
                      <T k="finalTest" className="font-display text-lg font-semibold" />
                    </div>
                  )}
                </li>
              </ul>
            </section>
          )
        })}
      </div>
    </main>
  )
}
