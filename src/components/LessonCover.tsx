// Lesson cover (first screen of every lesson): Learn | Practice tabs, picture card with
// study time / level / activity type, Start button, share link, and the numbered outline on the right.
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { Lesson } from '../types'
import type { LessonPath } from '../data/course'
import { useStore } from '../lib/store'
import { Bi, T, type Key } from '../lib/i18n'
import { MODES } from '../lib/practice'
import Stepper from './Stepper'
import Icon from './Icon'
import { vocabLists } from '../data/vocab'

const ACTIVITY: Record<NonNullable<Lesson['activity']>, Key> = {
  vocabulary: 'actVocabulary',
  numbers: 'actNumbers',
  grammar: 'actGrammar',
  conversation: 'actConversation',
}

/** Split an emoji string into single emoji (handles multi-part emoji). */
const emojis = (s: string) => Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(s), (x) => x.segment)

export default function LessonCover({ lesson, path, onStart }: { lesson: Lesson; path: LessonPath; onStart: (section: number) => void }) {
  const { progress } = useStore()
  const [tab, setTab] = useState<'learn' | 'practice'>('learn')
  const [copied, setCopied] = useState(false)
  const done = new Set(progress.done[lesson.id] ?? [])
  const firstTodo = lesson.sections.findIndex((_, i) => !done.has(i))
  const resume = progress.last?.lessonId === lesson.id ? progress.last.section : firstTodo > 0 ? firstTodo : 0
  const started = done.size > 0 || progress.last?.lessonId === lesson.id
  const pics = emojis(lesson.cover ?? '📘')
  const activity = lesson.activity ?? 'vocabulary'
  const listForLesson = vocabLists.find((l) => l.lessons.includes(lesson.id))
  const mockBest = progress.practice[`lesson:${lesson.id}|mock`]

  const share = async () => {
    const url = new URL(`${import.meta.env.BASE_URL}lesson/${lesson.id}`, window.location.origin).href
    try {
      if (navigator.share) await navigator.share({ title: `${lesson.title} · ${lesson.titleEn}`, url })
      else {
        await navigator.clipboard.writeText(url)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }
    } catch {
      /* user closed the share sheet */
    }
  }

  const stat = (icon: ReactNode, label: Key, value: ReactNode) => (
    <div className="flex flex-col items-center gap-1 text-center">
      <span className="grid size-10 place-items-center text-fr-mute">{icon}</span>
      <span className="text-xs text-fr-mute"><T k={label} /></span>
      <span className="font-semibold">{value}</span>
    </div>
  )

  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-6 sm:py-8 lg:grid-cols-[minmax(0,1fr)_16rem]">
      <div className="min-w-0">
        {/* Learn | Practice */}
        <div role="tablist" className="mb-4 grid grid-cols-2 gap-1 rounded-xl bg-fr-soft p-1">
          {(['learn', 'practice'] as const).map((x) => (
            <button
              key={x}
              role="tab"
              aria-selected={tab === x}
              onClick={() => setTab(x)}
              className={`min-h-11 rounded-lg font-semibold transition ${tab === x ? 'border border-fr-blue bg-surface text-ink shadow-sm' : 'text-fr-mute hover:text-ink'}`}
            >
              <T k={x === 'learn' ? 'phaseLearn' : 'practice'} />
            </button>
          ))}
        </div>

        {tab === 'learn' ? (
          <section className="relative overflow-hidden rounded-2xl border border-fr-line bg-surface">
            {/* faded picture background */}
            <div className="pointer-events-none absolute inset-0 grid select-none grid-cols-4 place-items-center gap-2 p-4 text-6xl opacity-[0.12] sm:text-7xl dark:opacity-[0.15]" aria-hidden="true">
              {Array.from({ length: 12 }, (_, i) => <span key={i} className={i % 2 ? 'rotate-6' : '-rotate-6'}>{pics[i % pics.length]}</span>)}
            </div>
            <div className="relative px-5 py-8 text-center sm:px-10 sm:py-10">
              <div className="text-sm font-semibold text-fr-red">
                {path.level.code} · <Bi en={path.unit.en} np={path.unit.np} /> · <T k="lesson" /> {path.number}
              </div>
              <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{lesson.title}</h1>
              <p className="mt-1 text-fr-mute"><Bi en={lesson.titleEn} np={lesson.titleNp} stack /></p>
              <ul className="mx-auto mt-4 max-w-xl space-y-1 text-[15px]">
                {lesson.goals.map((g) => {
                  const [fr, en] = g.split(/:\s(.+)/)
                  return (
                    <li key={g}>
                      {fr}
                      {en && <span className="block text-sm text-fr-mute">{en}</span>}
                    </li>
                  )
                })}
              </ul>
              <div className="mx-auto mt-6 grid max-w-lg grid-cols-3 gap-4">
                {stat(<Icon name="clock" className="size-7" />, 'studyTime', <>{lesson.minutes} <T k="minutes" /></>)}
                {stat(
                  <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 16a8 8 0 1 1 16 0M12 16l4-5" /></svg>,
                  'level',
                  lesson.level,
                )}
                {stat(<span className="font-serif text-2xl font-bold leading-none">ᴬB<sub className="text-sm">C</sub></span>, 'activityType', <T k={ACTIVITY[activity]} />)}
              </div>
              <div className="mt-7 flex flex-wrap justify-center gap-2">
                <button onClick={() => onStart(started ? resume : 0)} className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-fr-blue px-8 font-semibold text-white shadow-lg shadow-fr-blue/25 transition hover:-translate-y-0.5">
                  <Icon name="play" className="size-4" /> {started ? <><T k="continueAt" /> · {resume + 1}</> : <T k="start" />}
                </button>
                {started && (
                  <button onClick={() => onStart(0)} className="min-h-12 rounded-xl bg-fr-soft px-4 font-semibold">↺ <T k="startOver" /></button>
                )}
                {listForLesson && (
                  <Link to={`/lists/${listForLesson.id}`} className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-fr-soft px-4 font-semibold">
                    📚 <T k="fullWordList" />
                  </Link>
                )}
                <button onClick={share} className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-fr-soft px-4 font-semibold" aria-live="polite">
                  <Icon name="link" className="size-4" /> <T k={copied ? 'linkCopied' : 'shareLink'} />
                </button>
              </div>
            </div>
          </section>
        ) : (
          <section className="space-y-4 rounded-2xl border border-fr-line bg-surface p-5 sm:p-6">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {MODES.map((m) => (
                <Link
                  key={m.id}
                  to={`/practice?scope=lesson&id=${lesson.id}&mode=${m.id}`}
                  className="flex flex-col items-start rounded-2xl border-2 border-fr-line p-3 transition hover:border-fr-blue/50"
                >
                  <span className="text-3xl" aria-hidden="true">{m.icon}</span>
                  <T k={m.k} className="mt-1 font-semibold" />
                  <T k={m.help} className="text-xs text-fr-mute" />
                  {progress.practice[`lesson:${lesson.id}|${m.id}`] !== undefined && (
                    <span className="mt-1 rounded-full bg-green-600 px-1.5 text-[11px] font-bold text-white">🏆 {progress.practice[`lesson:${lesson.id}|${m.id}`]}%</span>
                  )}
                </Link>
              ))}
            </div>
            <div>
              <h2 className="mb-2 font-display text-lg font-semibold">🧠 <T k="memorise" /></h2>
              <ul className="divide-y divide-fr-line rounded-xl border border-fr-line">
                {lesson.sections.map((s, i) =>
                  s.kind === 'cards' || s.kind === 'table' || s.kind === 'dialogue' ? (
                    <li key={i}>
                      <button onClick={() => onStart(i)} className="flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-fr-soft/50">
                        <span className="min-w-0 flex-1 truncate">{i + 1}. {s.title}</span>
                        <span className="flex gap-1" aria-label={`${(progress.memo[`${lesson.id}:${i}`] ?? []).length}/3`}>
                          {[0, 1, 2].map((k) => (
                            <span key={k} className={`size-2.5 rounded-full ${k < (progress.memo[`${lesson.id}:${i}`] ?? []).length ? 'bg-green-600' : 'bg-fr-line'}`} />
                          ))}
                        </span>
                      </button>
                    </li>
                  ) : null,
                )}
              </ul>
            </div>
          </section>
        )}
      </div>

      {/* Numbered outline */}
      <aside className="lg:pt-16">
        <h2 className="mb-2 text-xs font-bold uppercase tracking-wide text-fr-mute lg:hidden"><T k="outline" /></h2>
        <Stepper
          steps={[
            ...lesson.sections.map((s, i) => ({
              key: s.title,
              label: s.title,
              state: (done.has(i) ? 'done' : 'todo') as 'done' | 'todo',
              onClick: () => onStart(i),
            })),
            {
              key: 'mock',
              label: <><T k="modeMock" />{mockBest !== undefined && <span className="ml-1 text-xs text-green-700 dark:text-green-400">🏆 {mockBest}%</span>}</>,
              state: 'todo' as const,
              badge: '🏁',
              to: `/practice?scope=lesson&id=${lesson.id}&mode=mock`,
            },
          ]}
        />
      </aside>
    </div>
  )
}
