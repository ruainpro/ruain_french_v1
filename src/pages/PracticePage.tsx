// Practice hub: pick WHAT (everything › level › unit › lesson › section, saved words or mistakes),
// HOW (flashcards, quiz, listening, picture, spelling, match, builder, mock exam) and HOW MANY.
import { useMemo, useState, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { allLessons, course, findPath } from '../data/course'
import { useStore } from '../lib/store'
import { Bi, T } from '../lib/i18n'
import { MODES, buildPool, generate, scopeKey, type Mode, type Scope, type ScopeKind } from '../lib/practice'
import PracticeSession from '../components/PracticeSession'
import Icon from '../components/Icon'

function Chip({ active, onClick, children, disabled = false }: { active: boolean; onClick: () => void; children: ReactNode; disabled?: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-pressed={active}
      className={`min-h-10 shrink-0 rounded-xl border px-3 py-1.5 text-left text-sm font-semibold transition disabled:opacity-40 ${active ? 'border-fr-blue bg-fr-blue text-white shadow' : 'border-fr-line bg-surface hover:border-fr-blue/50'}`}
    >
      {children}
    </button>
  )
}

function Row({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <div className="flex gap-3">
      <div className="w-14 shrink-0 pt-2.5 text-xs font-bold uppercase tracking-wide text-fr-mute">{label}</div>
      <div className="scrollbar-none -mr-4 flex min-w-0 flex-1 gap-2 overflow-x-auto pb-1 pr-4 sm:flex-wrap sm:overflow-visible">{children}</div>
    </div>
  )
}

export default function PracticePage() {
  const { words, progress, savePractice } = useStore()
  const [params, setParams] = useSearchParams()
  const scope: Scope = {
    kind: (params.get('scope') as ScopeKind) || 'all',
    id: params.get('id') ?? undefined,
    section: params.get('section') !== null ? Number(params.get('section')) : undefined,
  }
  const initialMode = (params.get('mode') as Mode) || 'quiz'
  const [mode, setMode] = useState<Mode>(MODES.some((m) => m.id === initialMode) ? initialMode : 'quiz')
  const [count, setCount] = useState(initialMode === 'mock' ? 20 : 10)
  const [running, setRunning] = useState(false)

  const setScope = (s: Scope) => {
    const p: Record<string, string> = { scope: s.kind }
    if (s.id) p.id = s.id
    if (s.section !== undefined) p.section = String(s.section)
    setParams(p, { replace: true })
  }

  // Where are we in the hierarchy?
  const path = scope.kind === 'lesson' || scope.kind === 'section' ? findPath(scope.id ?? '') : undefined
  const unit = path?.unit ?? course.flatMap((l) => l.units).find((u) => scope.kind === 'unit' && u.id === scope.id)
  const level = path?.level ?? course.find((l) => (unit && l.units.includes(unit)) || (scope.kind === 'level' && l.id === scope.id))

  const key = scopeKey(scope)
  // `key` identifies the scope, so the pool is rebuilt only when the scope or saved data change.
  const pool = useMemo(() => buildPool(scope, words, progress.mistakes), [key, words, progress.mistakes]) // oxlint-disable-line react-hooks/exhaustive-deps
  const possible = useMemo(() => Object.fromEntries(MODES.map((m) => [m.id, m.id === 'flash' || m.id === 'match' ? pool.items.length : generate(pool, m.id, 0).length])), [pool])
  const mistakesCount = Object.keys(progress.mistakes).length
  const readyLessons = (pred: (p: (typeof allLessons)[number]) => boolean) => allLessons.filter((p) => p.lesson && pred(p))

  const scopeLabel = (() => {
    if (scope.kind === 'saved') return <T k="savedScope" />
    if (scope.kind === 'mistakes') return <T k="mistakesScope" />
    if (scope.kind === 'all') return <T k="everything" />
    const parts: ReactNode[] = []
    if (level) parts.push(level.code)
    if (unit) parts.push(<Bi key="u" en={unit.en} np={unit.np} />)
    if (path) parts.push(path.ref.fr)
    if (scope.kind === 'section' && path?.lesson && scope.section !== undefined) parts.push(path.lesson.sections[scope.section]?.title)
    return parts.map((p, i) => <span key={i}>{i > 0 && ' › '}{p}</span>)
  })()

  if (running)
    return (
      <main className="px-4 py-6">
        <PracticeSession
          pool={pool}
          mode={mode}
          count={count >= 999 ? 0 : count}
          title={<>{MODES.find((m) => m.id === mode)?.icon} <T k={MODES.find((m) => m.id === mode)!.k} /> · {scopeLabel}</>}
          onExit={() => setRunning(false)}
          onComplete={(pct) => savePractice(`${key}|${mode}`, pct)}
        />
      </main>
    )

  return (
    <main className="mx-auto max-w-5xl space-y-6 px-4 py-6 sm:py-8">
      <div>
        <h1 className="font-display text-3xl font-bold sm:text-4xl"><T k="practice" /></h1>
        <p className="mt-1 max-w-2xl text-fr-mute"><T k="practiceSub" stack /></p>
      </div>

      {/* 1. WHAT */}
      <section className="space-y-3 rounded-3xl border border-fr-line bg-surface p-4 sm:p-6">
        <h2 className="font-display text-lg font-semibold"><T k="whatToPractise" /></h2>
        <Row label="★">
          <Chip active={scope.kind === 'all'} onClick={() => setScope({ kind: 'all' })}>🌍 <T k="everything" /></Chip>
          <Chip active={scope.kind === 'mistakes'} disabled={!mistakesCount} onClick={() => setScope({ kind: 'mistakes' })}>❗ <T k="mistakesScope" /> ({mistakesCount})</Chip>
          <Chip active={scope.kind === 'saved'} disabled={!words.length} onClick={() => setScope({ kind: 'saved' })}>⭐ <T k="savedScope" /> ({words.length})</Chip>
        </Row>
        <Row label={<T k="level" />}>
          {course.map((l) => {
            const n = readyLessons((p) => p.level.id === l.id).length
            return (
              <Chip key={l.id} active={level?.id === l.id} disabled={!n} onClick={() => setScope({ kind: 'level', id: l.id })}>
                <span className="font-display">{l.code}</span> <span className="font-normal opacity-80"><Bi en={l.en} np={l.np} /></span>
              </Chip>
            )
          })}
        </Row>
        {level && (
          <Row label={<T k="unit" />}>
            <Chip active={scope.kind === 'level'} onClick={() => setScope({ kind: 'level', id: level.id })}><T k="wholeLevel" /></Chip>
            {level.units.map((u, i) => {
              const n = readyLessons((p) => p.unit.id === u.id).length
              return (
                <Chip key={u.id} active={unit?.id === u.id} disabled={!n} onClick={() => setScope({ kind: 'unit', id: u.id })}>
                  {i + 1}. <Bi en={u.en} np={u.np} />
                </Chip>
              )
            })}
          </Row>
        )}
        {unit && (
          <Row label={<T k="lesson" />}>
            <Chip active={scope.kind === 'unit'} onClick={() => setScope({ kind: 'unit', id: unit.id })}><T k="wholeUnit" /></Chip>
            {readyLessons((p) => p.unit.id === unit.id).map((p) => (
              <Chip key={p.ref.id} active={path?.ref.id === p.ref.id} onClick={() => setScope({ kind: 'lesson', id: p.ref.id })}>
                {p.number}. {p.ref.fr}
              </Chip>
            ))}
          </Row>
        )}
        {path?.lesson && (
          <Row label={<T k="section" />}>
            <Chip active={scope.kind === 'lesson'} onClick={() => setScope({ kind: 'lesson', id: path.ref.id })}><T k="wholeLesson" /></Chip>
            {path.lesson.sections.map((s, i) =>
              s.kind === 'cards' || s.kind === 'table' || s.kind === 'dialogue' || s.kind === 'quiz' ? (
                <Chip key={i} active={scope.kind === 'section' && scope.section === i} onClick={() => setScope({ kind: 'section', id: path.ref.id, section: i })}>
                  {i + 1}. {s.title}
                </Chip>
              ) : null,
            )}
          </Row>
        )}
        <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-fr-soft/60 px-4 py-3 text-sm">
          <Icon name="target" className="size-4 text-fr-red" />
          <span className="font-semibold">{scopeLabel}</span>
          <span className="ml-auto text-fr-mute">{pool.items.length} <T k="itemsAvailable" />{pool.quiz.length > 0 && <> · {pool.quiz.length} quiz</>}</span>
        </div>
      </section>

      {pool.items.length + pool.quiz.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-fr-line p-6 text-center text-fr-mute"><T k="nothingToPractise" stack /></p>
      ) : (
        <>
          {/* 2. HOW */}
          <section className="rounded-3xl border border-fr-line bg-surface p-4 sm:p-6">
            <h2 className="mb-3 font-display text-lg font-semibold"><T k="howToPractise" /></h2>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {MODES.map((m) => {
                const ok = possible[m.id] > 0 && (m.id !== 'match' || pool.items.length >= 3)
                const best = progress.practice[`${key}|${m.id}`]
                return (
                  <button
                    key={m.id}
                    disabled={!ok}
                    onClick={() => { setMode(m.id); if (m.id === 'mock' && count < 20) setCount(20) }}
                    aria-pressed={mode === m.id}
                    className={`relative flex flex-col items-start rounded-2xl border-2 p-3 text-left transition disabled:opacity-35 ${mode === m.id ? 'border-fr-blue bg-fr-soft shadow-md' : 'border-fr-line hover:border-fr-blue/40'} ${m.id === 'mock' ? 'md:bg-gradient-to-br md:from-fr-red/5 md:to-fr-blue/10' : ''}`}
                  >
                    <span className="text-3xl" aria-hidden="true">{m.icon}</span>
                    <T k={m.k} className="mt-1 font-semibold" />
                    <T k={m.help} stack className="mt-0.5 text-xs text-fr-mute" />
                    {best !== undefined && <span className="absolute right-2 top-2 rounded-full bg-green-600 px-1.5 text-[11px] font-bold text-white">🏆 {best}%</span>}
                  </button>
                )
              })}
            </div>
          </section>

          {/* 3. HOW MANY + START */}
          <section className="flex flex-wrap items-center gap-4 rounded-3xl border border-fr-line bg-surface p-4 sm:p-6">
            <div className="min-w-0 flex-1">
              <h2 className="mb-2 font-display text-lg font-semibold"><T k="howMany" /></h2>
              <div className="flex flex-wrap gap-2">
                {[5, 10, 20, 40, 999].map((n) => (
                  <Chip key={n} active={count === n} onClick={() => setCount(n)}>{n === 999 ? <T k="all" /> : n}</Chip>
                ))}
              </div>
              {mode === 'mock' && <p className="mt-2 text-sm text-fr-mute">⏱️ 30 s × <T k="question" /> · <T k="bySkill" /></p>}
            </div>
            <button onClick={() => setRunning(true)} className="inline-flex min-h-14 items-center gap-2 rounded-2xl bg-fr-red px-8 text-lg font-bold text-white shadow-lg shadow-fr-red/30 transition hover:-translate-y-0.5">
              <Icon name="play" className="size-5" /> <T k="start" />
            </button>
          </section>
        </>
      )}
    </main>
  )
}
