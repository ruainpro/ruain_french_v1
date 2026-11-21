import { Link } from 'react-router-dom'
import { lessons } from '../data/lessons'
import { useSettings } from '../lib/settings'

export default function Home() {
  const { best } = useSettings()
  return (
    <main>
      <section className="bg-fr-blue px-4 py-10 text-white sm:py-14">
        <div className="mx-auto max-w-5xl">
          <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl">Apprenons le français</h1>
          <p className="mt-2 text-lg opacity-90">A1 → NCLC 7 · with audio, English and <span className="font-np">नेपाली</span></p>
        </div>
      </section>
      <div className="mx-auto grid max-w-5xl gap-4 px-4 py-8 sm:grid-cols-2 lg:grid-cols-3">
        {lessons.map((l) => {
          const quiz = l.sections.find((s) => s.kind === 'quiz')
          const total = quiz && quiz.kind === 'quiz' ? quiz.questions.length : 0
          return (
            <Link
              key={l.id}
              to={`/lesson/${l.id}`}
              className="rounded-2xl border border-fr-line bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="text-sm font-semibold text-fr-red">Leçon {l.number} · {l.level} · {l.minutes} min</div>
              <div className="mt-1 font-display text-2xl font-semibold">{l.title}</div>
              <div className="text-fr-mute">{l.titleEn} · <span className="font-np">{l.titleNp}</span></div>
              {best[l.id] !== undefined && (
                <div className="mt-3 text-sm font-semibold text-green-700">Best quiz score: {best[l.id]}/{total}</div>
              )}
            </Link>
          )
        })}
      </div>
    </main>
  )
}
