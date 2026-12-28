// Builds élision exercises from the lines in data/units/elision.ts.
import { COMBOS, ELISION_QUIZ, HEAR, JUDGE, type Combo, type ElisionTag } from '../data/units/elision'
import type { Text } from '../data/levels/types'
import { grade, shuffle, type Grade } from './spelling'

/** « l{e}'hôpital » → « l'hôpital » */
export const clean = (s: string) => s.replace(/\{[^}]*\}/g, '')
export type Kind = 'mcq' | 'cut' | 'hide' | 'hear' | 'judge' | 'write'
export interface Item {
  kind: Kind
  tag: ElisionTag
  /** Big text of the question */
  show?: string
  question?: Text
  /** Played when the question opens (listening only) */
  say?: string
  /** Empty = the learner types the answer */
  options: string[]
  answer: string
  /** The right French, its meaning, and the reason */
  fr?: string
  en?: string
  np?: string
  why?: Text
  combo?: Combo
}
export const RIGHT = 'Right'
export const WRONG = 'Wrong'

/** A round never has the same skill only: take the skills in turn */
const spread = <X extends { tag: string }>(all: X[], n: number): X[] => {
  const by = new Map<string, X[]>()
  for (const x of shuffle(all)) by.set(x.tag, [...(by.get(x.tag) ?? []), x])
  const out: X[] = []
  for (let i = 0; out.length < Math.min(n, all.length); i++) for (const list of by.values()) if (list[i] && out.length < n) out.push(list[i])
  return shuffle(out)
}
const base = (c: Combo) => ({ tag: c.tag, fr: c.out, en: c.en, np: c.np, why: c.why, combo: c })
export const cutItems = (n: number): Item[] => spread(COMBOS, n).map((c) => ({ ...base(c), kind: 'cut', show: `${c.a} + ${c.b}`, options: shuffle([...new Set([c.out, c.cutForm, c.keepForm])]), answer: c.out }))
export const writeItems = (n: number): Item[] => spread(COMBOS.filter((c) => c.out.length <= 18), n).map((c) => ({ ...base(c), kind: 'write', show: `${c.a} + ${c.b}`, options: [], answer: c.out }))

const NEAR: Record<string, string[]> = { le: ['la', 'les'], la: ['le', 'les'], se: ['si', 'ce'], si: ['se', 'ce'], ce: ['se', 'si'], je: ['me', 'le'], me: ['ma', 'ne'], te: ['tu', 'de'], ne: ['me', 'je'], de: ['du', 'des'], que: ['qui', 'quoi'] }
/** « je l'aime » can hide le or la, so it is left out */
export const HIDE = COMBOS.filter((c) => c.kind === 'cut' && c.pattern !== 'l-v' && c.a.split(' ').at(-1)! in NEAR)
export const hideItems = (n: number): Item[] => spread(HIDE, n).map((c) => {
  const word = c.a.split(' ').at(-1)!
  return { ...base(c), kind: 'hide', show: c.out, options: shuffle([word, ...NEAR[word]]), answer: word }
})
export const hearItems = (n: number): Item[] => spread(HEAR, n).map((h) => { const say = shuffle(h.set)[0]; return { kind: 'hear', tag: h.tag, say, options: h.set, answer: say, fr: say, en: h.en, np: h.np } })
/** The reason comes from the longest known pair inside the sentence */
const whyOf = (fr: string, tag: ElisionTag) => COMBOS.filter((c) => c.tag === tag && fr.toLowerCase().includes(c.out)).sort((a, b) => b.out.length - a.out.length)[0]?.why
export const judgeItems = (n: number): Item[] => {
  const good = shuffle(Array.from({ length: n }, (_, i) => i < Math.floor(n / 2)))
  return spread(JUDGE, n).map((j, i) => ({ kind: 'judge', tag: j.tag, show: good[i] ? j.good : j.bad, options: [RIGHT, WRONG], answer: good[i] ? RIGHT : WRONG, fr: j.good, en: j.en, np: j.np, why: whyOf(j.good, j.tag) }))
}
export const testItems = (): Item[] => [
  ...spread(ELISION_QUIZ, 6).map((q): Item => ({ kind: 'mcq', tag: q.tag, question: { en: q.question, np: q.questionNp ?? '' }, options: shuffle(q.options), answer: q.answer, why: { en: q.why ?? '', np: q.whyNp ?? '' } })),
  ...cutItems(5), ...hideItems(3), ...hearItems(2), ...judgeItems(2), ...writeItems(2),
]

/** `mark`: only the apostrophe is missing or misplaced · `crash`: the vowel was not cut · `over`: cut where French does not */
export type ElisionGrade = Grade | 'mark' | 'crash' | 'over'
export function gradeElision(typed: string, c: Combo): ElisionGrade {
  const g = grade(typed, c.out)
  if (g !== 'wrong') return g
  if (c.kind !== 'keep' && grade(typed, c.keepForm) === 'right') return 'crash'
  if (c.kind !== 'cut' && grade(typed, c.cutForm) === 'right') return 'over'
  const flat = (s: string) => s.replace(/['’\s]/g, '')
  return grade(flat(typed), flat(c.out)) === 'right' ? 'mark' : 'wrong'
}
