// The 0–99 map: every number coloured by the rule that builds it.
// Tap a number → hear it, see the French, the sound (English letters + Nepali letters) and its building blocks.
// Tap a rule in the legend → only that rule's numbers stay lit, so the pattern jumps out.
import { useState } from 'react'
import { useStore } from '../lib/store'
import { speak, speakAll } from '../lib/speech'
import { Bi } from '../lib/i18n'
import { numberDev, numberSay, numGroup, toFrench, type NumGroup } from '../lib/frenchNumbers'
import { Blocks, Hints } from './NumberExplorer'
import Icon from './Icon'

const GROUPS: { id: NumGroup; cell: string; dot: string; en: string; np: string; ex: string }[] = [
  { id: 'base', cell: 'bg-sky-100 text-sky-950 dark:bg-sky-400/20 dark:text-sky-50', dot: 'bg-sky-400', en: '0–16 · 17 words to learn by heart', np: '०–१६ · कण्ठ गर्ने १७ शब्द', ex: 'onze, douze… seize' },
  { id: 'teen', cell: 'bg-teal-100 text-teal-950 dark:bg-teal-400/20 dark:text-teal-50', dot: 'bg-teal-500', en: '17–19 · dix + 7, 8, 9', np: '१७–१९ · dix + ७, ८, ९', ex: 'dix-sept = 10 + 7' },
  { id: 'tens', cell: 'bg-amber-100 text-amber-950 dark:bg-amber-400/20 dark:text-amber-50', dot: 'bg-amber-400', en: '20–69 · ten + unit (“et un” for 1)', np: '२०–६९ · दहाइ + एकाइ (१ का लागि "et un")', ex: 'trente-cinq = 30 + 5' },
  { id: 'seventy', cell: 'bg-violet-100 text-violet-950 dark:bg-violet-400/20 dark:text-violet-50', dot: 'bg-violet-500', en: '70–79 · 60 + 10…19', np: '७०–७९ · ६० + १०…१९', ex: 'soixante-douze = 60 + 12' },
  { id: 'eighty', cell: 'bg-rose-100 text-rose-950 dark:bg-rose-400/20 dark:text-rose-50', dot: 'bg-rose-500', en: '80–99 · 4 × 20 + 0…19', np: '८०–९९ · ४ × २० + ०…१९', ex: 'quatre-vingt-dix = 4×20 + 10' },
]
const CELL = Object.fromEntries(GROUPS.map((g) => [g.id, g.cell])) as Record<NumGroup, string>

export default function NumberChart() {
  const { prefs } = useStore()
  const [sel, setSel] = useState(21)
  const [only, setOnly] = useState<NumGroup | null>(null)
  const pick = (n: number) => {
    setSel(n)
    speak(toFrench(n), prefs.slow)
  }
  const row = Math.floor(sel / 10)
  const rowNums = Array.from({ length: 10 }, (_, i) => row * 10 + i)

  return (
    <div className="my-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="min-w-0">
        {/* Legend = the 5 rules */}
        <ul className="mb-3 grid gap-1.5">
          {GROUPS.map((g) => (
            <li key={g.id}>
              <button
                onClick={() => setOnly(only === g.id ? null : g.id)}
                aria-pressed={only === g.id}
                className={`flex w-full items-start gap-2 rounded-lg border px-2.5 py-1.5 text-left text-sm transition ${only === g.id ? 'border-fr-blue bg-fr-soft' : 'border-fr-line hover:bg-fr-soft/60'}`}
              >
                <span className={`mt-1 size-3 shrink-0 rounded-full ${g.dot}`} />
                <span className="min-w-0">
                  <span className="font-semibold"><Bi en={g.en} np={g.np} /></span>
                  <span className="block text-xs italic text-fr-mute">{g.ex}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        {/* 10 × 10 grid */}
        <div className="grid grid-cols-10 gap-1" role="grid" aria-label="Numbers 0 to 99">
          {Array.from({ length: 100 }, (_, n) => {
            const g = numGroup(n)
            const dim = only && only !== g
            return (
              <button
                key={n}
                onClick={() => pick(n)}
                title={toFrench(n)}
                aria-label={`${n} ${toFrench(n)}`}
                className={`aspect-square rounded-md font-display text-sm font-semibold tabular-nums transition sm:text-base ${CELL[g]} ${dim ? 'opacity-20' : ''} ${sel === n ? 'ring-2 ring-fr-blue ring-offset-1 ring-offset-surface' : 'hover:brightness-95'}`}
              >
                {n}
              </button>
            )
          })}
        </div>
        <p className="mt-2 text-xs text-fr-mute"><Bi en="Tap a number to hear it. Tap a rule to light up only its numbers." np="सुन्न संख्या थिच्नुहोस्। नियम थिच्दा त्यसका संख्या मात्र देखिन्छन्।" /></p>
      </div>

      {/* Selected number */}
      <div className="min-w-0 self-start rounded-xl border border-fr-line bg-fr-soft/40 p-4 lg:sticky lg:top-20">
        <div className="flex items-start gap-3">
          <div className={`grid size-16 shrink-0 place-items-center rounded-xl font-display text-3xl font-bold ${CELL[numGroup(sel)]}`}>{sel}</div>
          <div className="min-w-0 flex-1">
            <div key={sel} className="animate-pop break-words font-display text-2xl font-bold text-fr-link">{toFrench(sel)}</div>
            <div className="mt-0.5 text-fr-mute">
              🗣 {numberSay(sel)}
              {prefs.showDev && <span className="font-np"> · {numberDev(sel)}</span>}
            </div>
          </div>
          <button onClick={() => speak(toFrench(sel), prefs.slow)} aria-label="Listen" className="grid size-11 shrink-0 place-items-center rounded-xl bg-fr-blue text-white">
            <Icon name="sound" className="size-5" />
          </button>
        </div>
        <div className="mt-4"><Blocks n={sel} v="fr" /></div>
        <div className="mt-3"><Hints n={sel} v="fr" sound /></div>
        <button onClick={() => speakAll(rowNums.map((n) => toFrench(n)), prefs.slow)} className="btn btn-secondary mt-4 min-h-9 bg-surface text-sm">
          <Icon name="play" className="size-3.5" /> <Bi en={`Count ${rowNums[0]}–${rowNums[9]}`} np={`${rowNums[0]}–${rowNums[9]} गन्नुहोस्`} />
        </button>
      </div>
    </div>
  )
}
