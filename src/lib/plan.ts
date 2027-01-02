// Dates of the 90-day plan, in the learner's own time zone.
import { DAYS } from '../data/plan90'

export const today = () => new Date().toLocaleDateString('en-CA')
/** 1 on the first day, never past the last day */
export function planDay(start: string) {
  const passed = Math.round((Date.parse(`${today()}T12:00`) - Date.parse(`${start}T12:00`)) / 86400000)
  return Math.min(DAYS, Math.max(1, passed + 1))
}
