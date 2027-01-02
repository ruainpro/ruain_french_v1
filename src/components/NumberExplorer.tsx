// Number lab: explore any number (French words + audio + how it is built),
// take a dictation (hear → type digits, like TEF/TCF listening), or read aloud (see digits → say → check).
import { useEffect, useState } from 'react'
import { useStore } from '../lib/store'
import { speak } from '../lib/speech'
import { T, useT, type Key } from '../lib/i18n'
import { explain, formatFr, hints, numberDev, numberSay, soundHints, toFrench, type Variant } from '../lib/frenchNumbers'
import { EntryPicture } from './Visual'
import Icon from './Icon'

type LabMode = 'explore' | 'dictation' | 'read'

const TONE: Record<string, string> = {
  a: 'bg-fr-blue text-white',
  b: 'bg-amber-400 text-slate-900',
  c: 'bg-fr-red text-white',
  d: 'bg-emerald-600 text-white',
}

const randomIn = (min: number, max: number) => {
  // Bigger ranges: prefer "nice" numbers sometimes so learners meet round hundreds/thousands too.
  const n = min + Math.floor(Math.random() * (max - min + 1))
  if (max > 1000 && Math.random() < 0.3) return Math.min(max, Math.max(min, Math.round(n / 100) * 100))
  return n
}

export function Blocks({ n, v }: { n: number; v: Variant }) {
  const blocks = explain(n, v)
  return (
    <div>
      <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-fr-mute">🧱 <T k="howItsBuilt" /></div>
      <div className="flex flex-wrap items-start gap-2">
        {blocks.map((b, i) => (
          <span key={i} className="flex items-start gap-2">
            {i > 0 && <span className="pt-2 text-xl font-bold text-fr-mute">+</span>}
            <span className="flex flex-col items-center">
              <span className={`rounded-xl px-3 py-2 font-display text-lg font-semibold shadow-sm ${TONE[b.tone]}`}>{b.text}</span>
              <span className="mt-1 font-mono text-xs text-fr-mute">{b.math}</span>
            </span>
          </span>
        ))}
        {blocks.length > 1 && (
          <span className="flex items-start gap-2">
            <span className="pt-2 text-xl font-bold text-fr-mute">=</span>
            <span className="rounded-xl border-2 border-fr-line px-3 py-2 font-display text-lg font-bold">{formatFr(n)}</span>
          </span>
        )}
      </div>
    </div>
  )
}

export function Hints({ n, v, sound = false }: { n: number; v: Variant; sound?: boolean }) {
  const { prefs } = useStore()
  const list = [...hints(n, v), ...(sound ? soundHints(n, v).map((h) => ({ en: `🗣 ${h.en}`, np: `🗣 ${h.np}` })) : [])]
  if (!list.length) return null
  return (
    <ul className="space-y-1.5">
      {list.map((h, i) => (
        <li key={i} className="rounded-lg bg-amber-50 px-3 py-2 text-sm dark:bg-amber-400/10">
          💡 {prefs.uiLang !== 'np' && h.en}
          {prefs.uiLang === 'both' && <br />}
          {prefs.uiLang !== 'en' && <span className="font-np">{h.np}</span>}
        </li>
      ))}
    </ul>
  )
}

