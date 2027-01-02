// Units of "My course", in study order. Add the next unit here and it appears in the menu by itself.
import type { Unit } from './types'
import { u01 } from './u01'
import { u02 } from './u02'
import { u04 } from './u04'

export const UNITS: Unit[] = [u01, u02, u04]
export const getUnit = (id?: string) => UNITS.find((u) => u.id === id)
/** Saved key of one lesson of a unit (also used for its note and quiz score) */
export const unitKey = (unit: string, lesson: string) => `unit-${unit}-${lesson}`
/** Address and name behind a saved key */
export const unitOfKey = (key: string) => {
  for (const u of UNITS) for (const l of u.lessons) if (unitKey(u.id, l.id) === key) return { path: `/my/unit/${u.id}/${l.id}`, title: `${u.id} · ${l.en}` }
  return undefined
}
/** Number shown before a lesson: it follows the syllabus, not the unit */
export const lessonNo = (u: Unit, i: number) => (u.first ?? 1) + i
export const unitPages = (u: Unit) => [
  { path: `/my/unit/${u.id}`, en: '🗺️ Unit map', np: '🗺️ एकाइको नक्सा' },
  ...u.lessons.map((l, i) => ({ path: `/my/unit/${u.id}/${l.id}`, en: `${lessonNo(u, i)}. ${l.en}`, np: `${lessonNo(u, i)}. ${l.np}` })),
  ...(u.letters ? [{ path: `/my/unit/${u.id}/games`, en: '🎮 Practise', np: '🎮 अभ्यास' }] : []),
  ...(u.test.length ? [{ path: `/my/unit/${u.id}/test`, en: '✅ Unit test', np: '✅ परीक्षा' }] : []),
  { path: `/my/unit/${u.id}/summary`, en: '🏁 Summary', np: '🏁 सारांश' },
]
