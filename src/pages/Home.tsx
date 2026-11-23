// Dashboard: continue learning, stats, words to review, recent notes, learning path.
import { Link } from 'react-router-dom'
import { allLessons, course, findPath } from '../data/course'
import { getLesson } from '../data/lessons'
import { dueWords, streak, useStore } from '../lib/store'
import { lessonRatio, lessonStatus } from '../lib/progress'
import { Bi, T, useT } from '../lib/i18n'
import Icon from '../components/Icon'
import { animalList } from '../data/vocab/animals'

export default function Home() {
  const { progress, words, notes } = useStore()
  const t = useT()
  const last = progress.last ? findPath(progress.last.lessonId) : undefined
  const first = allLessons.find((p) => p.lesson)
  const resume = last?.lesson ? last : first
  const done = allLessons.filter((p) => lessonStatus(p.lesson, progress) === 'done').length
  const ready = allLessons.filter((p) => p.lesson).length
  const due = dueWords(words).length
  const recent = [...notes].sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 3)
  const days = streak(progress.days)

  const stats = [
    { icon: '🔥', value: days, k: 'dayStreak' as const },
    { icon: '✅', value: `${done}/${ready}`, k: 'lessonsDone' as const },
    { icon: '⭐', value: words.length, k: 'wordsSaved' as const },
    { icon: '📝', value: notes.length, k: 'notesWritten' as const },
  ]

  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 py-6 sm:py-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-fr-blue px-6 py-8 text-white sm:px-10 sm:py-10">
        <div className="absolute -right-16 -top-16 size-56 rounded-full bg-white/10" aria-hidden="true" />
        <div className="absolute -bottom-20 right-20 size-40 rounded-full bg-fr-red/40" aria-hidden="true" />
        <div className="relative">
          <h1 className="font-display text-3xl font-bold leading-tight sm:text-4xl"><T k="welcome" stack /></h1>
          <p className="mt-3 max-w-xl opacity-90"><T k="welcomeSub" stack /></p>
          {resume && (
            <Link
              to={`/lesson/${resume.ref.id}${last?.lesson && progress.last ? `?s=${progress.last.section}` : ''}`}
              className="mt-6 inline-flex min-h-12 items-center gap-3 rounded-2xl bg-white px-5 py-2 font-semibold text-fr-deep shadow-lg transition hover:-translate-y-0.5"
            >
              <Icon name="play" className="size-4 text-fr-red" />
              <span className="text-left">
                <span className="block text-xs font-semibold uppercase tracking-wide text-fr-red"><T k={last?.lesson ? 'continueLesson' : 'startHere'} /></span>
                <span className="block">{resume.level.code} · {resume.number}. {resume.ref.fr}</span>
              </span>
            </Link>
          )}
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.k} className="rounded-2xl border border-fr-line bg-surface p-4">
            <div className="text-2xl" aria-hidden="true">{s.icon}</div>
            <div className="mt-1 font-display text-3xl font-bold">{s.value}</div>
            <div className="text-sm text-fr-mute"><T k={s.k} stack /></div>
          </div>
        ))}
      </section>

      <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
        {/* Path */}
        <section>
          <div className="mb-3 flex items-end justify-between">
            <h2 className="font-display text-2xl font-semibold"><T k="yourPath" /></h2>
            <Link to="/course" className="text-sm font-semibold text-fr-link hover:underline"><T k="allLessons" /> ›</Link>
          </div>
          <ol className="space-y-3">
            {course.map((level) => {
              const ls = level.units.flatMap((u) => u.lessons)
              const avail = ls.map((l) => getLesson(l.id)).filter((x) => x !== undefined)
              const ratio = avail.length ? avail.reduce((a, l) => a + lessonRatio(l, progress), 0) / ls.length : 0
              return (
                <li key={level.id}>
                  <Link to={`/course?level=${level.id}`} className="flex items-center gap-4 rounded-2xl border border-fr-line bg-surface p-4 transition hover:border-fr-blue/50 hover:shadow-md">
                    <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-fr-blue font-display text-xl font-bold text-white">{level.code}</span>
                    <span className="min-w-0 flex-1">
                      <Bi en={level.en} np={level.np} className="block font-semibold" />
                      <span className="text-sm text-fr-mute">{level.nclc} · {level.units.length} units · {ls.length} lessons</span>
                      <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-fr-soft">
                        <span className="block h-full rounded-full bg-fr-red" style={{ width: `${Math.round(ratio * 100)}%` }} />
                      </span>
                    </span>
                    <Icon name="chevron" className="size-5 text-fr-mute" />
                  </Link>
                </li>
              )
            })}
          </ol>
        </section>

        <div className="space-y-6">
          {/* Word lists */}
          <Link to="/lists/animaux" className="flex items-center gap-4 rounded-2xl border border-fr-line bg-surface p-5 transition hover:border-fr-blue/50 hover:shadow-md">
            <span className="grid size-12 place-items-center rounded-xl bg-fr-soft text-2xl">🐾</span>
            <span className="min-w-0 flex-1">
              <T k="wordLists" className="block font-display text-lg font-semibold" />
              <span className="text-sm text-fr-mute">Les animaux · {animalList.words.length} <T k="words" /></span>
            </span>
            <Icon name="chevron" className="size-5 text-fr-mute" />
          </Link>

          {/* Practice & mistakes */}
          <section className="rounded-2xl bg-gradient-to-br from-fr-red to-fr-blue p-5 text-white">
            <div className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-xl bg-white/20 text-2xl">🎯</span>
              <div>
                <div className="font-display text-3xl font-bold">{Object.keys(progress.mistakes).length}</div>
                <div className="text-sm opacity-90"><T k="mistakesToFix" /></div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Link to={Object.keys(progress.mistakes).length ? '/practice?scope=mistakes&mode=quiz' : '/practice'} className="flex min-h-11 items-center justify-center rounded-xl bg-white text-center text-sm font-semibold text-fr-deep">
                <T k={Object.keys(progress.mistakes).length ? 'fixMistakes' : 'practice'} />
              </Link>
              <Link to="/practice?scope=all&mode=mock" className="flex min-h-11 items-center justify-center rounded-xl bg-white/20 text-center text-sm font-semibold">
                ⏱️ <T k="modeMock" />
              </Link>
            </div>
          </section>

          {/* Review */}
          <section className="rounded-2xl border border-fr-line bg-surface p-5">
            <div className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-xl bg-amber-100 text-2xl dark:bg-amber-400/15">⭐</span>
              <div>
                <div className="font-display text-3xl font-bold">{due}</div>
                <div className="text-sm text-fr-mute"><T k="reviewDue" /></div>
              </div>
            </div>
            <Link
              to="/words"
              className={`mt-4 flex min-h-11 items-center justify-center rounded-xl font-semibold ${due ? 'bg-fr-red text-white' : 'bg-fr-soft text-fr-mute'}`}
            >
              <T k="reviewNow" />
            </Link>
          </section>

          {/* Recent notes */}
          <section className="rounded-2xl border border-fr-line bg-surface p-5">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold"><T k="recentNotes" /></h2>
              <Link to="/notes" className="text-sm font-semibold text-fr-link hover:underline"><T k="notebook" /> ›</Link>
            </div>
            {recent.length === 0 ? (
              <p className="text-sm text-fr-mute"><T k="noNotes" stack /></p>
            ) : (
              <ul className="space-y-2">
                {recent.map((n) => (
                  <li key={n.id}>
                    <Link to={`/notes?id=${n.id}`} className="block rounded-xl bg-fr-soft/50 px-3 py-2 hover:bg-fr-soft">
                      <div className="truncate font-semibold">{n.title || t('untitled')}</div>
                      <div className="truncate text-xs text-fr-mute">{n.lessonId ? findPath(n.lessonId)?.ref.fr : '—'} · {new Date(n.updatedAt).toLocaleDateString()}</div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* How to */}
          <section className="rounded-2xl border border-fr-line bg-surface p-5">
            <h2 className="mb-3 font-display text-lg font-semibold"><T k="howToUse" /></h2>
            <ul className="space-y-3 text-sm">
              {(['how1', 'how2', 'how3', 'how4'] as const).map((k, i) => (
                <li key={k} className="flex gap-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-fr-soft text-xs font-bold text-fr-link">{i + 1}</span>
                  <T k={k} stack />
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </main>
  )
}
