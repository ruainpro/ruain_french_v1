// Docs-style vocabulary table: picture · French (+ gender / plural) · pronunciation · English · Nepali · 🔊 ☆
// Desktop: real table rows. Phone: one stacked row per word. Follows Settings → "Show in lessons".
import type { Entry } from '../types'
import { useStore } from '../lib/store'
import { T } from '../lib/i18n'
import { entryDev, explain, spellsNumber } from '../lib/frenchNumbers'
import SpeakButton from './SpeakButton'
import SayCheck from './SayCheck'
import SaveWordButton from './SaveWordButton'
import { EntryPicture, LiaisonText, WordMeta, hasPicture } from './Visual'
import { sayFor } from '../lib/devanagari'

export default function VocabTable({ items, lessonId, liaison = false }: { items: Entry[]; lessonId?: string; liaison?: boolean }) {
  const { prefs } = useStore()
  const pics = items.some((x) => hasPicture(x) || x.big)
  const dev = prefs.showDev
  const fr = (x: Entry) => (liaison ? <LiaisonText fr={x.fr} /> : x.fr)
  const memo = (x: Entry) => {
    const m = prefs.uiLang === 'np' ? x.memoNp ?? x.memo : x.memo ?? x.memoNp
    return m ? <div className="mt-1 text-xs text-fr-mute">💡 {m}</div> : null
  }
  // Numbers: the Nepali sound comes from how the number is built (vingt-deux = भाँत्दु), so it is always consistent.
  const isNum = (x: Entry) => x.num !== undefined && spellsNumber(x.fr, x.num)
  const devOf = entryDev
  const built = (x: Entry) => {
    if (!isNum(x) || x.num! < 17) return null
    const b = explain(x.num!)
    if (b.length < 2) return null
    return (
      <div className="mt-1 text-xs text-fr-mute">
        🧱 {b.map((p, i) => <span key={i}>{i > 0 && ' + '}<b className="font-semibold text-ink">{p.text}</b> <span className="font-mono">({p.math.replace(/^\+ /, '')})</span></span>)}
      </div>
    )
  }
  const pic = (x: Entry) =>
    x.big ? <span className="font-display text-lg font-bold text-fr-mute">{x.big}</span> : hasPicture(x) ? <EntryPicture e={x} size="sm" /> : null

  return (
    <div className="my-4 overflow-hidden rounded-lg border border-fr-line">
      {(liaison || items.some((x) => x.g)) && (
        <div className="flex flex-wrap gap-x-4 gap-y-1 border-b border-fr-line bg-fr-soft/60 px-3 py-2 text-xs text-fr-mute">
          {liaison && <span>🔗 <T k="soundLinks" /></span>}
          {items.some((x) => x.g) && (
            <>
              <span><b className="text-blue-700 dark:text-blue-300">m.</b> <T k="masculine" /></span>
              <span><b className="text-rose-700 dark:text-rose-300">f.</b> <T k="feminine" /></span>
            </>
          )}
        </div>
      )}

      {/* Desktop */}
      <table className="hidden w-full border-collapse text-left text-[15px] md:table">
        <thead className="bg-fr-soft">
          <tr>
            {pics && <th className="w-20 px-3 py-2.5" />}
            <th className="px-3 py-2.5"><T k="french" /></th>
            {prefs.showSay && <th className="px-3 py-2.5"><T k="sayIt" /></th>}
            {dev && <th className="px-3 py-2.5"><T k="npSound" /></th>}
            {prefs.showEn && <th className="px-3 py-2.5"><T k="english" /></th>}
            {prefs.showNp && <th className="px-3 py-2.5"><T k="nepali" /></th>}
            <th className="px-3 py-2.5" />
          </tr>
        </thead>
        <tbody>
          {items.map((x, i) => (
            <tr key={x.fr} className={`border-t border-fr-line align-top ${i % 2 ? 'bg-fr-soft/30' : ''}`}>
              {pics && <td className="px-3 py-2.5 text-center">{pic(x)}</td>}
              <td className="px-3 py-2.5">
                <div className="font-semibold text-fr-link">{fr(x)}</div>
                <WordMeta e={x} className="mt-1" />
                {built(x)}
                {memo(x)}
              </td>
              {prefs.showSay && <td className="px-3 py-2.5 text-fr-mute">{sayFor(x)}</td>}
              {dev && <td className="px-3 py-2.5 font-np text-fr-mute">{devOf(x)}</td>}
              {prefs.showEn && <td className="px-3 py-2.5">{x.en}</td>}
              {prefs.showNp && <td className="px-3 py-2.5 font-np">{x.np}</td>}
              <td className="px-2 py-1.5">
                <div className="flex justify-end gap-1.5">
                  <SpeakButton text={x.fr} />
                  <SayCheck text={x.fr} />
                  <SaveWordButton entry={x} lessonId={lessonId} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Phone */}
      <ul className="md:hidden">
        {items.map((x, i) => (
          <li key={x.fr} className={`flex items-start gap-3 border-t border-fr-line px-3 py-3 first:border-0 ${i % 2 ? 'bg-fr-soft/30' : ''}`}>
            {pics && <div className="grid w-14 shrink-0 place-items-center pt-1">{pic(x)}</div>}
            <div className="min-w-0 flex-1">
              <div className="font-semibold text-fr-link">{fr(x)}</div>
              <WordMeta e={x} className="mt-1" />
              {(prefs.showSay || dev) && (
                <div className="mt-0.5 text-sm text-fr-mute">
                  {prefs.showSay && sayFor(x)}
                  {dev && <span className="font-np">{prefs.showSay ? ' · ' : ''}{devOf(x)}</span>}
                </div>
              )}
              <div className="text-sm">
                {prefs.showEn && x.en}
                {prefs.showEn && prefs.showNp && ' · '}
                {prefs.showNp && <span className="font-np">{x.np}</span>}
              </div>
              {built(x)}
              {memo(x)}
            </div>
            <div className="flex shrink-0 flex-col gap-1.5">
              <SpeakButton text={x.fr} />
              <SayCheck text={x.fr} />
              <SaveWordButton entry={x} lessonId={lessonId} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
