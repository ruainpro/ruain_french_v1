// All lessons, in order. To add a lesson: create the file, import it, add it to the list.
// Where a lesson appears in the course (level › unit) is set in ../course.ts by its `id`.
import type { Lesson } from '../../types'
import l00 from './00-nombres-systeme'
import l01 from './01-nombres'
import l02 from './02-nombres-11-20'
import l03 from './03-nombres-21-69'
import l04 from './04-nombres-70-99'
import l05 from './05-nombres-grands'
import l06 from './06-ordinaux'
import l07 from './07-nombres-vie'
import l08 from './08-animaux'
import l09 from './09-animaux-liste'
import l10 from './10-alphabet'
import l11 from './11-liaison'

export const lessons: Lesson[] = [l00, l01, l02, l03, l04, l05, l06, l07, l08, l09, l10, l11]

export const getLesson = (id: string) => lessons.find((l) => l.id === id)
