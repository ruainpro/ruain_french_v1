import { speak } from '../lib/speech'
import { useStore } from '../lib/store'
import { T, useT } from '../lib/i18n'
import Icon from './Icon'

export default function SpeakButton({ text, label = false }: { text: string; label?: boolean }) {
  const { prefs } = useStore()
  const t = useT()
  if (label) {
    return (
      <button
        onClick={() => speak(text, prefs.slow)}
        className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-fr-blue px-4 font-semibold text-white active:scale-95"
      >
        <Icon name="play" className="size-4" /> <T k="listen" />
      </button>
    )
  }
  return (
    <button
      onClick={() => speak(text, prefs.slow)}
      aria-label={`${t('listen')}: ${text}`}
      title={t('listen')}
      className="grid size-11 shrink-0 place-items-center rounded-full bg-fr-soft text-fr-link transition hover:brightness-95 active:scale-95"
    >
      <Icon name="sound" />
    </button>
  )
}
