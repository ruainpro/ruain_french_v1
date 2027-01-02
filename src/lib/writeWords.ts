// Helpers of the writing practice: is the meaning right, does my own word belong to this combination, and what do we know about it?
import { COMBOS_ALL } from '../data/combos'
import { MORE_WORDS } from '../data/comboWords'
import { SYLLABLE_WORDS } from '../data/syllableWords'
import type { Row } from '../data/levels/types'
import { SIGNS } from '../data/units/wordbank'
import { plainWord } from '../data/wordSets'
import { frToSay } from './devanagari'
import type { Line } from './my'
import { everything } from './practice'
import { bare } from './spelling'

/** « Le Gâteau ! » → « gateau » */
export const wordKey = (s: string) => bare(s.toLowerCase().replace(/[’`]/g, "'").replace(/œ/g, 'oe')).replace(/[.,!?;:«»"]/g, ' ').trim().replace(/\s+/g, ' ').replace(/^(?:les?|la|une?|des) |^l'/, '')

/* ---------- Meaning ---------- */
const npKey = (s: string) => s.normalize('NFC').replace(/\u200c|\u200d|।/g, '').replace(/ी/g, 'ि').replace(/ू/g, 'ु').replace(/ई/g, 'इ').replace(/ऊ/g, 'उ').replace(/[ँं]/g, '').replace(/[शष]/g, 'स').replace(/व/g, 'ब')
const parts = (s: string) => npKey(s.toLowerCase()).replace(/\([^)]*\)/g, ' ').split(/[,;/·]|\bor\b| वा /).map((x) => x.replace(/[.!?'’"«»:…-]/g, ' ').replace(/\s+/g, ' ').trim().replace(/^(?:the|an?|to) (?=.)/, '')).filter(Boolean)
/** One of the meanings is enough, in English or Nepali. Small Nepali spelling differences (ि / ी) are accepted. */
export function meaningOk(typed: string, ...answers: string[]) {
  const ok = new Set(answers.flatMap((a) => [...parts(a), ...parts(a.replace(/[()]/g, ' '))]))
  return parts(typed).some((x) => ok.has(x))
}

/* ---------- Words we know ---------- */
let cache: Map<string, Line> | null = null
/** Every word and sentence of the site with its meaning */
export function dictionary() {
  if (cache) return cache
  const m = new Map<string, Line>()
  const add = (fr: string, en: string, np: string) => { const x = fr.replace(/‿/g, ' ').trim(); const k = wordKey(x); if (k && en && !m.has(k)) m.set(k, { fr: x, en, np }) }
  const rows = (r: Row[]) => r.forEach(([fr, en, np]) => add(plainWord(fr), en, np))
  COMBOS_ALL.forEach((c) => rows(c.words))
  Object.values(MORE_WORDS).forEach(rows)
  Object.values(SYLLABLE_WORDS).forEach(rows)
  SIGNS.forEach((s) => s.patterns.forEach((p) => p.words.forEach((w) => add(w.fr, w.en, w.np))))
  everything().forEach((w) => add(w.fr, w.en, w.np))
  return (cache = m)
}

/* ---------- Does my word belong here? ---------- */
/** `place`: where the letters stand in every word of the set */
export interface Fit { letters: string[]; says: string[]; place: 'any' | 'start' | 'end' | 'whole' }
const MARKED = /(^|[\s'(-])?\[([^\]]+)\]/g
const sayOf = (fr: string) => ` ${frToSay(fr)} `
/** n and m are nose sounds only when no vowel, n or m follows; sc and c say « s » only before e, i, y */
const after = (l: string, f: Fit) => (/[aeiouy][nm]$/.test(l) && f.says.some((s) => /(?:n|hn)$/.test(s)) ? '(?![aeiouyéèêâîôûœnmh])' : /c$/.test(l) && f.says.includes('s') ? '(?=[eiyéèê])' : '')
function has(fr: string, f: Fit) {
  const [a, b] = [f.place === 'start' || f.place === 'whole' ? "(?<=^|[\\s'-])" : '', f.place === 'end' || f.place === 'whole' ? 's?(?=$|[\\s.,!?])' : '']
  return f.letters.some((l) => new RegExp(a + l + after(l, f) + b, 'i').test(fr))
}
export type Verdict = 'ok' | 'letters' | 'sound'
export function fits(fr: string, f: Fit): Verdict {
  if (!f.letters.length || has(fr, f)) return f.says.length && !f.says.some((s) => sayOf(fr).includes(s)) ? 'sound' : 'ok'
  return f.says.length && has(fr, { ...f, says: [] }) ? 'sound' : 'letters'
}
/** Read the rule from the words themselves: the marked letters, their place, and the sound if every word really has it */
export function fitOf(words: Row[], say = ''): Fit {
  const marks = words.flatMap(([fr]) => [...fr.matchAll(MARKED)].map((m) => ({ 2: m[2], start: m[1] !== undefined || m.index === 0, end: /^(?:\([^)]*\))?s?(?=$|[\s.,!?)])/.test(fr.slice(m.index + m[0].length)) })))
  const letters = [...new Set(marks.map((m) => m[2].toLowerCase()))].sort((a, b) => b.length - a.length)
  if (!letters.length || letters.length > 6 || letters.some((l) => !/^\p{L}+$/u.test(l))) return { letters: [], says: [], place: 'any' }
  const start = marks.every((m) => m.start)
  const end = marks.every((m) => m.end)
  const place = start && end ? 'whole' : start ? 'start' : end ? 'end' : 'any'
  const says = letters.some((l) => l.length < 2) ? [] : say.split(/\s*[,/·]\s*|\s+or\s+/).map((x) => x.trim()).filter(Boolean)
  const tries: Fit[] = [{ letters, says, place }, { letters, says: [], place }, { letters, says: [], place: 'any' }]
  return tries.find((f) => words.every(([fr]) => fits(plainWord(fr), f) === 'ok')) ?? { letters: [], says: [], place: 'any' }
}
/** Short words of the site that fit and are not in the list yet. Only when the sound, or an accent, makes the rule certain. */
export function ideas(f: Fit, used: string[]): Line[] {
  if (!f.says.length && !(f.letters.length && f.letters.every((l) => /[éèêëàâîïôûùç]/.test(l)))) return []
  const skip = new Set(used.map(wordKey))
  return [...dictionary()].filter(([k, l]) => !skip.has(k) && l.np && l.fr.split(/[\s']/).length <= 2 && !/[.?!]/.test(l.fr) && fits(l.fr, f) === 'ok').map((x) => x[1])
}
