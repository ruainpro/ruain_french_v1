// Speech recognition (the browser listens to YOU speak French) + a forgiving pronunciation score.
// Works in Chrome / Edge / Android and Safari 14.1+. Firefox has no speech recognition: the 🎤 button hides itself.
import { toFrench } from './frenchNumbers'

type Rec = {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  continuous: boolean
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string; confidence: number }>> }) => void) | null
  onerror: ((e: { error: string }) => void) | null
  onend: (() => void) | null
  start: () => void
  abort: () => void
}
type RecCtor = new () => Rec

const ctor = (): RecCtor | undefined => {
  if (typeof window === 'undefined') return undefined
  const w = window as unknown as { SpeechRecognition?: RecCtor; webkitSpeechRecognition?: RecCtor }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition
}

export const recognitionSupported = () => !!ctor()

let current: Rec | null = null

/** Listen once in French. Resolves with what the browser heard (several guesses, best first). */
export function listenFrench(): Promise<string[]> {
  const C = ctor()
  if (!C) return Promise.reject(new Error('unsupported'))
  current?.abort()
  return new Promise((resolve, reject) => {
    const r = new C()
    current = r
    r.lang = 'fr-FR'
    r.interimResults = false
    r.continuous = false
    r.maxAlternatives = 5
    let done = false
    r.onresult = (e) => {
      done = true
      const alts = Array.from(e.results[0] ?? []).map((a) => a.transcript)
      resolve(alts)
    }
    r.onerror = (e) => {
      done = true
      reject(new Error(e.error))
    }
    r.onend = () => {
      current = null
      if (!done) resolve([])
    }
    r.start()
  })
}

/** lowercase, no accents, no punctuation; digits become French words (Chrome writes "22" for vingt-deux) */
export function normalizeSpoken(s: string) {
  return s
    .replace(/\d[\d\s]*\d|\d/g, (d) => ` ${toFrench(Number(d.replace(/\s/g, '')))} `)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[’']/g, ' ')
    .replace(/[^a-z\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function distance(a: string, b: string) {
  const m = a.length
  const n = b.length
  let prev = Array.from({ length: n + 1 }, (_, j) => j)
  for (let i = 1; i <= m; i++) {
    const cur = [i]
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    prev = cur
  }
  return prev[n]
}

export type SayGrade = 'perfect' | 'close' | 'retry'
export interface SayResult {
  grade: SayGrade
  /** 0–100 */
  score: number
  heard: string
}

/** Compare what was heard with the target; the best of the browser's guesses counts. */
export function gradeSpeech(target: string, heard: string[]): SayResult {
  const t = normalizeSpoken(target).replace(/ /g, '')
  let best = { score: 0, heard: heard[0] ?? '' }
  for (const h of heard) {
    const x = normalizeSpoken(h).replace(/ /g, '')
    if (!x) continue
    const score = Math.round((1 - distance(t, x) / Math.max(t.length, x.length)) * 100)
    if (score > best.score) best = { score, heard: h }
  }
  return { ...best, grade: best.score >= 85 ? 'perfect' : best.score >= 60 ? 'close' : 'retry' }
}
