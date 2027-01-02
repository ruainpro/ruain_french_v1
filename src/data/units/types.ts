// "My course" units (My learning › My course): the learner's own syllabus, one unit = several short lessons with animations.
import type { QuizQuestion } from '../../types'
import type { Video } from '../levels/videos'
import type { NoseId } from './noseKit'
import type { Row, Text } from '../levels/types'

/** One picture of an animation. In `parts`: hot = the letter being taught, gone = a letter that flies away */
export interface Frame { parts: { t: string; s?: 'hot' | 'gone' }[]; say?: string; cap: Text }
export interface Scene { title: Text; frames: Frame[] }

export interface UnitLesson {
  /** Last part of the address, and of the saved keys */
  id: string
  icon: string
  /** Big sign on the lesson card */
  sign: string
  fr: string
  en: string
  np: string
  what: Text
  video: Video
  scenes: Scene[]
  how: Text[]
  why: Text
  words: Row[]
  ex: Row[]
  trick: Text
  tips: Text[]
  wrong: { no: string; yes: string; why: Text }[]
  quiz: QuizQuestion[]
  /** Extra interactive part of this lesson */
  tool?: 'board' | 'spell' | 'silent' | 'elision' | 'liaison' | `nose-${NoseId}`
}
export interface Unit {
  id: string
  fr: string
  en: string
  np: string
  stage: Text
  goal: Text
  /** Number of the first lesson in the learner's syllabus (default 1) */
  first?: number
  lessons: UnitLesson[]
  /** Unit test. Empty = the unit has no separate test yet */
  test: QuizQuestion[]
  /** This unit teaches letters and accents: adds the Practise page and the accent finder */
  letters?: true
  /** Topic of the level course that this unit covers: passing the unit test counts it as learned */
  topic: [level: string, topic: string]
  checks: { id: string; t: Text }[]
}

/** First line: title. Then one frame per line: parts | what to say (or -) | English | Nepali. [é] = hot, {s} = flies away */
export const scene = (s: string): Scene => {
  const [head, ...rest] = s.trim().split('\n').map((l) => l.split(' | ').map((c) => c.trim()))
  return {
    title: { en: head[0], np: head[1] },
    frames: rest.map(([parts, say, en, np]) => ({
      parts: parts.split(/(\[[^\]]+\]|\{[^}]+\})/).filter(Boolean).map((p) => (p[0] === '[' ? { t: p.slice(1, -1), s: 'hot' as const } : p[0] === '{' ? { t: p.slice(1, -1), s: 'gone' as const } : { t: p })),
      say: say === '-' ? undefined : say,
      cap: { en, np },
    })),
  }
}
