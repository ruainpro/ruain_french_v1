import type { LessonStatus } from '../lib/progress'
import Icon from './Icon'

/** Small round marker: ✓ done, half ring in progress, empty new, lock coming soon. */
export default function StatusDot({ status, ratio = 0, size = 'size-6' }: { status: LessonStatus; ratio?: number; size?: string }) {
  if (status === 'done')
    return (
      <span className={`grid ${size} shrink-0 place-items-center rounded-full bg-green-600 text-white`}>
        <Icon name="check" className="size-3.5" />
      </span>
    )
  if (status === 'soon')
    return (
      <span className={`grid ${size} shrink-0 place-items-center rounded-full bg-fr-soft text-fr-mute`}>
        <Icon name="lock" className="size-3" />
      </span>
    )
  const deg = Math.round(ratio * 360)
  return (
    <span
      className={`grid ${size} shrink-0 place-items-center rounded-full`}
      style={{ background: `conic-gradient(var(--color-fr-red) ${deg}deg, var(--color-fr-line) 0)` }}
    >
      <span className="size-[70%] rounded-full bg-surface" />
    </span>
  )
}
