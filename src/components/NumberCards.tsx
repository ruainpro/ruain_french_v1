// Big flashcard with prev/next and a strip of all items. Used for `cards` sections.
import { useState } from 'react'
import type { Entry } from '../types'
import { speak } from '../lib/speech'
import { useSettings } from '../lib/settings'
import WordTable from './WordTable'

export default function NumberCards({ items }: { items: Entry[] }) {
  const [i, setI] = useState(0)
  const { slow } = useSettings()
  const item = items[i]
  const go = (n: number) => {
    const next = (n + items.length) % items.length
    setI(next)
    speak(items[next].fr, slow)
  }

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white p-5 text-center shadow-lg shadow-fr-blue/10 sm:p-8">
        <div key={i} className="animate-pop font-display text-8xl font-bold leading-none text-fr-blue sm:text-9xl">
          {item.num ?? item.fr}
        </div>
        <div className="mt-2 font-display text-4xl font-semibold">{item.fr}</div>
        <div className="mt-1 text-fr-mute">Say: {item.say}</div>
        <div className="mt-2 flex flex-wrap justify-center gap-x-5 gap-y-1">
          <span>English: <b className="font-semibold text-fr-red">{item.en}</b></span>
          <span className="font-np">नेपाली: <b className="font-semibold text-fr-red">{item.np}</b></span>
          {item.dev && <span className="font-np">उच्चारण: <b className="font-semibold text-fr-red">{item.dev}</b></span>}
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <button onClick={() => go(i - 1)} className="min-h-11 rounded-xl bg-fr-soft px-4 font-semibold">‹ Précédent</button>
          <button onClick={() => speak(item.fr, slow)} className="min-h-11 rounded-xl bg-fr-red px-5 font-semibold text-white">▶ Écouter</button>
          <button onClick={() => go(i + 1)} className="min-h-11 rounded-xl bg-fr-soft px-4 font-semibold">Suivant ›</button>
        </div>
        <div className="mt-4 grid grid-cols-5 gap-1.5 sm:grid-cols-10">
          {items.map((it, j) => (
            <button
              key={it.fr}
              onClick={() => go(j)}
              aria-label={it.fr}
              className={`min-h-11 rounded-xl font-display text-lg ${j === i ? 'bg-fr-blue text-white' : 'bg-fr-soft'}`}
            >
              {it.num ?? j + 1}
            </button>
          ))}
        </div>
      </div>
      <WordTable items={items} showNum />
    </div>
  )
}
