// Sorting game: one card at a time, tap the group it belongs to.
// Sorting into "boxes" is a proven memory trick: remembering the box brings the word back.
import { useMemo, useState } from 'react'
import type { SortItem } from '../types'
import { speak } from '../lib/speech'
import { useStore } from '../lib/store'
import { Bi, T } from '../lib/i18n'
import { shuffle } from '../lib/practice'
import SpeakButton from './SpeakButton'
import { SoundText } from './Sound'

interface Group {
  id: string
  fr: string
  en: string
  np: string
  emoji: string
}

export default function SortGame({ groups, items, onFinish }: { groups: Group[]; items: SortItem[]; onFinish?: () => void }) {
  const { prefs, recordAnswer } = useStore()
  const [round, setRound] = useState(0)
  const order = useMemo(() => (round >= 0 ? shuffle(items) : []), [items, round])
  const [i, setI] = useState(0)
  const [wrong, setWrong] = useState<string[]>([])
  const [flash, setFlash] = useState<{ id: string; ok: boolean } | null>(null)
  const [placed, setPlaced] = useState<Record<string, SortItem[]>>({})
  const item = order[i]

  const pick = (g: Group) => {
    if (!item || flash) return
    const ok = item.group === g.id
    recordAnswer(item.fr, ok)
    setFlash({ id: g.id, ok })
    if (ok) {
      speak(item.fr, prefs.slow)
      setPlaced((p) => ({ ...p, [g.id]: [...(p[g.id] ?? []), item] }))
      setTimeout(() => {
        setFlash(null)
        if (i + 1 >= order.length) onFinish?.()
        setI((n) => n + 1)
      }, 450)
    } else {
      if (!wrong.includes(item.fr)) setWrong((w) => [...w, item.fr])
      setTimeout(() => setFlash(null), 600)
    }
  }

  const restart = () => {
    setRound((r) => r + 1)
    setI(0)
    setWrong([])
    setPlaced({})
  }

  const score = items.length - wrong.length

  return (
    <div className="max-w-3xl space-y-4">
      {item ? (
        <div className="rounded-3xl border border-fr-line bg-surface p-5 text-center shadow-lg shadow-fr-blue/5 sm:p-8">
          <div className="mb-2 flex justify-between text-sm text-fr-mute">
            <span>{i + 1} / {order.length}</span>
            <span>✗ {wrong.length}</span>
          </div>
          <div className="mb-4 h-2 overflow-hidden rounded-full bg-fr-soft">
            <div className="h-full rounded-full bg-fr-blue transition-all" style={{ width: `${(i / order.length) * 100}%` }} />
          </div>
          <div key={item.fr} className="animate-pop">
            <div className="text-7xl sm:text-8xl" aria-hidden="true">{item.emoji}</div>
            <div className="mt-2 flex items-center justify-center gap-2">
              <span className="font-display text-3xl font-bold text-fr-link">{item.fr}</span>
              <SpeakButton text={item.fr} />
            </div>
            <SoundText fr={item.fr} className="block" />
            <Bi en={item.en} np={item.np} stack className="text-fr-mute" />
          </div>
        </div>
      ) : (
        <div className="rounded-3xl border border-fr-line bg-surface p-8 text-center">
          <div className="text-6xl">{wrong.length === 0 ? '🏆' : '🎉'}</div>
          <div className="mt-2 font-display text-4xl font-bold">{score}/{items.length}</div>
          <p className="mt-1 text-fr-mute"><T k={wrong.length === 0 ? 'perfect' : 'quizGood'} stack /></p>
          <button onClick={restart} className="mt-4 min-h-11 rounded-xl bg-fr-blue px-5 font-semibold text-white"><T k="tryAgain" /></button>
        </div>
      )}

      <div className={`grid gap-3 ${groups.length === 2 ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-3'}`}>
        {groups.map((g) => {
          const state = flash?.id === g.id ? (flash.ok ? 'border-green-600 bg-green-50 dark:bg-green-500/15' : 'border-fr-red bg-red-50 animate-pop dark:bg-red-500/15') : 'border-fr-line bg-surface hover:border-fr-blue/60'
          return (
            <button
              key={g.id}
              onClick={() => pick(g)}
              disabled={!item}
              className={`flex min-h-28 flex-col items-center justify-start gap-1 rounded-2xl border-2 p-3 text-center transition ${state}`}
            >
              <span className="text-3xl" aria-hidden="true">{g.emoji}</span>
              <span lang="fr" className="font-display font-semibold">{g.fr}</span>
              <SoundText fr={g.fr} className="text-xs" />
              <Bi en={g.en} np={g.np} className="text-xs text-fr-mute" />
              {(placed[g.id]?.length ?? 0) > 0 && (
                <span className="mt-1 flex flex-wrap justify-center gap-0.5 text-xl" aria-label={placed[g.id]!.map((x) => x.fr).join(', ')}>
                  {placed[g.id]!.map((x) => <span key={x.fr}>{x.emoji}</span>)}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
