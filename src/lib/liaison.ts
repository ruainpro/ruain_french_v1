// Builds linking exercises from the lines in data/units/liaison.ts.
import { BRIDGES, HEAR, LIAISON_QUIZ, PAIRS, type Light, type LinkTag, type Pair } from '../data/units/liaison'
import type { Text } from '../data/levels/types'
import { grade, shuffle, type Grade } from './spelling'

export const clean = (s: string) => s.replaceAll('‿', ' ')
/** « Nous‿avons deux‿enfants. » → its words, and for each gap: is there a bridge? */
export const bridge = (s: string) => ({ words: s.split(/[ ‿]/), links: [...s].filter((c) => c === ' ' || c === '‿').map((c) => c === '‿') })

export type Kind = 'mcq' | 'sound' | 'light' | 'hear' | 'bridge' | 'write'
export interface Item {
  kind: Kind
  tag: LinkTag
  show?: string
  question?: Text
  /** Played when the question opens (listening only) */
  say?: string
  /** Empty = the learner types, or builds bridges */
  options: string[]
  answer: string
  /** The right French (with ‿ for a sentence), its meaning, and the reason */
  fr?: string
  en?: string
  np?: string
  why?: Text
  pair?: Pair
}
export const NONE = 'No link'

/** Take the skills in turn, so that a round never trains one skill only */
const spread = <X>(all: X[], n: number, by: (x: X) => string): X[] => {
  const groups = new Map<string, X[]>()
  for (const x of shuffle(all)) groups.set(by(x), [...(groups.get(by(x)) ?? []), x])
  const out: X[] = []
  for (let i = 0; out.length < Math.min(n, all.length); i++) for (const list of groups.values()) if (list[i] && out.length < n) out.push(list[i])
  return shuffle(out)
}
const base = (p: Pair) => ({ tag: p.tag, show: `${p.a} + ${p.b}`, fr: p.out, en: p.en, np: p.np, why: p.why, pair: p })
/** The sound a learner would expect from the spelling: s, d, f, ks */
const trap = (p: Pair) => ({ s: 's', x: 'ks', d: 'd', f: 'f' } as Record<string, string>)[p.a.slice(-1)]
const SOUNDS = ['z', 't', 'n', 'v', 'k', 'r']
export const soundItems = (n: number): Item[] => spread(PAIRS.filter((p) => p.light !== 'maybe'), n, (p) => p.group).map((p) => {
  const answer = p.sound ?? NONE
  const near = [answer, NONE, trap(p)].filter((x): x is string => !!x)
  return { ...base(p), kind: 'sound', answer, options: shuffle([...new Set([...near, ...shuffle(SOUNDS)])].slice(0, 4)) }
})
export const lightItems = (n: number): Item[] => spread(PAIRS, n, (p) => p.light).map((p) => ({ ...base(p), kind: 'light', tag: 'when', answer: p.light, options: ['go', 'maybe', 'stop'] satisfies Light[] }))
export const hearItems = (n: number): Item[] => spread(HEAR, n, (h) => h.tag).map((h) => { const say = shuffle(h.set)[0]; return { kind: 'hear', tag: h.tag, say, options: h.set, answer: say, fr: say, en: h.en, np: h.np } })
export const bridgeItems = (n: number): Item[] => shuffle(BRIDGES).slice(0, n).map((b) => ({ kind: 'bridge', tag: 'when', options: [], answer: bridge(b.s).links.flatMap((x, i) => (x ? [i] : [])).join(','), fr: b.s, en: b.en, np: b.np, why: b.why }))
export const writeItems = (n: number): Item[] => spread(PAIRS.filter((p) => p.light === 'go' && p.out.length <= 18), n, (p) => p.group).map((p) => ({ ...base(p), kind: 'write', show: undefined, say: p.out, options: [], answer: p.out }))
export const testItems = (): Item[] => [
  ...spread(LIAISON_QUIZ, 6, (q) => q.tag).map((q): Item => ({ kind: 'mcq', tag: q.tag, question: { en: q.question, np: q.questionNp ?? '' }, options: shuffle(q.options), answer: q.answer, why: { en: q.why ?? '', np: q.whyNp ?? '' } })),
  ...soundItems(5), ...lightItems(3), ...hearItems(2), ...bridgeItems(2), ...writeItems(2),
]

/** `heard`: the learner wrote the linking sound: « les zamis » */
export type LinkGrade = Grade | 'heard'
export function gradeLink(typed: string, p: Pair): LinkGrade {
  const g = grade(typed, p.out)
  if (g === 'right' || g === 'accent') return g
  const wrote = [`${p.a} ${p.sound}${p.b}`, `${p.a} ${p.sound}-${p.b}`, `${p.a} ${p.sound} ${p.b}`]
  return wrote.some((w) => ['right', 'accent'].includes(grade(typed, w))) ? 'heard' : g
}
