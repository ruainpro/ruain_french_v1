// Learner-facing titles. Learners read English or Nepali; French is shown separately as a small "FR" tag.
import type { Lesson, Section } from '../types'

export interface Titles {
  en: string
  np: string
  /** The French original, when it differs from the English title */
  fr?: string
}

const GENERIC: Record<string, [string, string]> = {
  'Pronunciation tips': ['Pronunciation tips', 'उच्चारणका टिप्स'],
  'Mini dialogue': ['Dialogue', 'संवाद'],
  Quiz: ['Quiz', 'क्विज'],
  'Résumé · Summary': ['Key points', 'मुख्य कुरा'],
  'Tips to remember': ['Tips to remember', 'सम्झने टिप्स'],
  'Tips & exam traps': ['Tips & exam traps', 'टिप्स र परीक्षाका जाल'],
}

export function sectionTitle(s: Section): Titles {
  if (s.titleEn) return { en: s.titleEn, np: s.titleNp ?? s.titleEn, fr: s.title !== s.titleEn ? s.title : undefined }
  const g = GENERIC[s.title]
  if (g) return { en: g[0], np: g[1] }
  if (s.title.startsWith('Number lab')) return { en: s.title, np: s.title.replace('Number lab', 'संख्या प्रयोगशाला') }
  return { en: s.title, np: s.title }
}

/** Lesson goals are written "French: English". Returns English, Nepali and the French part. */
export function lessonGoals(l: Lesson): Titles[] {
  return l.goals.map((g, i) => {
    const [fr, en] = g.split(/:\s(.+)/)
    const english = (en ?? fr).replace(/^\p{Ll}/u, (c) => c.toUpperCase())
    return { en: english, np: l.goalsNp?.[i] ?? english, fr: en ? fr : undefined }
  })
}
