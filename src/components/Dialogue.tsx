import type { DialogueLine } from '../types'
import { speakAll } from '../lib/speech'
import { useSettings } from '../lib/settings'
import SpeakButton from './SpeakButton'

export default function Dialogue({ lines }: { lines: DialogueLine[] }) {
  const { slow } = useSettings()
  return (
    <div className="max-w-2xl space-y-3">
      <button
        onClick={() => speakAll(lines.map((l) => l.fr), slow)}
        className="min-h-11 rounded-xl bg-fr-red px-4 font-semibold text-white"
      >
        ▶ Play the whole dialogue
      </button>
      {lines.map((l, i) => (
        <div
          key={i}
          className={`flex gap-3 rounded-2xl border bg-white p-4 ${l.me ? 'ml-6 border-fr-blue sm:ml-16' : 'border-fr-line'}`}
        >
          <SpeakButton text={l.fr} />
          <div className="min-w-0">
            <div className="text-sm font-semibold text-fr-mute">{l.who}</div>
            <div className="font-display text-xl font-semibold">{l.fr}</div>
            <div className="text-sm text-fr-mute">{l.en}</div>
            <div className="font-np text-sm text-fr-mute">{l.np}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
