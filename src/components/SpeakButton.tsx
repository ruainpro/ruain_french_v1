import { speak } from '../lib/speech'
import { useSettings } from '../lib/settings'

export default function SpeakButton({ text, label = false }: { text: string; label?: boolean }) {
  const { slow } = useSettings()
  if (label) {
    return (
      <button
        onClick={() => speak(text, slow)}
        className="min-h-11 rounded-xl bg-fr-red px-4 font-semibold text-white active:scale-95"
      >
        ▶ Écouter
      </button>
    )
  }
  return (
    <button
      onClick={() => speak(text, slow)}
      aria-label={`Listen: ${text}`}
      className="grid size-11 shrink-0 place-items-center rounded-full bg-fr-soft active:scale-95"
    >
      <svg viewBox="0 0 24 24" className="size-5 fill-fr-red" aria-hidden="true">
        <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4z" />
      </svg>
    </button>
  )
}
