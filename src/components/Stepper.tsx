// Vertical numbered outline: ① → ② → ③ joined by a line. Used for lesson sections and unit lessons.
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon'

export type StepState = 'current' | 'done' | 'todo' | 'locked'

export interface Step {
  key: string
  label: ReactNode
  sub?: ReactNode
  state: StepState
  /** Text in the circle (defaults to the step number) */
  badge?: ReactNode
  to?: string
  onClick?: () => void
}

export default function Stepper({ steps, size = 'md' }: { steps: Step[]; size?: 'sm' | 'md' }) {
  const circle = size === 'sm' ? 'size-6 text-[11px]' : 'size-8 text-sm'
  const line = size === 'sm' ? 'left-[11px]' : 'left-[15px]'
  return (
    <ol className="relative">
      {steps.map((s, i) => {
        const last = i === steps.length - 1
        const dot =
          s.state === 'done' ? (
            <span className={`grid ${circle} shrink-0 place-items-center rounded-full bg-green-600 text-white`}><Icon name="check" className="size-3.5" /></span>
          ) : s.state === 'locked' ? (
            <span className={`grid ${circle} shrink-0 place-items-center rounded-full bg-fr-soft text-fr-mute`}><Icon name="lock" className="size-3" /></span>
          ) : (
            <span
              className={`grid ${circle} shrink-0 place-items-center rounded-full font-bold ${s.state === 'current' ? 'bg-fr-deep text-white ring-4 ring-fr-blue/20 dark:bg-fr-blue' : 'bg-fr-soft text-fr-mute'}`}
            >
              {s.badge ?? i + 1}
            </span>
          )
        const body = (
          <>
            {dot}
            <span className="min-w-0 flex-1 pt-0.5">
              <span className={`block leading-snug ${s.state === 'current' ? 'font-semibold text-ink' : s.state === 'locked' ? 'text-fr-mute/70' : 'text-fr-mute'}`}>{s.label}</span>
              {s.sub && <span className="block text-xs text-fr-mute">{s.sub}</span>}
            </span>
          </>
        )
        const cls = `relative z-[1] flex w-full items-start gap-3 rounded-lg py-1.5 pr-2 text-left ${s.state !== 'locked' && (s.to || s.onClick) ? 'hover:bg-fr-soft/60' : ''}`
        return (
          <li key={s.key} className="relative pb-1.5">
            {!last && <span className={`absolute ${line} top-7 bottom-0 w-0.5 bg-fr-line`} aria-hidden="true" />}
            {s.to && s.state !== 'locked' ? (
              <Link to={s.to} onClick={s.onClick} aria-current={s.state === 'current' ? 'step' : undefined} className={cls}>{body}</Link>
            ) : s.onClick && s.state !== 'locked' ? (
              <button onClick={s.onClick} aria-current={s.state === 'current' ? 'step' : undefined} className={cls}>{body}</button>
            ) : (
              <div className={cls}>{body}</div>
            )}
          </li>
        )
      })}
    </ol>
  )
}
