// Table on desktop, stacked cards on phones. Columns follow Settings → "Show in lessons".
import type { Entry } from '../types'
import { useStore } from '../lib/store'
import { T } from '../lib/i18n'
import SpeakButton from './SpeakButton'
import SaveWordButton from './SaveWordButton'
import { EntryPicture, LiaisonText, MemoLine, hasPicture } from './Visual'

export default function WordTable({ items, showNum = false, lessonId, liaison = false }: { items: Entry[]; showNum?: boolean; lessonId?: string; liaison?: boolean }) {
  const { prefs } = useStore()
  const hasDev = prefs.showDev && items.some((x) => x.dev)
  const pics = items.some(hasPicture)
  const French = ({ x }: { x: Entry }) => (liaison ? <LiaisonText fr={x.fr} /> : <>{x.fr}</>)
  return (
    <div className="overflow-hidden rounded-2xl border border-fr-line bg-surface">
      {liaison && (
        <div className="border-b border-fr-line bg-fr-soft/50 px-4 py-2 text-sm text-fr-mute">
          🔗 <T k="soundLinks" />
        </div>
      )}
      {/* Desktop table */}
      <table className="hidden w-full border-collapse md:table">
        <thead>
          <tr className="border-b-2 border-fr-line text-left text-sm text-fr-mute">
            {showNum && <th className="p-3">#</th>}
            {pics && <th className="p-3" />}
            <th className="p-3"><T k="french" /></th>
            {prefs.showSay && <th className="p-3"><T k="sayIt" /></th>}
            {hasDev && <th className="p-3"><T k="npSound" /></th>}
            {prefs.showEn && <th className="p-3"><T k="english" /></th>}
            {prefs.showNp && <th className="p-3"><T k="nepali" /></th>}
            <th className="p-3" />
          </tr>
        </thead>
        <tbody>
          {items.map((x) => (
            <tr key={x.fr} className="border-b border-fr-line align-top last:border-0 hover:bg-fr-soft/40">
              {showNum && <td className="p-3 pt-4 text-fr-mute">{x.num}</td>}
              {pics && <td className="w-28 p-3 text-center"><EntryPicture e={x} size="sm" /></td>}
              <td className="p-3">
                <div className="font-display text-xl font-semibold text-fr-link"><French x={x} /></div>
                <MemoLine e={x} className="mt-1 max-w-xs" />
              </td>
              {prefs.showSay && <td className="p-3 pt-4">{x.say}</td>}
              {hasDev && <td className="p-3 pt-4 font-np">{x.dev}</td>}
              {prefs.showEn && <td className="p-3 pt-4">{x.en}</td>}
              {prefs.showNp && <td className="p-3 pt-4 font-np">{x.np}</td>}
              <td className="p-3">
                <div className="flex justify-end gap-2">
                  <SpeakButton text={x.fr} />
                  <SaveWordButton entry={x} lessonId={lessonId} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Phone cards */}
      <ul className="divide-y divide-fr-line md:hidden">
        {items.map((x) => (
          <li key={x.fr} className="p-4">
            <div className="flex items-center gap-2">
              {pics && <div className="w-16 shrink-0 text-center"><EntryPicture e={x} size="sm" /></div>}
              <div className="min-w-0 flex-1">
                <div className="font-display text-xl font-semibold text-fr-link">
                  {showNum && <span className="mr-2 text-fr-mute">{x.num}</span>}
                  <French x={x} />
                </div>
                {(prefs.showSay || (prefs.showDev && x.dev)) && (
                  <div className="text-sm text-fr-mute">
                    {prefs.showSay && x.say}
                    {prefs.showDev && x.dev && <span className="font-np">{prefs.showSay ? ' · ' : ''}{x.dev}</span>}
                  </div>
                )}
                {(prefs.showEn || prefs.showNp) && (
                  <div className="text-sm">
                    {prefs.showEn && x.en}
                    {prefs.showEn && prefs.showNp && ' · '}
                    {prefs.showNp && <span className="font-np">{x.np}</span>}
                  </div>
                )}
              </div>
              <SpeakButton text={x.fr} />
              <SaveWordButton entry={x} lessonId={lessonId} />
            </div>
            <MemoLine e={x} className="mt-2" />
          </li>
        ))}
      </ul>
    </div>
  )
}
