// Builds spelling exercises: how a word is said letter by letter, believable misspellings, and a kind check of what was typed.
import { COMBOS, LETTERS, spellOut, type Spelled } from '../data/units/letters'
import { PLAIN, type SpellTag, type SpellWord } from '../data/units/spelling'
import { frToDev } from './devanagari'

export const shuffle = <X,>(a: readonly X[]) => a.map((x) => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map((x) => x[1])
export const bare = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
/** What the learner reads: « b, e, deux elle, e » */
export const sayText = (w: string) => spellOut(w).map((p) => p.say).join(', ')
/** What the voice gets. It reads « qu » as a word, so ask for the same sound written « ku » */
export const sayVoice = (w: string) => spellOut(w).map((p) => p.say.replace(/\bqu\b/, 'ku')).join(', ')
const NAME = new Map(LETTERS.map((l) => [l.name, l.dev]))
export const partDev = (p: Spelled) => {
  const two = p.say.startsWith('deux ')
  const rest = two ? p.say.slice(5) : p.say
  return (two ? 'दु ' : '') + (NAME.get(rest) ?? frToDev(rest))
}

const SWAP: Record<string, string> = { g: 'j', j: 'g', i: 'e', e: 'i', b: 'v', v: 'b' }
const NEAR: Record<string, string> = { m: 'n', n: 'm', a: 'e', o: 'a' }
const like = (from: string, to: string) => (from === from.toLocaleLowerCase('fr') ? to : to.toLocaleUpperCase('fr'))
/** Misspellings that a learner could really write, with the point each one tests */
export function variants(word: string): { w: string; tag: SpellTag }[] {
  const out = new Map<string, SpellTag>()
  const ch = [...word]
  const put = (i: number, n: number, s: string, tag: SpellTag) => { const v = [...ch.slice(0, i), s, ...ch.slice(i + n)].join(''); if (v !== word && !out.has(v)) out.set(v, tag) }
  ch.forEach((c, i) => {
    const low = c.toLocaleLowerCase('fr')
    const combo = COMBOS.find((x) => x.out === low)
    const next = ch[i + 1]?.toLocaleLowerCase('fr')
    const prev = ch[i - 1]?.toLocaleLowerCase('fr')
    if (combo) {
      put(i, 1, like(c, combo.base), 'accent')
      COMBOS.filter((x) => x.base === combo.base && x.out !== low && !'üÿ'.includes(x.out)).forEach((x) => put(i, 1, like(c, x.out), 'accent'))
      return
    }
    if (next === low) return put(i, 2, c, 'double')
    if (prev === low) return
    if (prev && next && 'flmnprst'.includes(low) && /[aeiouy]/.test(bare(prev)) && /[aeiouy]/.test(bare(next))) put(i, 1, c + low, 'double')
    if (low === 'e' && next && !'nmx'.includes(next)) put(i, 1, like(c, 'é'), 'accent')
    if (SWAP[low]) put(i, 1, like(c, SWAP[low]), 'letter')
    if (c === '-') put(i, 1, ' ', 'sign')
  })
  // Words with few traps (Moncton): mix up M and N, then double a letter
  if (out.size < 3) ch.forEach((c, i) => { const x = NEAR[c.toLocaleLowerCase('fr')]; if (x && ch[i - 1] !== c && ch[i + 1] !== c) put(i, 1, like(c, x), 'letter') })
  if (out.size < 3) ch.forEach((c, i) => { if (i && 'lmnprst'.includes(c) && ch[i - 1] !== c && ch[i + 1] !== c) put(i, 1, c + c, 'double') })
  return [...out].map(([w, tag]) => ({ w, tag }))
}

/** What the word mostly trains */
export const tagOf = (w: string): SpellTag => {
  if (/[@._\d-]/.test(w)) return 'sign'
  const parts = spellOut(w)
  if (parts.some((p) => p.say.startsWith('deux '))) return 'double'
  return parts.some((p) => /accent|tréma|cédille/.test(p.say)) ? 'accent' : 'letter'
}

export interface PickItem { word: SpellWord; options: string[]; tag: SpellTag }
export const pickItems = (n: number): PickItem[] => shuffle(PLAIN).slice(0, n).map((word) => {
  const v = shuffle(variants(word.w)).slice(0, 3)
  return { word, options: shuffle([word.w, ...v.map((x) => x.w)]), tag: v[0].tag }
})

export interface JudgeItem { word: SpellWord; /** the word that is really spelled aloud */ said: string; same: boolean; tag: SpellTag }
/** About half are right, never all the same */
export const judgeItems = (n: number): JudgeItem[] => {
  const same = shuffle(Array.from({ length: n }, (_, i) => i < Math.floor(n / 2)))
  return shuffle(PLAIN).slice(0, n).map((word, i) => {
    const v = shuffle(variants(word.w))[0]
    return { word, said: same[i] ? word.w : v.w, same: same[i], tag: same[i] ? tagOf(word.w) : v.tag }
  })
}

export interface BuildItem { word: SpellWord; answer: string[]; tiles: string[] }
export const buildItems = (n: number): BuildItem[] => shuffle(PLAIN.filter((x) => { const k = spellOut(x.w).length; return k >= 3 && k <= 8 && tagOf(x.w) !== 'letter' })).slice(0, n).map((word) => {
  const answer = spellOut(word.w).map((p) => p.say)
  // Wrong tiles come from the misspellings of the same word
  const extra = [...new Set(shuffle(variants(word.w)).flatMap((v) => spellOut(v.w).map((p) => p.say)))].filter((s) => !answer.includes(s)).slice(0, 3)
  return { word, answer, tiles: shuffle([...answer, ...extra]) }
})

export type Grade = 'right' | 'accent' | 'double' | 'wrong'
const norm = (s: string) => s.normalize('NFC').replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim().toLocaleLowerCase('fr')
const single = (s: string) => s.replace(/(\p{L})\1/gu, '$1')
/** Postal codes count with or without the space */
export function grade(typed: string, answer: string): Grade {
  const code = /^\p{L}\d\p{L} ?\d\p{L}\d$/u.test(answer)
  const [a, b] = [typed, answer].map((s) => (code ? norm(s).replace(/ /g, '') : norm(s)))
  if (a === b) return 'right'
  if (bare(a) === bare(b)) return 'accent'
  return single(bare(a)) === single(bare(b)) ? 'double' : 'wrong'
}
