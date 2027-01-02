// Builds the exercises of the nose-sound lessons from the lines in data/units/nasal.ts.
import { NOSE, plainNose, type Gap, type Hear, type NoseId, type NoseTag } from '../data/units/nasal'
import type { Row, Text } from '../data/levels/types'
import { grade, shuffle, type Grade } from './spelling'

export type Kind = 'mcq' | 'nose' | 'hear' | 'gap' | 'tap' | 'write'
export interface Item {
  kind: Kind
  tag: NoseTag
  /** Big text above the answers */
  show?: string
  question?: Text
  /** Played when the question opens (listening only) */
  say?: string
  /** Empty = the learner types, or taps words */
  options: string[]
  answer: string
  /** The right French, its meaning and the reason. A tap sentence keeps its [marks]. */
  fr?: string
  en?: string
  np?: string
  why?: Text
  /** Words to compare after the answer */
  set?: string[]
}

const WHY = {
  m: { en: 'The next letter is b or p, so write m. The sound does not change.', np: 'पछाडिको अक्षर b वा p हो, त्यसैले m। आवाज बदलिँदैन।' },
  n: { en: 'The next letter is not b or p, so write n.', np: 'पछाडिको अक्षर b वा p होइन, त्यसैले n।' },
  double: { en: 'You hear a real n or m, so the letter is double and the nose sound stops.', np: 'साँचो न वा म सुनिन्छ, त्यसैले अक्षर दोहोरो हुन्छ र नाके आवाज हुँदैन।' },
  end: { en: 'No e after the n: you hear the nose sound.', np: 'n पछि e छैन: नाके आवाज सुनिन्छ।' },
  fem: { en: 'An e comes after the n: you hear a real n.', np: 'n पछि e छ: साँचो न सुनिन्छ।' },
  verb: { en: 'After il, elle or ça, the verb ends in -ient. The t is silent.', np: 'il, elle वा ça पछि क्रिया -ient मा सकिन्छ। t मौन।' },
  oi: { en: 'No nose sound here: oi = वा.', np: 'यहाँ नाके आवाज छैन: oi = वा।' },
  faim: { en: 'faim is the one common word with aim.', np: 'aim भएको सामान्य शब्द faim मात्र हो।' },
}
const whyGap = ({ answer: a, options }: Gap) => (options
  ? a === 'aim' ? WHY.faim : a === 'um' ? WHY.m : a === 'ient' ? WHY.verb : a === 'oi' ? WHY.oi : a.endsWith('e') ? WHY.fem : WHY.end
  : a.length > 2 ? WHY.double : a.endsWith('m') ? WHY.m : WHY.n)
/** Same nose sound, spelled another way: an ↔ en ↔ am ↔ em, on ↔ om, in ↔ im ↔ ain ↔ ein ↔ yn, un ↔ um */
const ear = (s: string) => s.toLowerCase().replace(/ien(?=[st]?$)/g, 'yI').replace(/([ae]i|i|y)([nm])(?![aeiouyéèêhnm])/g, 'I').replace(/u([nm])(?![aeiouyéèêhnm])/g, 'U').replace(/[ae]([nm])(?![aeiouyéèêhnm])/g, 'A').replace(/o([nm])(?![aeiouyéèêhnm])/g, 'O')
export type NoseGrade = Grade | 'heard'
export function gradeNose(typed: string, answer: string): NoseGrade {
  const g = grade(typed, answer)
  return g !== 'right' && g !== 'accent' && ['right', 'accent'].includes(grade(ear(typed), ear(answer))) ? 'heard' : g
}

/** The words of a sentence, and which of them have the nose sound */
export const tapWords = (s: string) => s.split(' ').filter((w) => /\p{L}/u.test(w)).map((w) => ({ w: plainNose(w), hit: w.includes('[') }))
const row = ([fr, en, np]: Row) => ({ fr, en, np })

/** Words that show the lesson's sound, and words with a real n or m */
const pool = (id: NoseId) => {
  const pats = NOSE[id].signs.flatMap((s) => s.patterns.map((p) => ({ s: s.id, p })))
  const pick = (ok: (x: (typeof pats)[number]) => boolean) => pats.filter(ok).flatMap(({ p }) => p.words.map((w) => ({ w, why: p.rule })))
  return { nose: pick((x) => !['x', 'same'].includes(x.s)), real: pick((x) => /^x-/.test(x.p.id)) }
}
export const noseItems = (id: NoseId, n: number): Item[] => {
  const { nose, real } = pool(id)
  const half = Math.round(n / 2)
  return shuffle([...shuffle(nose).slice(0, n - half).map((x) => ({ ...x, a: 'nose' })), ...shuffle(real).slice(0, half).map((x) => ({ ...x, a: 'n' }))])
    .map(({ w, why, a }) => ({ kind: 'nose', tag: 'nose', show: w.fr, options: ['nose', 'n'], answer: a, fr: w.fr, en: w.en, np: w.np, why }))
}
const heard = (h: Hear): Item => { const say = shuffle(h.set)[0]; return { kind: 'hear', tag: 'ear', say, options: h.set, answer: say, set: h.set, en: h.en, np: h.np } }
export const hearItems = (id: NoseId, n: number): Item[] => shuffle(NOSE[id].hear).slice(0, n).map(heard)
export const gapItems = (id: NoseId, n: number): Item[] => shuffle(NOSE[id].gaps).slice(0, n).map((g) => {
  // an and en sound the same, so the choice is only n or m: that one can be worked out
  const options = g.options ?? (id === 'on' ? ['on', 'om', 'onn', 'omm'] : [`${g.answer[0]}n`, `${g.answer[0]}m`])
  return { kind: 'gap', tag: 'spell', show: g.word.replace('_', '__'), options, answer: g.answer, fr: g.word.replace('_', g.answer), en: g.en, np: g.np, why: whyGap(g) }
})
export const tapItems = (id: NoseId, n: number): Item[] => shuffle(NOSE[id].taps).slice(0, n).map((r) => ({ kind: 'tap', tag: 'read', options: [], answer: tapWords(r[0]).flatMap((x, i) => (x.hit ? [i] : [])).join(','), ...row(r) }))
export const writeItems = (id: NoseId, n: number): Item[] => shuffle(NOSE[id].gaps.filter((g) => g.word.length > 3)).slice(0, n).map((g) => { const fr = g.word.replace('_', g.answer); return { kind: 'write', tag: 'spell', say: fr, options: [], answer: fr, fr, en: g.en, np: g.np, why: whyGap(g) } })
export const testItems = (id: NoseId): Item[] => [
  ...shuffle(NOSE[id].quiz).slice(0, 6).map((q): Item => ({ kind: 'mcq', tag: q.tag, question: { en: q.question, np: q.questionNp ?? '' }, options: shuffle(q.options), answer: q.answer, why: { en: q.why ?? '', np: q.whyNp ?? '' } })),
  ...noseItems(id, 4), ...hearItems(id, 3), ...gapItems(id, 3), ...tapItems(id, 2), ...writeItems(id, 2),
]
