// Speaking (Expression orale) in the simulator: preparation timer → speaking timer with recording →
// listen back, compare with a model answer, grade yourself out of 20.
// Recording uses the browser microphone and stays on this device (nothing is uploaded).
import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { SpeakingTask } from '../../data/examBank'
import { speak } from '../../lib/speech'
import { useStore } from '../../lib/store'
import { Bi } from '../../lib/i18n'
import { BT } from '../Doc'
import Icon from '../Icon'
import { Clock, ExamShell, Rubric, fmt, useCountdown } from './common'

type Phase = 'ready' | 'prep' | 'talk' | 'review'

export default function SpeakingRunner({ tasks, exam, title, onDone, onQuit, inMock = false }: { tasks: SpeakingTask[]; exam: boolean; title: ReactNode; onDone: (score20: number) => void; onQuit: () => void; inMock?: boolean }) {
  const [k, setK] = useState(0)
  const [scores, setScores] = useState<number[]>([])
  const task = tasks[k]
  const finish = (s: number) => {
    const all = [...scores, s]
    if (k + 1 < tasks.length) {
      setScores(all)
      setK(k + 1)
      window.scrollTo({ top: 0 })
    } else onDone(Math.round(all.reduce((a, b) => a + b, 0) / all.length))
  }
  return <OneTask key={task.id} task={task} exam={exam} title={<>{title}{tasks.length > 1 && <> · {k + 1}/{tasks.length}</>}</>} progress={k / tasks.length} last={k + 1 >= tasks.length} inMock={inMock} onDone={finish} onQuit={onQuit} />
}

function useRecorder() {
  const [url, setUrl] = useState<string | null>(null)
  const [error, setError] = useState(false)
  const rec = useRef<MediaRecorder | null>(null)
  const supported = typeof window !== 'undefined' && 'MediaRecorder' in window && !!navigator.mediaDevices?.getUserMedia
  const start = async () => {
    if (!supported) return
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const chunks: Blob[] = []
      const r = new MediaRecorder(stream)
      r.ondataavailable = (e) => e.data.size && chunks.push(e.data)
      r.onstop = () => {
        stream.getTracks().forEach((t) => t.stop())
        setUrl(URL.createObjectURL(new Blob(chunks, { type: r.mimeType || 'audio/webm' })))
      }
      r.start()
      rec.current = r
    } catch {
      setError(true)
    }
  }
  const stop = () => {
    if (rec.current?.state === 'recording') rec.current.stop()
    rec.current = null
  }
  useEffect(() => () => {
    if (rec.current?.state === 'recording') rec.current.stop()
  }, [])
  useEffect(() => () => { if (url) URL.revokeObjectURL(url) }, [url])
  return { supported, url, error, start, stop, recording: () => rec.current?.state === 'recording' }
}

