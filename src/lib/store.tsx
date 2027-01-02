// All saved data lives in the browser (localStorage): preferences, progress, notes and saved words.
// Nothing is sent to a server. Use Settings → Backup to move data to another device.
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { cleanMy, emptyMy, type MyData } from './my'

export type UiLang = 'en' | 'np' | 'both'
export type Theme = 'system' | 'light' | 'dark'

export interface Prefs {
  uiLang: UiLang
  theme: Theme
  slow: boolean
  showSay: boolean
  showDev: boolean
  showEn: boolean
  showNp: boolean
}

export interface Progress {
  best: Record<string, number>
  /** lessonId → indices of finished sections */
  done: Record<string, number[]>
  last?: { lessonId: string; section: number }
  /** Days (YYYY-MM-DD) on which the learner studied */
  days: string[]
  /** Best practice score (%) per "scope|mode" */
  practice: Record<string, number>
  /** "lessonId:section" → memorise steps finished (flash, quiz, spell) */
  memo: Record<string, string[]>
  /** French text → times answered wrong (cleared after 2 right answers in a row) */
  mistakes: Record<string, number>
  /** Words the learner marked "I know this" on a word list */
  known: string[]
  /** Answers per exam skill (listening, reading, writing, grammar) */
  skills: Record<string, { ok: number; total: number }>
  /** Syllabus items the learner ticked as done */
  syllabus: string[]
  /** TEF / TCF simulator results, newest last */
  mocks: MockResult[]
  /** Level topics: spaced review box 0–5 and when it is next due (ms) */
  review: Record<string, { box: number; due: number }>
  /** 90-day exam plan: first day (YYYY-MM-DD), hours a day, and finished blocks ("12:lesson") */
  plan?: { start: string; hours: number; ticks: string[] }
}

/** One finished section in the exam simulator. */
export interface MockResult {
  at: number
  test: 'tcf' | 'tef'
  skill: 'listening' | 'reading' | 'writing' | 'speaking'
  /** Exam conditions (true) or training mode */
  exam: boolean
  /** % for listening / reading, mark out of 20 for writing / speaking */
  score: number
  nclc: number
}

export type ResourceKind = 'video' | 'article' | 'audio' | 'exercise' | 'book' | 'other'

/** A link or reference the learner attaches to the course. */
export interface Resource {
  id: string
  title: string
  url: string
  kind: ResourceKind
  note: string
  tags: string[]
  lessonId?: string
  section?: number
  /** Level id (a1…b2) for links that belong to a whole level */
  levelId?: string
  done: boolean
  createdAt: number
}

export interface Note {
  id: string
  title: string
  body: string
  tags: string[]
  lessonId?: string
  section?: number
  pinned: boolean
  createdAt: number
  updatedAt: number
}

export interface SavedWord {
  fr: string
  say: string
  dev?: string
  en: string
  np: string
  lessonId?: string
  addedAt: number
  /** Spaced-repetition box 0–5 and when it's next due (ms) */
  box: number
  due: number
}

const PREFIX = 'fc:'

function load<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(PREFIX + key)
    return v ? { ...fallback, ...(JSON.parse(v) as T) } : fallback
  } catch {
    return fallback
  }
}
function loadArray<T>(key: string): T[] {
  try {
    const v = localStorage.getItem(PREFIX + key)
    const parsed = v ? JSON.parse(v) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}
function save(key: string, value: unknown) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
  } catch {
    /* storage unavailable (private mode) — app still works for this visit */
  }
}
function legacy<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key)
    return v ? (JSON.parse(v) as T) : fallback
  } catch {
    return fallback
  }
}

const defaultPrefs: Prefs = {
  uiLang: 'both',
  theme: 'system',
  slow: legacy('slow', false),
  showSay: true,
  showDev: true,
  showEn: true,
  showNp: true,
}
const defaultProgress: Progress = { best: legacy('best', {}), done: {}, days: [], practice: {}, memo: {}, mistakes: {}, known: [], skills: {}, syllabus: [], mocks: [], review: {} }

