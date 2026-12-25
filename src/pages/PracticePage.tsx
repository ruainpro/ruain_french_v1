// Practice hub: pick WHAT (everything › level › unit › lesson › section, saved words or mistakes),
// HOW (flashcards, quiz, listening, picture, spelling, match, builder, mock exam) and HOW MANY.
import { useMemo, useState, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { allLessons, course, findPath } from '../data/course'
import { dueWords, useStore } from '../lib/store'
import { Bi, T } from '../lib/i18n'
import { MODES, buildPool, generate, scopeKey, type Mode, type Scope, type ScopeKind } from '../lib/practice'
import PracticeSession from '../components/PracticeSession'
import Icon from '../components/Icon'
import PageHeader from '../components/PageHeader'
import { sectionTitle } from '../lib/titles'
import { nclcLabel } from '../data/examBank'
import { SKILL_META } from '../data/exam'

const SKILL_MODE: Record<string, { mode: Mode; icon: string; en: string; np: string }> = {
  listening: { mode: 'listen', icon: '🎧', en: 'Listening', np: 'सुनाइ' },
  reading: { mode: 'quiz', icon: '📖', en: 'Reading & vocabulary', np: 'पढाइ र शब्द' },
  writing: { mode: 'spell', icon: '✍️', en: 'Spelling', np: 'हिज्जे' },
  grammar: { mode: 'build', icon: '🧱', en: 'Sentence building', np: 'वाक्य निर्माण' },
  speaking: { mode: 'speak', icon: '🗣️', en: 'Speaking', np: 'बोलाइ' },
}

/** Up to 3 one-tap suggestions from the learner's own data. */
function Coach({ onRun }: { onRun: (scope: Scope, mode: Mode, count: number) => void }) {
  const { progress, words } = useStore()
  const mistakes = Object.keys(progress.mistakes ?? {}).length
  const due = dueWords(words).length
  const sk = progress.skills ?? {}
  const rated = Object.entries(sk).filter(([k, v]) => v.total >= 5 && SKILL_MODE[k]).map(([k, v]) => ({ k, pct: Math.round((v.ok / v.total) * 100) }))
  const weak = rated.sort((a, b) => a.pct - b.pct)[0]
  const mocks = progress.mocks ?? []
  const lastBySkill = new Map(mocks.map((m) => [m.skill, m]))
  const weakMock = [...lastBySkill.values()].sort((a, b) => a.nclc - b.nclc)[0]

  const cards: { icon: string; title: ReactNode; sub: ReactNode; act: (() => void) | string }[] = []
  if (mistakes) cards.push({ icon: '❗', title: <Bi en={`Fix ${mistakes} mistakes`} np={`${mistakes} गल्ती सुधार्नुहोस्`} />, sub: <Bi en="Each leaves the list after 2 right answers" np="२ पटक सही भएपछि सूचीबाट हट्छ" />, act: () => onRun({ kind: 'mistakes' }, 'quiz', Math.min(mistakes, 20)) })
  if (due) cards.push({ icon: '⭐', title: <Bi en={`Review ${due} words due today`} np={`आज ${due} शब्द दोहोर्याउनुहोस्`} />, sub: <Bi en="Spaced repetition: 5 minutes" np="अन्तराल दोहोर्याइ: ५ मिनेट" />, act: '/words' })
  if (weak) {
    const m = SKILL_MODE[weak.k]
    cards.push({ icon: m.icon, title: <Bi en={`Boost your weakest: ${m.en} (${weak.pct}%)`} np={`कमजोर सीप: ${m.np} (${weak.pct}%)`} />, sub: <Bi en="10 targeted questions from the whole course" np="पूरै कोर्सबाट १० लक्षित प्रश्न" />, act: () => onRun({ kind: 'all' }, m.mode, 10) })
  }
  if (weakMock && cards.length < 3) cards.push({ icon: '🏁', title: <Bi en={`Exam simulator: ${SKILL_META[weakMock.skill].en} is NCLC ${nclcLabel(weakMock.nclc)}`} np={`सिमुलेटर: ${SKILL_META[weakMock.skill].np} NCLC ${nclcLabel(weakMock.nclc)}`} />, sub: <Bi en="Train the skill that decides your bonus" np="बोनस तय गर्ने सीप अभ्यास" />, act: `/practice/exam?skill=${weakMock.skill}` })
  if (cards.length === 0) cards.push({ icon: '🎧', title: <Bi en="Start here: a 10-question listening drill" np="यहाँबाट सुरु: १० प्रश्नको सुनाइ" />, sub: <Bi en="Listening is the skill most learners underestimate" np="धेरैले सुनाइलाई कम आँक्छन्" />, act: () => onRun({ kind: 'all' }, 'listen', 10) })

  const cls = 'flex min-h-16 items-center gap-3 rounded-2xl border border-fr-line bg-surface p-3 text-left transition hover:border-fr-blue/50 hover:shadow-sm'
  return (
    <section>
      <h2 className="mb-2 font-display text-lg font-semibold">🧑‍🏫 <Bi en="Your coach suggests" np="तपाईंको प्रशिक्षकको सुझाव" /></h2>
      <div className="grid gap-2 sm:grid-cols-3">
        {cards.slice(0, 3).map((c, i) => {
          const body = (
            <>
              <span className="text-2xl" aria-hidden="true">{c.icon}</span>
              <span className="min-w-0 flex-1"><span className="block font-semibold leading-tight">{c.title}</span><span className="text-xs text-fr-mute">{c.sub}</span></span>
              <Icon name="chevron" className="size-4 shrink-0 text-fr-mute" />
            </>
          )
          return typeof c.act === 'string' ? <Link key={i} to={c.act} className={cls}>{body}</Link> : <button key={i} onClick={c.act} className={cls}>{body}</button>
        })}
      </div>
    </section>
  )
}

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
    if (path) parts.push(<Bi key="l" en={path.ref.en} np={path.ref.np} />)
    if (scope.kind === 'section' && path?.lesson && scope.section !== undefined) parts.push(path.lesson.sections[scope.section] ? sectionTitle(path.lesson.sections[scope.section]).en : '')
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
    <main className="page space-y-6">
      <PageHeader title="practice" sub="practiceSub" />

      <Link to="/practice/exam" className="flex items-center gap-4 rounded-2xl border border-fr-blue/30 bg-gradient-to-br from-fr-blue/10 to-fr-red/10 p-4 transition hover:border-fr-blue/60 sm:p-5">
        <span className="text-4xl" aria-hidden="true">🏁</span>
        <span className="min-w-0 flex-1">
          <span className="block font-display text-lg font-bold"><Bi en="TEF / TCF exam simulator" np="TEF / TCF परीक्षा सिमुलेटर" /></span>
          <span className="text-sm text-fr-mute"><Bi stack en="Real exam-style listening, reading, writing and speaking tasks, with explanations and an estimated NCLC." np="वास्तविक परीक्षा शैलीका सुनाइ, पढाइ, लेखाइ र बोलाइ, व्याख्या र अनुमानित NCLC सहित।" /></span>
        </span>
        <Icon name="chevron" className="size-5 shrink-0 text-fr-link" />
      </Link>

      <Coach onRun={(s, m, n) => { setScope(s); setMode(m); setCount(n); setRunning(true) }} />

      {/* 1. WHAT */}
      <section className="card space-y-3 p-4 sm:p-6">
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
                {p.number}. <Bi en={p.ref.en} np={p.ref.np} />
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
                  {i + 1}. <Bi en={sectionTitle(s).en} np={sectionTitle(s).np} />
                </Chip>
              ) : null,
            )}
          </Row>
        )}
        <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-fr-soft/60 px-4 py-3 text-sm">
          <Icon name="target" className="size-4 text-fr-link" />
          <span className="font-semibold">{scopeLabel}</span>
          <span className="ml-auto text-fr-mute">{pool.items.length} <T k="itemsAvailable" />{pool.quiz.length > 0 && <> · {pool.quiz.length} quiz</>}</span>
        </div>
      </section>

      {pool.items.length + pool.quiz.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-fr-line p-6 text-center text-fr-mute"><T k="nothingToPractise" stack /></p>
      ) : (
        <>
          {/* 2. HOW */}
          <section className="card p-4 sm:p-6">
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
          <section className="card flex flex-wrap items-center gap-4 p-4 sm:p-6">
            <div className="min-w-0 flex-1">
              <h2 className="mb-2 font-display text-lg font-semibold"><T k="howMany" /></h2>
              <div className="flex flex-wrap gap-2">
                {[5, 10, 20, 40, 999].map((n) => (
                  <Chip key={n} active={count === n} onClick={() => setCount(n)}>{n === 999 ? <T k="all" /> : n}</Chip>
                ))}
              </div>
              {mode === 'mock' && <p className="mt-2 text-sm text-fr-mute">⏱️ 30 s × <T k="question" /> · <T k="bySkill" /></p>}
            </div>
            <button onClick={() => setRunning(true)} className="inline-flex min-h-14 items-center gap-2 rounded-2xl bg-fr-blue px-8 text-lg font-bold text-white shadow-lg shadow-fr-blue/25 transition hover:-translate-y-0.5">
              <Icon name="play" className="size-5" /> <T k="start" />
            </button>
          </section>
        </>
      )}
    </main>
  )
}
