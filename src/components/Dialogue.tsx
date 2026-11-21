import type { DialogueLine } from '../types'
import { speakAll } from '../lib/speech'
import { useStore } from '../lib/store'
import { T } from '../lib/i18n'
import Icon from './Icon'
import SpeakButton from './SpeakButton'

export default function Dialogue({ lines }: { lines: DialogueLine[] }) {
  const { prefs } = useStore()
  return (
    <div className="max-w-2xl space-y-3">
      <button
        onClick={() => speakAll(lines.map((l) => l.fr), prefs.slow)}
        className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-fr-red px-4 font-semibold text-white"
      >
        <Icon name="play" className="size-4" /> <T k="playAll" />
      </button>
      {lines.map((l, i) => (
        <div
          key={i}
          className={`flex gap-3 rounded-2xl border bg-surface p-4 ${l.me ? 'ml-6 border-fr-blue/60 sm:ml-16' : 'mr-6 border-fr-line sm:mr-16'}`}
        >
          <SpeakButton text={l.fr} />
          <div className="min-w-0">
            <div className="text-sm font-semibold text-fr-mute">{l.who}</div>
            <div className="font-display text-xl font-semibold">{l.fr}</div>
            {prefs.showEn && <div className="text-sm text-fr-mute">{l.en}</div>}
            {prefs.showNp && <div className="font-np text-sm text-fr-mute">{l.np}</div>}
          </div>
        </div>
      ))}
    </div>
  )
}
