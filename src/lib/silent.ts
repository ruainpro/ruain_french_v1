// Builds silent-letter exercises from words written with their silent letters in brackets: « peti(t) ».
import { DIFF, SAME, SILENT_QUIZ, SILENT_SIGNS, TAG_OF_SIGN, type Pair, type SilentTag } from '../data/units/silent'
import type { QuizQuestion } from '../types'
import { grade, shuffle, type Grade } from './spelling'

export const clean = (s: string) => s.replace(/[()·]/g, '')
/** Letter by letter: is it silent? */
export const cells = (marked: string) => {
  let mute = false
  const out: { c: string; mute: boolean }[] = []
  for (const c of marked.replace(/·/g, '')) { if (c === '(') mute = true; else if (c === ')') mute = false; else out.push({ c, mute }) }
  return out
}

export interface SWord { m: string; en: string; np: string; tag: SilentTag }
const bank = (skip: string[]): SWord[] => SILENT_SIGNS.flatMap((s) => s.patterns.filter((p) => !skip.includes(p.id)).flatMap((p) => p.words.map((w) => ({ m: w.syl.replace(/·/g, ''), en: w.en, np: w.np, tag: TAG_OF_SIGN[s.id] }))))
const noArticle = (m: string) => m.replace(/^(le|la) |^l'/i, '')

/** Words to mark letter by letter. No double letters (is the second L silent?) and no e that may or may not be said. */
export const TAP = bank(['e-mid']).map((w) => ({ ...w, m: noArticle(w.m) })).filter((w) => !/(\p{L})\1/u.test(clean(w.m)) && clean(w.m).length <= 14)
/** Words whose last letter is a consonant (not n, m: they make a nose sound) */
export const LAST = bank(['e-mid', 'plural', 'ent-verb', 'ez']).map((w) => ({ ...w, m: noArticle(w.m) })).filter((w) => /[bcdfglprstxz]$/.test(clean(w.m)) && !clean(w.m).includes(' '))
export const lastSpoken = (m: string) => !m.endsWith(')')
export const WRITE = bank(['e-mid', 'h-asp', 'mid', 'loud']).filter((w) => w.m.includes('(') && clean(w.m).length <= 13)

export type Item =
  | { kind: 'mcq'; q: QuizQuestion; tag: SilentTag }
  | { kind: 'tap'; w: SWord; tag: SilentTag }
  | { kind: 'last'; w: SWord; tag: SilentTag }
  | { kind: 'pair'; p: Pair; same: boolean; tag: SilentTag }
  | { kind: 'hear'; p: Pair; said: string; tag: SilentTag }
  | { kind: 'write'; w: SWord; tag: SilentTag }
const pairTag = (p: Pair): SilentTag => (/^ils? /.test(p.a) || /[rz]\)|é$/.test(p.a + p.b) ? 'verb' : 'e')

/** Different skills in every round: one word per skill first, then the rest */
const spread = (all: SWord[], n: number) => {
  const mix = shuffle(all)
  const first = [...new Set(mix.map((w) => w.tag))].map((x) => mix.find((w) => w.tag === x)!)
  return shuffle([...first, ...mix.filter((w) => !first.includes(w))].slice(0, n))
}
export const tapItems = (n: number): Item[] => spread(TAP, n).map((w) => ({ kind: 'tap', w, tag: w.tag }))
export const lastItems = (n: number): Item[] => {
  const [loud, quiet] = [true, false].map((k) => shuffle(LAST.filter((w) => lastSpoken(w.m) === k)))
  return shuffle([...loud.slice(0, Math.floor(n / 2)), ...quiet.slice(0, Math.ceil(n / 2))]).map((w) => ({ kind: 'last', w, tag: w.tag }))
}
export const pairItems = (n: number): Item[] => shuffle([...shuffle(SAME).slice(0, n / 2).map((p) => ({ p, same: true })), ...shuffle(DIFF).slice(0, n / 2).map((p) => ({ p, same: false }))]).map((x) => ({ kind: 'pair', ...x, tag: pairTag(x.p) }))
export const hearItems = (n: number): Item[] => shuffle(DIFF).slice(0, n).map((p) => ({ kind: 'hear', p, said: Math.random() < 0.5 ? p.a : p.b, tag: pairTag(p) }))
export const writeItems = (n: number): Item[] => spread(WRITE, n).map((w) => ({ kind: 'write', w, tag: w.tag }))
export const testItems = (): Item[] => [
  ...shuffle(SILENT_QUIZ).slice(0, 6).map(({ tag, ...q }): Item => ({ kind: 'mcq', tag, q: { ...q, options: shuffle(q.options) } })),
  ...tapItems(5), ...lastItems(4), ...hearItems(3), ...writeItems(2),
]

/** `sound`: everything you hear is there, only silent letters are missing or wrong */
export type SilentGrade = Grade | 'sound'
export function gradeSilent(typed: string, marked: string): SilentGrade {
  const full = clean(marked)
  const g = grade(typed, full)
  if (g !== 'wrong') return g
  const short = grade(typed, clean(noArticle(marked)))
  if (short !== 'wrong') return short
  const spoken = (m: string) => cells(m).filter((x) => !x.mute).map((x) => x.c).join('')
  return [marked, noArticle(marked)].some((m) => grade(typed, spoken(m)) === 'right') ? 'sound' : 'wrong'
}
