// Shared pieces of the TEF / TCF simulator: timer, NCLC badge, page frame, self-assessment grid.
import { useEffect, useState, type ReactNode } from 'react'
import { RUBRIC, nclcFrom20, nclcLabel } from '../../data/examBank'
import { BT } from '../Doc'
import { Bi } from '../../lib/i18n'
import { useT } from '../../lib/i18n'
import Icon from '../Icon'

/** Countdown in seconds. Goes negative (overtime) unless stopped by the caller. */
export function useCountdown(total: number, running: boolean) {
  const [left, setLeft] = useState(total)
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setLeft((s) => s - 1), 1000)
    return () => clearInterval(id)
  }, [running])
  return [left, setLeft] as const
}

export const fmt = (s: number) => `${s < 0 ? '+' : ''}${Math.floor(Math.abs(s) / 60)}:${String(Math.abs(s) % 60).padStart(2, '0')}`

export function Clock({ left, total }: { left: number; total: number }) {
  const low = left <= Math.min(60, total * 0.15)
  return (
    <span className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 font-mono text-sm font-bold tabular-nums ${left < 0 ? 'bg-fr-red text-white' : low ? 'animate-pulse bg-fr-red text-white' : 'bg-fr-soft'}`} aria-label="time left">
      <Icon name="clock" className="size-4" /> {fmt(left)}
    </span>
  )
}

export function NclcBadge({ n, size = 'md' }: { n: number; size?: 'sm' | 'md' | 'lg' }) {
  const cls = n >= 7 ? 'bg-green-600 text-white' : n >= 5 ? 'bg-amber-500 text-white' : 'bg-fr-red text-white'
  const sz = size === 'lg' ? 'px-3 py-1.5 text-lg' : size === 'sm' ? 'px-1.5 py-0.5 text-xs' : 'px-2 py-1 text-sm'
  return <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-lg font-bold ${cls} ${sz}`}>NCLC {nclcLabel(n)}</span>
}

/** Frame for one running section: quit button, title, progress bar, clock. */
export function ExamShell({ title, progress, right, onExit, children }: { title: ReactNode; progress: number; right?: ReactNode; onExit: () => void; children: ReactNode }) {
  const t = useT()
  return (
    <div className="mx-auto max-w-3xl">
      <div className="sticky top-[var(--topbar)] z-10 -mx-4 mb-4 flex items-center gap-3 bg-fr-bg/95 px-4 py-2 backdrop-blur">
        <button onClick={onExit} aria-label={t('quit')} title={t('quit')} className="grid size-10 shrink-0 place-items-center rounded-xl bg-fr-soft hover:brightness-95">
          <Icon name="close" />
        </button>
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-semibold text-fr-mute">{title}</div>
          <div className="mt-1 h-2 overflow-hidden rounded-full bg-fr-soft">
            <div className="h-full rounded-full bg-gradient-to-r from-fr-blue to-fr-red transition-all" style={{ width: `${Math.round(Math.min(1, progress) * 100)}%` }} />
          </div>
        </div>
        {right}
      </div>
      {children}
    </div>
  )
}

/** Self-assessment: 5 criteria × 0–4 = mark out of 20 (TCF scale) → NCLC. */
export function Rubric({ kind, value, onChange }: { kind: 'writing' | 'speaking'; value: Record<string, number>; onChange: (v: Record<string, number>) => void }) {
  const rows = RUBRIC[kind]
  const total = rows.reduce((a, r) => a + (value[r.k] ?? 0), 0)
  const complete = rows.every((r) => value[r.k] !== undefined)
  return (
    <div className="card p-4 sm:p-5">
      <h3 className="font-display text-lg font-semibold"><Bi en="Grade yourself like an examiner" np="परीक्षकझैं आफैंलाई अंक दिनुहोस्" /></h3>
      <p className="mt-1 text-sm text-fr-mute"><BT t={{ en: 'Compare your answer with the model, then be honest: 0 = weak, 2 = adequate, 4 = excellent. This is the grid examiners use (simplified).', np: 'नमुनासँग तुलना गरी इमानदार हुनुहोस्: ० = कमजोर, २ = पर्याप्त, ४ = उत्कृष्ट।' }} /></p>
      <div className="mt-4 space-y-4">
        {rows.map((r) => (
          <div key={r.k}>
            <div className="text-[15px] font-semibold"><BT t={r.t} /></div>
            <div className="mt-2 grid grid-cols-5 gap-1.5">
              {[0, 1, 2, 3, 4].map((n) => (
                <button
                  key={n}
                  onClick={() => onChange({ ...value, [r.k]: n })}
                  aria-pressed={value[r.k] === n}
                  className={`min-h-11 rounded-lg border-2 text-sm font-bold transition ${value[r.k] === n ? 'border-fr-blue bg-fr-blue text-white' : 'border-fr-line hover:border-fr-blue/50'}`}
                >
                  {n}
                </button>
              ))}
            </div>
            <div className="mt-1 grid grid-cols-3 text-xs leading-tight text-fr-mute">
              <span><Bi en={r.levels[0].en} np={r.levels[0].np} /></span>
              <span className="text-center"><Bi en={r.levels[1].en} np={r.levels[1].np} /></span>
              <span className="text-right"><Bi en={r.levels[2].en} np={r.levels[2].np} /></span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3 rounded-xl bg-fr-soft p-3">
        <span className="font-display text-2xl font-bold">{total}/20</span>
        {complete && <NclcBadge n={nclcFrom20(total)} />}
        <span className="text-xs text-fr-mute"><Bi en="TCF EE/EO scale · self-estimate" np="TCF EE/EO मापदण्ड · आत्म-मूल्याङ्कन" /></span>
      </div>
    </div>
  )
}

export function Collapse({ title, open: initial = false, children }: { title: ReactNode; open?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(initial)
  return (
    <div className="card overflow-hidden">
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex w-full items-center justify-between gap-3 p-4 text-left font-semibold hover:bg-fr-soft/50">
        <span>{title}</span>
        <Icon name="chevron" className={`size-4 shrink-0 transition ${open ? 'rotate-90' : ''}`} />
      </button>
      {open && <div className="border-t border-fr-line p-4">{children}</div>}
    </div>
  )
}

/** Accent keys for typing French on any keyboard; inserts at the cursor of the given field. */
export function AccentBar({ target, onInsert }: { target: () => HTMLTextAreaElement | HTMLInputElement | null; onInsert: (next: string, caret: number) => void }) {
  const keys = ['é', 'è', 'ê', 'à', 'â', 'ç', 'î', 'ô', 'û', 'ù', 'ë', 'œ', '’', '«', '»']
  return (
    <div className="flex flex-wrap gap-1">
      {keys.map((c) => (
        <button
          type="button"
          key={c}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            const el = target()
            if (!el) return
            const s = el.selectionStart ?? el.value.length
            const e = el.selectionEnd ?? el.value.length
            const ins = c === '«' ? '« ' : c === '»' ? ' »' : c
            onInsert(el.value.slice(0, s) + ins + el.value.slice(e), s + ins.length)
          }}
          className="min-h-9 min-w-9 rounded-lg border border-fr-line bg-surface font-display text-base hover:border-fr-blue"
        >
          {c}
        </button>
      ))}
    </div>
  )
}
