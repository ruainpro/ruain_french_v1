// The shape every lesson file follows. Add a lesson = create a file that matches `Lesson`.

/** One word/phrase row: French, pronunciation (English letters), Nepali-script sound, English, Nepali */
export interface Entry {
  fr: string
  say: string
  dev?: string
  en: string
  np: string
  num?: number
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

export type Section =
  | { kind: 'cards'; title: string; intro?: string; items: Entry[] }
  | { kind: 'table'; title: string; intro?: string; formula?: string[]; rule?: string; items: Entry[] }
  | { kind: 'tips'; title: string; items: Tip[] }
  | { kind: 'dialogue'; title: string; intro?: string; lines: DialogueLine[] }
  | { kind: 'quiz'; title: string; intro?: string; questions: QuizQuestion[] }
  | { kind: 'summary'; title: string; points: string[] }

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