export const today = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/** Consecutive study days ending today (or yesterday, so the streak isn't lost before you study today). */
export function streak(days: string[]) {
  const set = new Set(days)
  const d = new Date()
  const key = () => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  if (!set.has(key())) d.setDate(d.getDate() - 1)
  let n = 0
  while (set.has(key())) {
    n++
    d.setDate(d.getDate() - 1)
  }
  return n
}

/** Saved words that are due for review now, oldest first. */
export const dueWords = (words: SavedWord[]) => words.filter((w) => w.due <= Date.now()).sort((a, b) => a.due - b.due)

const DAY = 86_400_000
const INTERVALS = [0, 1, 2, 4, 8, 16] // days per box

const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36)

interface Store {
  prefs: Prefs
  setPref: <K extends keyof Prefs>(k: K, v: Prefs[K]) => void
  progress: Progress
  markDone: (lessonId: string, section: number) => void
  saveScore: (lessonId: string, score: number) => void
  reviewTopic: (key: string, good: boolean) => void
  setLast: (lessonId: string, section: number) => void
  notes: Note[]
  addNote: (init?: Partial<Note>) => Note
  updateNote: (id: string, patch: Partial<Note>) => void
  deleteNote: (id: string) => void
  words: SavedWord[]
  isSaved: (fr: string) => boolean
  toggleWord: (w: Omit<SavedWord, 'addedAt' | 'box' | 'due'>) => void
  reviewWord: (fr: string, knew: boolean) => void
  removeWord: (fr: string) => void
  savePractice: (key: string, pct: number) => void
  markMemo: (lessonId: string, section: number, step: string) => void
  recordAnswer: (fr: string, correct: boolean) => void
  toggleKnown: (fr: string) => void
  recordSkill: (skill: string, correct: boolean) => void
  toggleSyllabus: (id: string) => void
  addMock: (r: Omit<MockResult, 'at'>) => void
  setPlan: (change: (p: Progress['plan']) => Progress['plan']) => void
  resources: Resource[]
  addResource: (r: Omit<Resource, 'id' | 'createdAt' | 'done'>) => Resource
  updateResource: (id: string, patch: Partial<Resource>) => void
  deleteResource: (id: string) => void
  /** My learning: own sections, sub-sections and items */
  my: MyData
  setMy: (change: (d: MyData) => MyData) => void
  exportAll: () => string
  importAll: (json: string) => void
  resetAll: () => void
}

