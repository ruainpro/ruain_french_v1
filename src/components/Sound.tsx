// One way to show how French sounds, used on every page: Nepali letters · English letters, and a tap to hear it.
import type { ReactNode } from 'react'
import { useStore } from '../lib/store'
import { speak } from '../lib/speech'
import { devFor, frToDev, sayFor } from '../lib/devanagari'

/** What the voice should read: no notes in brackets, arrows, bridges or emoji */
export const spoken = (fr: string) => fr
  .replace(/\(.*?\)|[«»]|\p{Extended_Pictographic}|[↗↘↓]/gu, ' ')
  .replace(/‿/g, ' ')
  .replace(/\s*[→≠/+=·]\s*/g, ', ')
  .replace(/\s+/g, ' ')
  .trim()

/** काफे · ka-fay (follows Settings → Show in lessons) */
export function SoundText({ fr, say, dev, className = '' }: { fr: string; say?: string; dev?: string; className?: string }) {
  const { prefs } = useStore()
  if (!prefs.showDev && !prefs.showSay) return null
  const text = spoken(fr)
  return (
    <span data-sound className={`font-normal text-fr-mute ${className}`}>
      {prefs.showDev && <span lang="ne" className="font-np">{dev ?? (say ? devFor({ fr: text, say }) : frToDev(text))}</span>}
      {prefs.showDev && prefs.showSay && ' · '}
      {prefs.showSay && <span lang="en" translate="no">{sayFor({ fr: text, say })}</span>}
    </span>
  )
}

/** French you can tap to hear, with both sounds under it. `under={false}` keeps them on the same line. */
export function Fr({ fr, children, className = '', small = 'text-sm', under = true, icon = true }: { fr: string; children?: ReactNode; className?: string; small?: string; under?: boolean; icon?: boolean }) {
  const { prefs } = useStore()
  return (
    <button type="button" data-fr onClick={() => speak(spoken(fr), prefs.slow)} className="group max-w-full text-left">
      <span lang="fr" className={`group-hover:underline ${className}`}>{icon && '🔊 '}{children ?? fr}</span>{under ? '' : ' '}
      <SoundText fr={fr} className={`${small} ${under ? 'block' : ''}`} />
    </button>
  )
}
