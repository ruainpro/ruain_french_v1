// Big flashcard with prev/next and a strip of all items. Used for `cards` sections.
import { useState } from 'react'
import type { Entry } from '../types'
import { speak } from '../lib/speech'
import { useStore } from '../lib/store'
import { T } from '../lib/i18n'
import Icon from './Icon'
import WordTable from './WordTable'
import SaveWordButton from './SaveWordButton'
import { EntryPicture, MemoLine, WordMeta } from './Visual'

export default function NumberCards({ items, lessonId }: { items: Entry[]; lessonId?: string }) {
  const [i, setI] = useState(0)
  const { prefs } = useStore()
  const item = items[i]
  const go = (n: number) => {
    const next = (n + items.length) % items.length
    setI(next)
    speak(items[next].fr, prefs.slow)
  }

  return (
    <div className="space-y-6">
      <div className="relative rounded-3xl border border-fr-line bg-surface p-5 text-center shadow-lg shadow-fr-blue/5 sm:p-8">
        <div className="absolute right-4 top-4">
          <SaveWordButton entry={item} lessonId={lessonId} />
        </div>
        {/* Top: the ordinal label, the number, or the picture for words */}
        <div key={i} className="animate-pop font-display text-8xl font-bold leading-none text-fr-link sm:text-9xl">
          {item.big ?? (item.num !== undefined ? item.num.toLocaleString('fr-CA') : item.emoji ?? item.fr)}
        </div>
        {item.num !== undefined && <div key={`p${i}`} className="animate-pop mt-4 flex justify-center"><EntryPicture e={item} size="md" /></div>}
        <div className="mt-3 font-display text-4xl font-semibold">{item.fr}</div>
        <WordMeta e={item} className="mt-2 justify-center" />
        {prefs.showSay && <div className="mt-1 text-fr-mute">{item.say}</div>}
        <div className="mt-2 flex flex-wrap justify-center gap-x-5 gap-y-1">
          {prefs.showEn && <span>English: <b className="font-semibold text-fr-red">{item.en}</b></span>}
          {prefs.showNp && <span className="font-np">नेपाली: <b className="font-semibold text-fr-red">{item.np}</b></span>}
          {prefs.showDev && item.dev && <span className="font-np">उच्चारण: <b className="font-semibold text-fr-red">{item.dev}</b></span>}
        </div>
        <MemoLine e={item} className="mx-auto mt-3 inline-block" />
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <button onClick={() => go(i - 1)} className="min-h-11 rounded-xl bg-fr-soft px-4 font-semibold">‹ <T k="previous" /></button>
          <button onClick={() => speak(item.fr, prefs.slow)} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-fr-red px-5 font-semibold text-white">
            <Icon name="play" className="size-4" /> <T k="listen" />
          </button>
          <button onClick={() => go(i + 1)} className="min-h-11 rounded-xl bg-fr-soft px-4 font-semibold"><T k="next" /> ›</button>
        </div>
        <div className="mt-5 grid grid-cols-5 gap-1.5 sm:grid-cols-10">
          {items.map((it, j) => (
            <button
              key={it.fr}
              onClick={() => go(j)}
              aria-label={it.fr}
              aria-current={j === i}
              className={`min-h-11 rounded-xl font-display text-lg ${j === i ? 'bg-fr-blue text-white' : 'bg-fr-soft'}`}
            >
              <span className={String(it.big ?? it.num ?? '').length > 4 ? 'text-xs' : ''}>{it.big ?? (it.num !== undefined ? it.num.toLocaleString('fr-CA') : it.emoji ?? j + 1)}</span>
            </button>
          ))}
        </div>
      </div>
      <WordTable items={items} showNum lessonId={lessonId} />
    </div>
  )
}
