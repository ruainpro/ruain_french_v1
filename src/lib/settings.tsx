// App-wide settings (slow voice) and saved progress (best quiz score per lesson).
import { createContext, useContext, useState, type ReactNode } from 'react'

function load<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key)
    return v ? (JSON.parse(v) as T) : fallback
  } catch {
    return fallback
  }
}
function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage unavailable */
  }
}

interface Settings {
  slow: boolean
  setSlow: (v: boolean) => void
  best: Record<string, number>
  saveScore: (lessonId: string, score: number) => void
}

const Ctx = createContext<Settings | null>(null)

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [slow, setSlowState] = useState(() => load('slow', false))
  const [best, setBest] = useState<Record<string, number>>(() => load('best', {}))

  const setSlow = (v: boolean) => {
    setSlowState(v)
    save('slow', v)
  }
  const saveScore = (id: string, score: number) => {
    if (score <= (best[id] ?? 0)) return
    const next = { ...best, [id]: score }
    setBest(next)
    save('best', next)
  }

  return <Ctx.Provider value={{ slow, setSlow, best, saveScore }}>{children}</Ctx.Provider>
}

export function useSettings() {
  const s = useContext(Ctx)
  if (!s) throw new Error('useSettings must be used inside SettingsProvider')
  return s
}