const Ctx = createContext<Store | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<Prefs>(() => load('prefs', defaultPrefs))
  const [progress, setProgress] = useState<Progress>(() => load('progress', defaultProgress))
  const [notes, setNotes] = useState<Note[]>(() => loadArray('notes'))
  const [words, setWords] = useState<SavedWord[]>(() => loadArray('words'))
  const [resources, setResources] = useState<Resource[]>(() => loadArray('resources'))
  const [my, setMyState] = useState<MyData>(() => cleanMy(load<object>('my', {})))

  useEffect(() => save('my', my), [my])
  useEffect(() => save('prefs', prefs), [prefs])
  useEffect(() => save('progress', progress), [progress])
  useEffect(() => save('notes', notes), [notes])
  useEffect(() => save('words', words), [words])
  useEffect(() => save('resources', resources), [resources])

  // Theme: add/remove the `dark` class on <html>
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const dark = prefs.theme === 'dark' || (prefs.theme === 'system' && mq.matches)
      document.documentElement.classList.toggle('dark', dark)
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0b1020' : '#142c7a')
    }
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [prefs.theme])

  const setPref = useCallback(<K extends keyof Prefs>(k: K, v: Prefs[K]) => setPrefs((p) => ({ ...p, [k]: v })), [])

  const touchDay = (p: Progress): Progress => (p.days.includes(today()) ? p : { ...p, days: [...p.days, today()].slice(-400) })

  const markDone = useCallback((lessonId: string, section: number) => {
    setProgress((p) => {
      const cur = p.done[lessonId] ?? []
      if (cur.includes(section)) return touchDay(p)
      return touchDay({ ...p, done: { ...p.done, [lessonId]: [...cur, section] } })
    })
  }, [])

  const saveScore = useCallback((lessonId: string, score: number) => {
    setProgress((p) => (score <= (p.best[lessonId] ?? -1) ? p : { ...p, best: { ...p.best, [lessonId]: score } }))
  }, [])

  const reviewTopic = useCallback((key: string, good: boolean) => {
    setProgress((p) => {
      const cur = p.review[key]
      // Repeating a topic before it is due does not push the next review further away
      if (good && cur && cur.due > Date.now()) return p
      const box = good ? Math.min((cur?.box ?? 0) + 1, INTERVALS.length - 1) : 0
      return touchDay({ ...p, review: { ...p.review, [key]: { box, due: Date.now() + INTERVALS[box] * DAY } } })
    })
  }, [])

  const setLast = useCallback((lessonId: string, section: number) => {
    setProgress((p) => touchDay({ ...p, last: { lessonId, section } }))
  }, [])

  const addNote = useCallback((init: Partial<Note> = {}) => {
    const now = Date.now()
    const note: Note = { id: uid(), title: '', body: '', tags: [], pinned: false, createdAt: now, updatedAt: now, ...init }
    setNotes((n) => [note, ...n])
    return note
  }, [])
  const updateNote = useCallback((id: string, patch: Partial<Note>) => {
    setNotes((ns) => ns.map((n) => (n.id === id ? { ...n, ...patch, updatedAt: Date.now() } : n)))
  }, [])
  const deleteNote = useCallback((id: string) => setNotes((ns) => ns.filter((n) => n.id !== id)), [])

  const savedSet = useMemo(() => new Set(words.map((w) => w.fr)), [words])
  const isSaved = useCallback((fr: string) => savedSet.has(fr), [savedSet])
  const toggleWord = useCallback((w: Omit<SavedWord, 'addedAt' | 'box' | 'due'>) => {
    setWords((ws) => (ws.some((x) => x.fr === w.fr) ? ws.filter((x) => x.fr !== w.fr) : [{ ...w, addedAt: Date.now(), box: 0, due: Date.now() }, ...ws]))
  }, [])
  const reviewWord = useCallback((fr: string, knew: boolean) => {
    setWords((ws) =>
      ws.map((w) => {
        if (w.fr !== fr) return w
        const box = knew ? Math.min(w.box + 1, INTERVALS.length - 1) : 0
        return { ...w, box, due: Date.now() + INTERVALS[box] * DAY }
      }),
    )
    setProgress(touchDay)
  }, [])
  const removeWord = useCallback((fr: string) => setWords((ws) => ws.filter((w) => w.fr !== fr)), [])

  const savePractice = useCallback((key: string, pct: number) => {
    setProgress((p) => touchDay(pct <= (p.practice[key] ?? -1) ? p : { ...p, practice: { ...p.practice, [key]: pct } }))
  }, [])
  const markMemo = useCallback((lessonId: string, section: number, step: string) => {
    setProgress((p) => {
      const k = `${lessonId}:${section}`
      const cur = p.memo[k] ?? []
      return cur.includes(step) ? p : { ...p, memo: { ...p.memo, [k]: [...cur, step] } }
    })
  }, [])
  const recordAnswer = useCallback((fr: string, correct: boolean) => {
    setProgress((p) => {
      const cur = p.mistakes[fr]
      if (correct && cur === undefined) return p
      const next = { ...p.mistakes }
      // Wrong: +2. Right: -1. So a mistake leaves the list after two correct answers.
      const v = correct ? (cur ?? 0) - 1 : (cur ?? 0) + 2
      if (v <= 0) delete next[fr]
      else next[fr] = v
      return { ...p, mistakes: next }
    })
  }, [])

  const recordSkill = useCallback((skill: string, correct: boolean) => {
    setProgress((p) => {
      const cur = p.skills?.[skill] ?? { ok: 0, total: 0 }
      return touchDay({ ...p, skills: { ...p.skills, [skill]: { ok: cur.ok + (correct ? 1 : 0), total: cur.total + 1 } } })
    })
  }, [])
  const toggleSyllabus = useCallback((id: string) => {
    setProgress((p) => {
      const cur = p.syllabus ?? []
      return { ...p, syllabus: cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id] }
    })
  }, [])
  const setPlan = useCallback((change: (p: Progress['plan']) => Progress['plan']) => setProgress((p) => touchDay({ ...p, plan: change(p.plan) })), [])
  const addMock = useCallback((r: Omit<MockResult, 'at'>) => {
    setProgress((p) => touchDay({ ...p, mocks: [...(p.mocks ?? []), { ...r, at: Date.now() }].slice(-100) }))
  }, [])
  const toggleKnown = useCallback((fr: string) => {
    setProgress((p) => {
      const known = p.known ?? []
      return { ...p, known: known.includes(fr) ? known.filter((x) => x !== fr) : [...known, fr] }
    })
  }, [])

  const addResource = useCallback((r: Omit<Resource, 'id' | 'createdAt' | 'done'>) => {
    const res: Resource = { ...r, id: uid(), createdAt: Date.now(), done: false }
    setResources((rs) => [res, ...rs])
    return res
  }, [])
  const updateResource = useCallback((id: string, patch: Partial<Resource>) => setResources((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r))), [])
  const deleteResource = useCallback((id: string) => setResources((rs) => rs.filter((r) => r.id !== id)), [])

  const setMy = useCallback((change: (d: MyData) => MyData) => setMyState(change), [])

  const exportAll = useCallback(
    () => JSON.stringify({ app: 'french-course', version: 2, exportedAt: new Date().toISOString(), prefs, progress, notes, words, resources, my }, null, 2),
    [prefs, progress, notes, words, resources, my],
  )
  const importAll = useCallback((json: string) => {
    const data = JSON.parse(json)
    if (data?.app !== 'french-course') throw new Error('Not a backup file from this app')
    if (data.prefs) setPrefs({ ...defaultPrefs, ...data.prefs })
    if (data.progress) setProgress({ ...defaultProgress, ...data.progress })
    if (Array.isArray(data.notes)) setNotes(data.notes)
    if (Array.isArray(data.words)) setWords(data.words)
    if (Array.isArray(data.resources)) setResources(data.resources)
    if (data.my) setMyState(cleanMy(data.my))
  }, [])
  const resetAll = useCallback(() => {
    setProgress({ best: {}, done: {}, days: [], practice: {}, memo: {}, mistakes: {}, known: [], skills: {}, syllabus: [], mocks: [], review: {} })
    setNotes([])
    setWords([])
    setResources([])
    setMyState(emptyMy())
  }, [])

  const value: Store = {
    prefs, setPref, progress, markDone, saveScore, reviewTopic, setLast,
    notes, addNote, updateNote, deleteNote,
    words, isSaved, toggleWord, reviewWord, removeWord,
    savePractice, markMemo, recordAnswer, toggleKnown, recordSkill, toggleSyllabus, addMock, setPlan,
    resources, addResource, updateResource, deleteResource,
    my, setMy,
    exportAll, importAll, resetAll,
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useStore() {
  const s = useContext(Ctx)
  if (!s) throw new Error('useStore must be used inside StoreProvider')
  return s
}

/** Only allow web links (blocks javascript: and other unsafe URLs). Adds https:// if missing. */
export function safeUrl(raw: string): string | null {
  const v = raw.trim()
  if (!v) return null
  try {
    const u = new URL(/^[a-z][a-z0-9+.-]*:/i.test(v) ? v : `https://${v}`)
    return u.protocol === 'http:' || u.protocol === 'https:' ? u.href : null
  } catch {
    return null
  }
}

/** Save a text file to the user's device. */
export function download(filename: string, text: string, type = 'text/plain') {
  const file = typeof File === 'undefined' ? undefined : new File([text], filename, { type })
  if (file && matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
    navigator.share({ files: [file] }).catch((e: Error) => { if (e.name !== 'AbortError') saveFile(filename, text, type) })
    return
  }
  saveFile(filename, text, type)
}
function saveFile(filename: string, text: string, type: string) {
  const url = URL.createObjectURL(new Blob([text], { type }))
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
