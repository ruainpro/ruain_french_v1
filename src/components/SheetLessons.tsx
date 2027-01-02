// The lessons behind one "all lessons" print sheet, each with its link.
import { Link } from 'react-router-dom'
import { Bi } from '../lib/i18n'
import { LESSON_SHEETS } from '../data/lessonSheets'
import { LEVELS, topicsOf } from '../data/levels'
import { getUnit, lessonNo } from '../data/units'
import { More } from './Doc'

const topics = topicsOf(LEVELS[0])
const lessonsOf = (n: number) => [
  ...LESSON_SHEETS[n].topics.map((id) => { const i = topics.findIndex((x) => x.id === id); return { to: `/levels/a0/${id}`, label: `A0 · ${i + 1}`, t: topics[i] } }),
  ...LESSON_SHEETS[n].lessons.map((k) => { const [u, id] = k.split('/'), unit = getUnit(u)!, i = unit.lessons.findIndex((l) => l.id === id); return { to: `/my/unit/${k}`, label: `${u} · ${lessonNo(unit, i)}`, t: unit.lessons[i] } }),
]

export default function SheetLessons({ n }: { n: number }) {
  return (
    <More t={{ en: '📖 Lessons on this sheet', np: '📖 यस पानाका पाठ' }}>
      <ul className="space-y-1">{lessonsOf(n).map((l) => <li key={l.to}><Link data-lesson to={l.to} className="flex min-h-11 items-center gap-3 font-semibold text-fr-blue hover:underline"><span className="w-16 shrink-0 text-fr-mute">{l.label}</span><Bi en={l.t.en} np={l.t.np} /></Link></li>)}</ul>
    </More>
  )
}
