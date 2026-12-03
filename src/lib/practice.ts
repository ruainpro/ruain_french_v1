// Practice engine: builds a question set from any part of the course.
// Nothing here is written by hand per lesson. Questions are generated from the words, sentences and quizzes in the lesson files.
import { allLessons, findPath } from '../data/course'
import type { Entry, QuizQuestion } from '../types'
import type { Key } from './i18n'
import { normalize } from './progress'
import { hasPicture } from '../components/Visual'

export interface Item extends Entry {
  lessonId: string
  section: number
  /** A full sentence from a dialogue (no pronunciation) */
  sentence?: boolean
}

export interface Pool {
  items: Item[]
  quiz: QuizQuestion[]
}

export type ScopeKind = 'all' | 'level' | 'unit' | 'lesson' | 'section' | 'saved' | 'mistakes'
export interface Scope {
  kind: ScopeKind
  id?: string
  section?: number
}

export type Mode = 'flash' | 'quiz' | 'listen' | 'picture' | 'spell' | 'speak' | 'match' | 'build' | 'mock'
export type QType = 'meaning' | 'french' | 'listen' | 'picture' | 'spell' | 'speak' | 'build' | 'given'
export type Skill = 'listening' | 'reading' | 'writing' | 'speaking' | 'grammar'

export interface Opt {
  key: string
  item?: Item
}
export interface Q {
  type: QType
  item?: Item
  given?: QuizQuestion
  options?: Opt[]
  tokens?: string[]
  answer: string
}

export const MODES: { id: Mode; icon: string; k: Key; help: Key }[] = [
  { id: 'flash', icon: '🃏', k: 'modeFlash', help: 'modeFlashHelp' },
  { id: 'quiz', icon: '🎯', k: 'modeQuiz', help: 'modeQuizHelp' },
  { id: 'listen', icon: '🎧', k: 'modeListen', help: 'modeListenHelp' },
  { id: 'picture', icon: '🖼️', k: 'modePicture', help: 'modePictureHelp' },
  { id: 'spell', icon: '⌨️', k: 'modeSpell', help: 'modeSpellHelp' },
  { id: 'speak', icon: '🎤', k: 'modeSpeak', help: 'modeSpeakHelp' },
  { id: 'match', icon: '🧩', k: 'modeMatch', help: 'modeMatchHelp' },
  { id: 'build', icon: '🧱', k: 'modeBuild', help: 'modeBuildHelp' },
  { id: 'mock', icon: '⏱️', k: 'modeMock', help: 'modeMockHelp' },
]

const TYPES: Record<Mode, QType[]> = {
  flash: [],
  match: [],
  quiz: ['meaning', 'french', 'picture', 'listen', 'given'],
  listen: ['listen', 'given'],
  picture: ['picture'],
  spell: ['spell'],
  speak: ['speak'],
  build: ['build'],
  mock: ['listen', 'meaning', 'spell', 'french', 'build', 'picture', 'given'],
}

export const skillOf = (q: Q): Skill =>
  q.type === 'listen' || (q.type === 'given' && q.given?.listen) ? 'listening' : q.type === 'spell' ? 'writing' : q.type === 'speak' ? 'speaking' : q.type === 'build' ? 'grammar' : 'reading'

