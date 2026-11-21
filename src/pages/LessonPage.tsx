import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getLesson } from '../data/lessons'
import type { Section } from '../types'
import NumberCards from '../components/NumberCards'
import WordTable from '../components/WordTable'
import Dialogue from '../components/Dialogue'
import Quiz from '../components/Quiz'

function SectionView({ s, lessonId }: { s: Section; lessonId: string }) {
  switch (s.kind) {
    case 'cards':
      return <NumberCards items={s.items} />
    case 'table':
      return (
        <div className="space-y-4">
          {s.formula && (
            <p className="rounded-xl border-l-4 border-fr-red bg-fr-soft px-5 py-4 font-display text-xl">
              {s.formula.map((f) => <span key={f} className="block">{f}</span>)}
            </p>
          )}
          <WordTable items={s.items} />
          {s.rule && <div className="rounded-2xl border border-fr-line bg-white p-4"><b>Rule:</b> {s.rule}</div>}
        </div>
      )
    case 'tips':
      return (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {s.items.map((t) => (
            <div key={t.title} className="rounded-2xl border border-fr-line bg-white p-4">
              <h3 className="font-display text-lg font-semibold text-fr-blue">{t.title}</h3>
              <p className="font-np text-[15px]">{t.text}</p>
            </div>
          ))}
        </div>
      )
    case 'dialogue':
      return <Dialogue lines={s.lines} />
    case 'quiz':
      return <Quiz lessonId={lessonId} questions={s.questions} />
    case 'summary':
      return (
        <ul className="list-disc space-y-2 rounded-2xl border border-fr-line bg-white p-5 pl-9">
          {s.points.map((p) => <li key={p} className="font-np">{p}</li>)}
        </ul>
      )
  }
}

export default function LessonPage() {
  const { id = '' } = useParams()
  const lesson = getLesson(id)
  const [tab, setTab] = useState(0)

  if (!lesson) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-16 text-center">
        <p>Lesson not found.</p>
        <Link to="/" className="font-semibold text-fr-blue underline">Back to all lessons</Link>
      </main>
    )
  }
  const s = lesson.sections[tab]

  return (
    <main>
      <section className="bg-fr-blue px-4 py-8 text-white">
        <div className="mx-auto max-w-5xl">
          <Link to="/" className="text-sm opacity-80 hover:opacity-100">‹ All lessons</Link>
          <h1 className="mt-1 font-display text-4xl font-bold leading-tight sm:text-5xl">{lesson.title}</h1>
          <p className="mt-1 text-lg opacity-90">{lesson.titleEn} · <span className="font-np">{lesson.titleNp}</span></p>
          <div className="mt-3 flex flex-wrap gap-2 text-sm">
            <span className="rounded-full bg-white/15 px-3 py-1">Leçon {lesson.number}</span>
            <span className="rounded-full bg-white/15 px-3 py-1">Level {lesson.level}</span>
            <span className="rounded-full bg-white/15 px-3 py-1">{lesson.minutes} minutes</span>
          </div>
          <ul className="mt-3 list-disc pl-5 text-[15px] opacity-95">
            {lesson.goals.map((g) => <li key={g}>{g}</li>)}
          </ul>
        </div>
      </section>

      <nav className="sticky top-[calc(env(safe-area-inset-top)+68px)] z-[5] border-b border-fr-line bg-fr-bg/95 backdrop-blur sm:top-[calc(env(safe-area-inset-top)+68px)]">
        <div className="mx-auto flex max-w-5xl gap-1 overflow-x-auto px-4" role="tablist">
          {lesson.sections.map((sec, i) => (
            <button
              key={sec.title}
              role="tab"
              aria-selected={i === tab}
              onClick={() => setTab(i)}
              className={`min-h-12 shrink-0 border-b-[3px] px-3 font-semibold ${i === tab ? 'border-fr-red text-fr-blue' : 'border-transparent text-fr-mute'}`}
            >
              {i + 1}. {sec.title}
            </button>
          ))}
        </div>
      </nav>

      <div className="mx-auto max-w-5xl px-4 py-8">
        <h2 className="mb-1 font-display text-3xl font-semibold">{s.title}</h2>
        {'intro' in s && s.intro && <p className="mb-5 font-np text-fr-mute">{s.intro}</p>}
        <SectionView s={s} lessonId={lesson.id} />
        <div className="mt-8 flex justify-between gap-2">
          <button disabled={tab === 0} onClick={() => setTab(tab - 1)} className="min-h-11 rounded-xl bg-fr-soft px-4 font-semibold disabled:opacity-40">‹ Previous</button>
          <button disabled={tab === lesson.sections.length - 1} onClick={() => setTab(tab + 1)} className="min-h-11 rounded-xl bg-fr-blue px-4 font-semibold text-white disabled:opacity-40">Next ›</button>
        </div>
      </div>
    </main>
  )
}
