// Writing (Expression écrite) in the simulator: one task at a time with the real time limit,
// a word counter, live examiner-style checks (training), then the model answer and a self-assessment out of 20.
import { useMemo, useRef, useState, type ReactNode } from 'react'
import type { WritingTask } from '../../data/examBank'
import { nclcFrom20 } from '../../data/examBank'
import { analyse, type Status } from '../../lib/writingCheck'
import { useStore } from '../../lib/store'
import { speak } from '../../lib/speech'
import { Bi } from '../../lib/i18n'
import { BT } from '../Doc'
import { AccentBar, Clock, Collapse, ExamShell, Rubric, useCountdown } from './common'

const DOT: Record<Status, string> = { ok: '✅', warn: '🟡', bad: '❌' }

export default function WritingRunner({ tasks, exam, title, onDone, onQuit, inMock = false }: { tasks: WritingTask[]; exam: boolean; title: ReactNode; onDone: (score20: number) => void; onQuit: () => void; inMock?: boolean }) {
  const [k, setK] = useState(0)
  const [scores, setScores] = useState<number[]>([])
  const task = tasks[k]
  const finishTask = (s: number) => {
    const all = [...scores, s]
    if (k + 1 < tasks.length) {
      setScores(all)
      setK(k + 1)
      window.scrollTo({ top: 0 })
    } else onDone(Math.round(all.reduce((a, b) => a + b, 0) / all.length))
  }
  return (
    <OneTask
      key={task.id}
      task={task}
      exam={exam}
      title={<>{title}{tasks.length > 1 && <> · {k + 1}/{tasks.length}</>}</>}
      progress={k / tasks.length}
      last={k + 1 >= tasks.length}
      inMock={inMock}
      onDone={finishTask}
      onQuit={onQuit}
    />
  )
}

