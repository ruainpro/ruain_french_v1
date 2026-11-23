// Collapsible Level › Unit › Lesson tree for the sidebar.
import { useState } from 'react'
import { NavLink, useParams, useSearchParams } from 'react-router-dom'
import { course, findPath } from '../data/course'
import { getLesson } from '../data/lessons'
import { useStore } from '../lib/store'
import { lessonRatio, lessonStatus } from '../lib/progress'
import { Bi } from '../lib/i18n'
import Icon from './Icon'
import StatusDot from './StatusDot'
import Stepper from './Stepper'

export default function CourseTree({ onNavigate }: { onNavigate?: () => void }) {
  const { id } = useParams()
  const [params] = useSearchParams()
  const currentSection = Number(params.get('s')) || 0
  const { progress } = useStore()
  const current = id ? findPath(id) : progress.last ? findPath(progress.last.lessonId) : undefined
  // Explicit user choices; otherwise the current lesson's level and unit are open.
  const [choice, setChoice] = useState<Record<string, boolean>>({})
  const defaults = current ? [current.level.id, current.unit.id] : [course[0].id, course[0].units[0].id]
  const isOpen = (k: string) => choice[k] ?? defaults.includes(k)
  const toggle = (k: string) => setChoice((o) => ({ ...o, [k]: !isOpen(k) }))

  return (
    <nav aria-label="Course" className="space-y-1 text-sm">
      {course.map((level) => {
        const ready = level.units.flatMap((u) => u.lessons).filter((l) => getLesson(l.id)).length
        return (
          <div key={level.id}>
            <button onClick={() => toggle(level.id)} aria-expanded={isOpen(level.id)} className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left hover:bg-fr-soft">
              <Icon name="chevron" className={`size-4 shrink-0 text-fr-mute transition-transform ${isOpen(level.id) ? 'rotate-90' : ''}`} />
              <span className="rounded-md bg-fr-blue px-1.5 py-0.5 font-display text-xs font-bold text-white">{level.code}</span>
              <Bi en={level.en} np={level.np} className="min-w-0 flex-1 truncate font-semibold" />
              {ready > 0 && <span className="text-xs text-fr-mute">{ready}</span>}
            </button>
            {isOpen(level.id) && (
              <div className="ml-4 border-l border-fr-line pl-2">
                {level.units.map((unit, ui) => (
                  <div key={unit.id}>
                    <button onClick={() => toggle(unit.id)} aria-expanded={isOpen(unit.id)} className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left hover:bg-fr-soft">
                      <Icon name="chevron" className={`size-3.5 shrink-0 text-fr-mute transition-transform ${isOpen(unit.id) ? 'rotate-90' : ''}`} />
                      <span className="min-w-0 flex-1">
                        <span className="text-xs font-semibold uppercase tracking-wide text-fr-mute">Unit {ui + 1}</span>
                        <Bi en={unit.en} np={unit.np} stack className="block truncate font-medium" />
                      </span>
                    </button>
                    {isOpen(unit.id) && (
                      <ul className="mb-1 ml-3 space-y-0.5">
                        {unit.lessons.map((ref) => {
                          const lesson = getLesson(ref.id)
                          const status = lessonStatus(lesson, progress)
                          const inner = (
                            <>
                              <StatusDot status={status} ratio={lessonRatio(lesson, progress)} size="size-5" />
                              <span className="min-w-0 flex-1">
                                <span className="block truncate">{ref.fr}</span>
                              </span>
                            </>
                          )
                          return (
                            <li key={ref.id}>
                              {lesson ? (
                                <NavLink
                                  to={`/lesson/${ref.id}`}
                                  onClick={onNavigate}
                                  className={({ isActive }) =>
                                    `flex items-center gap-2 rounded-lg px-2 py-1.5 ${isActive ? 'bg-fr-blue font-semibold text-white [&_span.bg-surface]:bg-fr-blue' : 'hover:bg-fr-soft'}`
                                  }
                                >
                                  {inner}
                                </NavLink>
                              ) : (
                                <span className="flex items-center gap-2 px-2 py-1.5 text-fr-mute/80" title="Coming soon">{inner}</span>
                              )}
                              {lesson && ref.id === id && (
                                <div className="mb-2 ml-2 mt-2">
                                  <Stepper
                                    size="sm"
                                    steps={lesson.sections.map((s, i) => ({
                                      key: s.title,
                                      label: s.title,
                                      state: i === currentSection ? 'current' : (progress.done[lesson.id] ?? []).includes(i) ? 'done' : 'todo',
                                      to: `/lesson/${lesson.id}?s=${i}`,
                                      onClick: onNavigate,
                                    }))}
                                  />
                                </div>
                              )}
                            </li>
                          )
                        })}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )
      })}
    </nav>
  )
}
