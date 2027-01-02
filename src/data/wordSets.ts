// Example words in sets: one set per combination, with the meaning of every word. Used under the pictures, in All combinations and in How it is formed.
import type { Row, Text } from './levels/types'
import type { UnitLesson } from './units/types'
import type { Picture } from './gallery'
import { GROUPS, SYLLABLES, plainCombo, type Combo, type ComboGroupId, type Syllable, type SyllableRow } from './combos'
import { MORE_WORDS } from './comboWords'
import { TRAINS } from './forming'
import { SYLLABLE_WORDS } from './syllableWords'
import { LEVELS, topicsOf } from './levels'
import { EXAMPLES } from './levels/more'
import { LESSON_SHEETS } from './lessonSheets'
import { ELISION_SIGNS } from './units/elision'
import { LIAISON_SIGNS } from './units/liaison'
import { NOSE, type NoseId } from './units/nasal'
import { SILENT_SIGNS } from './units/silent'
import { SPELL_GROUPS } from './units/spelling'
import { LESSON_SIGNS, SIGNS, type Sign } from './units/wordbank'

/** In a word: [ ] = the letters of the combination, ( ) = silent letters */
export interface WordSet { id: string; label: string; /** Title of the learner's own list, when the label alone is not clear */ name?: string; np?: string; dev?: string; say?: string; note?: Text; words: Row[]; to?: string }
export interface WordGroup { id: string; title: Text; sets: WordSet[] }

const same = (s: string): Text => ({ en: s, np: s })
export const comboWords = (c: Combo): Row[] => [...c.words, ...(MORE_WORDS[c.id] ?? [])]
export const syllableWords = (r: SyllableRow, x: Syllable): Row[] => [x.word, ...(SYLLABLE_WORDS[`${r.c.split(' ')[0]}:${x.v}`] ?? [])]

const combos = (...ids: ComboGroupId[]): WordGroup[] => GROUPS.filter((g) => ids.includes(g.id)).map((g) => ({
  id: g.id, title: { en: `${g.icon} ${g.en}`, np: `${g.icon} ${g.np}` },
  sets: g.combos.map((c) => ({ id: c.id, label: c.letters, dev: c.dev, say: c.say, note: c.how, words: comboWords(c), to: `/my/combinations?team=${encodeURIComponent(c.id)}` })),
}))
const syllables = (...only: string[]): WordGroup[] => SYLLABLES.filter((r) => !only.length || only.includes(r.c.split(' ')[0])).map((r) => ({
  id: r.c, title: { en: `${r.c} · ${r.dev}`, np: `${r.c} · ${r.dev}` }, sets: r.cells.map((x) => ({ id: `${r.c}${x.v}`, label: x.letters, dev: x.dev, say: x.say, words: syllableWords(r, x) })),
}))

/** « l'é·col(e) » → « l'[é]col(e) » */
export function marked(syl: string, hot: string) {
  const s = syl.replace(/[·]/g, '').replace(/\|/g, '')
  if (s.includes('[') || !hot || hot === '[') return s
  const i = [...s].findIndex((ch) => hot.includes(ch.toLowerCase()))
  const a = [...s]
  return i < 0 || s.slice(0, i).split('(').length > s.slice(0, i).split(')').length ? s : `${a.slice(0, i).join('')}[${a[i]}]${a.slice(i + 1).join('')}`
}
const signSets = (s: Sign): WordSet[] => s.patterns.map((p) => ({ id: `${s.id}-${p.id}`, label: p.name.en, np: p.name.np, name: `${s.sign} · ${p.name.en}`, note: p.rule, words: p.words.map((w): Row => [marked(w.syl, s.hot), w.en, w.np]) }))
/** The 26 letters make one group, every other sign has its own */
const signGroups = (list: Sign[]): WordGroup[] => {
  const letters = list.filter((s) => s.id.startsWith('letter-'))
  const rest = list.filter((s) => !letters.includes(s)).map((s) => ({ id: s.id, title: same(s.sign), sets: signSets(s) }))
  return letters.length ? [...rest, { id: 'letters', title: { en: '🔤 A to Z', np: '🔤 A देखि Z' }, sets: letters.map((s) => ({ ...signSets(s)[0], id: s.id, label: s.sign, np: s.sign, words: signSets(s).flatMap((x) => x.words) })) }] : rest
}

