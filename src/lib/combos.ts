// Practice and test questions for /my/combinations, made from the teams in data/combos.ts.
import { COMBOS_ALL, GROUPS, JOIN_QS, plainCombo, type Combo, type ComboGroupId } from '../data/combos'
import type { Row, Text } from '../data/levels/types'
import { shuffle } from './spelling'

export type ComboKind = 'sound' | 'letters' | 'same' | 'join' | 'write'
export interface ComboItem { kind: ComboKind; group: ComboGroupId; combo: Combo; answer: string; options: string[]; word: Row; /** Second word of "same sound?" */ other?: Row; /** What the question shows */ show?: string; parts?: [string, string] }

const one = (c: Combo) => /^[\p{L}\p{M}]+$/u.test(c.dev)
/** Teams with one clear sound. The others show a pattern (h, x, double letters, man and woman …). */
const CLEAR = COMBOS_ALL.filter((c) => c.group !== 'joins' && one(c) && !/^(onn|double|i \+ vowel|ay)/.test(c.letters))
const letters = (w: Row) => w[0].match(/\[(.+?)\]/)![1]
const single = (w: Row) => !/[ ‿?]/.test(w[0])
const pick = <X,>(a: readonly X[]) => a[Math.floor(Math.random() * a.length)]
const soundOf = (c: Combo) => `${c.dev} · ${c.say}`
/** First from the same group, then from the others: different sound, no repeats */
const others = (c: Combo, value: (x: Combo) => string, n: number) => {
  const pool = [...shuffle(CLEAR.filter((x) => x.group === c.group)), ...shuffle(CLEAR.filter((x) => x.group !== c.group))].filter((x) => x.dev !== c.dev)
  const seen = new Set<string>([value(c)]), devs = new Set<string>()
  return pool.filter((x) => { const v = value(x); if (seen.has(v) || devs.has(x.dev)) return false; seen.add(v); devs.add(x.dev); return true }).slice(0, n).map(value)
}
export const soundItem = (c: Combo): ComboItem => {
  const word = pick(c.words)
  return { kind: 'sound', group: c.group, combo: c, answer: soundOf(c), options: shuffle([soundOf(c), ...others(c, soundOf, 3)]), word, show: word[0] }
}
export const lettersItem = (c: Combo): ComboItem => {
  const word = pick(c.words.filter(single))
  const right = letters(word).toLowerCase()
  const wrong = new Set<string>()
  for (const x of others(c, (y) => y.id, 12)) {
    const l = letters(pick(COMBOS_ALL.find((y) => y.id === x)!.words)).toLowerCase()
    if (l !== right && wrong.size < 3) wrong.add(l)
  }
  return { kind: 'letters', group: c.group, combo: c, answer: right, options: shuffle([right, ...wrong]), word, show: word[0].replace(/\[.+?\]/, ' ___ ') }
}
const sameItem = (yes: boolean): ComboItem => {
  for (;;) {
    const a = pick(CLEAR)
    const b = pick(CLEAR.filter((x) => x.id !== a.id && (yes ? x.dev === a.dev && x.say === a.say : x.group === a.group && x.dev !== a.dev)))
    if (b) return { kind: 'same', group: a.group, combo: a, answer: yes ? 'same' : 'different', options: ['same', 'different'], word: pick(a.words), other: pick(b.words) }
  }
}
export const joinItems = (n: number): ComboItem[] => shuffle(JOIN_QS).slice(0, n).map((q) => ({
  kind: 'join', group: 'joins', combo: COMBOS_ALL.find((c) => c.id === q.combo)!, answer: q.right, options: shuffle([q.right, ...q.wrong]), word: [q.right, q.en, q.np], parts: [q.a, q.b],
}))
export const writeItem = (c: Combo): ComboItem => {
  const word = pick(c.words.filter(single))
  return { kind: 'write', group: c.group, combo: c, answer: plainCombo(word[0]), options: [], word }
}
const some = (n: number) => shuffle(CLEAR).slice(0, n)
export const MAKE: Record<ComboKind, () => ComboItem[]> = {
  sound: () => some(8).map(soundItem),
  letters: () => some(8).map(lettersItem),
  same: () => shuffle([true, true, true, true, false, false, false, false]).map(sameItem),
  join: () => joinItems(8),
  write: () => some(6).map(writeItem),
}
/** 20 questions: 4 from each part of the page */
export const comboTest = (): ComboItem[] => GROUPS.flatMap((g) => (g.id === 'joins' ? joinItems(4) : shuffle(CLEAR.filter((c) => c.group === g.id)).slice(0, 4).map((c, i) => [soundItem, lettersItem, lettersItem, writeItem][i](c))))
/** « à la gare » does not change: there the tip gives the reason, not the rule */
export const whyOf = (x: ComboItem): Text => (x.combo.id.startsWith('joins:à') && x.parts?.join(' ') === x.answer ? x.combo.tip : x.combo.how)
