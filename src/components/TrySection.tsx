// "Try it Yourself »" bar under a lesson section: flashcards first, then quiz and spelling / sentence building
// on exactly the words of this section. Finishing a step is remembered (memorise progress).
import { useMemo, useState } from 'react'
import { useStore } from '../lib/store'
import { T, type Key } from '../lib/i18n'
import { buildPool, type Mode } from '../lib/practice'
import PracticeSession, { PracticeOverlay } from './PracticeSession'
import Icon from './Icon'

export default function TrySection({ lessonId, section, title, dialogue = false }: { lessonId: string; section: number; title: string; dialogue?: boolean }) {
  const { progress, markMemo, savePractice } = useStore()
  const pool = useMemo(() => buildPool({ kind: 'section', id: lessonId, section }, [], {}), [lessonId, section])
  const [mode, setMode] = useState<Mode | null>(null)
  const done = new Set(progress.memo[`${lessonId}:${section}`] ?? [])
  if (pool.items.length < 2) return null

  const steps: { id: string; mode: Mode; k: Key; icon: string }[] = [
    { id: 'flash', mode: 'flash', k: 'stepFlash', icon: '🃏' },
    { id: 'quiz', mode: dialogue ? 'listen' : 'quiz', k: 'stepQuiz', icon: dialogue ? '🎧' : '🎯' },
    { id: 'spell', mode: dialogue ? 'build' : 'spell', k: dialogue ? 'stepBuild' : 'stepSpell', icon: dialogue ? '🧱' : '⌨️' },
  ]
  const active = steps.find((s) => s.mode === mode)

  return (
    <div className="my-4 flex flex-wrap items-center gap-2 print:hidden">
      <button onClick={() => setMode('flash')} className="btn btn-primary"><T k="tryIt" /></button>
      {steps.slice(1).map((s) => (
        <button key={s.id} onClick={() => setMode(s.mode)} className="btn btn-secondary text-sm">
          {s.icon} <T k={s.k} />
        </button>
      ))}
      <span className="ml-1 flex items-center gap-1 text-xs text-fr-mute" title="Memorise progress">
        {steps.map((s) => (
          <span key={s.id} className={`grid size-5 place-items-center rounded-full ${done.has(s.id) ? 'bg-green-600 text-white' : 'bg-fr-line'}`}>
            {done.has(s.id) && <Icon name="check" className="size-3" />}
          </span>
        ))}
      </span>
      {mode && active && (
        <PracticeOverlay>
          <PracticeSession
            pool={pool}
            mode={mode}
            count={mode === 'flash' ? 0 : Math.min(Math.max(pool.items.length, 5), 10)}
            title={<>{title} · <T k={active.k} /></>}
            onExit={() => setMode(null)}
            onComplete={(pct) => {
              savePractice(`section:${lessonId}:${section}|${mode}`, pct)
              if (mode === 'flash' || pct >= 70) markMemo(lessonId, section, active.id)
            }}
          />
        </PracticeOverlay>
      )}
    </div>
  )
}