const A0 = topicsOf(LEVELS[0])
const topicGroup = (id: string): WordGroup => {
  const x = A0.find((y) => y.id === id)!
  return {
    id, title: { en: `${x.emoji} ${x.en}`, np: `${x.emoji} ${x.np}` },
    sets: [
      { id: `${id}-base`, name: x.en, label: 'The basics', np: 'आधारभूत', note: x.what, words: [...x.table, ...x.ex] },
      ...(EXAMPLES[id] ?? []).map((g, i) => ({ id: `${id}-${i}`, name: `${x.en} · ${g.chip ?? i + 1}`, label: g.chip ?? `Examples ${i + 1}`, np: g.chip ?? `उदाहरण ${i + 1}`, note: g.why, words: g.rows.map((r): Row => [r.marks, r.row[1], r.row[2]]) })),
    ],
  }
}

/** The words behind a unit lesson */
function lessonGroups(l: UnitLesson): WordGroup[] {
  if (l.tool === 'silent') return signGroups(SILENT_SIGNS)
  if (l.tool === 'elision') return signGroups(ELISION_SIGNS)
  if (l.tool === 'liaison') return signGroups(LIAISON_SIGNS)
  if (l.tool?.startsWith('nose-')) return signGroups(NOSE[l.tool.slice(5) as NoseId].signs)
  if (l.tool === 'spell') return [{ id: 'spell', title: { en: l.en, np: l.np }, sets: SPELL_GROUPS.filter((g) => g.id !== 'codes').map((g) => ({ id: g.id, label: `${g.icon} ${g.en}`, np: `${g.icon} ${g.np}`, words: g.words.map((w): Row => [w.w, w.en, w.np]) })) }]
  return signGroups(SIGNS.filter((s) => (LESSON_SIGNS[l.id] ?? []).includes(s.id)))
}

const WORDS_OF: Record<string, () => WordGroup[]> = {
  a0: () => combos('vowels', 'nose', 'consonants', 'joins'),
  'lessons-1': () => signGroups(SIGNS),
  'lessons-2': () => combos('vowels', 'nose'),
  'lessons-3': () => combos('consonants', 'endings', 'joins'),
  'lessons-4': () => LESSON_SHEETS[3].topics.map(topicGroup),
  'forming-1': () => syllables(),
  'forming-2': () => combos('vowels', 'nose'),
  'forming-3': () => combos('consonants'),
  'forming-4': () => [{ id: 'build', title: { en: 'Words on this sheet', np: 'यस पानाका शब्द' }, sets: [{ id: 'trains', label: 'Syllable by syllable', np: 'टुक्रा-टुक्रा गरी', words: TRAINS.map((w): Row => [w.fr, w.en, w.np]) }] }, ...combos('endings')],
  'syllables-1': () => combos('vowels', 'nose'),
  'syllables-2': () => syllables(), 'syllables-3': () => syllables(),
  'syllables-4': () => syllables('b', 'c', 'd'), 'syllables-5': () => syllables('f', 'g', 'j'), 'syllables-6': () => syllables('l', 'm', 'n'),
  'syllables-7': () => syllables('p', 'r', 's'), 'syllables-8': () => syllables('t', 'v', 'z'), 'syllables-9': () => syllables('ch', 'gn'),
}
/** Level topics have their own box of examples (ExampleLab) */
export const wordsOfPicture = (p: Picture): WordGroup[] => (p.kind === 'sheet' ? WORDS_OF[p.id]() : p.kind === 'lesson' ? lessonGroups(p.lesson) : []).filter((g) => g.sets.some((s) => s.words.length))

/** What the voice reads and the sounds show */
export const plainWord = (m: string) => plainCombo(m).replace(/[()]/g, '')
