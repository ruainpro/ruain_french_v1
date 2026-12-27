// The unit in pictures: one small animated drawing per lesson, the rule, a trick and an example with sound.
import { useState, type ReactNode } from 'react'
import type { Unit, UnitLesson } from '../data/units/types'
import { SUMMARY } from '../data/units/summary01'
import { frToDev } from '../lib/devanagari'
import { Bi } from '../lib/i18n'
import { speak } from '../lib/speech'
import { BT } from './Doc'

const big = { fontSize: 54, fontWeight: 800, textAnchor: 'middle' as const }
const small = { fontSize: 20, fontWeight: 700, textAnchor: 'middle' as const }
const HOT = '#d97706'

function Face({ open }: { open?: boolean }) {
  return (
    <g fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
      <circle cx="62" cy="75" r="42" fill="#fcd34d" stroke="#92400e" />
      <g stroke="#451a03"><path d="M47 62v6M77 62v6" />{open ? <ellipse className="sum-pop" cx="62" cy="93" rx="12" ry="16" fill="#7f1d1d" /> : <path className="sum-draw" pathLength="1" d="M42 85q20 20 40 0" />}</g>
    </g>
  )
}
function Arrow({ d, tip }: { d: string; tip: string }) {
  return <g fill="none" stroke={HOT} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"><path className="sum-draw" pathLength="1" d={d} /><path className="sum-pop" d={tip} /></g>
}

const PICS: Record<string, { alt: string; art: ReactNode }> = {
  alphabet: {
    alt: 'Two crossing arrows: G is called जे and J is called जी',
    art: <>
      <text x="55" y="62" {...big}>G</text><text x="55" y="130" {...big}>J</text>
      <text x="225" y="55" {...small} fontSize={30} className="sum-pop">जी</text><text x="225" y="128" {...small} fontSize={30} className="sum-pop">जे</text>
      <Arrow d="M88 45L188 112" tip="M172 114l17 -1l-6 -16" /><Arrow d="M88 112L188 45" tip="M172 42l17 2l-6 16" />
    </>,
  },
  aigu: {
    alt: 'A smiling face next to é, with an arrow going up',
    art: <><Face /><text x="165" y="100" {...big} fontSize={76}>e</text><path className="sum-fall" d="M160 46L182 24" stroke={HOT} strokeWidth="9" strokeLinecap="round" /><Arrow d="M212 110L250 60" tip="M234 62l17 -3l3 17" /></>,
  },
  grave: {
    alt: 'A face with an open mouth next to è, with an arrow going down',
    art: <><Face open /><text x="165" y="100" {...big} fontSize={76}>e</text><path className="sum-fall" d="M150 24L172 46" stroke={HOT} strokeWidth="9" strokeLinecap="round" /><Arrow d="M212 50L250 100" tip="M254 82l-3 18l-17 -4" /></>,
  },
  circonflexe: {
    alt: 'The hat of forêt hides the s of forest',
    art: <>
      <g fontSize="44" fontWeight="800" textAnchor="middle">{['f', 'o', 'r', 'e', 't'].map((c, i) => <text key={i} x={70 + i * 34} y="66">{c}</text>)}</g>
      <path className="sum-fall" d="M156 30L172 12L188 30" fill="none" stroke={HOT} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <g fontSize="34" fontWeight="700" textAnchor="middle" opacity="0.75">{['f', 'o', 'r', 'e'].map((c, i) => <text key={i} x={62 + i * 30} y="132">{c}</text>)}<text x="216" y="132">t</text></g>
      <text className="sum-pop" x="184" y="134" fontSize="42" fontWeight="800" textAnchor="middle" fill={HOT}>s</text>
      <path className="sum-draw" pathLength="1" d="M173 76L182 100" fill="none" stroke={HOT} strokeWidth="4" strokeLinecap="round" />
    </>,
  },
  'trema-cedille': {
    alt: 'ï with two dots like two eyes, and ç with a hook that holds an s',
    art: <>
      <text x="72" y="106" {...big} fontSize={76}>ı</text>
      <g className="sum-fall" fill="#fff" stroke={HOT} strokeWidth="5"><circle cx="56" cy="36" r="12" /><circle cx="88" cy="36" r="12" /></g><g className="sum-fall" fill={HOT}><circle cx="58" cy="37" r="4" /><circle cx="90" cy="37" r="4" /></g>
      <text x="72" y="138" {...small}>ma · ïs</text><path d="M140 20V130" stroke="currentColor" opacity="0.2" strokeWidth="3" />
      <text x="205" y="88" {...big} fontSize={76}>c</text><path className="sum-draw" pathLength="1" d="M206 90v10c22 -2 22 24 -4 22" fill="none" stroke={HOT} strokeWidth="8" strokeLinecap="round" />
      <text className="sum-pop" x="250" y="122" {...small} fontSize={30} fill={HOT}>स</text>
    </>,
  },
  epeler: {
    alt: 'A person spells Z, O, É at a counter',
    art: <>
      <text x="40" y="118" fontSize="58" textAnchor="middle">🙋</text><text x="242" y="118" fontSize="58" textAnchor="middle">👩‍💼</text>
      <path d="M8 130H272" stroke="currentColor" strokeWidth="6" strokeLinecap="round" opacity="0.4" />
      <path d="M70 14h140a10 10 0 0 1 10 10v34a10 10 0 0 1 -10 10H98L76 84V68H70a10 10 0 0 1 -10 -10V24a10 10 0 0 1 10 -10Z" fill={HOT} fillOpacity="0.15" stroke={HOT} strokeWidth="4" />
      <g fontSize="34" fontWeight="800" textAnchor="middle"><text className="sum-pop" x="92" y="53">Z</text><text className="sum-pop sum-2" x="140" y="53">O</text><text className="sum-pop sum-3" x="188" y="53">É</text></g>
    </>,
  },
}

export function LessonCard({ lesson, n }: { lesson: UnitLesson; n: number }) {
  const s = SUMMARY[lesson.id]
  const p = PICS[lesson.id]
  const [run, setRun] = useState(0)
  if (!s || !p) return null
  return (
    <article data-sum={lesson.id} className="card flex min-w-0 break-inside-avoid flex-col overflow-hidden">
      <button onClick={() => { setRun(run + 1); speak(s.ex[0]) }} aria-label={`${p.alt}. Play again`} className="bg-gradient-to-br from-fr-blue/10 to-amber-400/20 p-3">
        <svg key={run} viewBox="0 0 280 145" className="sum-pic mx-auto h-36 w-full" fill="currentColor" aria-hidden="true">{p.art}</svg>
      </button>
      <div className="flex-1 p-4">
        <h3 className="font-display text-lg font-bold">{n}. <Bi en={lesson.en} np={lesson.np} /></h3>
        <p className="mt-1"><BT t={s.rule} /></p>
        <p className="mt-2 text-[15px]">💡 <BT t={s.trick} /></p>
        <button onClick={() => speak(s.ex[0])} className="mt-2 text-left"><b lang="fr" className="text-fr-link">🔊 {s.ex[0]}</b> <span className="font-np text-sm text-fr-mute">{frToDev(s.ex[0])}</span><span className="block text-sm">{s.ex[1]} · <span className="font-np">{s.ex[2]}</span></span></button>
      </div>
    </article>
  )
}

export default function UnitPoster({ unit }: { unit: Unit }) {
  return <div data-poster className="my-5 grid gap-4 sm:grid-cols-2">{unit.lessons.map((l, i) => <LessonCard key={l.id} lesson={l} n={i + 1} />)}</div>
}
