// What the learner already knows, from the saved words (spaced review) and the "I know this" ticks.
import { useCallback, useMemo } from 'react'
import type { Card } from './vocabTrain'
import { useStore } from './store'

export function useVocab() {
  const { words, progress, isSaved, toggleWord, reviewWord, toggleKnown } = useStore()
  const known = useMemo(() => new Set(progress.known ?? []), [progress.known])
  const learned = useCallback((fr: string) => known.has(fr) || isSaved(fr), [known, isSaved])
  /** Put a word in the review list. `knew`: it comes back tomorrow, otherwise today. */
  const learn = useCallback((c: Pick<Card, 'fr' | 'say' | 'dev' | 'en' | 'np'>, knew: boolean) => {
    // Practised again before its day: the plan stays as it is
    const saved = words.find((w) => w.fr === c.fr)
    if (saved && knew && saved.due > Date.now()) return
    if (!saved) toggleWord({ fr: c.fr, say: c.say, dev: c.dev, en: c.en, np: c.np })
    reviewWord(c.fr, knew)
  }, [words, toggleWord, reviewWord])
  return { words, known, learned, learn, isSaved, toggleWord, toggleKnown, reviewWord }
}
