// TEF / TCF exam simulator: train or sit a mock of each skill (or all four), get an estimated NCLC
// per skill, and see which skill decides your CRS bonus.
import { useMemo, useState, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CE_ITEMS, CO_ITEMS, EE_TASKS, EO_TASKS, nclcFrom20, nclcLabel, type SpeakingTask, type TestId, type WritingTask } from '../data/examBank'
import { SKILL_META } from '../data/exam'
import { useStore, type MockResult } from '../lib/store'
import { Bi } from '../lib/i18n'
import { BT } from '../components/Doc'
import Icon from '../components/Icon'
import McqRunner from '../components/exam/McqRunner'
import WritingRunner from '../components/exam/WritingRunner'
import SpeakingRunner from '../components/exam/SpeakingRunner'
import { NclcBadge } from '../components/exam/common'

type Skill = MockResult['skill']
const SKILLS: Skill[] = ['listening', 'reading', 'writing', 'speaking']
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)]

/** The tasks of a full section, as in the real test. */
function fullTasks(test: TestId) {
  const w = EE_TASKS.filter((t) => t.test === test)
  const s = EO_TASKS.filter((t) => t.test === test)
  if (test === 'tef') return { writing: w, speaking: s }
  return {
    writing: [pick(w.filter((t) => t.id.startsWith('tcf-t1'))), ...w.filter((t) => !t.id.startsWith('tcf-t1'))],
    speaking: [s.find((t) => t.id === 'tcf-eo1')!, s.find((t) => t.id.startsWith('tcf-eo2'))!, pick(s.filter((t) => t.id.startsWith('tcf-eo3')))],
  }
}

const SECTION_INFO: Record<Skill, { fr: string; what: (test: TestId) => { en: string; np: string } }> = {
  listening: { fr: 'Compréhension orale', what: () => ({ en: `${CO_ITEMS.length} questions · A1 → C1 · ${CO_ITEMS.length} min`, np: `${CO_ITEMS.length} प्रश्न · A1 → C1 · ${CO_ITEMS.length} मिनेट` }) },
  reading: { fr: 'Compréhension écrite', what: () => ({ en: `${CE_ITEMS.length} documents · A1 → C1 · ${Math.round(CE_ITEMS.length * 1.5)} min`, np: `${CE_ITEMS.length} कागजात · A1 → C1 · ${Math.round(CE_ITEMS.length * 1.5)} मिनेट` }) },
  writing: { fr: 'Expression écrite', what: (t) => (t === 'tcf' ? { en: '3 tasks · 60 min · model answers', np: '३ काम · ६० मिनेट · नमुना उत्तर' } : { en: '2 sections · 60 min · model answers', np: '२ खण्ड · ६० मिनेट · नमुना उत्तर' }) },
  speaking: { fr: 'Expression orale', what: (t) => (t === 'tcf' ? { en: '3 tasks · ≈ 12 min · recording', np: '३ काम · ≈ १२ मिनेट · रेकर्डिङ' } : { en: '2 sections · 15 min · recording', np: '२ खण्ड · १५ मिनेट · रेकर्डिङ' }) },
}

interface Run {
  skills: Skill[]
  step: number
  exam: boolean
  test: TestId
  writing: WritingTask[]
  speaking: SpeakingTask[]
  results: Partial<Record<Skill, { score: number; nclc: number }>>
  /** Waiting screen before the next section of a full mock */
  between: boolean
  done: boolean
}

function Choice({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button onClick={onClick} aria-pressed={active} className={`flex-1 rounded-2xl border-2 p-3 text-left transition ${active ? 'border-fr-blue bg-fr-soft shadow-md' : 'border-fr-line hover:border-fr-blue/40'}`}>
      {children}
    </button>
  )
}

