// Level-wise section (/levels). Every topic has the same parts:
// what → how it is formed → why → table → examples → picture → tricks → mistakes → quiz.
// Content is written as compact lines: columns separated by " | ".
import type { QuizQuestion } from '../../types'

export interface Text { en: string; np: string }
/** French · English · Nepali */
export type Row = [fr: string, en: string, np: string]

export type Pic =
  | { k: 'sandwich'; top: string; mid: string; bottom: string }
  /** Blue (masculine) and red (feminine) houses */
  | { k: 'gender'; m: string[]; f: string[] }
  /** je, tu, il, nous, vous, ils. `boot` marks the four forms that sound or look alike. */
  | { k: 'boot'; forms: string[]; boot?: boolean }
  /** a + b → out */
  | { k: 'machine'; rows: [string, string, string][] }
  | { k: 'timeline'; past: string; now: string; future: string }
  | { k: 'scale'; rows: [sign: string, fr: string, en: string, np: string][] }
  | { k: 'icons'; items: [emoji: string, fr: string, en: string, np: string][] }
  | { k: 'clock'; times: [h: number, m: number, fr: string][] }
  | { k: 'places' }
  /** How words link: three bridge cards (the full guide is LinkGuide) */
  | { k: 'links' }
  | { k: 'tree'; q: Text; branches: { on: Text; fr: string; ex: string }[] }

export interface Topic {
  id: string
  emoji: string
  fr: string
  en: string
  np: string
  what: Text
  /** Colour blocks: "je#s + suis#v + népalais#a". s subject, v verb, n noun, a adjective, x small word, o other */
  formula: string[]
  how: Text[]
  why: Text
  table: Row[]
  ex: Row[]
  pic: Pic
  memo: Text
  tips: Text[]
  /** wrong → right, with the reason */
  wrong: { no: string; yes: string; why: Text }[]
  quiz: QuizQuestion[]
  /** Deeper lesson elsewhere on this site */
  more?: string
}

export interface TopicGroup { id: string; emoji: string; en: string; np: string; topics: Topic[] }

const cells = (s: string) => s.trim().split('\n').map((l) => l.split('|').map((c) => c.trim()))

export const t = (en: string, np: string): Text => ({ en, np })
export const rows = (s: string) => cells(s) as Row[]
export const texts = (s: string): Text[] => cells(s).map(([en, np]) => ({ en, np }))
export const lines = (s: string) => s.trim().split('\n').map((l) => l.trim())
export const wrong = (s: string) => cells(s).map(([no, yes, en, np]) => ({ no, yes, why: { en, np } }))
/** question | question in Nepali (or =) | answer | wrong … | why | why in Nepali */
export const quiz = (s: string): QuizQuestion[] =>
  cells(s).map((c) => ({
    question: c[0],
    questionNp: c[1] === '=' ? undefined : c[1],
    answer: c[2],
    options: c.slice(2, -2),
    why: c[c.length - 2],
    whyNp: c[c.length - 1],
  }))
