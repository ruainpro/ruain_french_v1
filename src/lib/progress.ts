import type { Lesson } from '../types'
import type { Progress } from './store'

/** 0–1: share of the lesson's sections that are finished */
export function lessonRatio(lesson: Lesson | undefined, progress: Progress) {
  if (!lesson || lesson.sections.length === 0) return 0
  const done = new Set(progress.done[lesson.id] ?? [])
  return lesson.sections.filter((_, i) => done.has(i)).length / lesson.sections.length
}

export type LessonStatus = 'done' | 'progress' | 'new' | 'soon'

export function lessonStatus(lesson: Lesson | undefined, progress: Progress): LessonStatus {
  if (!lesson) return 'soon'
  const r = lessonRatio(lesson, progress)
  return r >= 1 ? 'done' : r > 0 || progress.last?.lessonId === lesson.id ? 'progress' : 'new'
}

/** Remove accents and lowercase, so "francais" finds "français". */
export const normalize = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