export default function NumberExplorer({ min, max }: { min: number; max: number }) {
  const { prefs } = useStore()
  const t = useT()
  const [mode, setMode] = useState<LabMode>('explore')
  const [variant, setVariant] = useState<Variant>('fr')
  const [n, setN] = useState(() => randomIn(min, max))
  const [draft, setDraft] = useState(String(n))
  // dictation / read state
  const [target, setTarget] = useState(() => randomIn(min, max))
  const [answer, setAnswer] = useState('')
  const [result, setResult] = useState<null | boolean>(null)
  const [score, setScore] = useState({ ok: 0, total: 0, streak: 0 })

  const words = toFrench(n, variant)
  const say = (num: number) => speak(toFrench(num, variant), prefs.slow)

  const setNumber = (v: number) => {
    const c = Math.min(max, Math.max(min, Math.round(v)))
    setN(c)
    setDraft(String(c))
    say(c)
  }

  const newTarget = (speakIt: boolean) => {
    const x = randomIn(min, max)
    setTarget(x)
    setAnswer('')
    setResult(null)
    if (speakIt) setTimeout(() => say(x), 150)
  }

  useEffect(() => {
    if (mode === 'dictation') newTarget(true)
    if (mode === 'read') newTarget(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode])

  const grade = (ok: boolean) => {
    setResult(ok)
    setScore((s) => ({ ok: s.ok + (ok ? 1 : 0), total: s.total + 1, streak: ok ? s.streak + 1 : 0 }))
  }

  const modes: { id: LabMode; icon: string; k: Key }[] = [
    { id: 'explore', icon: '🔍', k: 'explore' },
    { id: 'dictation', icon: '🎧', k: 'dictation' },
    { id: 'read', icon: '🗣️', k: 'readAloud' },
  ]

  return (
    <div className="max-w-3xl space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <div role="tablist" className="flex rounded-xl bg-fr-soft p-1">
          {modes.map((m) => (
            <button
              key={m.id}
              role="tab"
              aria-selected={mode === m.id}
              onClick={() => setMode(m.id)}
              className={`min-h-10 rounded-lg px-3 text-sm font-semibold ${mode === m.id ? 'bg-surface text-fr-link shadow' : 'text-fr-mute'}`}
            >
              {m.icon} <T k={m.k} />
            </button>
          ))}
        </div>
        {max >= 70 && (
          <select
            value={variant}
            onChange={(e) => setVariant(e.target.value as Variant)}
            aria-label="Variant"
            className="min-h-10 rounded-xl border border-fr-line bg-surface px-2 text-base lg:text-sm"
          >
            <option value="fr">🇫🇷🇨🇦 {t('variantFr')}</option>
            <option value="be">🇧🇪 {t('variantBe')}</option>
            <option value="ch">🇨🇭 {t('variantCh')}</option>
          </select>
        )}
        {mode !== 'explore' && score.total > 0 && (
          <span className="ml-auto rounded-full bg-fr-soft px-3 py-1 text-sm font-semibold">
            ✓ {score.ok}/{score.total} · 🔥 <T k="streak" /> {score.streak}
          </span>
        )}
      </div>

      {mode === 'explore' && (
        <div className="space-y-5 rounded-3xl border border-fr-line bg-surface p-5 sm:p-6">
          <p className="text-sm text-fr-mute"><T k="numberLabHelp" stack /></p>
          <div className="flex flex-wrap items-center gap-2">
            <button onClick={() => setNumber(n - 1)} aria-label="−1" className="grid size-12 place-items-center rounded-xl bg-fr-soft text-2xl font-bold">−</button>
            <input
              value={draft}
              onChange={(e) => {
                const d = e.target.value.replace(/[^\d]/g, '').slice(0, 10)
                setDraft(d)
                const v = Number(d)
                if (d !== '' && v >= min && v <= max) setN(v)
              }}
              onBlur={() => setDraft(String(n))}
              onKeyDown={(e) => e.key === 'Enter' && setNumber(Number(draft) || min)}
              inputMode="numeric"
              aria-label={`${t('outOfRange')} ${min}–${max}`}
              className="min-h-12 w-40 rounded-xl border-2 border-fr-line bg-surface px-3 text-center font-display text-3xl font-bold outline-none focus:border-fr-blue"
            />
            <button onClick={() => setNumber(n + 1)} aria-label="+1" className="grid size-12 place-items-center rounded-xl bg-fr-soft text-2xl font-bold">+</button>
            <button onClick={() => setNumber(randomIn(min, max))} className="min-h-12 rounded-xl bg-fr-soft px-4 font-semibold">🎲 <T k="random" /></button>
            <span className="text-xs text-fr-mute">{formatFr(min)} – {formatFr(max)}</span>
          </div>
          {max - min <= 1000 && (
            <input type="range" min={min} max={max} value={n} onChange={(e) => setNumber(Number(e.target.value))} aria-label="Number" className="w-full accent-fr-red" />
          )}

          <div className="flex flex-wrap items-center gap-4 rounded-2xl bg-fr-soft/50 p-4">
            {n <= 100 && <EntryPicture e={{ num: n, fr: words }} size="md" />}
            <div className="min-w-0 flex-1">
              <div className="font-mono text-sm text-fr-mute">{formatFr(n)}</div>
              <div key={words} className="animate-pop break-words font-display text-3xl font-bold text-fr-link sm:text-4xl">{words}</div>
              {(prefs.showSay || prefs.showDev) && (
                <div className="mt-1 text-lg text-fr-mute">
                  🗣 {prefs.showSay && numberSay(n, variant)}
                  {prefs.showDev && <span className="font-np">{prefs.showSay ? ' · ' : ''}{numberDev(n, variant)}</span>}
                </div>
              )}
            </div>
            <button onClick={() => say(n)} className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-fr-blue px-4 font-semibold text-white">
              <Icon name="play" className="size-4" /> <T k="listen" />
            </button>
          </div>
          <Blocks n={n} v={variant} />
          <Hints n={n} v={variant} sound />
        </div>
      )}

      {mode === 'dictation' && (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (result !== null) return newTarget(true)
            if (answer.trim()) grade(Number(answer.replace(/\D/g, '')) === target)
          }}
          className="space-y-4 rounded-3xl border border-fr-line bg-surface p-5 text-center sm:p-8"
        >
          <p className="text-fr-mute"><T k="typeDigits" stack /></p>
          <div className="flex justify-center gap-3">
            <button type="button" onClick={() => say(target)} className="grid size-20 place-items-center rounded-full bg-fr-blue text-white shadow-lg shadow-fr-blue/25 active:scale-95" aria-label={t('listen')}>
              <Icon name="sound" className="size-9" />
            </button>
            <button type="button" onClick={() => speak(toFrench(target, variant), true)} className="grid size-14 place-items-center self-center rounded-full bg-fr-soft text-2xl" aria-label="Slow">🐢</button>
          </div>
          <input
            value={answer}
            onChange={(e) => setAnswer(e.target.value.replace(/[^\d\s]/g, ''))}
            disabled={result !== null}
            inputMode="numeric"
            autoFocus
            placeholder="123"
            aria-label={t('typeDigits')}
            className={`mx-auto block min-h-14 w-full max-w-xs rounded-xl border-2 bg-surface px-4 text-center font-display text-3xl font-bold outline-none ${result === true ? 'border-green-600' : result === false ? 'border-fr-red' : 'border-fr-line focus:border-fr-blue'}`}
          />
          {result !== null && (
            <div className="animate-slide-up space-y-3 rounded-2xl bg-fr-soft/60 p-4 text-left">
              <p className={`font-semibold ${result ? 'text-green-700 dark:text-green-400' : 'text-fr-red'}`}>
                {result ? <>✅ <T k="correct" /></> : <>❌ <T k="theAnswerIs" />: {formatFr(target)}</>}
              </p>
              <div className="font-display text-2xl font-bold text-fr-link">{toFrench(target, variant)}</div>
              {prefs.showDev && <div className="font-np text-fr-mute">🗣 {numberDev(target, variant)}</div>}
              <Blocks n={target} v={variant} />
            </div>
          )}
          <button type="submit" className="min-h-12 w-full rounded-xl bg-fr-blue font-semibold text-white">
            {result === null ? <T k="check" /> : <><T k="next" /> ›</>}
          </button>
        </form>
      )}

      {mode === 'read' && (
        <div className="space-y-4 rounded-3xl border border-fr-line bg-surface p-5 text-center sm:p-8">
          <p className="text-fr-mute"><T k="sayItThenCheck" stack /></p>
          <div key={target} className="animate-pop font-display text-6xl font-bold sm:text-7xl">{formatFr(target)}</div>
          {target <= 100 && <div className="flex justify-center"><EntryPicture e={{ num: target, fr: '' }} size="md" /></div>}
          {result === null && answer !== 'shown' ? (
            <button onClick={() => { setAnswer('shown'); say(target) }} className="min-h-12 w-full rounded-xl bg-fr-blue font-semibold text-white">
              <T k="reveal" />
            </button>
          ) : (
            <div className="animate-slide-up space-y-3 text-left">
              <div className="flex items-center gap-3 rounded-2xl bg-fr-soft/60 p-4">
                <div className="min-w-0 flex-1">
                  <div className="font-display text-2xl font-bold text-fr-link">{toFrench(target, variant)}</div>
                  {prefs.showDev && <div className="font-np text-fr-mute">🗣 {numberDev(target, variant)}</div>}
                </div>
                <button onClick={() => say(target)} className="grid size-11 place-items-center rounded-full bg-surface text-fr-link" aria-label={t('listen')}>
                  <Icon name="sound" />
                </button>
              </div>
              <Blocks n={target} v={variant} />
              {result === null ? (
                <div className="grid grid-cols-2 gap-3">
                  <button onClick={() => grade(false)} className="min-h-12 rounded-xl border-2 border-fr-red font-semibold text-fr-red">↺ <T k="notYet" /></button>
                  <button onClick={() => grade(true)} className="min-h-12 rounded-xl bg-green-600 font-semibold text-white">✓ <T k="iSaidIt" /></button>
                </div>
              ) : (
                <button onClick={() => newTarget(false)} className="min-h-12 w-full rounded-xl bg-fr-blue font-semibold text-white"><T k="next" /> ›</button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
