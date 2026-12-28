// Shared page building blocks so every page looks the same:
// PageHeader (title + subtitle + actions), FrenchTag (French text explained, with audio), Bilingual (EN with NP under).
import type { ReactNode } from 'react'
import { useStore } from '../lib/store'
import { speak } from '../lib/speech'
import { T, type Key } from '../lib/i18n'
import Icon from './Icon'
import { SoundText } from './Sound'

/** English line with Nepali under it, following the interface language. */
export function Bilingual({ en, np, className = '', npClassName = '' }: { en: ReactNode; np: ReactNode; className?: string; npClassName?: string }) {
  const { prefs } = useStore()
  if (prefs.uiLang === 'en') return <span className={className}>{en}</span>
  if (prefs.uiLang === 'np') return <span className={`font-np ${className}`}>{np}</span>
  return (
    <span className={className}>
      {en}
      <span className={`block font-np text-[0.8em] font-normal text-fr-mute ${npClassName}`}>{np}</span>
    </span>
  )
}

/** Small tag that marks French text: "FR · Les nombres de 70 à 99 🔊". */
export function FrenchTag({ text, className = '' }: { text: string; className?: string }) {
  const { prefs } = useStore()
  return (
    <span className={`inline-flex max-w-full items-center gap-1.5 rounded-lg bg-fr-soft px-2 py-1 text-sm ${className}`}>
      <span className="rounded bg-surface px-1 text-[10px] font-bold tracking-wide text-fr-mute">FR</span>
      <span className="min-w-0"><span lang="fr" className="block truncate font-medium">{text}</span><SoundText fr={text} className="block truncate text-xs" /></span>
      <button onClick={() => speak(text, prefs.slow)} className="text-fr-link" aria-label={`Listen: ${text}`}>
        <Icon name="sound" className="size-4" />
      </button>
    </span>
  )
}

export default function PageHeader({ title, sub, eyebrow, actions }: { title: Key; sub?: Key; eyebrow?: ReactNode; actions?: ReactNode }) {
  return (
    <header className="mb-6 flex flex-wrap items-end gap-4">
      <div className="min-w-[16rem] flex-1">
        {eyebrow && <div className="eyebrow mb-1">{eyebrow}</div>}
        <h1 className="font-display text-2xl font-bold sm:text-3xl"><T k={title} /></h1>
        {sub && <p className="mt-1 max-w-2xl text-fr-mute"><T k={sub} stack /></p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </header>
  )
}
