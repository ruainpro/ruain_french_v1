// Questions of the Vocabulary tab: how a word is asked, and the order that makes it stay.
import type { Row } from '../data/levels/types'
import { allItems, clean, examplesOf, itemOf, picOf, type Item } from './wordInfo'
import { shuffle } from './spelling'
import type { SavedWord } from './store'

/** A word as the trainer needs it. Words saved from a lesson have no list and no examples. */
export interface Card { fr: string; say: string; dev?: string; en: string; np: string; pic: string; ex: Row[]; item?: Item }
export const cardOf = (w: Item): Card => ({ fr: w.fr, say: w.say, dev: w.dev, en: w.en, np: w.np, pic: picOf(w), ex: examplesOf(w.fr), item: w })
export const cardOfSaved = (s: SavedWord): Card => { const w = itemOf(s.fr); return w && w.fr === s.fr ? cardOf(w) : { fr: s.fr, say: s.say, dev: s.dev, en: s.en, np: s.np, pic: '⭐', ex: [] } }

/** What the learner types: no « / », no remark in brackets, no dots */
export const typed = (fr: string) => fr.split(' / ')[0].replace(/\(.*?\)|…/g, ' ').replace(/\s+/g, ' ').trim()
/** What the voice reads */
export const heard = (fr: string) => fr.replace(/ \/ /g, ', ').replace(/…/g, ' ')

export type Kind = 'meet' | 'mean' | 'hear' | 'gender' | 'gap' | 'write' | 'dict'
export interface Q { id: string; kind: Kind; c: Card; options: string[]; answer: string; ex?: Row; label?: Record<string, { en: string; np: string; pic: string }> }

const near = (c: Card) => {
  const list = c.item ? c.item.list.words.map((w) => itemOf(w.fr)!) : allItems
  const same = c.item ? list.filter((w) => w.cat === c.item!.cat) : []
  return [...shuffle(same), ...shuffle(list.filter((w) => !same.includes(w)))].filter((w) => w.fr !== c.fr && w.en !== c.en && w.np !== c.np)
}
const lower = (s: string) => (/^\p{Lu}\p{Ll}/u.test(s) && !/^(Web|Noël|Canada|Québec|Montréal|Inde)/.test(s) ? s[0].toLowerCase() + s.slice(1) : s)
const marked = (m: string) => lower([...m.matchAll(/\[([^\]]+)\]/g)].map((x) => x[1]).join(' … '))

/** Nouns that are plainly un or une */
export const hasGender = (c: Card) => !!c.item && !!c.item.g && /^(le |la |l')/.test(c.fr)
let n = 0
export function ask(c: Card, kind: Kind): Q {
  const base = { id: `${kind}-${n++}`, kind, c }
  if (kind === 'gender') return { ...base, options: ['un', 'une'], answer: c.item!.g === 'm' ? 'un' : 'une' }
  if (kind === 'mean' || kind === 'hear') {
    const others: Item[] = []
    for (const w of near(c)) if (others.length < 3 && !others.some((o) => o.en === w.en || o.np === w.np)) others.push(w)
    const all = [...others.map((w) => ({ fr: w.fr, en: w.en, np: w.np, pic: picOf(w) })), c]
    return { ...base, options: shuffle(all.map((x) => x.fr)), answer: c.fr, label: Object.fromEntries(all.map((x) => [x.fr, { en: x.en, np: x.np, pic: x.pic }])) }
  }
  if (kind === 'gap' && c.ex.length) {
    const ex = shuffle(c.ex)[0]
    const answer = marked(ex[0])
    const others: string[] = []
    for (const w of near(c)) {
      const o = marked(shuffle(examplesOf(w.fr))[0]?.[0] ?? '')
      if (o && o !== answer && !others.includes(o)) others.push(o)
      if (others.length === 3) break
    }
    return { ...base, ex, options: shuffle([answer, ...others]), answer }
  }
  return { ...base, kind: kind === 'gap' ? 'write' : kind, options: [], answer: typed(c.fr) }
}

/** Meet 3, choose 3, meet 3, choose 3, then hear, fill the gap and write all. Easy to hard, with a pause before each repeat. */
export function lessonOf(cards: Card[]): Q[] {
  const parts = [cards.slice(0, 3), cards.slice(3)].filter((p) => p.length)
  return [
    ...parts.flatMap((p) => [...p.map((c) => ask(c, 'meet')), ...shuffle(p).map((c) => ask(c, 'mean'))]),
    ...shuffle(cards).map((c) => ask(c, 'hear')),
    ...shuffle(cards).map((c) => ask(c, 'gap')),
    ...shuffle(cards).map((c) => ask(c, 'write')),
  ]
}
/** The longer you remember a word, the harder its question */
export const reviewOf = (s: SavedWord): Q => ask(cardOfSaved(s), s.box <= 1 ? 'mean' : s.box === 2 ? 'hear' : s.box === 3 ? 'gap' : 'write')

/** Next new words: must-know words first, in the order of the themes */
export const newWords = (words: Item[], learned: (fr: string) => boolean, max = 6) =>
  words.filter((w) => !learned(w.fr)).map((w, i) => [w.p * 1000 + i, w] as const).sort((a, b) => a[0] - b[0]).slice(0, max).map((x) => x[1])
export { clean }
