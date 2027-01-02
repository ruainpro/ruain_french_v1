// Pictures made automatically from lesson data. No image files or AI service needed:
//  - numbers → "ten frame" (dots in rows of five, the way children learn to count)
//  - emoji + num → the picture repeated (💶 × 3)
//  - formulas → coloured building blocks
//  - liaison → the silent letter that joins the next word, drawn with ‿
import type { Entry, Simple } from '../types'
import { useStore } from '../lib/store'
import { T } from '../lib/i18n'

export const hasPicture = (e: Pick<Entry, 'num' | 'emoji'>) => !!e.emoji || (e.num !== undefined && e.num < 100)

/** Dots in rows of five. 7 = one full row + two. */
export function TenFrame({ n, size = 'md' }: { n: number; size?: 'sm' | 'md' | 'lg' }) {
  const frames = Math.max(1, Math.ceil(n / 10))
  const dot = size === 'lg' ? 'size-7 sm:size-8' : size === 'md' ? 'size-5' : 'size-2.5'
  const gap = size === 'sm' ? 'gap-0.5 p-0.5' : 'gap-1.5 p-1.5'
  return (
    <span className="inline-flex flex-wrap justify-center gap-2" role="img" aria-label={String(n)}>
      {Array.from({ length: frames }, (_, f) => (
        <span key={f} className={`inline-grid grid-cols-5 rounded-lg border-2 border-fr-line bg-surface ${gap}`}>
          {Array.from({ length: 10 }, (_, i) => {
            const on = f * 10 + i < n
            return (
              <span
                key={i}
                className={`${dot} rounded-full transition ${on ? (i < 5 ? 'bg-fr-red' : 'bg-fr-blue') : 'bg-fr-soft'}`}
              />
            )
          })}
        </span>
      ))}
    </span>
  )
}

/** Base-ten blocks for 21–100: each bar is ten, each dot is one. 47 = ▮▮▮▮ ••••••• */
export function BaseTen({ n, size = 'md' }: { n: number; size?: 'sm' | 'md' | 'lg' }) {
  const tens = Math.floor(n / 10)
  const ones = n % 10
  const bar = size === 'lg' ? 'h-16 w-3' : size === 'md' ? 'h-12 w-2.5' : 'h-7 w-1.5'
  const dot = size === 'lg' ? 'size-3.5' : size === 'md' ? 'size-2.5' : 'size-1.5'
  return (
    <span className="inline-flex items-end gap-2" role="img" aria-label={`${tens} × 10 + ${ones}`}>
      <span className="inline-flex items-end gap-0.5">
        {Array.from({ length: tens }, (_, i) => (
          <span key={i} className={`${bar} rounded-sm ${i % 2 ? 'bg-fr-blue' : 'bg-fr-blue/80'} ${i >= 6 ? 'ring-2 ring-fr-red/60' : ''}`} />
        ))}
      </span>
      {ones > 0 && (
        <span className="inline-grid grid-cols-5 gap-0.5">
          {Array.from({ length: ones }, (_, i) => <span key={i} className={`${dot} rounded-full bg-fr-red`} />)}
        </span>
      )}
    </span>
  )
}

/** Best picture for a word, or nothing. */
export function EntryPicture({ e, size = 'md' }: { e: Pick<Entry, 'num' | 'emoji' | 'fr'>; size?: 'sm' | 'md' | 'lg' }) {
  if (e.emoji && e.num !== undefined) {
    // Same rows of five as the counting frame, so the learner sees "how many" at a glance.
    const n = Math.min(e.num, 10)
    const text = size === 'lg' ? 'text-4xl gap-1.5' : size === 'md' ? 'text-2xl gap-1' : 'text-sm gap-0.5'
    return (
      <span className={`inline-grid grid-cols-5 ${text} leading-none`} role="img" aria-label={`${e.num} ${e.emoji}`}>
        {Array.from({ length: n }, (_, i) => <span key={i}>{e.emoji}</span>)}
      </span>
    )
  }
  if (e.emoji) {
    const text = size === 'lg' ? 'text-7xl' : size === 'md' ? 'text-4xl' : 'text-2xl'
    return <span className={`${text} leading-none`} role="img" aria-label={e.fr}>{e.emoji}</span>
  }
  if (e.num !== undefined && e.num <= 20) return <TenFrame n={e.num} size={size} />
  if (e.num !== undefined && e.num < 100) return <BaseTen n={e.num} size={size} />
  return null
}

const BLOCK_COLORS = [
  'bg-fr-blue text-white',
  'bg-amber-400 text-slate-900',
  'bg-fr-red text-white',
  'bg-emerald-600 text-white',
  'bg-violet-600 text-white',
]

/** "Combien de + [thing] + as-tu ?" → coloured blocks. [slots] are dashed: you fill them in. */
/** Lines like "je + suis". A list of single parts (ne, verb, pas) is one line. */
export const formulaLines = (f: string[]) => (f.length > 1 && !f.some((x) => x.includes(' + ')) ? [f.join(' + ')] : f)
export function FormulaBlocks({ formula }: { formula: string[] }) {
  return (
    <div className="space-y-3 rounded-2xl border border-fr-line bg-surface p-4 sm:p-5">
      <div className="text-xs font-semibold uppercase tracking-wide text-fr-mute">🧱 <T k="buildingBlocks" /></div>
      {formulaLines(formula).map((line, li) => (
        <div key={li} className="flex flex-wrap items-center gap-2">
          {(line.match(/(?:^|\s[+=]\s).+?(?=\s[+=]\s|$)/g) ?? []).map((x, i) => {
            const sign = x.match(/^\s([+=])\s/)?.[1]
            const part = x.replace(/^\s[+=]\s/, '')
            const slot = /^\[.*\]/.test(part)
            const label = part.replace(/^\[(.*?)\]/, '$1')
            return (
              <span key={i} data-block className="flex items-center gap-2">
                {sign && <span className="text-xl font-bold text-fr-mute">{sign}</span>}
                <span
                  className={`rounded-xl px-3 py-2 font-display text-lg font-semibold shadow-sm ${slot ? 'border-2 border-dashed border-fr-mute/60 bg-fr-soft italic text-fr-mute' : BLOCK_COLORS[i % BLOCK_COLORS.length]}`}
                >
                  {label}
                </span>
              </span>
            )
          })}
        </div>
      ))}
    </div>
  )
}

