import { useMemo, useState } from 'react'
import type { QuizQuestion } from '../types'
import { useSettings } from '../lib/settings'
import SpeakButton from './SpeakButton'

const shuffle = <T,>(a: T[]) => a.map((x) => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map((x) => x[1])

export default function Quiz({ lessonId, questions }: { lessonId: string; questions: QuizQuestion[] }) {
  const { best, saveScore } = useSettings()
  const [round, setRound] = useState(0)
  const [qi, setQi] = useState(0)
  const [score, setScore] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)

  // New random order of questions and options each round
  const qs = useMemo(
    () => (round >= 0 ? shuffle(questions).map((q) => ({ ...q, options: shuffle(q.options) })) : []),
    [questions, round],
  )

  const restart = () => {
    setRound((r) => r + 1)
    setQi(0)
    setScore(0)
    setPicked(null)
  }

  if (qi >= qs.length) {
    const msg = score >= 8 ? 'Très bien ! Excellent work.' : score >= 5 ? 'Bien ! Review the tables and try again.' : 'Courage ! Listen to the lesson again, then retry.'
    return (
      <div className="rounded-2xl border border-fr-line bg-white p-8 text-center">
        <div className="font-display text-7xl font-bold text-fr-blue">{score}/{qs.length}</div>
        <p className="mt-2">{msg}</p>
        <p className="text-sm text-fr-mute">Best score: {Math.max(best[lessonId] ?? 0, score)}/{qs.length}</p>
        <button onClick={restart} className="mt-4 min-h-11 rounded-xl bg-fr-red px-5 font-semibold text-white">Recommencer</button>
      </div>
    )
  }

  const q = qs[qi]
  const choose = (o: string) => {
    if (picked) return
    setPicked(o)
    if (o === q.answer) setScore((s) => s + 1)
  }
  const next = () => {
    const finalScore = score
    setPicked(null)
    setQi((n) => n + 1)
    if (qi + 1 >= qs.length) saveScore(lessonId, finalScore)
  }

  return (
    <div className="max-w-2xl rounded-2xl border border-fr-line bg-white p-5">
      <div className="mb-2 flex justify-between text-sm text-fr-mute">
        <span>Question {qi + 1} / {qs.length}</span>
        <span>Score: {score}</span>
      </div>
      <div className="mb-5 h-2 overflow-hidden rounded-full bg-fr-soft">
        <div className="h-full bg-fr-red transition-all" style={{ width: `${(qi / qs.length) * 100}%` }} />
      </div>
      <div className="mb-4 font-display text-2xl font-semibold">{q.question}</div>
      {q.listen && <div className="mb-4"><SpeakButton text={q.listen} label /></div>}
      <div className="grid gap-2.5 sm:grid-cols-2">
        {q.options.map((o) => {
          const state = !picked ? 'border-fr-line' : o === q.answer ? 'border-green-600 bg-green-50' : o === picked ? 'border-fr-red bg-red-50' : 'border-fr-line opacity-60'
          return (
            <button key={o} onClick={() => choose(o)} className={`min-h-14 rounded-xl border-2 bg-white px-3 text-lg font-semibold ${state}`}>
              {o}
            </button>
          )
        })}
      </div>
      {picked && (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span>{picked === q.answer ? '✅ Correct !' : <>❌ The answer is <b>{q.answer}</b>.</>}</span>
          <button onClick={next} className="min-h-11 rounded-xl bg-fr-soft px-4 font-semibold">Suivant ›</button>
        </div>
      )}
    </div>
  )
}
