// Table on desktop, stacked cards on phones.
import type { Entry } from '../types'
import SpeakButton from './SpeakButton'

export default function WordTable({ items, showNum = false }: { items: Entry[]; showNum?: boolean }) {
  const hasDev = items.some((x) => x.dev)
  return (
    <div className="overflow-hidden rounded-2xl border border-fr-line bg-white">
      {/* Desktop table */}
      <table className="hidden w-full border-collapse md:table">
        <thead>
          <tr className="border-b-2 border-fr-line text-left text-sm text-fr-mute">
            {showNum && <th className="p-3">#</th>}
            <th className="p-3">French</th>
            <th className="p-3">Say it like</th>
            {hasDev && <th className="p-3">Nepali sound</th>}
            <th className="p-3">English</th>
            <th className="p-3">Nepali</th>
            <th className="p-3" />
          </tr>
        </thead>
        <tbody>
          {items.map((x) => (
            <tr key={x.fr} className="border-b border-fr-line last:border-0">
              {showNum && <td className="p-3">{x.num}</td>}
              <td className="p-3 font-display text-xl font-semibold text-fr-blue">{x.fr}</td>
              <td className="p-3">{x.say}</td>
              {hasDev && <td className="p-3 font-np">{x.dev}</td>}
              <td className="p-3">{x.en}</td>
              <td className="p-3 font-np">{x.np}</td>
              <td className="p-3 text-right"><SpeakButton text={x.fr} /></td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Phone cards */}
      <ul className="divide-y divide-fr-line md:hidden">
        {items.map((x) => (
          <li key={x.fr} className="flex items-center gap-3 p-4">
            <div className="min-w-0 flex-1">
              <div className="font-display text-xl font-semibold text-fr-blue">
                {showNum && <span className="mr-2 text-fr-mute">{x.num}</span>}
                {x.fr}
              </div>
              <div className="text-sm text-fr-mute">
                {x.say}
                {x.dev && <span className="font-np"> · {x.dev}</span>}
              </div>
              <div className="text-sm">
                {x.en} · <span className="font-np">{x.np}</span>
              </div>
            </div>
            <SpeakButton text={x.fr} />
          </li>
        ))}
      </ul>
    </div>
  )
}