export default function ExamTrainerPage() {
  const { progress, addMock } = useStore()
  const [params, setParams] = useSearchParams()
  const test: TestId = params.get('test') === 'tef' ? 'tef' : 'tcf'
  const exam = params.get('mode') === 'exam'
  const focus = params.get('skill') as Skill | null
  const [run, setRun] = useState<Run | null>(null)
  const [taskPick, setTaskPick] = useState<Record<string, string>>({})
  const setParam = (k: string, v: string | null) => {
    const p = new URLSearchParams(params)
    if (v === null) p.delete(k)
    else p.set(k, v)
    setParams(p, { replace: true })
  }

  const mocks = useMemo(() => progress.mocks ?? [], [progress.mocks])
  const latest = useMemo(() => {
    const out: Partial<Record<Skill, MockResult>> = {}
    for (const m of mocks) if (m.test === test) out[m.skill] = m
    return out
  }, [mocks, test])
  const best = useMemo(() => {
    const out: Partial<Record<Skill, number>> = {}
    for (const m of mocks) if (m.test === test) out[m.skill] = Math.max(out[m.skill] ?? 0, m.nclc)
    return out
  }, [mocks, test])
  const tried = SKILLS.filter((s) => latest[s])
  const weakest = tried.length ? tried.reduce((a, b) => (latest[b]!.nclc < latest[a]!.nclc ? b : a)) : undefined

  const start = (skills: Skill[], single?: Skill) => {
    const full = fullTasks(test)
    const chosenW = single === 'writing' && taskPick.writing && taskPick.writing !== 'all' ? EE_TASKS.filter((t) => t.id === taskPick.writing) : full.writing
    const chosenS = single === 'speaking' && taskPick.speaking && taskPick.speaking !== 'all' ? EO_TASKS.filter((t) => t.id === taskPick.speaking) : full.speaking
    setRun({ skills, step: 0, exam, test, writing: chosenW, speaking: chosenS, results: {}, between: skills.length > 1, done: false })
    window.scrollTo({ top: 0 })
  }
  const quit = () => {
    if (!run?.done && Object.keys(run?.results ?? {}).length === 0 && !confirm('Quit this mock? / यो परीक्षा छोड्ने?')) return
    if ('speechSynthesis' in window) speechSynthesis.cancel()
    setRun(null)
  }
  const record = (skill: Skill, score: number, nclc: number) => {
    if (!run) return
    addMock({ test: run.test, skill, exam: run.exam, score, nclc })
    setRun((r) => (r ? { ...r, results: { ...r.results, [skill]: { score, nclc } } } : r))
  }
  const advance = () => {
    window.scrollTo({ top: 0 })
    setRun((r) => {
      if (!r) return r
      if (r.step + 1 >= r.skills.length) return { ...r, done: true }
      return { ...r, step: r.step + 1, between: true }
    })
  }

  /* ───────── Running ───────── */
  if (run) {
    const skill = run.skills[run.step]
    const inMock = run.skills.length > 1
    const m = SKILL_META[skill]
    const title = <>{m.icon} {run.test.toUpperCase()} · <Bi en={m.en} np={m.np} />{inMock && <> · {run.step + 1}/4</>} · {run.exam ? '⏱️' : '🎓'}</>

    if (run.done)
      return (
        <main className="px-4 py-6">
          <ReportCard run={run} onClose={() => setRun(null)} onAgain={() => start(run.skills)} />
        </main>
      )

    if (run.between)
      return (
        <main className="px-4 py-6">
          <div className="card mx-auto max-w-xl p-6 text-center sm:p-8">
            <div className="eyebrow">{run.test.toUpperCase()} · <Bi en={`Section ${run.step + 1} of ${run.skills.length}`} np={`खण्ड ${run.step + 1} / ${run.skills.length}`} /></div>
            <div className="mt-3 text-6xl">{m.icon}</div>
            <h2 className="mt-2 font-display text-2xl font-bold"><Bi en={m.en} np={m.np} /></h2>
            <div className="text-fr-mute" lang="fr">{SECTION_INFO[skill].fr}</div>
            <p className="mt-2 text-sm"><BT t={SECTION_INFO[skill].what(run.test)} /></p>
            <div className="mt-4 rounded-xl bg-amber-50 p-3 text-left text-sm dark:bg-amber-400/10">💡 <BT t={BEFORE[skill]} /></div>
            <div className="mt-6 flex justify-center gap-2">
              <button onClick={() => setRun(null)} className="btn btn-secondary"><Bi en="Stop here" np="यहीँ रोक्नुहोस्" /></button>
              <button onClick={() => setRun({ ...run, between: false })} className="btn btn-primary px-8"><Icon name="play" className="size-5" /> <Bi en="Start section" np="खण्ड सुरु" /></button>
            </div>
          </div>
        </main>
      )

    const onMcq = (s: 'listening' | 'reading') => (r: { pct: number; nclc: number }) => record(s, r.pct, r.nclc)
    return (
      <main className="px-4 py-4">
        {skill === 'listening' && <McqRunner key="co" kind="listening" items={CO_ITEMS} exam={run.exam} title={title} inMock={inMock} onDone={onMcq('listening')} onQuit={quit} onContinue={inMock ? advance : () => setRun(null)} />}
        {skill === 'reading' && <McqRunner key="ce" kind="reading" items={CE_ITEMS} exam={run.exam} title={title} inMock={inMock} onDone={onMcq('reading')} onQuit={quit} onContinue={inMock ? advance : () => setRun(null)} />}
        {skill === 'writing' && <WritingRunner tasks={run.writing} exam={run.exam} title={title} inMock={inMock} onQuit={quit} onDone={(s) => { record('writing', s, nclcFrom20(s)); advance() }} />}
        {skill === 'speaking' && <SpeakingRunner tasks={run.speaking} exam={run.exam} title={title} inMock={inMock} onQuit={quit} onDone={(s) => { record('speaking', s, nclcFrom20(s)); advance() }} />}
      </main>
    )
  }

  /* ───────── Landing ───────── */
  return (
    <main className="page space-y-6">
      <header>
        <div className="eyebrow">🍁 Express Entry · TEF Canada · TCF Canada</div>
        <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl"><Bi en="Exam simulator" np="परीक्षा सिमुलेटर" /></h1>
        <p className="mt-2 max-w-2xl text-fr-mute"><Bi stack en="Real exam-style tasks for all 4 skills, explained like a tutor would. Train with explanations, then sit it under exam conditions and get an estimated NCLC for each skill." np="चारै सीपका वास्तविक परीक्षा शैलीका काम, शिक्षकले झैं बुझाइएको। व्याख्यासहित अभ्यास गर्नुहोस्, अनि परीक्षाकै अवस्थामा दिएर हरेक सीपको अनुमानित NCLC पाउनुहोस्।" /></p>
      </header>

      {/* Test + mode */}
      <section className="card grid gap-5 p-4 sm:grid-cols-2 sm:p-6">
        <div>
          <h2 className="mb-2 font-display text-lg font-semibold"><Bi en="1. Your test" np="१. तपाईंको परीक्षा" /></h2>
          <div className="flex gap-2">
            <Choice active={test === 'tcf'} onClick={() => setParam('test', 'tcf')}><div className="font-bold">TCF Canada</div><div className="text-xs text-fr-mute"><Bi en="3 writing · 3 speaking tasks" np="३ लेखन · ३ बोलाइ" /></div></Choice>
            <Choice active={test === 'tef'} onClick={() => setParam('test', 'tef')}><div className="font-bold">TEF Canada</div><div className="text-xs text-fr-mute"><Bi en="2 writing · 2 role-plays" np="२ लेखन · २ भूमिका" /></div></Choice>
          </div>
        </div>
        <div>
          <h2 className="mb-2 font-display text-lg font-semibold"><Bi en="2. Mode" np="२. मोड" /></h2>
          <div className="flex gap-2">
            <Choice active={!exam} onClick={() => setParam('mode', null)}><div className="font-bold">🎓 <Bi en="Training" np="तालिम" /></div><div className="text-xs text-fr-mute"><Bi en="Replay audio, translations, explanation after each answer, live writing checks" np="फेरि सुन्ने, अनुवाद, हरेक उत्तरपछि व्याख्या" /></div></Choice>
            <Choice active={exam} onClick={() => setParam('mode', 'exam')}><div className="font-bold">⏱️ <Bi en="Exam conditions" np="परीक्षाको अवस्था" /></div><div className="text-xs text-fr-mute"><Bi en="Audio plays once, strict timer, no help, results at the end" np="एक पटक मात्र सुनाइ, कडा समय, अन्त्यमा नतिजा" /></div></Choice>
          </div>
        </div>
      </section>

      {/* Full mock */}
      <section className="card overflow-hidden">
        <div className="flex flex-col items-start gap-4 bg-gradient-to-br from-fr-blue/10 to-fr-red/10 p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="text-5xl" aria-hidden="true">🏁</div>
          <div className="min-w-0 sm:flex-1">
            <h2 className="font-display text-xl font-bold"><Bi en={`Full ${test.toUpperCase()} mock: all 4 skills`} np={`पूर्ण ${test.toUpperCase()} नमुना: चारै सीप`} /></h2>
            <p className="text-sm text-fr-mute"><Bi stack en="Listening → Reading → Writing → Speaking, with a report card and your CRS bonus status at the end. ≈ 2 h 30 in exam conditions." np="सुनाइ → पढाइ → लेखाइ → बोलाइ, अन्त्यमा नतिजा कार्ड र CRS बोनस स्थिति। परीक्षा अवस्थामा ≈ २ घण्टा ३०।" /></p>
          </div>
          <button onClick={() => start(SKILLS)} className="btn btn-primary min-h-12 w-full px-6 text-base sm:w-auto"><Icon name="play" className="size-5" /> <Bi en="Start full mock" np="पूर्ण नमुना सुरु" /></button>
        </div>
      </section>

      {/* One skill */}
      <section>
        <h2 className="mb-3 font-display text-lg font-semibold"><Bi en="3. Or train one skill" np="३. वा एउटा सीप अभ्यास" /></h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {SKILLS.map((s) => {
            const m = SKILL_META[s]
            const tasks = s === 'writing' ? EE_TASKS.filter((t) => t.test === test) : s === 'speaking' ? EO_TASKS.filter((t) => t.test === test) : null
            return (
              <div key={s} className={`card flex flex-col p-4 ${focus === s ? 'ring-2 ring-fr-blue' : ''} ${weakest === s ? 'border-fr-red/50' : ''}`}>
                <div className="flex items-start gap-3">
                  <span className="text-4xl" aria-hidden="true">{m.icon}</span>
                  <div className="min-w-0 flex-1">
                    <div className="font-display text-lg font-bold"><Bi en={m.en} np={m.np} /></div>
                    <div className="text-xs text-fr-mute" lang="fr">{SECTION_INFO[s].fr}</div>
                    <div className="mt-1 text-sm"><BT t={SECTION_INFO[s].what(test)} /></div>
                  </div>
                  {latest[s] && <NclcBadge n={latest[s]!.nclc} size="sm" />}
                </div>
                {tasks && (
                  <select
                    value={taskPick[s] ?? 'all'}
                    onChange={(e) => setTaskPick({ ...taskPick, [s]: e.target.value })}
                    className="mt-3 min-h-10 w-full rounded-xl border border-fr-line bg-surface px-2 text-base lg:text-sm"
                    aria-label="Task"
                  >
                    <option value="all">{test === 'tcf' ? 'Full section (all tasks)' : 'Full section (A + B)'}</option>
                    {tasks.map((t) => <option key={t.id} value={t.id}>{t.label.en}</option>)}
                  </select>
                )}
                {weakest === s && tried.length > 1 && <p className="mt-2 text-xs font-semibold text-fr-red">⚠️ <Bi en="Your weakest skill: it decides your bonus. Train it first." np="सबैभन्दा कमजोर सीप: बोनस यसैले तय गर्छ। पहिले यही अभ्यास।" /></p>}
                <div className="mt-auto flex items-center gap-2 pt-3">
                  <button onClick={() => start([s], s)} className="btn btn-primary flex-1">{exam ? '⏱️' : '🎓'} <Bi en="Start" np="सुरु" /></button>
                  <Link to={`/exam/${s}`} className="btn btn-ghost text-sm"><Bi en="Strategy" np="रणनीति" /> ›</Link>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Score card */}
      <section className="card p-4 sm:p-6">
        <h2 className="font-display text-lg font-semibold"><Bi en={`Your ${test.toUpperCase()} score card`} np={`तपाईंको ${test.toUpperCase()} अंक कार्ड`} /></h2>
        {tried.length === 0 ? (
          <p className="mt-2 text-fr-mute"><Bi stack en="No results yet. Start with Listening in training mode: it takes 12 minutes." np="अहिलेसम्म नतिजा छैन। तालिम मोडमा सुनाइबाट सुरु गर्नुहोस्: १२ मिनेट लाग्छ।" /></p>
        ) : (
          <>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {SKILLS.map((s) => (
                <div key={s} className={`rounded-xl border p-3 text-center ${weakest === s ? 'border-fr-red bg-fr-red/5' : 'border-fr-line'}`}>
                  <div className="text-2xl">{SKILL_META[s].icon}</div>
                  <div className="text-sm font-semibold"><Bi en={SKILL_META[s].en} np={SKILL_META[s].np} /></div>
                  <div className="mt-1">{latest[s] ? <NclcBadge n={latest[s]!.nclc} /> : <span className="text-sm text-fr-mute">—</span>}</div>
                  {best[s] !== undefined && <div className="mt-1 text-xs text-fr-mute"><Bi en="best" np="उत्कृष्ट" /> {nclcLabel(best[s]!)}</div>}
                </div>
              ))}
            </div>
            <Verdict nclc={SKILLS.map((s) => latest[s]?.nclc)} />
            <ul className="mt-4 divide-y divide-fr-line text-sm">
              {[...mocks].filter((m) => m.test === test).reverse().slice(0, 6).map((m) => (
                <li key={m.at} className="flex items-center gap-3 py-2">
                  <span>{SKILL_META[m.skill].icon}</span>
                  <span className="flex-1 text-fr-mute">{new Date(m.at).toLocaleDateString()} · {m.exam ? '⏱️' : '🎓'}</span>
                  <span className="font-semibold">{m.skill === 'listening' || m.skill === 'reading' ? `${m.score}%` : `${m.score}/20`}</span>
                  <NclcBadge n={m.nclc} size="sm" />
                </li>
              ))}
            </ul>
          </>
        )}
        <p className="mt-4 text-xs text-fr-mute"><Bi stack en="Estimates from practice items and your self-assessment, not official scores. The real exam has 39 questions per comprehension section." np="अभ्यास प्रश्न र आत्म-मूल्याङ्कनबाट अनुमान, आधिकारिक होइन।" /></p>
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        {[
          { to: '/exam/tips', icon: '🧠', en: 'Pro tips & tricks', np: 'प्रो सुझाव र तरिका' },
          { to: '/exam/phrases', icon: '💬', en: 'Exam phrase bank', np: 'परीक्षाका वाक्यांश' },
          { to: '/exam/scores', icon: '📊', en: 'Scores & NCLC chart', np: 'अंक र NCLC तालिका' },
        ].map((x) => (
          <Link key={x.to} to={x.to} className="card flex items-center gap-3 p-4 transition hover:border-fr-blue/50">
            <span className="text-2xl">{x.icon}</span>
            <span className="flex-1 font-semibold"><Bi en={x.en} np={x.np} /></span>
            <Icon name="chevron" className="size-4 text-fr-mute" />
          </Link>
        ))}
      </section>
    </main>
  )
}

const BEFORE: Record<Skill, { en: string; np: string }> = {
  listening: { en: 'Read the question and the 4 answers BEFORE the audio. Listen for negation (ne… pas), numbers and « mais ». Never leave a blank.', np: 'अडियोअघि प्रश्न र ४ उत्तर पढ्नुहोस्। ne… pas, संख्या र « mais » सुन्नुहोस्। खाली नछोड्नुहोस्।' },
  reading: { en: '≈ 1½ min per question. Read the question first, then scan. Easy ones first and fast; don’t get stuck on one.', np: 'प्रति प्रश्न ≈ १½ मिनेट। पहिले प्रश्न, अनि खोज्नुहोस्। एउटामा नअड्किनुहोस्।' },
  writing: { en: 'Plan 5 min, write, keep 5 min to check accents, agreements and verb endings. Respect the word count.', np: '५ मिनेट योजना, लेख्नुहोस्, एक्सेन्ट र क्रिया जाँच्न ५ मिनेट राख्नुहोस्।' },
  speaking: { en: 'Speak out loud, keep talking, give reasons and examples. Short pauses are fine; long silences cost points.', np: 'ठूलो स्वरमा बोल्नुहोस्, कारण र उदाहरण दिनुहोस्। लामो मौनले अंक घटाउँछ।' },
}

/** Which skill decides the bonus, and what the result means for CRS. */
function Verdict({ nclc }: { nclc: (number | undefined)[] }) {
  const known = nclc.filter((n): n is number => n !== undefined)
  if (known.length === 0) return null
  const min = Math.min(...known)
  const all4 = known.length === 4
  return (
    <div className={`mt-4 rounded-xl p-3 text-sm ${all4 && min >= 7 ? 'bg-green-600/10' : 'bg-fr-soft'}`}>
      {all4 && min >= 7 ? (
        <BT t={{ en: '🎉 NCLC 7+ in all four skills (estimate): you are in the zone for the French bonus (+25 / +50 CRS) and French-language draws. Keep this level in 2 more mocks before booking.', np: '🎉 चारै सीपमा NCLC 7+ (अनुमान): फ्रेन्च बोनस (+२५ / +५० CRS) र फ्रेन्च ड्रको दायरामा। बुक गर्नुअघि थप २ नमुनामा यो स्तर कायम राख्नुहोस्।' }} />
      ) : (
        <BT t={{ en: `Your lowest skill is NCLC ${nclcLabel(min)}${all4 ? '' : ' (so far)'}. The French bonus needs NCLC 7 in EACH skill: put most of your practice time on the lowest one.`, np: `तपाईंको सबैभन्दा कम सीप NCLC ${nclcLabel(min)}${all4 ? '' : ' (अहिलेसम्म)'}। बोनसका लागि हरेक सीपमा NCLC 7 चाहिन्छ: धेरै समय सबैभन्दा कमजोरमा दिनुहोस्।` }} />
      )}
    </div>
  )
}

function ReportCard({ run, onClose, onAgain }: { run: Run; onClose: () => void; onAgain: () => void }) {
  const rows = run.skills.map((s) => ({ s, r: run.results[s] }))
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div className="card p-6 text-center sm:p-8">
        <div className="eyebrow">{run.test.toUpperCase()} · {run.exam ? <Bi en="Exam conditions" np="परीक्षाको अवस्था" /> : <Bi en="Training" np="तालिम" />}</div>
        <h2 className="mt-1 font-display text-2xl font-bold">{run.skills.length > 1 ? <Bi en="Your report card" np="तपाईंको नतिजा कार्ड" /> : <Bi en="Section complete" np="खण्ड पूरा" />}</h2>
        <div className={`mt-5 grid gap-3 ${rows.length > 1 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-1'}`}>
          {rows.map(({ s, r }) => (
            <div key={s} className="rounded-xl border border-fr-line p-3">
              <div className="text-3xl">{SKILL_META[s].icon}</div>
              <div className="text-sm font-semibold"><Bi en={SKILL_META[s].en} np={SKILL_META[s].np} /></div>
              <div className="mt-1 text-fr-mute">{r ? (s === 'listening' || s === 'reading' ? `${r.score}%` : `${r.score}/20`) : '—'}</div>
              {r && <div className="mt-1"><NclcBadge n={r.nclc} /></div>}
            </div>
          ))}
        </div>
        {rows.length > 1 && <Verdict nclc={rows.map((x) => x.r?.nclc)} />}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button onClick={onAgain} className="btn btn-secondary">↺ <Bi en="Again" np="फेरि" /></button>
          <button onClick={onClose} className="btn btn-primary px-6"><Bi en="Done" np="सकियो" /></button>
        </div>
      </div>
      <div className="card p-4 text-sm">
        <div className="mb-2 font-semibold">🧭 <Bi en="What to do next" np="अब के गर्ने" /></div>
        <ul className="list-disc space-y-1 pl-5">
          <li><BT t={{ en: 'Re-read every explanation you got wrong and write the trap in your "Erreurs" note.', np: 'गलत भएका सबै व्याख्या फेरि पढी जाल "Erreurs" नोटमा लेख्नुहोस्।' }} /></li>
          <li><BT t={{ en: 'Spend 60 % of next week on your lowest skill, 40 % on the rest.', np: 'अर्को हप्ताको ६०% समय सबैभन्दा कमजोर सीपमा, ४०% बाँकीमा।' }} /></li>
          <li><BT t={{ en: 'Repeat the mock in 1–2 weeks under exam conditions and compare.', np: '१–२ हप्तामा परीक्षाको अवस्थामा फेरि दिएर तुलना गर्नुहोस्।' }} /></li>
        </ul>
      </div>
    </div>
  )
}
