// All lessons, in order. To add a lesson: create the file, import it, add it to the list.
import type { Lesson } from '../../types'
import l01 from './01-nombres'

export const lessons: Lesson[] = [l01]

export const getLesson = (id: string) => lessons.find((l) => l.id === id)
