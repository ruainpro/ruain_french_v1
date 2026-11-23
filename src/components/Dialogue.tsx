// Dialogue: one straight column (easy to read top to bottom). Your lines are tinted blue, not shifted sideways.
import type { DialogueLine } from '../types'
import { speakAll } from '../lib/speech'
import { useStore } from '../lib/store'
import { T } from '../lib/i18n'
import Icon from './Icon'
import SpeakButton from './SpeakButton'

export default function Dialogue({ lines }: { lines: DialogueLine[] }) {
  const { prefs } = useStore()
  return (
    <div className="max-w-2xl">
      <button
        onClick={() => speakAll(lines.map((l) => l.fr), prefs.slow)}
        className="mb-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-fr-red px-4 font-semibold text-white"
      >
        <Icon name="play" className="size-4" /> <T k="playAll" />
      </button>
      <ol className="divide-y divide-fr-line overflow-hidden rounded-2xl border border-fr-line bg-surface">
        {lines.map((l, i) => (
          <li key={i} className={`flex items-start gap-3 p-4 ${l.me ? 'bg-fr-soft/50' : ''}`}>
            <span
              className={`grid size-9 shrink-0 place-items-center rounded-full text-sm font-bold ${l.me ? 'bg-fr-blue text-white' : 'bg-fr-soft text-fr-mute'}`}
              aria-hidden="true"
            >
              {l.who.slice(0, 1)}
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-semibold uppercase tracking-wide text-fr-mute">{l.who}</div>
              <div className="font-display text-lg font-semibold leading-snug">{l.fr}</div>
              {prefs.showEn && <div className="mt-0.5 text-sm text-fr-mute">{l.en}</div>}
              {prefs.showNp && <div className="font-np text-sm text-fr-mute">{l.np}</div>}
            </div>
            <SpeakButton text={l.fr} />
          </li>
        ))}
      </ol>
    </div>
  )
}
