// Examples of every level topic, grouped by the reason behind them (data in more0, more1, more2).
import { MORE_A0 } from './more0'
import { MORE_A1 } from './more1'
import { MORE_A2 } from './more2'
import type { Row, Text } from './types'

/** `marks` is the French with [ ] around the part that shows the rule */
export interface MoreGroup { /** Short label; without one the marked words are used */ chip?: string; why: Text; rows: { marks: string; row: Row }[] }
export const plainMarks = (s: string) => s.replace(/[[\]]/g, '').replace(/‿/g, ' ')

export const EXAMPLES: Record<string, MoreGroup[]> = {}
let groups: MoreGroup[] = []
for (const line of `${MORE_A0}${MORE_A1}${MORE_A2}`.split('\n')) {
  const cells = line.replace(/^[#=] /, '').split(' | ')
  if (line.startsWith('# ')) EXAMPLES[cells[0]] = groups = []
  else if (line.startsWith('= ')) {
    const [en, chip] = cells[0].split(' :: ').reverse()
    groups.push({ chip, why: { en, np: cells[1] }, rows: [] })
  }
  else if (line) groups[groups.length - 1].rows.push({ marks: cells[0], row: [plainMarks(cells[0]), cells[1], cells[2]] })
}

/** Plain rows of a topic, for the typing practice */
export const moreRows = (id: string): Row[] => (EXAMPLES[id] ?? []).flatMap((g) => g.rows.map((r) => r.row))

/** The whole word that holds the first mark: this is what the learner types in « Fill the gap » */
const marked = new Map(Object.values(EXAMPLES).flatMap((gs) => gs.flatMap((g) => g.rows.map((r) => [r.row[0], r.marks] as const))))
export function gapOfMarks(fr: string) {
  const m = marked.get(fr)
  if (!m) return undefined
  let from = m.indexOf('[')
  let to = m.indexOf(']') - 1
  const inWord = (c: string | undefined) => !!c && /[\p{L}-]/u.test(c)
  if (!/\p{L}/u.test(fr.slice(from, to))) return undefined
  while (inWord(fr[from - 1])) from--
  while (inWord(fr[to]) && fr[to - 1] !== "'") to++
  return { before: fr.slice(0, from), answer: fr.slice(from, to), after: fr.slice(to) }
}
