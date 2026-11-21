// The shape every lesson file follows. Add a lesson = create a file that matches `Lesson`.

/** One word/phrase row: French, pronunciation (English letters), Nepali-script sound, English, Nepali */
export interface Entry {
  fr: string
  say: string
  dev?: string
  en: string
  np: string
  num?: number
  /** Picture for the word. With `num`, it is repeated (e.g. 💶 three times for "trois euros"). */
  emoji?: string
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
  title: string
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
  )

export interface Lesson {
  id: string
  number: number
  title: string
  titleEn: string
  titleNp: string
  level: string
  minutes: number
  goals: string[]
  sections: Section[]
}
