// The print sheets on the site: choose a sheet, then tap any box on its picture to hear the word.
import { useState } from 'react'
import { Bi } from '../lib/i18n'
import type { Text } from '../data/levels/types'
import type { Spot } from '../data/gallery'

/** A poster picture: every word on it is a button that opens its sound. On a phone it scrolls sideways. */
export function TapPicture({ src, alt, w, h, spots }: { src: string; alt: string; w: number; h: number; spots: Spot[] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-fr-line">
      <div className="relative min-w-[760px]">
        <img src={`${import.meta.env.BASE_URL}posters/${src}`} alt={alt} width={w} height={h} className="block h-auto w-full" />
        {spots.map(([fr, x, y, sw, sh], i) => (
          <button key={i} type="button" data-asks data-spot={fr} aria-label={`Listen: ${fr}`} onClick={() => window.dispatchEvent(new CustomEvent('sound-pop', { detail: fr }))} style={{ left: `${x}%`, top: `${y}%`, width: `${sw}%`, height: `${sh}%` }} className="absolute rounded-lg hover:bg-amber-400/25 focus-visible:outline-2 focus-visible:outline-fr-blue" />
        ))}
      </div>
    </div>
  )
}

/** `short`: sheets whose name is the same in every language. `below`: what to show under sheet n. */
export default function SheetViewer({ name, sheets, spots, short, below }: { name: string; sheets: Text[]; spots: Spot[][]; short?: (i: number) => boolean; below?: (n: number) => React.ReactNode }) {
  const [n, setN] = useState(0)
  return (
    <>
      <div role="group" aria-label="Sheets" className="mt-6 flex flex-wrap gap-2">
        {sheets.map((s, i) => <button key={s.en} type="button" data-sheet={i + 1} aria-pressed={i === n} onClick={() => setN(i)} className={`min-h-11 rounded-xl border-2 px-3 font-bold ${i === n ? 'border-fr-blue bg-fr-blue text-white' : 'border-fr-line hover:border-fr-blue'}`}>{i + 1}. {short?.(i) ? s.en : <Bi en={s.en} np={s.np} />}</button>)}
      </div>
      <p className="my-3">👆 <Bi en="Tap any box on the sheet to hear its word." np="पानाको कुनै पनि बाकस थिचेर शब्द सुन्नुहोस्।" /></p>
      <TapPicture key={n} src={`${name}-${n + 1}.webp`} alt={`Sheet ${n + 1} of ${sheets.length}: ${sheets[n].en}`} w={1690} h={1306} spots={spots[n]} />
      {below?.(n)}
    </>
  )
}
