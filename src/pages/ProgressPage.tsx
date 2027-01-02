// Home: one clear answer to "what do I do now?"
// Goal → Continue → Today's plan → Exam skills → Roadmap → Shortcuts.
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { allLessons, course, findPath } from '../data/course'
import { getLesson } from '../data/lessons'
import { dueWords, streak, useStore } from '../lib/store'
import { lessonRatio, lessonStatus } from '../lib/progress'
import { Bi, T, type Key } from '../lib/i18n'
import { Bilingual, FrenchTag } from '../components/PageHeader'
import { animalList } from '../data/vocab/animals'
import Icon from '../components/Icon'

function PlanRow({ icon, title, sub, minutes, to, done = false }: { icon: string; title: Key; sub: ReactNode; minutes: number; to: string; done?: boolean }) {
  return (
    <li>
      <Link to={to} className="flex items-center gap-4 p-4 transition hover:bg-fr-soft/50">
        <span className={`grid size-11 shrink-0 place-items-center rounded-xl text-xl ${done ? 'bg-green-600 text-white' : 'bg-fr-soft'}`} aria-hidden="true">
          {done ? <Icon name="check" className="size-5" /> : icon}
        </span>
        <span className="min-w-0 flex-1">
          <T k={title} className="block font-semibold" />
          <span className="block truncate text-sm text-fr-mute">{sub}</span>
        </span>
        <span className="hidden shrink-0 rounded-full bg-fr-soft px-2.5 py-1 text-xs font-semibold text-fr-mute sm:inline">{minutes} min</span>
        <Icon name="chevron" className="size-5 shrink-0 text-fr-mute" />
      </Link>
    </li>
  )
}

function SkillBar({ k, icon, ok, total }: { k: Key; icon: string; ok: number; total: number }) {
  const pct = total ? Math.round((ok / total) * 100) : 0
  return (
    <li>
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold">{icon} <T k={k} /></span>
        <span className="text-fr-mute">{total ? <>{pct}% · {total} <T k="questionsDone" /></> : <T k="noDataYet" />}</span>
      </div>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-fr-soft">
        <div className={`h-full rounded-full ${pct >= 80 ? 'bg-green-600' : pct >= 50 ? 'bg-fr-blue' : 'bg-amber-500'}`} style={{ width: `${pct}%` }} />
      </div>
    </li>
  )
}

