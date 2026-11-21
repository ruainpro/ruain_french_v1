// "Memorise this section": a guided 3-step routine at the end of each learning section.
//   1. Flashcards (see, hear, say)  2. Quick quiz (recognise)  3. Spell it / Build sentences (produce)
// Recognising and then producing from memory is what makes words stick.
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../lib/store'
import { T, type Key } from '../lib/i18n'
import { buildPool, type Mode } from '../lib/practice'
import PracticeSession, { PracticeOverlay } from './PracticeSession'
import Icon from './Icon'

interface Step {
  id: string
  mode: Mode
  icon: string
  k: Key
  help: Key
  count: number
}

export default function SectionMemorise({ lessonId, section, title, dialogue }: { lessonId: string; section: number; title: string; dialogue: boolean }) {
  const { progress, markMemo, savePractice } = useStore()
  const pool = useMemo(() => buildPool({ kind: 'section', id: lessonId, section }, [], {}), [lessonId, section])
  const [active, setActive] = useState<Step | null>(null)
  const done = new Set(progress.memo[`${lessonId}:${section}`] ?? [])

  const steps: Step[] = [
    { id: 'flash', mode: 'flash', icon: '🃏', k: 'stepFlash', help: 'stepFlashHelp', count: 0 },
    { id: 'quiz', mode: dialogue ? 'listen' : 'quiz', icon: dialogue ? '🎧' : '🎯', k: 'stepQuiz', help: 'stepQuizHelp', count: Math.min(Math.max(pool.items.length, 5), 10) },
    dialogue
      ? { id: 'spell', mode: 'build', icon: '🧱', k: 'stepBuild', help: 'stepBuildHelp', count: pool.items.length }
      : { id: 'spell', mode: 'spell', icon: '⌨️', k: 'stepSpell', help: 'stepSpellHelp', count: Math.min(pool.items.length, 8) },
  ]
  const allDone = steps.every((s) => done.has(s.id))

  if (pool.items.length < 2) return null

  return (
    <section className={`mt-8 rounded-3xl border-2 p-5 sm:p-6 ${allDone ? 'border-green-600/50 bg-green-50/60 dark:bg-green-500/5' : 'border-fr-blue/20 bg-surface'}`}>
      <div className="flex flex-wrap items-start gap-3">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-fr-blue text-2xl" aria-hidden="true">{allDone ? '🏅' : '🧠'}</span>
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-xl font-semibold">{allDone ? <T k="memorised" /> : <T k="memorise" />}</h3>
          <p className="text-sm text-fr-mute"><T k="memoriseHelp" stack /></p>
        </div>
        <Link to={`/practice?scope=section&id=${lessonId}&section=${section}`} className="text-sm font-semibold text-fr-link hover:underline">
          <T k="practice" /> ›
        </Link>
      </div>
      <ol className="mt-4 grid gap-3 sm:grid-cols-3">
        {steps.map((s, i) => {
          const ok = done.has(s.id)
          return (
            <li key={s.id}>
              <button
                onClick={() => setActive(s)}
                className={`flex h-full w-full items-center gap-3 rounded-2xl border-2 p-3 text-left transition hover:-translate-y-0.5 ${ok ? 'border-green-600 bg-surface' : 'border-fr-line bg-fr-bg hover:border-fr-blue/50'}`}
              >
                <span className={`grid size-10 shrink-0 place-items-center rounded-full text-lg ${ok ? 'bg-green-600 text-white' : 'bg-fr-soft'}`}>
                  {ok ? <Icon name="check" className="size-5" /> : s.icon}
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold text-fr-mute">{i + 1}</span>
                  <T k={s.k} className="block font-semibold" />
                  <T k={s.help} stack className="block text-xs text-fr-mute" />
                </span>
              </button>
            </li>
          )
        })}
      </ol>

      {active && (
        <PracticeOverlay>
          <PracticeSession
            pool={pool}
            mode={active.mode}
            count={active.count}
            title={<>{title} · <T k={active.k} /></>}
            onExit={() => setActive(null)}
            onComplete={(pct) => {
              savePractice(`section:${lessonId}:${section}|${active.mode}`, pct)
              if (active.mode === 'flash' || pct >= 70) markMemo(lessonId, section, active.id)
            }}
          />
        </PracticeOverlay>
      )}
    </section>
  )
}