export const shuffle = <T,>(a: readonly T[]) => a.map((x) => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map((x) => x[1])

/** Words: "Combien d'euros as-tu sur toi ?" → ["Combien", "d'euros", "as-tu", "sur", "toi ?"] */
export function tokenize(fr: string) {
  const out: string[] = []
  for (const w of fr.split(/\s+/)) {
    if (/^[?!:;»]$/.test(w) && out.length) out[out.length - 1] += ` ${w}`
    else out.push(w)
  }
  return out
}

function lessonItems(lessonId: string, onlySection?: number): Pool {
  const lesson = findPath(lessonId)?.lesson
  const pool: Pool = { items: [], quiz: [] }
  if (!lesson) return pool
  lesson.sections.forEach((s, section) => {
    if (onlySection !== undefined && onlySection !== section) return
    if (s.kind === 'cards' || s.kind === 'table') pool.items.push(...s.items.map((e) => ({ ...e, lessonId, section })))
    if (s.kind === 'dialogue') pool.items.push(...s.lines.map((l) => ({ fr: l.fr, en: l.en, np: l.np, say: '', lessonId, section, sentence: true })))
    if (s.kind === 'quiz') pool.quiz.push(...s.questions)
  })
  return pool
}

/** Every word and sentence in the course (used for wrong answers and for saved words / mistakes). */
export function everything(): Item[] {
  return allLessons.filter((p) => p.lesson).flatMap((p) => lessonItems(p.ref.id).items)
}

const dedupe = (items: Item[]) => {
  const seen = new Set<string>()
  return items.filter((x) => (seen.has(x.fr) ? false : (seen.add(x.fr), true)))
}

export function buildPool(scope: Scope, saved: { fr: string; say: string; dev?: string; en: string; np: string; lessonId?: string }[], mistakes: Record<string, number>): Pool {
  if (scope.kind === 'saved' || scope.kind === 'mistakes') {
    const all = everything()
    const byFr = new Map(all.map((x) => [x.fr, x]))
    if (scope.kind === 'mistakes') {
      const items = Object.keys(mistakes).sort((a, b) => mistakes[b] - mistakes[a]).map((fr) => byFr.get(fr)).filter((x): x is Item => !!x)
      return { items, quiz: [] }
    }
    return { items: saved.map((w) => byFr.get(w.fr) ?? { ...w, lessonId: w.lessonId ?? '', section: 0 }), quiz: [] }
  }
  const lessons = allLessons.filter((p) => {
    if (!p.lesson) return false
    if (scope.kind === 'level') return p.level.id === scope.id
    if (scope.kind === 'unit') return p.unit.id === scope.id
    if (scope.kind === 'lesson' || scope.kind === 'section') return p.ref.id === scope.id
    return true
  })
  const pools = lessons.map((p) => lessonItems(p.ref.id, scope.kind === 'section' ? scope.section : undefined))
  return { items: dedupe(pools.flatMap((p) => p.items)), quiz: pools.flatMap((p) => p.quiz) }
}

export const scopeKey = (s: Scope) => [s.kind, s.id, s.section].filter((x) => x !== undefined).join(':')

function eligible(t: QType, it: Item) {
  // Ordinals (with a `big` label like "2e") share pictures with cardinals, so they are not used for picture questions.
  if (t === 'picture') return !it.sentence && !it.big && hasPicture(it) && tokenize(it.fr).length <= 4
  if (t === 'spell') return it.fr.length <= 32
  if (t === 'speak') return it.fr.length <= 48
  if (t === 'build') return tokenize(it.fr).length >= 3
  if (t === 'given') return false
  return true
}

function distractors(it: Item, pool: Item[], field: 'fr' | 'en', n = 3, samePicture = false): Item[] {
  const all = everything()
  const same = (x: Item) => !!x.sentence === !!it.sentence
  const candidates = dedupe([...shuffle(pool.filter(same)), ...shuffle(all.filter(same)), ...shuffle(all)])
  const out: Item[] = []
  const used = new Set([normalize(it[field])])
  for (const c of candidates) {
    const k = normalize(c[field])
    if (used.has(k)) continue
    // When the question shows a picture, a wrong answer must not have the same picture.
    if (samePicture && c.num === it.num && c.emoji === it.emoji) continue
    used.add(k)
    out.push(c)
    if (out.length === n) break
  }
  return out
}

type Unit = { item: Item } | { given: QuizQuestion }

function makeQ(u: Unit, t: QType, poolItems: Item[]): Q {
  if ('given' in u) return { type: 'given', given: u.given, answer: u.given.answer, options: shuffle(u.given.options).map((key) => ({ key })) }
  const it = u.item
  if (t === 'spell' || t === 'speak') return { type: t, item: it, answer: it.fr }
  if (t === 'build') {
    const tokens = tokenize(it.fr)
    let mixed = shuffle(tokens)
    for (let i = 0; i < 5 && mixed.join(' ') === tokens.join(' '); i++) mixed = shuffle(tokens)
    return { type: t, item: it, answer: it.fr, tokens: mixed }
  }
  const field = t === 'meaning' ? 'en' : 'fr'
  return { type: t, item: it, answer: it.fr, options: shuffle([it, ...distractors(it, poolItems, field, 3, t === 'picture' || t === 'french')]).map((x) => ({ key: x.fr, item: x })) }
}

/**
 * Make `count` questions (or one per word/quiz question when count = 0).
 * Question types take turns (listen → meaning → spell → …) so every skill gets a fair share,
 * and no word repeats until every word has been used.
 */
export function generate(pool: Pool, mode: Mode, count: number): Q[] {
  const given = TYPES[mode].includes('given') ? pool.quiz.filter((q) => mode !== 'listen' || q.listen) : []
  const types = TYPES[mode].filter((t) => t !== 'given' || given.length > 0)
  const fits = (u: Unit, t: QType) => ('given' in u ? t === 'given' : eligible(t, u.item))
  const units: Unit[] = [...pool.items.map((item) => ({ item })), ...given.map((g) => ({ given: g }))].filter((u) => types.some((t) => fits(u, t)))
  if (units.length === 0) return []
  const total = count > 0 ? count : units.length
  const out: Q[] = []
  let remaining = shuffle(units)
  for (let slot = 0; out.length < total && slot < total * 4; slot++) {
    if (remaining.length === 0) remaining = shuffle(units)
    for (let j = 0; j < types.length; j++) {
      const t = types[(slot + j) % types.length]
      const idx = remaining.findIndex((u) => fits(u, t))
      if (idx < 0) continue
      const [u] = remaining.splice(idx, 1)
      out.push(makeQ(u, t, pool.items))
      break
    }
  }
  return out
}

/** right = exact, accents = only accents/case differ, wrong = different */
export function checkSpelling(input: string, answer: string): 'right' | 'accents' | 'wrong' {
  const clean = (s: string) => s.toLowerCase().replace(/[’`]/g, "'").replace(/[.,!?;:«»"]/g, '').replace(/\s+/g, ' ').trim()
  const a = clean(input)
  const b = clean(answer)
  if (a === b) return 'right'
  if (normalize(a) === normalize(b)) return 'accents'
  return 'wrong'
}