const VOWEL = /^[aeiouyhàâéèêëîïôûùüœ]/i
/** Words that start with a vowel or h but never take a link (h aspiré, huit, onze) */
const NO_LINK_BEFORE = /^(huit|onze|onzième|héros|haricots?|hibou|hache|haut|hollande|hockey|huitième)\b/i
const SOUND: Record<string, string> = { s: 'z', x: 'z', z: 'z', t: 't', d: 't', n: 'n', p: 'p', f: 'v' }

/** Which sound the last letter of `w` makes when it links to `next` (null = no link). */
export function linkSound(w: string, next?: string): string | null {
  if (!next || /[.,;:!?)]$/.test(w)) return null
  const clean = next.replace(/^[«"(]/, '')
  if (!VOWEL.test(clean) || NO_LINK_BEFORE.test(clean)) return null
  if (/^et$/i.test(w.replace(/^.*'/, ''))) return null // "et" never links forward
  const last = w.slice(-1).toLowerCase()
  if (last === 'f') return /^neuf$/i.test(w) && /^(ans|heures?)\b/i.test(clean) ? 'v' : null
  return SOUND[last] ?? null
}

/** Draw liaison: "deux euros" → deu[x]‿ᶻeuros: the linking letter in red, the arc, and the sound it makes. */
export function LiaisonText({ fr }: { fr: string }) {
  const words = fr.split(' ')
  // Room above the line for the sound badge, so it is never cut off or pushed into the row above.
  return (
    <span className="inline-block pt-[0.95em] leading-snug">
      {words.map((w, i) => {
        const sound = linkSound(w, words[i + 1])
        if (!sound) return <span key={i}>{w}{i < words.length - 1 ? ' ' : ''}</span>
        return (
          // A linked pair never breaks across lines; other words may wrap on small screens.
          <span key={i} className="whitespace-nowrap">
            {w.slice(0, -1)}
            <span className="font-bold text-fr-red underline decoration-2 underline-offset-2">{w.slice(-1)}</span>
            <span className="relative inline-block w-[1.2em] text-center align-baseline" aria-label={`links with a ${sound} sound`} title={`sounds like "${sound}"`}>
              <span className="absolute bottom-[1.05em] left-1/2 -translate-x-1/2 rounded bg-fr-red px-1 text-[0.72em] font-bold leading-[1.25] text-white shadow-sm">{sound}</span>
              <svg viewBox="0 0 24 10" className="inline-block h-[0.5em] w-[1.2em] translate-y-[0.25em] text-fr-red" aria-hidden="true">
                <path d="M2 1 Q12 13 22 1" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </span>
          </span>
        )
      })}
    </span>
  )
}

/** Friendly explanation box with a big picture. */
export function SimpleBox({ simple }: { simple: Simple }) {
  const { prefs } = useStore()
  const showEn = prefs.uiLang !== 'np'
  const showNp = prefs.uiLang !== 'en'
  return (
    <div className="mb-6 flex gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-50 p-4 sm:p-5 dark:bg-emerald-500/10">
      {simple.emoji && <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-surface text-4xl shadow-sm sm:size-20 sm:text-5xl" aria-hidden="true">{simple.emoji}</div>}
      <div className="min-w-0">
        <div className="text-sm font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">🧠 <T k="inSimpleWords" /></div>
        {showEn && <p className="mt-1">{simple.en}</p>}
        {showNp && <p className={`font-np ${showEn ? 'mt-1 text-[15px] text-fr-mute' : 'mt-1'}`}>{simple.np}</p>}
      </div>
    </div>
  )
}

/** Gender badge (blue m. / red f.) and plural form under a noun. */
export function WordMeta({ e, className = '' }: { e: Pick<Entry, 'g' | 'pl'>; className?: string }) {
  if (!e.g && !e.pl) return null
  return (
    <span className={`flex flex-wrap items-center gap-1.5 text-xs ${className}`}>
      {e.g && (
        <span
          title={e.g === 'm' ? 'masculine' : 'feminine'}
          className={`rounded px-1.5 py-0.5 font-bold ${e.g === 'm' ? 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300' : 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'}`}
        >
          {e.g === 'm' ? 'm.' : 'f.'}
        </span>
      )}
      {e.pl && <span className="text-fr-mute">pl. <span className="font-semibold">{e.pl}</span></span>}
    </span>
  )
}

/** 💡 memory trick line */
export function MemoLine({ e, className = '' }: { e: Pick<Entry, 'memo' | 'memoNp'>; className?: string }) {
  const { prefs } = useStore()
  if (!e.memo && !e.memoNp) return null
  const en = prefs.uiLang !== 'np' && e.memo
  const np = prefs.uiLang !== 'en' && e.memoNp
  return (
    <div className={`rounded-lg bg-amber-50 px-2.5 py-1.5 text-sm dark:bg-amber-400/10 ${className}`}>
      💡 {en}
      {en && np && ' · '}
      {np && <span className="font-np">{np}</span>}
    </div>
  )
}