function OneTask({ task, exam, title, progress, last, inMock, onDone, onQuit }: { task: SpeakingTask; exam: boolean; title: ReactNode; progress: number; last: boolean; inMock: boolean; onDone: (s: number) => void; onQuit: () => void }) {
  const { prefs } = useStore()
  const [phase, setPhase] = useState<Phase>('ready')
  const [prepLeft, setPrepLeft] = useCountdown(task.prep, phase === 'prep')
  const [talkLeft] = useCountdown(task.talk, phase === 'talk')
  const [covered, setCovered] = useState<Set<number>>(new Set())
  const [asked, setAsked] = useState(0)
  const [notes, setNotes] = useState('')
  const [showT, setShowT] = useState(false)
  const [rubric, setRubric] = useState<Record<string, number>>({})
  const [heard, setHeard] = useState<number | null>(null)
  const recorder = useRecorder()
  const isTefA = task.id.startsWith('tef-eoa')

  const startTalk = () => {
    setPhase('talk')
    void recorder.start()
    if (task.examiner?.length && (task.id.startsWith('tcf-eo1'))) say(0)
  }
  const endTalk = () => {
    recorder.stop()
    if ('speechSynthesis' in window) speechSynthesis.cancel()
    setPhase('review')
  }
  const say = (n: number) => {
    setHeard(n)
    speak(task.examiner![n], prefs.slow)
  }

  // Timers run out
  useEffect(() => {
    if (phase === 'prep' && prepLeft <= 0) startTalk()
  }, [phase, prepLeft]) // oxlint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (phase === 'talk' && talkLeft <= 0 && exam) endTalk()
  }, [phase, talkLeft, exam]) // oxlint-disable-line react-hooks/exhaustive-deps

  const rubricDone = Object.keys(rubric).length === 5
  const score = Object.values(rubric).reduce((a, b) => a + b, 0)
  const clock = phase === 'prep' ? <Clock left={prepLeft} total={task.prep} /> : phase === 'talk' ? <Clock left={talkLeft} total={task.talk} /> : undefined

  return (
    <ExamShell title={title} progress={progress} onExit={() => { recorder.stop(); onQuit() }} right={clock}>
      <div className="space-y-4">
        <div className="card p-4 sm:p-5">
          <div className="eyebrow mb-2 flex flex-wrap gap-x-3">
            <BT t={task.label} />
            <span>{task.prep > 0 && <>🧠 {fmt(task.prep)} · </>}🗣️ {fmt(task.talk)}</span>
          </div>
          <p className="text-[17px] font-medium leading-7" lang="fr">{task.prompt}</p>
          {showT ? <p className="mt-2 text-sm text-fr-mute"><BT t={task.promptT} /></p> : <button onClick={() => setShowT(true)} className="mt-2 text-xs font-semibold text-fr-link hover:underline"><Bi en="Show translation" np="अनुवाद हेर्नुहोस्" /></button>}
          {task.ad && (
            <div className="mx-auto mt-4 max-w-md rounded-xl border-2 border-dashed border-amber-500 bg-amber-50 p-4 text-center dark:bg-amber-400/10" lang="fr">
              <div className="font-display text-lg font-bold">{task.ad.title}</div>
              <div className="mt-1 whitespace-pre-line text-[15px] leading-6">{task.ad.body}</div>
            </div>
          )}
        </div>

        {phase === 'ready' && (
          <div className="card space-y-4 p-4 sm:p-5">
            {!exam && (
              <div>
                <div className="eyebrow mb-2">🧭 <Bi en="Strategy" np="रणनीति" /></div>
                <ol className="list-decimal space-y-1.5 pl-5 text-[15px] leading-6 marker:font-bold marker:text-fr-blue">{task.plan.map((p) => <li key={p.en}><BT t={p} /></li>)}</ol>
              </div>
            )}
            <p className="text-sm text-fr-mute">
              🎙️ {recorder.supported
                ? <Bi en="Your answer will be recorded so you can listen back. The audio stays on this device." np="पछि सुन्न तपाईंको उत्तर रेकर्ड हुन्छ। आवाज यही डिभाइसमा रहन्छ।" />
                : <Bi en="This browser cannot record. Speak out loud anyway and use your phone’s recorder." np="यो ब्राउजरले रेकर्ड गर्दैन। तैपनि ठूलो स्वरमा बोल्नुहोस्; फोनको रेकर्डर प्रयोग गर्नुहोस्।" />}
            </p>
            <button onClick={() => (task.prep > 0 ? (setPrepLeft(task.prep), setPhase('prep')) : startTalk())} className="btn btn-primary min-h-12 w-full text-base">
              <Icon name="play" className="size-5" /> {task.prep > 0 ? <Bi en={`Start ${task.prep / 60}-minute preparation`} np={`${task.prep / 60} मिनेट तयारी सुरु`} /> : <Bi en="Start speaking" np="बोल्न सुरु गर्नुहोस्" />}
            </button>
          </div>
        )}

        {phase === 'prep' && (
          <div className="card space-y-3 p-4 sm:p-5">
            <div className="font-semibold">🧠 <Bi en="Preparation: write key words only, not full sentences." np="तयारी: पूरा वाक्य होइन, मुख्य शब्द मात्र लेख्नुहोस्।" /></div>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={5} lang="fr" className="w-full rounded-xl border-2 border-fr-line bg-surface p-3 outline-none focus:border-fr-blue" placeholder="prix ? horaires ? …" />
            <Cover task={task} covered={covered} setCovered={setCovered} hint />
            <button onClick={startTalk} className="btn btn-primary w-full"><Bi en="I’m ready: start speaking" np="तयार छु: बोल्न सुरु" /> ›</button>
          </div>
        )}

        {phase === 'talk' && (
          <div className="card space-y-4 p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <span className={`size-3 rounded-full ${recorder.recording() ? 'animate-pulse bg-fr-red' : 'bg-fr-mute'}`} />
              <span className="font-semibold">{recorder.recording() ? <Bi en="Recording… speak now" np="रेकर्ड हुँदैछ… अब बोल्नुहोस्" /> : <Bi en="Speak now (out loud!)" np="अब बोल्नुहोस् (ठूलो स्वरमा!)" />}</span>
              {recorder.error && <span className="text-xs text-fr-red"><Bi en="Microphone blocked" np="माइक्रोफोन बन्द" /></span>}
            </div>
            {notes && <div className="whitespace-pre-line rounded-xl bg-fr-soft p-3 text-sm" lang="fr">{notes}</div>}

            {task.examiner && (
              <div>
                <div className="eyebrow mb-2">🧑‍🏫 {task.examinerLabel && <BT t={task.examinerLabel} />}</div>
                <div className="grid gap-2">
                  {task.examiner.map((l, n) => (
                    <button key={l} onClick={() => say(n)} className={`flex items-center gap-2 rounded-xl border-2 px-3 py-2 text-left text-[15px] ${heard === n ? 'border-fr-blue bg-fr-soft' : 'border-fr-line hover:border-fr-blue/50'}`} lang="fr">
                      <Icon name="sound" className="size-4 shrink-0 text-fr-link" /> {exam && heard !== n ? '• • •' : l}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {isTefA && (
              <div className="flex items-center gap-3 rounded-xl bg-fr-soft p-3">
                <span className="font-display text-3xl font-bold tabular-nums">{asked}</span>
                <span className="flex-1 text-sm"><Bi stack en="questions asked (target: 10+ different ones)" np="सोधिएका प्रश्न (लक्ष्य: १०+ फरक)" /></span>
                <button onClick={() => setAsked((n) => n + 1)} className="btn btn-primary">+1</button>
              </div>
            )}

            <Cover task={task} covered={covered} setCovered={setCovered} />
            <button onClick={endTalk} className="btn btn-secondary w-full">⏹ <Bi en="I’ve finished" np="सकेँ" /></button>
            {!exam && talkLeft < 0 && <p className="text-center text-sm text-fr-red">⏰ <Bi en="Over time: the examiner would stop you now." np="समय नाघ्यो: परीक्षकले अहिले रोक्थे।" /></p>}
          </div>
        )}

        {phase === 'review' && (
          <>
            <div className="card space-y-3 p-4 sm:p-5">
              <div className="eyebrow">🎧 <Bi en="Listen to yourself" np="आफ्नो आवाज सुन्नुहोस्" /></div>
              {recorder.url ? <audio controls src={recorder.url} className="w-full" /> : <p className="text-sm text-fr-mute"><Bi en="No recording on this device." np="यो डिभाइसमा रेकर्डिङ छैन।" /></p>}
              <ul className="list-disc space-y-1 pl-5 text-sm text-fr-mute">
                <li><BT t={{ en: 'Count your long silences (3+ seconds). Each one costs fluency points.', np: 'लामा मौन (३+ सेकेन्ड) गन्नुहोस्। हरेकले प्रवाहको अंक घटाउँछ।' }} /></li>
                <li><BT t={{ en: 'Did you use connectors (d’abord, ensuite, par contre) and at least 2 tenses?', np: 'जोड्ने शब्द र कम्तीमा २ काल प्रयोग गर्नुभयो?' }} /></li>
                <li><BT t={{ en: 'Note 3 mistakes in your "Erreurs" note, then record again tomorrow.', np: '"Erreurs" नोटमा ३ गल्ती लेख्नुहोस्, भोलि फेरि रेकर्ड गर्नुहोस्।' }} /></li>
              </ul>
              {isTefA && <p className="text-sm font-semibold">❓ {asked} <Bi en="questions asked" np="प्रश्न सोधियो" /> {asked >= 10 ? '✅' : '· 🎯 10+'}</p>}
              <p className="text-sm font-semibold">☑️ {covered.size}/{task.cover.length} <Bi en="points covered" np="बुँदा समेटियो" /></p>
            </div>
            <div className="card border-green-600/40 p-4 sm:p-5">
              <div className="eyebrow mb-2 flex items-center justify-between">
                <span>⭐ <Bi en="Model answer (NCLC 7+)" np="नमुना उत्तर (NCLC 7+)" /></span>
                <button onClick={() => speak(task.model.replace(/\n/g, ' '), prefs.slow)} className="inline-flex items-center gap-1 text-sm font-semibold text-fr-link"><Icon name="sound" className="size-4" /> <Bi en="Listen" np="सुन्नुहोस्" /></button>
              </div>
              <div className="space-y-1.5 text-[15px] leading-7" lang="fr">{task.model.split('\n').map((l) => <p key={l}>{l}</p>)}</div>
              <p className="mt-3 text-sm text-fr-mute">🔁 <BT t={{ en: 'Shadow it: play the model and speak with it, one second behind, 3 times.', np: 'Shadowing: नमुना बजाएर एक सेकेन्ड पछाडि सँगै ३ पटक बोल्नुहोस्।' }} /></p>
            </div>
            <Rubric kind="speaking" value={rubric} onChange={setRubric} />
            <button onClick={() => onDone(score)} disabled={!rubricDone} className="btn btn-primary min-h-12 w-full">
              {last ? (inMock ? <Bi en="See my report card ›" np="मेरो नतिजा हेर्नुहोस् ›" /> : <Bi en="Finish" np="सक्नुहोस्" />) : <Bi en="Next task ›" np="अर्को काम ›" />}
            </button>
            {!rubricDone && <p className="text-center text-xs text-fr-mute"><Bi en="Grade the 5 criteria to continue." np="जारी राख्न ५ मापदण्डमा अंक दिनुहोस्।" /></p>}
          </>
        )}
      </div>
    </ExamShell>
  )
}

function Cover({ task, covered, setCovered, hint = false }: { task: SpeakingTask; covered: Set<number>; setCovered: (s: Set<number>) => void; hint?: boolean }) {
  return (
    <div>
      <div className="eyebrow mb-2">☑️ {hint ? <Bi en="Points to cover (plan your order)" np="समेट्नुपर्ने बुँदा (क्रम मिलाउनुहोस्)" /> : <Bi en="Tap each point when you’ve covered it" np="समेटेपछि हरेक बुँदा थिच्नुहोस्" />}</div>
      <div className="flex flex-wrap gap-1.5">
        {task.cover.map((c, n) => (
          <button
            key={c.en}
            onClick={() => { const s = new Set(covered); if (s.has(n)) s.delete(n); else s.add(n); setCovered(s) }}
            aria-pressed={covered.has(n)}
            className={`rounded-full border px-3 py-1.5 text-sm font-semibold transition ${covered.has(n) ? 'border-green-600 bg-green-600 text-white' : 'border-fr-line bg-surface hover:border-fr-blue/50'}`}
          >
            {covered.has(n) ? '✓ ' : ''}<Bi en={c.en} np={c.np} />
          </button>
        ))}
      </div>
    </div>
  )
}
