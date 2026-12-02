// The shape every lesson file follows. Add a lesson = create a file that matches `Lesson`.

/** One word/phrase row: French, pronunciation (English letters), Nepali-script sound, English, Nepali */
export interface Entry {
  fr: string
  say: string
  dev?: string
  en: string
  np: string
  num?: number
  /** Text shown big on the flashcard instead of the number, e.g. "1er" */
  big?: string
  /** Picture for the word. With `num`, it is repeated (e.g. 💶 three times for "trois euros"). */
  emoji?: string
  /** Grammatical gender of a noun: shown as a blue "m." or red "f." badge */
  g?: 'm' | 'f'
  /** Plural form, e.g. "les chevaux" */
  pl?: string
  /** Memory trick in English / Nepali */
  memo?: string
  memoNp?: string
}

/** "In simple words" explanation shown at the top of a section, with a picture. */
export interface Simple {
  emoji?: string
  en: string
  np: string
}

export interface Tip {
  title: string
  text: string
  /** Same tip in Nepali (optional) */
  np?: string
}

/** One step of a study plan (`plan` section) */
export interface PlanStep {
  icon: string
  /** e.g. "Day 1" */
  when: string
  title: string
  en: string
  np: string
  minutes?: number
  /** In-app link to the activity, e.g. "/lesson/a1-animaux?s=6" */
  to?: string
}

/** One thing to sort in a `sort` section, e.g. an animal into "farm" */
export interface SortItem {
  fr: string
  en: string
  np: string
  emoji: string
  group: string
}

export interface DialogueLine {
  who: string
  fr: string
  en: string
  np: string
  me?: boolean
}

export interface QuizQuestion {
  question: string
  /** If set, a ▶ button plays this French text */
  listen?: string
  answer: string
  options: string[]
}

interface SectionBase {
  /** Original title (may be French) */
  title: string
  /** Title shown to learners in English / Nepali (falls back to `title`) */
  titleEn?: string
  titleNp?: string
  intro?: string
  simple?: Simple
}

export type Section = SectionBase &
  (
    | { kind: 'cards'; items: Entry[] }
    /** `formula` parts are split on " + "; write slots in brackets: "J'ai + [number] + [thing]". `liaison` draws the sound links. */
    | { kind: 'table'; formula?: string[]; rule?: string; liaison?: boolean; items: Entry[] }
    | { kind: 'tips'; items: Tip[] }
    | { kind: 'dialogue'; lines: DialogueLine[] }
    | { kind: 'quiz'; questions: QuizQuestion[] }
    | { kind: 'summary'; points: string[] }
    /** Step-by-step study plan shown as a straight timeline, plus golden rules */
    | { kind: 'plan'; steps: PlanStep[]; rules?: { en: string; np: string }[] }
    /** Sorting game: tap each item, then the group it belongs to */
    | { kind: 'sort'; groups: { id: string; fr: string; en: string; np: string; emoji: string }[]; items: SortItem[] }
    /** Interactive number lab: explore, hear and take dictation of numbers between min and max */
    | { kind: 'explorer'; min: number; max: number }
    /** The 0–99 map: every number coloured by the rule that builds it */
    | { kind: 'numchart' }
  )

export interface Lesson {
  id: string
  number: number
  title: string
  titleEn: string
  titleNp: string
  level: string
  minutes: number
  /** "French: English" pairs */
  goals: string[]
  /** Same goals in Nepali */
  goalsNp?: string[]
  /** Shown on the lesson cover: vocabulary, numbers, grammar, conversation */
  activity?: 'vocabulary' | 'numbers' | 'grammar' | 'conversation'
  /** Emoji collage for the lesson cover, e.g. "🐶🐱🐰" */
  cover?: string
  sections: Section[]
}