export default function ProgressPage() {
  const { progress, words, notes } = useStore()
  const last = progress.last ? findPath(progress.last.lessonId) : undefined
  const resume = last?.lesson ? last : allLessons.find((p) => p.lesson)
  const resumeUrl = resume ? `/lesson/${resume.ref.id}${last?.lesson && progress.last ? `#s-${progress.last.section}` : ''}` : '/learn'
  const ready = allLessons.filter((p) => p.lesson)
  const doneCount = ready.filter((p) => lessonStatus(p.lesson, progress) === 'done').length
  const due = dueWords(words).length
  const mistakes = Object.keys(progress.mistakes ?? {}).length
  const days = streak(progress.days)
  const sk = progress.skills ?? {}
  const writing = { ok: (sk.writing?.ok ?? 0) + (sk.grammar?.ok ?? 0), total: (sk.writing?.total ?? 0) + (sk.grammar?.total ?? 0) }

  const stats: { icon: string; value: ReactNode; k: Key }[] = [
    { icon: '🔥', value: days, k: 'dayStreak' },
    { icon: '✅', value: `${doneCount}/${ready.length}`, k: 'lessonsDone' },
    { icon: '⭐', value: words.length, k: 'wordsSaved' },
    { icon: '📝', value: notes.length, k: 'notesWritten' },
  ]

  return (
    <main className="page space-y-6">
      {/* Greeting + goal */}
      <header>
        <h1 className="font-display text-3xl font-bold sm:text-4xl"><Bi en="My progress" np="मेरो प्रगति" /></h1>
        <p className="mt-1 max-w-2xl text-fr-mute"><Bi stack en="Your next steps, exam skills and progress through the course. Everything is saved on this device." np="तपाईंका अर्को काम, परीक्षाका सीप र कोर्सको प्रगति। सबै यही डिभाइसमा सेभ हुन्छ।" /></p>
      </header>
      <Link to="/exam" className="flex items-center gap-4 rounded-2xl border border-fr-blue/20 bg-fr-blue/5 p-4 transition hover:border-fr-blue/40">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-fr-blue font-display text-white" aria-hidden="true">
          <span className="text-center leading-none"><span className="block text-[9px] opacity-80">NCLC</span><span className="text-xl font-bold">7</span></span>
        </span>
        <span className="min-w-0 flex-1">
          <span className="eyebrow"><T k="goalLabel" /></span>
          <T k="goalText" stack className="block text-[15px] font-medium" />
        </span>
        <span className="hidden shrink-0 text-sm font-semibold text-fr-link sm:inline"><T k="learnMore" /> ›</span>
      </Link>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="space-y-6">
          {/* Continue */}
          {resume && (
            <section className="card overflow-hidden">
              <div className="flex flex-wrap items-start gap-4 p-5 sm:p-6">
                <div className="min-w-[14rem] flex-1">
                  <div className="eyebrow">
                    <T k={last?.lesson ? 'continueLesson' : 'startCourse'} /> · {resume.level.code} · <T k="lesson" /> {resume.number}
                  </div>
                  <h2 className="mt-1 font-display text-2xl font-bold"><Bilingual en={resume.ref.en} np={resume.ref.np} /></h2>
                  <FrenchTag text={resume.ref.fr} className="mt-2" />
                </div>
                <Link to={resumeUrl} className="btn btn-primary w-full px-6 sm:w-auto">
                  <Icon name="play" className="size-4" /> <T k={last?.lesson ? 'continueAt' : 'start'} />
                </Link>
              </div>
              <div className="h-1.5 bg-fr-soft">
                <div className="h-full bg-green-600" style={{ width: `${lessonRatio(resume.lesson, progress) * 100}%` }} />
              </div>
            </section>
          )}

          {/* Today's plan */}
          <section>
            <div className="mb-2">
              <h2 className="font-display text-xl font-semibold"><T k="todayPlan" /></h2>
              <p className="text-sm text-fr-mute"><T k="todayPlanSub" /></p>
            </div>
            <ol className="card divide-y divide-fr-line overflow-hidden">
              <PlanRow icon="📘" title="todayLesson" sub={resume ? <Bi en={resume.ref.en} np={resume.ref.np} /> : '—'} minutes={10} to={resumeUrl} />
              <PlanRow icon="⭐" title="todayReview" sub={due ? <>{due} <T k="reviewDue" /></> : <T k="nothingDue" />} minutes={5} to="/vocabulary/today" done={words.length > 0 && due === 0} />
              {mistakes > 0 ? (
                <PlanRow icon="❗" title="todayMistakes" sub={<>{mistakes} <T k="mistakesToFix" /></>} minutes={5} to="/practice?scope=mistakes&mode=quiz" />
              ) : (
                <PlanRow icon="🎧" title="todayListen" sub={<T k="todayListenSub" />} minutes={5} to="/practice?scope=all&mode=listen" />
              )}
            </ol>
          </section>

          {/* Roadmap */}
          <section>
            <div className="mb-2 flex items-end justify-between">
              <h2 className="font-display text-xl font-semibold"><T k="yourPath" /></h2>
              <Link to="/learn" className="text-sm font-semibold text-fr-link hover:underline"><T k="allLessons" /> ›</Link>
            </div>
            <ol className="card divide-y divide-fr-line overflow-hidden">
              {course.map((level) => {
                const ls = level.units.flatMap((u) => u.lessons)
                const ratio = ls.reduce((a, r) => a + lessonRatio(getLesson(r.id), progress), 0) / ls.length
                return (
                  <li key={level.id}>
                    <Link to="/learn/syllabus" className="flex items-center gap-4 p-4 transition hover:bg-fr-soft/50">
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-fr-soft font-display font-bold text-fr-link">{level.code}</span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-baseline gap-x-2">
                          <Bi en={level.en} np={level.np} className="font-semibold" />
                          <span className="text-xs font-semibold text-fr-mute">{level.nclc}</span>
                        </span>
                        <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-fr-soft">
                          <span className="block h-full rounded-full bg-green-600" style={{ width: `${Math.round(ratio * 100)}%` }} />
                        </span>
                      </span>
                      <Icon name="chevron" className="size-5 text-fr-mute" />
                    </Link>
                  </li>
                )
              })}
            </ol>
          </section>
        </div>

        <aside className="space-y-6">
          {/* Exam skills */}
          <section className="card p-5">
            <h2 className="font-display text-lg font-semibold"><T k="examSkills" /></h2>
            <p className="text-xs text-fr-mute"><T k="examSkillsHelp" /></p>
            <ul className="mt-4 space-y-4">
              <SkillBar k="skillListening" icon="🎧" ok={sk.listening?.ok ?? 0} total={sk.listening?.total ?? 0} />
              <SkillBar k="skillReading" icon="📖" ok={sk.reading?.ok ?? 0} total={sk.reading?.total ?? 0} />
              <SkillBar k="skillWriting" icon="✍️" ok={writing.ok} total={writing.total} />
              {sk.speaking?.total ? (
                <SkillBar k="skillSpeaking" icon="🗣️" ok={sk.speaking.ok} total={sk.speaking.total} />
              ) : (
                <li className="text-sm">
                  <span className="font-semibold">🗣️ <T k="skillSpeaking" /></span>
                  <p className="mt-0.5 text-xs text-fr-mute"><T k="speakingHint" /></p>
                  <Link to="/practice?scope=all&mode=speak" className="mt-1 inline-block text-xs font-semibold text-fr-link hover:underline">🎤 <T k="modeSpeak" /> ›</Link>
                </li>
              )}
            </ul>
            <Link to="/practice/exam" className="btn btn-secondary mt-4 w-full">🏁 <Bi en="TEF / TCF exam simulator" np="TEF / TCF परीक्षा सिमुलेटर" /></Link>
          </section>

          {/* Stats */}
          <section className="grid grid-cols-2 gap-3">
            {stats.map((s) => (
              <div key={s.k} className="card p-3">
                <div className="flex items-center gap-2">
                  <span aria-hidden="true">{s.icon}</span>
                  <span className="font-display text-xl font-bold">{s.value}</span>
                </div>
                <div className="text-xs text-fr-mute"><T k={s.k} /></div>
              </div>
            ))}
          </section>

          {/* Shortcuts */}
          <section className="card divide-y divide-fr-line overflow-hidden">
            <Link to="/vocabulary/animaux" className="flex items-center gap-3 p-4 hover:bg-fr-soft/50">
              <span className="text-2xl" aria-hidden="true">🐾</span>
              <span className="min-w-0 flex-1"><T k="wordLists" className="block font-semibold" /><span className="text-xs text-fr-mute">{animalList.en} · {animalList.words.length} <T k="words" /></span></span>
              <Icon name="chevron" className="size-4 text-fr-mute" />
            </Link>
            <Link to="/learn/syllabus" className="flex items-center gap-3 p-4 hover:bg-fr-soft/50">
              <span className="text-2xl" aria-hidden="true">🗺️</span>
              <span className="min-w-0 flex-1"><T k="syllabus" className="block font-semibold" /><span className="text-xs text-fr-mute">A1 → B2 · NCLC 7</span></span>
              <Icon name="chevron" className="size-4 text-fr-mute" />
            </Link>
            <Link to="/exam" className="flex items-center gap-3 p-4 hover:bg-fr-soft/50">
              <span className="text-2xl" aria-hidden="true">🍁</span>
              <span className="min-w-0 flex-1"><T k="examGuide" className="block font-semibold" /><span className="text-xs text-fr-mute">TEF · TCF · NCLC · CRS</span></span>
              <Icon name="chevron" className="size-4 text-fr-mute" />
            </Link>
          </section>
        </aside>
      </div>
    </main>
  )
}
