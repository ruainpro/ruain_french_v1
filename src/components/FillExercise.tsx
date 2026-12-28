// W3Schools-style "Exercise: Test Yourself" box at the end of every lesson: type the missing word, then
// "Submit Answer »" or "Show Answer". Built automatically from the lesson:
//   1. quiz questions that contain a blank (___) → fill in the blank inside the sentence
//   2. otherwise short words from the tables / cards → "Write in French: …"
// Typing (not choosing) makes you recall spelling and grammar, which is what the writing exam tests.
import { useMemo, useState, type FormEvent } from 'react'
import type { Lesson } from '../types'
import { checkSpelling } from '../lib/practice'
import { speak } from '../lib/speech'
import { npOf } from '../data/np'
import { Bi } from '../lib/i18n'
import { BT } from './Doc'
import { SoundText } from './Sound'

interface Ex {
  /** Sentence with ___ for the gap, or null for "write in French" */
  before?: string
  after?: string
  prompt: { en: string; np: string }
  answer: string
  full: string
  why?: { en: string; np: string }
}

function build(lesson: Lesson): Ex[] {
  const out: Ex[] = []
  for (const s of lesson.sections) {
    if (s.kind !== 'quiz') continue
    for (const q of s.questions) {
      const parts = q.question.split('___')
      if (parts.length !== 2 || q.answer.length > 30 || q.listen) continue
      out.push({
        before: parts[0],
        after: parts[1],
        prompt: { en: 'Fill in the missing word:', np: 'छुटेको शब्द भर्नुहोस्:' },
        answer: q.answer,
        full: (parts[0] + q.answer + parts[1]).replace(/'\s+/g, "'"),
        why: q.why ? { en: q.why, np: q.whyNp ?? npOf(q.why) ?? q.why } : undefined,
      })
    }
  }
  if (out.length < 3) {
    // Vocabulary lessons: short French words from the tables and cards.
    for (const s of lesson.sections) {
      if (s.kind !== 'table' && s.kind !== 'cards') continue
      for (const it of s.items) {
        // Only real words with a plain meaning: skip single letters and rows whose English is an explanation.
        if (it.fr.length < 2 || it.fr.length > 22 || /[·/→(]/.test(it.fr) || it.en.length > 40 || /["“:=]|says|silent|sound/i.test(it.en)) continue
        out.push({ prompt: { en: `Write in French: “${it.en}”`, np: `फ्रेन्चमा लेख्नुहोस्: “${it.np}”` }, answer: it.fr, full: it.fr })
        if (out.length >= 8) break
      }
      if (out.length >= 8) break
    }
  }
  return out.slice(0, 8)
}

export default function FillExercise({ lesson }: { lesson: Lesson }) {
  const list = useMemo(() => build(lesson), [lesson])
  const [i, setI] = useState(0)
  const [value, setValue] = useState('')
  const [result, setResult] = useState<'right' | 'accents' | 'wrong' | 'shown' | null>(null)
  const [score, setScore] = useState<Record<number, boolean>>({})
  if (!list.length) return null
  const ex = list[i]

  const go = (n: number) => {
    setI((n + list.length) % list.length)
    setValue('')
    setResult(null)
  }
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!value.trim()) return
    const r = checkSpelling(value, ex.answer)
    setResult(r)
    if (r !== 'wrong') speak(ex.full)
    setScore((s) => (i in s ? s : { ...s, [i]: r === 'right' }))
  }
  const show = () => {
    setValue(ex.answer)
    setResult('shown')
    setScore((s) => (i in s ? s : { ...s, [i]: false }))
    speak(ex.full)
  }
  const done = Object.keys(score).length
  const right = Object.values(score).filter(Boolean).length
  const width = `${Math.max(4, Math.min(18, ex.answer.length + 2))}ch`

  return (
    <section aria-labelledby="exercise" className="print:hidden">
      <hr className="my-8 border-fr-line" />
      <h2 id="exercise" className="font-display text-2xl font-bold"><Bi en="Exercise" np="अभ्यास" /></h2>
      <p className="mt-1 text-fr-mute"><Bi en="Test yourself with exercises: type the answer, accents included." np="आफूलाई जाँच्नुहोस्: उत्तर टाइप गर्नुहोस्, एक्सेन्टसहित।" /></p>

      <form onSubmit={submit} className="my-4 rounded-lg border-l-4 border-emerald-600 bg-emerald-50 p-4 sm:p-5 dark:bg-emerald-500/10">
        <div className="mb-3 flex items-center justify-between text-sm font-semibold">
          <span><BT t={ex.prompt} /></span>
          <span className="shrink-0 text-fr-mute">{i + 1} / {list.length}</span>
        </div>
        <div className="rounded-md bg-surface p-4 font-mono text-[17px] leading-10 shadow-sm">
          {ex.before !== undefined && <span>{ex.before}</span>}
          <input
            value={value}
            onChange={(e) => { setValue(e.target.value); setResult(null) }}
            aria-label="Your answer"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            style={{ width: ex.before !== undefined ? width : undefined }}
            className={`mx-1 rounded border-2 bg-surface px-2 py-0.5 font-mono outline-none ${ex.before === undefined ? 'w-full' : 'min-w-[4ch]'} ${result === 'right' ? 'border-green-600' : result === 'wrong' ? 'border-fr-red' : result ? 'border-amber-500' : 'border-fr-line focus:border-fr-blue'}`}
          />
          {ex.after !== undefined && <span>{ex.after}</span>}
        </div>

        <div className="mt-3 min-h-6 text-[15px] font-semibold" aria-live="polite">
          {result === 'right' && <span className="text-green-700 dark:text-green-400">✅ <Bi en="Correct!" np="सही!" /> 🔊 {ex.full} <SoundText fr={ex.full} /></span>}
          {result === 'accents' && <span className="text-amber-700 dark:text-amber-400">🟡 <Bi en={`Almost: check the accents → ${ex.answer}`} np={`लगभग: एक्सेन्ट जाँच्नुहोस् → ${ex.answer}`} /></span>}
          {result === 'wrong' && <span className="text-fr-red">❌ <Bi en="Not yet. Try again or show the answer." np="अझै भएन। फेरि प्रयास गर्नुहोस् वा उत्तर हेर्नुहोस्।" /></span>}
          {result === 'shown' && <span>👀 {ex.full} <SoundText fr={ex.full} /></span>}
          {result && result !== 'wrong' && ex.why && <p className="mt-1 font-normal text-fr-mute">💡 <BT t={ex.why} /></p>}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button type="submit" className="btn bg-emerald-600 text-white hover:bg-emerald-700"><Bi en="Submit Answer" np="उत्तर पठाउनुहोस्" /> »</button>
          <button type="button" onClick={show} className="btn bg-surface hover:bg-fr-soft"><Bi en="Show Answer" np="उत्तर हेर्नुहोस्" /></button>
          <span className="ml-auto flex gap-1">
            <button type="button" onClick={() => go(i - 1)} className="btn bg-surface px-3 hover:bg-fr-soft" aria-label="Previous exercise">❮</button>
            <button type="button" onClick={() => go(i + 1)} className="btn bg-surface px-3 hover:bg-fr-soft" aria-label="Next exercise">❯</button>
          </span>
        </div>
        {done > 0 && (
          <p className="mt-3 text-sm text-fr-mute">
            <Bi en={`Score: ${right} / ${done} answered first time (of ${list.length})`} np={`अंक: पहिलो प्रयासमा ${right} / ${done} (जम्मा ${list.length})`} />
          </p>
        )}
      </form>
    </section>
  )
}
