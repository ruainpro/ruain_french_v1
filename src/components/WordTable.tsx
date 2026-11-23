// Vocabulary as a clean grid of equal word cards (1 column on phones, 2 on wider screens).
// Every card has the same layout: picture · French (+ gender, plural) · how to say it · meaning · actions.
// The memory trick stays folded behind 💡 so the page stays calm.
import { useState } from 'react'
import type { Entry } from '../types'
import { useStore } from '../lib/store'
import { T } from '../lib/i18n'
import SpeakButton from './SpeakButton'
import SaveWordButton from './SaveWordButton'
import { EntryPicture, LiaisonText, WordMeta, hasPicture } from './Visual'

function WordCard({ x, showNum, lessonId, liaison, pics }: { x: Entry; showNum: boolean; lessonId?: string; liaison: boolean; pics: boolean }) {
  const { prefs } = useStore()
  const [trick, setTrick] = useState(false)
  const memo = prefs.uiLang === 'np' ? x.memoNp ?? x.memo : x.memo ?? x.memoNp
  const memoNp = prefs.uiLang === 'both' && x.memo ? x.memoNp : undefined
  return (
    <li className="flex h-full flex-col rounded-2xl border border-fr-line bg-surface p-4 transition hover:border-fr-blue/40">
      <div className="flex items-start gap-3">
        {(pics || showNum) && (
          <div className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-fr-soft/60">
            {hasPicture(x) ? <EntryPicture e={x} size="sm" /> : <span className="font-display text-lg font-bold text-fr-mute">{x.big ?? x.num?.toLocaleString('fr-CA')}</span>}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <div className="font-display text-xl font-semibold leading-tight text-fr-link">
            {liaison ? <LiaisonText fr={x.fr} /> : x.fr}
          </div>
          <WordMeta e={x} className="mt-1" />
        </div>
        <div className="flex shrink-0 gap-1.5">
          <SpeakButton text={x.fr} />
          <SaveWordButton entry={x} lessonId={lessonId} />
        </div>
      </div>

      <dl className="mt-3 space-y-0.5 text-sm">
        {(prefs.showSay || (prefs.showDev && x.dev)) && (
          <div className="text-fr-mute">
            🔊 {prefs.showSay && x.say}
            {prefs.showDev && x.dev && <span className="font-np">{prefs.showSay ? ' · ' : ''}{x.dev}</span>}
          </div>
        )}
        {prefs.showEn && <div>{x.en}</div>}
        {prefs.showNp && <div className="font-np">{x.np}</div>}
      </dl>

      {memo && (
        <div className="mt-auto pt-3">
          <button
            onClick={() => setTrick((v) => !v)}
            aria-expanded={trick}
            className="inline-flex items-center gap-1 rounded-lg px-1.5 py-0.5 text-xs font-semibold text-amber-700 hover:bg-amber-50 dark:text-amber-300 dark:hover:bg-amber-400/10"
          >
            💡 <T k="showTrick" /> {trick ? '▴' : '▾'}
          </button>
          {trick && (
            <p className="mt-1 rounded-lg bg-amber-50 px-3 py-2 text-sm dark:bg-amber-400/10">
              {memo}
              {memoNp && <span className="mt-0.5 block font-np text-fr-mute">{memoNp}</span>}
            </p>
          )}
        </div>
      )}
    </li>
  )
}

export default function WordTable({ items, showNum = false, lessonId, liaison = false }: { items: Entry[]; showNum?: boolean; lessonId?: string; liaison?: boolean }) {
  const pics = items.some(hasPicture)
  return (
    <div>
      {(liaison || items.some((x) => x.g)) && (
        <div className="mb-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-fr-mute">
          {liaison && <span>🔗 <T k="soundLinks" /></span>}
          {items.some((x) => x.g) && (
            <>
              <span><span className="rounded bg-blue-100 px-1.5 py-0.5 font-bold text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">m.</span> <T k="masculine" /></span>
              <span><span className="rounded bg-rose-100 px-1.5 py-0.5 font-bold text-rose-700 dark:bg-rose-500/20 dark:text-rose-300">f.</span> <T k="feminine" /></span>
              <span>pl. = <T k="plural" /></span>
            </>
          )}
        </div>
      )}
      <ul className="grid gap-3 md:grid-cols-2">
        {items.map((x) => (
          <WordCard key={x.fr} x={x} showNum={showNum} lessonId={lessonId} liaison={liaison} pics={pics} />
        ))}
      </ul>
    </div>
  )
}
