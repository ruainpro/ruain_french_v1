import { LT } from './Doc'
import { useMemo, useState } from 'react'
import type { QuizQuestion } from '../types'
import { useStore } from '../lib/store'
import { T } from '../lib/i18n'
import SpeakButton from './SpeakButton'
import { Fr } from './Sound'
import { isFrench } from '../lib/french'

const shuffle = <T,>(a: T[]) => a.map((x) => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map((x) => x[1])

export default function Quiz({ lessonId, questions, onFinish, onAnswer }: { lessonId: string; questions: QuizQuestion[]; onFinish?: (score: number, total: number) => void; onAnswer?: (question: string, ok: boolean) => void }) {
  const { progress, saveScore, recordSkill } = useStore()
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
    const ratio = score / qs.length
    const msg = ratio >= 0.8 ? 'quizGreat' : ratio >= 0.5 ? 'quizGood' : 'quizLow'
    return (
      <div className="max-w-2xl rounded-2xl border border-fr-line bg-surface p-8 text-center">
        <div className="font-display text-7xl font-bold text-fr-link">{score}/{qs.length}</div>
        <p className="mt-2 text-lg"><T k={msg} stack /></p>
        <p className="mt-1 text-sm text-fr-mute"><T k="bestScore" />: {Math.max(progress.best[lessonId] ?? 0, score)}/{qs.length}</p>
        <button onClick={restart} className="mt-4 min-h-11 rounded-xl bg-fr-blue px-5 font-semibold text-white"><T k="tryAgain" /></button>
      </div>
    )
  }

  const q = qs[qi]
  const choose = (o: string) => {
    if (picked) return
    setPicked(o)
    recordSkill(q.listen ? 'listening' : 'reading', o === q.answer)
    onAnswer?.(q.question, o === q.answer)
    if (o === q.answer) setScore((s) => s + 1)
  }
  const next = () => {
    setPicked(null)
    setQi((n) => n + 1)
    if (qi + 1 >= qs.length) {
      saveScore(lessonId, score)
      onFinish?.(score, qs.length)
    }
  }

  return (
    <div className="max-w-2xl rounded-2xl border border-fr-line bg-surface p-5">
      <div className="mb-2 flex justify-between text-sm text-fr-mute">
        <span><T k="question" /> {qi + 1} / {qs.length}</span>
        <span><T k="score" />: {score}</span>
      </div>
      <div className="mb-5 h-2 overflow-hidden rounded-full bg-fr-soft">
        <div className="h-full bg-fr-blue transition-all" style={{ width: `${(qi / qs.length) * 100}%` }} />
      </div>
      <div className="mb-4 font-display text-2xl font-semibold"><LT en={q.question} np={q.questionNp} /></div>
      {q.listen && <div className="mb-4"><SpeakButton text={q.listen} label /></div>}
      <div className="grid gap-2.5 sm:grid-cols-2">
        {q.options.map((o) => {
          const state = !picked
            ? 'border-fr-line hover:border-fr-blue/50'
            : o === q.answer
              ? 'border-green-600 bg-green-50 dark:bg-green-500/15'
              : o === picked
                ? 'border-fr-red bg-red-50 dark:bg-red-500/15'
                : 'border-fr-line opacity-60'
          return (
            <button key={o} onClick={() => choose(o)} className={`min-h-14 rounded-xl border-2 bg-surface px-3 text-lg font-semibold ${state}`}>
              <LT en={o} />
            </button>
          )
        })}
      </div>
      {picked && (
        <div className="mt-4 flex flex-wrap items-center gap-3" aria-live="polite">
          <span>{picked === q.answer ? <>✅ <T k="correct" /></> : <>❌ <T k="theAnswerIs" />: <b><LT en={q.answer} inline /></b></>}</span>
          {q.options.filter(isFrench).length * 2 > q.options.length && isFrench(q.answer) && <Fr fr={q.answer} />}
          <button onClick={next} className="min-h-11 rounded-xl bg-fr-blue px-4 font-semibold text-white"><T k="next" /> ›</button>
          {q.why && <div className="w-full rounded-xl bg-fr-soft/70 p-3 text-[15px]">💡 <LT en={q.why} np={q.whyNp} /></div>}
        </div>
      )}
    </div>
  )
}
