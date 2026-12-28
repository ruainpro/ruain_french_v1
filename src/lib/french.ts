// What is French on this site? Built once from the lessons themselves, so English words never get a French sound.
import { lessons } from '../data/lessons'
import { LEVELS } from '../data/levels'
import { UNITS } from '../data/units'
import { SIGNS } from '../data/units/wordbank'
import { allListWords } from '../data/vocab'

export interface Meaning { en: string; np: string }

const NEPALI = /[\u0900-\u097F]/
const tidy = (s: string) => s.toLowerCase().replace(/’/g, "'").replace(/\(.*?\)/g, ' ').replace(/[.,!?;:«»"…]/g, ' ').replace(/\s+/g, ' ').trim()
const wordsOf = (s: string) => tidy(s).match(/[\p{Script=Latin}]+/gu) ?? []

let words: Set<string> | null = null
let meanings: Map<string, Meaning>
// Same spelling in English, used as English in the lessons
const ENGLISH = new Set('place person city scene event reason result job the verb noun adjective stem ending idea'.split(' '))

function build() {
  words = new Set(['maya', 'sunil'])
  meanings = new Map()
  const add = (fr: string, en: string, np: string) => {
    if (NEPALI.test(fr) || !fr) return
    wordsOf(fr).forEach((w) => (w.length > 1 || /[aàyô]/.test(w)) && words!.add(w))
    const key = tidy(fr)
    if (!meanings.has(key)) meanings.set(key, { en, np })
    const bare = key.replace(/^(le|la|les|un|une|des) |^l'/, '')
    if (bare !== key && !meanings.has(bare)) meanings.set(bare, { en, np })
  }
  const walk = (x: unknown): void => {
    if (Array.isArray(x)) {
      // [French, English, Nepali] or [emoji, French, English, Nepali]
      const row = x.length === 4 && typeof x[0] === 'string' && !/\p{L}/u.test(x[0]) ? x.slice(1) : x
      if (row.length >= 3 && row.slice(0, 3).every((s) => typeof s === 'string') && NEPALI.test(row[2]) && !NEPALI.test(row[1])) add(row[0], row[1], row[2])
      else x.forEach(walk)
    } else if (x && typeof x === 'object') {
      const o = x as Record<string, unknown>
      if (typeof o.fr === 'string' && typeof o.en === 'string') add(o.fr, o.en, typeof o.np === 'string' ? o.np : '')
      Object.values(o).forEach(walk)
    }
  }
  ;[allListWords, lessons, LEVELS, UNITS, SIGNS].forEach(walk)
}

/** True when every word of the text is a French word taught on this site. */
export function isFrench(text: string): boolean {
  if (!words) build()
  if (NEPALI.test(text) || /\d/.test(text)) return false
  const list = wordsOf(text)
  return list.length > 0 && list.every((w) => words!.has(w) && !ENGLISH.has(w)) && !/^[a-z]$/i.test(text.trim())
}

// In an English explanation these are read as English; select them to hear the French
const BOTH = new Set('a an as at in on or me son plus pain sale main table train six long date sport radio taxi photo hotel bus menu pas-de question questions attention station question action nation nature age page image message village orange double simple possible important restaurant client total original animal normal local final point important fruit moment parents parent park film weekend email internet madame monsieur accent accents silent chat car tu-vous the to it is he she we they no or if do so but for from with one two verbs subject sentence rule minute minutes service services science sciences port sort pair pairs case cases sign signs pour dent font fort court content patient surface excellent respect test tests stop zone type types texte note notes part parts plan plans base style mode code problem secret permission profession nation direction conversation information informations transport'.split(' '))
/** For a tap inside an English or Nepali explanation: surely French, not an English word */
export const isFrenchOnly = (word: string) => isFrench(word) && !BOTH.has(tidy(word))

/** Meaning of a word or phrase, when a lesson gives one. */
export function meaningOf(text: string): Meaning | undefined {
  if (!words) build()
  return meanings.get(tidy(text))
}
