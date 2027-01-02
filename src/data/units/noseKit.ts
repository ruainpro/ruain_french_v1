// Shared by the nose-sound lessons (nasal.ts, nasal2.ts): the shape of a lesson, and short ways to write its lines.
// In every word, [on] = the nose sound (or, in the ✕ group, the letter that stops it), ( ) = silent, · = syllable.
import { quiz, type Row, type Text } from '../levels/types'
import type { QuizQuestion } from '../../types'
import type { Pattern, Sign } from './wordbank'

export type NoseId = 'on' | 'an' | 'in' | 'un' | 'ien' | 'oin'
/** Mouth shapes: o / e / a = no nose, on / an / in / un = nose sounds, n = a real n (the tongue goes up) */
export type Face = 'o' | 'e' | 'a' | 'on' | 'an' | 'in' | 'un' | 'n'
export type NoseTag = 'nose' | 'ear' | 'spell' | 'read'
export const NOSE_TAGS: { id: NoseTag; icon: string; en: string; np: string }[] = [
  { id: 'nose', icon: '👃', en: 'Nose or real n?', np: 'नाक कि साँचो n?' },
  { id: 'ear', icon: '👂', en: 'Your ear', np: 'सुन्ने' },
  { id: 'spell', icon: '✏️', en: 'n or m? Spelling', np: 'n कि m? हिज्जे' },
  { id: 'read', icon: '📖', en: 'Reading', np: 'पढ्ने' },
]
export interface FaceWord { fr: string; face: Face; en: string; np: string }
export interface NextLetter { key: string; word: string; face: Face; en: string; np: string }
export interface Hear { set: string[]; en: string; np: string }
/** `options` only when the choice is not n or m */
export interface Gap { word: string; answer: string; en: string; np: string; options?: string[] }
export interface NoseLesson {
  id: NoseId
  signs: Sign[]
  faces: FaceWord[][]
  /** The letter machine: which letter follows the n or m? (on, an, in) */
  next?: NextLetter[]
  /** The switch: one small ending turns the nose on or off */
  flip?: { add: string; pairs: [FaceWord, FaceWord][] }
  hear: Hear[]
  /** c_bien: the learner chooses the letters */
  gaps: Gap[]
  /** Sentences: tap every word with the nose sound */
  taps: Row[]
  read: Row[]
  story: Row[]
  quiz: (QuizQuestion & { tag: NoseTag })[]
}

export const sign = (id: string, s: string, name: Text, patterns: Pattern[]): Sign => ({ id, sign: s, hot: '[', kind: 'accent', name, how: [], patterns })
const cut = (s: string) => s.trim().split('\n').map((l) => l.split('|').map((c) => c.trim()))
/** One comparison per line: word =face= English = Nepali ; … */
export const faces = (s: string): FaceWord[][] => s.trim().split('\n').map((l) => l.split(';').map((w) => { const [fr, face, en, np] = w.split('=').map((c) => c.trim()); return { fr, face: face as Face, en, np } }))
export const next = (s: string): NextLetter[] => cut(s).map(([key, word, face, en, np]) => ({ key, word, face: face as Face, en, np }))
export const hear = (s: string): Hear[] => cut(s).map(([set, en, np]) => ({ set: set.split(';').map((x) => x.trim()), en, np }))
export const gaps = (s: string): Gap[] => cut(s).map(([word, answer, en, np, o]) => ({ word, answer, en, np, options: o?.split(' ') }))
/** One pair per line: word =face= English = Nepali ; word =face= English = Nepali */
export const flips = (add: string, s: string) => ({ add, pairs: faces(s) as [FaceWord, FaceWord][] })
export const lines = (s: string) => cut(s) as unknown as Row[]
export const Q = (tag: NoseTag, s: string) => quiz(s).map((q) => ({ ...q, tag }))
