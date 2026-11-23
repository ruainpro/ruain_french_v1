// Study plan: a straight, numbered timeline (one column, no zigzag) + golden rules.
import { Link } from 'react-router-dom'
import type { PlanStep } from '../types'
import { useStore } from '../lib/store'
import { T } from '../lib/i18n'

export default function StudyPlan({ steps, rules }: { steps: PlanStep[]; rules?: { en: string; np: string }[] }) {
  const { prefs } = useStore()
  const showEn = prefs.uiLang !== 'np'
  const showNp = prefs.uiLang !== 'en'
  return (
    <div className="grid max-w-4xl gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
      <ol className="relative space-y-3">
        {steps.map((s, i) => (
          <li key={i} className="relative flex gap-4">
            {i < steps.length - 1 && <span className="absolute bottom-[-0.75rem] left-[23px] top-12 w-0.5 bg-fr-line" aria-hidden="true" />}
            <span className="relative z-[1] grid size-12 shrink-0 place-items-center rounded-2xl bg-fr-soft text-2xl" aria-hidden="true">{s.icon}</span>
            <div className="min-w-0 flex-1 rounded-2xl border border-fr-line bg-surface p-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-fr-mute">
                <span className="rounded-full bg-fr-blue px-2 py-0.5 text-white">{s.when}</span>
                {s.minutes && <span>⏱ {s.minutes} min</span>}
              </div>
              <h3 className="mt-1.5 font-display text-lg font-semibold">{s.title}</h3>
              {showEn && <p className="text-[15px]">{s.en}</p>}
              {showNp && <p className={`font-np text-[15px] ${showEn ? 'mt-1 text-fr-mute' : ''}`}>{s.np}</p>}
              {s.to && (
                <Link to={s.to} className="mt-2 inline-flex min-h-9 items-center rounded-lg bg-fr-soft px-3 text-sm font-semibold text-fr-link hover:brightness-95">
                  <T k="openActivity" /> ›
                </Link>
              )}
            </div>
          </li>
        ))}
      </ol>
      {rules && (
        <aside className="h-fit rounded-2xl border border-amber-300/60 bg-amber-50 p-5 lg:sticky lg:top-32 dark:bg-amber-400/10">
          <h3 className="font-display text-lg font-semibold">⭐ Golden rules</h3>
          <ol className="mt-2 space-y-3">
            {rules.map((r, i) => (
              <li key={i} className="flex gap-3 text-[15px]">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-amber-400 text-xs font-bold text-slate-900">{i + 1}</span>
                <span>
                  {showEn && r.en}
                  {showNp && <span className={`block font-np ${showEn ? 'text-sm text-fr-mute' : ''}`}>{r.np}</span>}
                </span>
              </li>
            ))}
          </ol>
        </aside>
      )}
    </div>
  )
}
