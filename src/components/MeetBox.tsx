// "Let them meet": two words, each with sound, then what happens when they meet. Used by the élision and the linking lesson.
import { useState, type ReactNode } from 'react'
import type { Text } from '../data/levels/types'
import { Bi } from '../lib/i18n'
import { speak, speakAll } from '../lib/speech'
import { SoundText } from './Sound'

/** One word before they meet: tap to hear it alone. The letter to watch is red */
function WordTile({ fr, hot }: { fr: string; hot?: boolean }) {
  return (
    <button data-tile={fr} onClick={() => speak(fr)} aria-label={`Listen: ${fr}`} className="animate-slide-up rounded-xl border-2 border-transparent bg-surface px-3 py-1 hover:border-fr-blue">
      <span lang="fr" className="block font-display text-4xl font-bold sm:text-5xl">{hot ? <>{fr.slice(0, -1)}<span className="text-fr-red">{fr.slice(-1)}</span></> : fr}</span>
      <span className="block text-lg">🔊 <SoundText fr={fr} /></span>
    </button>
  )
}

/** Give it a new `key` for every pair, so that each one starts apart */
export default function MeetBox({ a, b, out, kind, between, button, result, count, next, children }: {
  a: string
  b: string
  /** What is said once they have met */
  out: string
  kind: string
  between: string
  button: { icon: string; t: Text }
  /** The result in big letters (default: `out`) */
  result?: ReactNode
  count: string
  next: () => void
  children: ReactNode
}) {
  const [met, setMet] = useState(false)
  /** Before they meet: the two words apart. After: together */
  const play = (slow: boolean) => (met ? speak(out, slow) : speakAll([a, b], slow))
  return (
    <div className="overflow-hidden rounded-2xl border-2 border-fr-blue">
      <div className="grid min-h-60 place-content-center gap-2 bg-gradient-to-br from-fr-blue/10 to-amber-400/20 p-4 text-center">
        {!met ? (
          <div role="group" aria-label={`${a} + ${b}`} className="flex flex-wrap items-start justify-center gap-3">
            <WordTile fr={a} hot /><span aria-hidden="true" className="py-2 text-4xl">{between}</span><WordTile fr={b} />
          </div>
        ) : (
          <div role="status" data-outcome={kind} className="space-y-1">
            <button onClick={() => speak(out)} lang="fr" className="animate-pop font-display text-4xl font-bold text-fr-link sm:text-5xl">🔊 {result ?? out}</button>
            <p className="text-xl"><SoundText fr={out} /></p>
            <button data-apart onClick={() => speakAll([a, b])} className="min-h-10 rounded-lg px-3 text-[15px] text-fr-mute hover:bg-surface">🔊 <Bi en="Before" np="पहिले" />: <b lang="fr">{a} + {b}</b></button>
            {children}
          </div>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-2 p-3">
        <button data-listen onClick={() => play(false)} className="btn btn-secondary">🔊 <Bi en="Listen" np="सुन्नुहोस्" /></button>
        <button data-slow onClick={() => play(true)} aria-label="Listen slowly" className="btn btn-secondary">🐢</button>
        {met ? <button onClick={() => setMet(false)} className="btn btn-secondary">↺ <Bi en="Again" np="फेरि" /></button> : <button data-meet onClick={() => { setMet(true); speak(out) }} className="btn btn-primary">{button.icon} <Bi en={button.t.en} np={button.t.np} /></button>}
        <button data-nextpair onClick={next} className={`btn ml-auto ${met ? 'btn-primary' : 'btn-ghost'}`}><Bi en="Next word" np="अर्को शब्द" /> ({count}) ❯</button>
      </div>
    </div>
  )
}