function OneTask({ task, exam, title, progress, last, inMock, onDone, onQuit }: { task: WritingTask; exam: boolean; title: ReactNode; progress: number; last: boolean; inMock: boolean; onDone: (s: number) => void; onQuit: () => void }) {
  const { addNote } = useStore()
  const total = task.minutes * 60
  const [text, setText] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [showT, setShowT] = useState(false)
  const [rubric, setRubric] = useState<Record<string, number>>({})
  const [saved, setSaved] = useState(false)
  const [left] = useCountdown(total, !submitted)
  const ref = useRef<HTMLTextAreaElement>(null)
  const res = useMemo(() => analyse(text, task.checks, task.min, task.max), [text, task])
  const rubricDone = Object.keys(rubric).length === 5
  const score = Object.values(rubric).reduce((a, b) => a + b, 0)

  // Exam conditions: pens down when time is up.
  const timeUp = exam && left <= 0 && !submitted
  const locked = submitted || timeUp

  const pctOfMin = Math.min(100, (res.words / task.max) * 100)

  return (
    <ExamShell title={title} progress={progress} onExit={onQuit} right={!locked ? <Clock left={left} total={total} /> : undefined}>
      <div className="space-y-4">
        <div className="card p-4 sm:p-5">
          <div className="eyebrow mb-2 flex flex-wrap gap-x-3"><BT t={task.label} /><span>⏱ {task.minutes} min · {task.min}–{task.max} <Bi en="words" np="शब्द" /></span></div>
          <p className="text-[17px] font-medium leading-7" lang="fr">{task.prompt}</p>
          {showT ? <p className="mt-2 text-sm text-fr-mute"><BT t={task.promptT} /></p> : <button onClick={() => setShowT(true)} className="mt-2 text-xs font-semibold text-fr-link hover:underline"><Bi en="Show translation" np="अनुवाद हेर्नुहोस्" /></button>}
          {task.docs && (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {task.docs.map((d, j) => (
                <div key={d.from} className="rounded-xl border-l-4 border-fr-blue bg-fr-soft p-3" lang="fr">
                  <div className="mb-1 text-xs font-bold text-fr-mute">Document {j + 1} · {d.from}</div>
                  <div className="text-[15px] leading-6">{d.body}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {!locked && (
          <Collapse open={!exam} title={<>🧭 <Bi en="How to plan this task (5 min)" np="यो काम कसरी योजना गर्ने (५ मिनेट)" /></>}>
            <ol className="list-decimal space-y-1.5 pl-5 text-[15px] leading-6 marker:font-bold marker:text-fr-blue">
              {task.plan.map((p) => <li key={p.en}><BT t={p} /></li>)}
            </ol>
          </Collapse>
        )}

        {!locked ? (
          <div className="card space-y-3 p-4 sm:p-5">
            <textarea
              ref={ref}
              value={text}
              onChange={(e) => setText(e.target.value)}
              lang="fr"
              spellCheck={false}
              autoCapitalize="sentences"
              rows={12}
              placeholder={task.checks.letter ? (task.checks.register === 'tu' ? 'Salut … !' : 'Madame, Monsieur,') : 'Écrivez ici…'}
              className="min-h-72 w-full resize-y rounded-xl border-2 border-fr-line bg-surface p-3 text-[16px] leading-7 outline-none focus:border-fr-blue"
            />
            <AccentBar target={() => ref.current} onInsert={(v, caret) => { setText(v); requestAnimationFrame(() => { ref.current?.focus(); ref.current?.setSelectionRange(caret, caret) }) }} />
            <div>
              <div className="flex justify-between text-sm font-semibold">
                <span className={res.words < task.min ? 'text-fr-red' : res.words > task.max ? 'text-amber-600' : 'text-green-700 dark:text-green-400'}>{res.words} <Bi en="words" np="शब्द" /></span>
                <span className="text-fr-mute">{task.min}–{task.max}</span>
              </div>
              <div className="relative mt-1 h-2.5 overflow-hidden rounded-full bg-fr-soft">
                <div className="absolute inset-y-0 bg-green-600/20" style={{ left: `${(task.min / task.max) * 100}%`, right: 0 }} />
                <div className={`relative h-full rounded-full ${res.words < task.min ? 'bg-fr-red' : 'bg-green-600'}`} style={{ width: `${pctOfMin}%` }} />
              </div>
            </div>
            {!exam && <Checks rows={res.rows} connectors={res.connectors} live />}
            <button onClick={() => setSubmitted(true)} disabled={!text.trim()} className="btn btn-primary min-h-12 w-full text-base">
              <Bi en="Submit my text" np="मेरो लेख बुझाउनुहोस्" /> ›
            </button>
            {!exam && left < 0 && <p className="text-center text-sm text-fr-red">⏰ <Bi en="Over time: in the exam your text would be collected now." np="समय नाघ्यो: परीक्षामा अहिले लेख उठाइन्थ्यो।" /></p>}
          </div>
        ) : (
          <>
            {exam && !submitted && <p className="text-center font-semibold text-fr-red">⏰ <Bi en="Time’s up: pens down!" np="समय सकियो: कलम राख्नुहोस्!" /></p>}
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="card p-4">
                <div className="eyebrow mb-2"><Bi en="Your text" np="तपाईंको लेख" /> · {res.words} <Bi en="words" np="शब्द" /></div>
                <div className="whitespace-pre-line text-[15px] leading-7" lang="fr">{text || '—'}</div>
              </div>
              <div className="card border-green-600/40 p-4">
                <div className="eyebrow mb-2 flex items-center justify-between">
                  <span>⭐ <Bi en="Model answer (NCLC 7+)" np="नमुना उत्तर (NCLC 7+)" /></span>
                  <button onClick={() => speak(task.model)} className="text-fr-link" aria-label="Listen">🔊</button>
                </div>
                <div className="whitespace-pre-line text-[15px] leading-7" lang="fr">{task.model}</div>
              </div>
            </div>
            <Checks rows={res.rows} connectors={res.connectors} />
            <Rubric kind="writing" value={rubric} onChange={setRubric} />
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => {
                  addNote({ title: `✍️ ${task.label.en} – ${new Date().toLocaleDateString()}`, body: `${task.prompt}\n\n--- My text (${res.words} words) ---\n${text}\n\n--- Model answer ---\n${task.model}\n\n--- Self-assessment: ${score}/20 (NCLC ${nclcFrom20(score)}) ---`, tags: ['exam', 'writing', 'erreurs'] })
                  setSaved(true)
                }}
                disabled={saved}
                className="btn btn-secondary"
              >
                📝 {saved ? <Bi en="Saved to Notes" np="नोटमा सेभ भयो" /> : <Bi en="Save to Notes (for correction)" np="नोटमा सेभ (सच्याउनका लागि)" />}
              </button>
              <button onClick={() => onDone(score)} disabled={!rubricDone} className="btn btn-primary flex-1">
                {last ? (inMock ? <Bi en="Next section ›" np="अर्को खण्ड ›" /> : <Bi en="Finish" np="सक्नुहोस्" />) : <Bi en="Next task ›" np="अर्को काम ›" />}
              </button>
            </div>
            {!rubricDone && <p className="text-center text-xs text-fr-mute"><Bi en="Grade the 5 criteria to continue." np="जारी राख्न ५ मापदण्डमा अंक दिनुहोस्।" /></p>}
            <p className="rounded-xl bg-amber-50 p-3 text-sm dark:bg-amber-400/10">💡 <BT t={{ en: 'Pro habit: copy 3 good phrases from the model into your text, then rewrite it tomorrow without looking. Get one text a week corrected by a teacher.', np: 'पेशेवर बानी: नमुनाबाट ३ राम्रा वाक्यांश सार्नुहोस्, भोलि नहेरी फेरि लेख्नुहोस्। हप्तामा एउटा लेख शिक्षकबाट सच्याउनुहोस्।' }} /></p>
          </>
        )}
      </div>
    </ExamShell>
  )
}

function Checks({ rows, connectors, live = false }: { rows: ReturnType<typeof analyse>['rows']; connectors: string[]; live?: boolean }) {
  return (
    <div className={live ? 'rounded-xl bg-fr-soft/60 p-3' : 'card p-4'}>
      <div className="eyebrow mb-2">{live ? <Bi en="Live examiner checks" np="तत्काल परीक्षक जाँच" /> : <Bi en="Examiner checklist" np="परीक्षकको जाँचसूची" />}</div>
      <ul className="space-y-1 text-sm">
        {rows.map((r) => <li key={r.id} className="flex gap-2"><span aria-hidden="true">{DOT[r.status]}</span><BT t={r.t} /></li>)}
      </ul>
      {connectors.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1">
          {connectors.map((c) => <span key={c} className="rounded-md bg-surface px-1.5 py-0.5 text-xs font-semibold text-fr-link" lang="fr">{c}</span>)}
        </div>
      )}
    </div>
  )
}
