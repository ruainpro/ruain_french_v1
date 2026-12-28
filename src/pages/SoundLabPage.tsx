// Practice › Pronunciation Lab: train the ear and the mouth on minimal pairs (tu / tout, le / les, vin / bain…).
//  · Learn  – mouth tips for each sound, every word with 🔊 normal, 🐢 slow and 🎤 say-it.
//  · Ear test – 10 rounds: hear one word, pick it from its pair. Wrong answers replay both words side by side.
//  · Speak test – say the word; if the browser hears the OTHER word of the pair, it tells you which sound slipped.
// Best scores per sound are kept on this device, and the home screen suggests the weakest sound first.
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { SOUND_SETS, type LabWord, type SoundSet } from '../data/soundPairs'
import { speak, speakAll } from '../lib/speech'
import { listenFrench, normalizeSpoken, recognitionSupported, gradeSpeech } from '../lib/listen'
import { useStore } from '../lib/store'
import { Bi } from '../lib/i18n'
import { BT, DocPage, DocTitle, Note, PrevNext } from '../components/Doc'
import SayCheck from '../components/SayCheck'
import Icon from '../components/Icon'
import { SoundText } from '../components/Sound'

type Scores = Record<string, { best: number; last: number; tries: number }>
const KEY = 'sound-lab'
function loadScores(): Scores {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}') as Scores
  } catch {
    return {}
  }
}
function saveScore(id: string, pct: number) {
  const all = loadScores()
  const prev = all[id] ?? { best: 0, last: 0, tries: 0 }
  all[id] = { best: Math.max(prev.best, pct), last: pct, tries: prev.tries + 1 }
  try {
    localStorage.setItem(KEY, JSON.stringify(all))
  } catch {
    /* not saved */
  }
}

const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5)

/** One round: the pair and which word is the answer. Each word is used once before any repeats. */
function makeRounds(set: SoundSet, n: number) {
  const pool = shuffle(set.items.flatMap((item) => item.map((w) => ({ item, w }))))
  return Array.from({ length: n }, (_, i) => pool[i % pool.length])
}

function SoundBadge({ set, s }: { set: SoundSet; s: number }) {
  const colors = ['bg-fr-blue', 'bg-fr-red', 'bg-emerald-600']
  return <span className={`rounded px-1.5 py-0.5 text-xs font-bold text-white ${colors[s % 3]}`}>{set.sounds[s].label}</span>
}

function WordButton({ w, set, big = false }: { w: LabWord; set: SoundSet; big?: boolean }) {
  return (
    <div className={`flex items-center gap-2 rounded-xl border border-fr-line bg-surface ${big ? 'p-3' : 'p-2'}`}>
      <button onClick={() => speak(w.fr)} className="flex min-w-0 flex-1 items-center gap-2 text-left" aria-label={`Listen: ${w.fr}`}>
        <Icon name="sound" className="size-5 shrink-0 text-fr-link" />
        <span className="min-w-0">
          <span className={`block font-semibold text-fr-link ${big ? 'text-xl' : ''}`}>{w.fr}</span>
          <span className="block text-xs text-fr-mute"><Bi en={w.en} np={w.np} /></span>
        </span>
      </button>
      <SoundBadge set={set} s={w.s} />
      <button onClick={() => speak(w.fr, true)} className="grid size-9 shrink-0 place-items-center rounded-full bg-fr-soft" aria-label={`Slowly: ${w.fr}`} title="Slow">🐢</button>
      <SayCheck text={w.fr} />
    </div>
  )
}

function Learn({ set }: { set: SoundSet }) {
  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        {set.sounds.map((s, i) => (
          <div key={s.label} className="rounded-xl border border-fr-line bg-fr-soft/60 p-4">
            <SoundBadge set={set} s={i} />
            <p className="mt-2 text-[15px] leading-7"><BT t={{ en: s.en, np: s.np }} /></p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-fr-mute"><Bi en="Tap a word to hear it. Play the pair, close your eyes, and feel the difference in your mouth. Then 🎤 say each one." np="शब्द थिचेर सुन्नुहोस्। जोडी बजाउनुहोस्, आँखा बन्द गरेर मुखमा फरक महसुस गर्नुहोस्। अनि 🎤 हरेक भन्नुहोस्।" /></p>
      <ul className="mt-3 space-y-3">
        {set.items.map((item) => (
          <li key={item.map((w) => w.fr).join()} className="rounded-xl border border-fr-line p-3">
            <div className={`grid gap-2 ${item.length === 3 ? 'md:grid-cols-3' : 'sm:grid-cols-2'}`}>
              {item.map((w) => <WordButton key={w.fr} w={w} set={set} />)}
            </div>
            <button onClick={() => speakAll(item.map((w) => w.fr))} className="mt-2 text-sm font-semibold text-fr-link hover:underline">
              ▶ <Bi en="Play the pair" np="जोडी बजाउनुहोस्" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

function EarTest({ set, onDone }: { set: SoundSet; onDone: () => void }) {
  const { prefs } = useStore()
  const [rounds, setRounds] = useState(() => makeRounds(set, 10))
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [right, setRight] = useState(0)
  const [misses, setMisses] = useState<LabWord[][]>([])
  const over = i >= rounds.length
  const r = rounds[Math.min(i, rounds.length - 1)]
  const options = useMemo(() => shuffle(r.item), [r])

  const play = useCallback((slow = false) => speak(r.w.fr, slow || prefs.slow), [r, prefs.slow])
  // Play the new word each time a round starts (the learner pressed Start / Next, so audio is allowed).
  useEffect(() => {
    if (!over) play()
  }, [i, over, play])

  const choose = (fr: string) => {
    if (picked) return
    setPicked(fr)
    if (fr === r.w.fr) setRight((n) => n + 1)
    else {
      setMisses((m) => (m.includes(r.item) ? m : [...m, r.item]))
      // Contrast: the word you chose, then the right one.
      setTimeout(() => speakAll([fr, r.w.fr]), 400)
    }
  }
  const next = () => {
    if (i + 1 >= rounds.length) saveScore(set.id, Math.round(((right) / rounds.length) * 100))
    setPicked(null)
    setI((n) => n + 1)
  }
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (over || (e.target as HTMLElement).closest('input,textarea,select')) return
      const n = Number(e.key)
      if (n >= 1 && n <= options.length) choose(options[n - 1].fr)
      else if (e.key === ' ') { e.preventDefault(); play() }
      else if (e.key === 'Enter' && picked) next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (over) {
    const pct = Math.round((right / rounds.length) * 100)
    return (
      <div className="rounded-2xl border border-fr-line p-5 text-center">
        <div className="text-5xl">{pct >= 90 ? '🏆' : pct >= 70 ? '👍' : '💪'}</div>
        <div className="mt-2 font-display text-3xl font-bold">{right} / {rounds.length} · {pct}%</div>
        <p className="mt-1 text-fr-mute">
          {pct >= 90 ? <Bi en="Your ear hears this sound. Now make it in the Speak test." np="तपाईंको कानले यो आवाज सुन्छ। अब बोलाइ परीक्षामा बोल्नुहोस्।" />
            : <Bi en="Normal at the start! Do Learn once more, then retry: the ear improves in days." np="सुरुमा सामान्य हो! फेरि एक पटक Learn गर्नुहोस्, अनि दोहोर्याउनुहोस्: कान केही दिनमै सुध्रिन्छ।" />}
        </p>
        {misses.length > 0 && (
          <div className="mx-auto mt-4 max-w-md text-left">
            <div className="eyebrow mb-2"><Bi en="Review these pairs" np="यी जोडी दोहोर्याउनुहोस्" /></div>
            <div className="space-y-2">
              {misses.map((item) => (
                <button key={item.map((w) => w.fr).join()} onClick={() => speakAll(item.map((w) => w.fr), true)} className="flex w-full items-center gap-2 rounded-lg bg-fr-soft px-3 py-2 text-left">
                  🐢 {item.map((w, k) => <span key={w.fr}>{k > 0 && ' · '}<b className="text-fr-link">{w.fr}</b></span>)}
                </button>
              ))}
            </div>
          </div>
        )}
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <button onClick={() => { setRounds(makeRounds(set, 10)); setI(0); setRight(0); setMisses([]) }} className="btn btn-primary"><Bi en="Again" np="फेरि" /></button>
          <button onClick={onDone} className="btn bg-fr-soft"><Bi en="All sounds" np="सबै आवाज" /></button>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-2xl border border-fr-line p-4 sm:p-6">
      <div className="flex items-center justify-between text-sm text-fr-mute">
        <span><Bi en={`Round ${i + 1} of ${rounds.length}`} np={`चरण ${i + 1} / ${rounds.length}`} /></span>
        <span>✅ {right}</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-fr-soft"><div className="h-full bg-fr-blue transition-all" style={{ width: `${(i / rounds.length) * 100}%` }} /></div>
      <div className="my-6 flex flex-wrap items-center justify-center gap-3">
        <button onClick={() => play()} className="grid size-20 place-items-center rounded-full bg-fr-blue text-white shadow-lg hover:opacity-90" aria-label="Play again">
          <Icon name="sound" className="size-9" />
        </button>
        <button onClick={() => play(true)} className="btn bg-fr-soft">🐢 <Bi en="Slow" np="बिस्तारै" /></button>
      </div>
      <p className="mb-3 text-center font-semibold"><Bi en="Which word did you hear?" np="कुन शब्द सुन्नुभयो?" /></p>
      <div className={`grid gap-2 ${options.length === 3 ? 'sm:grid-cols-3' : 'grid-cols-2'}`}>
        {options.map((w, k) => {
          const isAnswer = w.fr === r.w.fr
          const state = !picked ? 'bg-surface hover:border-fr-blue' : isAnswer ? 'border-green-600 bg-green-600/10' : picked === w.fr ? 'border-fr-red bg-fr-red/10' : 'opacity-60'
          return (
            <button key={w.fr} onClick={() => choose(w.fr)} className={`rounded-xl border-2 border-fr-line p-4 text-center transition ${state}`}>
              <span className="mb-1 block text-xs text-fr-mute">{k + 1}</span>
              <span className="block text-xl font-bold">{w.fr}</span>
              {picked && <span className="mt-1 block text-xs text-fr-mute"><Bi en={w.en} np={w.np} /></span>}
              {picked && <span className="mt-1 inline-block"><SoundBadge set={set} s={w.s} /></span>}
            </button>
          )
        })}
      </div>
      {picked && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="font-semibold">
            {picked === r.w.fr ? <span className="text-green-700 dark:text-green-400">✅ <Bi en="Correct!" np="सही!" /></span>
              : <span className="text-fr-red">❌ <Bi en={`It was « ${r.w.fr} ». Listen to both again.`} np={`« ${r.w.fr} » थियो। दुवै फेरि सुन्नुहोस्।`} /></span>}
          </div>
          <button onClick={next} className="btn btn-primary"><Bi en="Next" np="अर्को" /> ❯</button>
        </div>
      )}
      <p className="mt-4 hidden text-center text-xs text-fr-mute sm:block"><Bi en="Keys: 1 / 2 / 3 choose · Space replay · Enter next" np="कुञ्जी: 1 / 2 / 3 छान्ने · Space फेरि सुन्ने · Enter अर्को" /></p>
    </div>
  )
}

type SpeakState = { kind: 'idle' } | { kind: 'listening' } | { kind: 'done'; ok: boolean; heard: string; slipped?: LabWord; score: number } | { kind: 'error'; msg: string }

function SpeakTest({ set, onDone }: { set: SoundSet; onDone: () => void }) {
  const [rounds, setRounds] = useState(() => makeRounds(set, 6))
  const [i, setI] = useState(0)
  const [st, setSt] = useState<SpeakState>({ kind: 'idle' })
  const [right, setRight] = useState(0)
  const over = i >= rounds.length
  const r = rounds[Math.min(i, rounds.length - 1)]

  const listen = async () => {
    setSt({ kind: 'listening' })
    try {
      const heard = await listenFrench()
      if (!heard.length) return setSt({ kind: 'error', msg: 'none' })
      const norm = heard.map(normalizeSpoken)
      const target = normalizeSpoken(r.w.fr)
      const others = r.item.filter((w) => w !== r.w)
      // Whole-word match: « bonne » must not count as « bon ».
      const has = (h: string, w: string) => ` ${h} `.includes(` ${w} `)
      const ok = norm.some((h) => has(h, target))
      // Did the browser hear the OTHER word of the pair first? Then that sound slipped.
      const slipped = !ok ? others.find((o) => has(norm[0] ?? '', normalizeSpoken(o.fr))) : undefined
      const g = gradeSpeech(r.w.fr, heard)
      if (ok) setRight((n) => n + 1)
      setSt({ kind: 'done', ok, heard: heard[0], slipped, score: ok ? 100 : g.score })
    } catch (e) {
      setSt({ kind: 'error', msg: (e as Error).message })
    }
  }
  const next = () => {
    setSt({ kind: 'idle' })
    setI((n) => n + 1)
  }

  if (!recognitionSupported())
    return <Note tone="warn"><Bi en="This browser cannot listen to your voice. Use Chrome or Edge (computer or Android), or practise with 🔊 + 🐢 in Learn mode." np="यो ब्राउजरले आवाज सुन्न सक्दैन। Chrome वा Edge प्रयोग गर्नुहोस्, वा Learn मा 🔊 + 🐢 सँग अभ्यास गर्नुहोस्।" /></Note>

  if (over)
    return (
      <div className="rounded-2xl border border-fr-line p-5 text-center">
        <div className="text-5xl">{right >= 5 ? '🏆' : '💪'}</div>
        <div className="mt-2 font-display text-3xl font-bold">{right} / {rounds.length}</div>
        <p className="mt-1 text-fr-mute"><Bi en="Speech recognition is strict on short words. 4/6 is already good: real people understand you." np="छोटा शब्दमा आवाज पहिचान कडा हुन्छ। ४/६ पनि राम्रो हो: मान्छेले बुझ्छन्।" /></p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <button onClick={() => { setRounds(makeRounds(set, 6)); setI(0); setRight(0) }} className="btn btn-primary"><Bi en="Again" np="फेरि" /></button>
          <button onClick={onDone} className="btn bg-fr-soft"><Bi en="All sounds" np="सबै आवाज" /></button>
        </div>
      </div>
    )

  return (
    <div className="rounded-2xl border border-fr-line p-4 text-center sm:p-6">
      <div className="text-sm text-fr-mute"><Bi en={`Word ${i + 1} of ${rounds.length}`} np={`शब्द ${i + 1} / ${rounds.length}`} /> · ✅ {right}</div>
      <div lang="fr" className="mt-4 font-display text-4xl font-bold text-fr-link">{r.w.fr}</div>
      <SoundText fr={r.w.fr} className="block text-lg" />
      <div className="mt-1 text-fr-mute"><Bi en={r.w.en} np={r.w.np} /> · <SoundBadge set={set} s={r.w.s} /></div>
      <p className="mx-auto mt-3 max-w-md text-sm"><BT t={{ en: set.sounds[r.w.s].en, np: set.sounds[r.w.s].np }} /></p>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <button onClick={() => speak(r.w.fr, true)} className="btn bg-fr-soft">🐢 <Bi en="Model" np="नमुना" /></button>
        <button onClick={listen} disabled={st.kind === 'listening'} className={`btn ${st.kind === 'listening' ? 'animate-pulse bg-fr-red text-white' : 'btn-primary'}`}>
          🎤 {st.kind === 'listening' ? <Bi en="Listening… speak now" np="सुन्दैछ… अहिले बोल्नुहोस्" /> : <Bi en="Say it" np="भन्नुहोस्" />}
        </button>
      </div>
      {st.kind === 'done' && (
        <div className={`mx-auto mt-4 max-w-md rounded-xl p-3 text-left text-sm ${st.ok ? 'bg-green-600/10' : 'bg-fr-red/10'}`}>
          <div className="font-semibold">{st.ok ? <Bi en="✅ Clear! It understood you." np="✅ स्पष्ट! यसले बुझ्यो।" /> : <Bi en={`🔁 It heard « ${st.heard} ».`} np={`🔁 यसले « ${st.heard} » सुन्यो।`} />}</div>
          {st.slipped && (
            <p className="mt-1"><Bi en={`That is the other word: you made the "${set.sounds[st.slipped.s].label}" sound instead of "${set.sounds[r.w.s].label}". Re-read the mouth tip and try again.`} np={`त्यो अर्को शब्द हो: "${set.sounds[r.w.s].label}" को सट्टा "${set.sounds[st.slipped.s].label}" आवाज निस्कियो। मुखको सुझाव फेरि पढेर प्रयास गर्नुहोस्।`} /></p>
          )}
          <div className="mt-2 flex gap-2">
            {!st.ok && <button onClick={listen} className="font-semibold text-fr-link hover:underline"><Bi en="Try again" np="फेरि प्रयास" /></button>}
            <button onClick={next} className="ml-auto font-semibold text-fr-link hover:underline"><Bi en="Next" np="अर्को" /> ❯</button>
          </div>
        </div>
      )}
      {st.kind === 'error' && (
        <p className="mt-3 text-sm">
          {st.msg === 'not-allowed' || st.msg === 'service-not-allowed' ? <Bi en="🔒 Allow the microphone, then try again." np="🔒 माइक्रोफोन अनुमति दिनुहोस्, अनि फेरि प्रयास गर्नुहोस्।" /> : <Bi en="🤔 Nothing heard. Speak a little louder." np="🤔 केही सुनिएन। अलि ठूलो स्वरमा बोल्नुहोस्।" />}
        </p>
      )}
    </div>
  )
}

type View = { set: SoundSet; mode: 'learn' | 'ear' | 'speak' } | null

export default function SoundLabPage() {
  const [view, setView] = useState<View>(null)
  const [scores, setScores] = useState<Scores>(loadScores)
  const back = () => {
    setScores(loadScores())
    setView(null)
  }
  const weakest = useMemo(() => [...SOUND_SETS].sort((a, b) => (scores[a.id]?.best ?? -1) - (scores[b.id]?.best ?? -1))[0], [scores])

  if (view) {
    const { set, mode } = view
    return (
      <DocPage>
        <button onClick={back} className="mb-3 text-sm font-semibold text-fr-link hover:underline">‹ <Bi en="All sounds" np="सबै आवाज" /></button>
        <h1 className="font-display text-3xl font-bold">{set.icon} <Bi en={set.en} np={set.np} /></h1>
        <p className="mt-1 text-fr-mute"><BT t={set.why} /></p>
        <div className="my-4 flex flex-wrap gap-2" role="tablist">
          {([['learn', '📖', 'Learn', 'सिक्ने'], ['ear', '👂', 'Ear test', 'कान परीक्षा'], ['speak', '🎤', 'Speak test', 'बोलाइ परीक्षा']] as const).map(([m, icon, en, np]) => (
            <button key={m} role="tab" aria-selected={mode === m} onClick={() => setView({ set, mode: m })} className={`btn ${mode === m ? 'btn-primary' : 'bg-fr-soft'}`}>{icon} <Bi en={en} np={np} /></button>
          ))}
        </div>
        {mode === 'learn' && <Learn set={set} />}
        {mode === 'ear' && <EarTest key={set.id} set={set} onDone={back} />}
        {mode === 'speak' && <SpeakTest key={set.id} set={set} onDone={back} />}
      </DocPage>
    )
  }

  return (
    <DocPage>
      <DocTitle
        eyebrow="Practice · 8 sound contrasts"
        title={{ en: 'Pronunciation Lab', np: 'उच्चारण प्रयोगशाला' }}
        lead={{
          en: 'Train your ear first, then your mouth, on the sounds Nepali speakers mix up. Each sound has 3 steps: Learn (mouth tips + audio), Ear test (which word did you hear?) and Speak test (does the computer understand you?).',
          np: 'नेपालीभाषीले झुक्याउने आवाजमा पहिले कान, अनि मुख तालिम दिनुहोस्। हरेक आवाजमा ३ चरण: सिक्ने (मुखको सुझाव + अडियो), कान परीक्षा (कुन शब्द सुन्नुभयो?) र बोलाइ परीक्षा (कम्प्युटरले बुझ्छ?)।',
        }}
      />
      <PrevNext />
      <Note tone="tip">
        <BT t={{ en: 'Teacher’s rule: if your ear cannot hear a difference, your mouth cannot make it. Do the Ear test until you score 90%, then the Speak test. 10 minutes a day for 2 weeks changes your accent.', np: 'शिक्षकको नियम: कानले फरक सुन्न सकेन भने मुखले बनाउन सक्दैन। ९०% नआउन्जेल कान परीक्षा गर्नुहोस्, अनि बोलाइ परीक्षा। २ हप्तासम्म दिनको १० मिनेटले उच्चारण बदल्छ।' }} />
        {weakest && (
          <button onClick={() => setView({ set: weakest, mode: scores[weakest.id] ? 'ear' : 'learn' })} className="btn btn-primary mt-3 flex">
            ▶ <Bi en={`Start with: ${weakest.en}`} np={`यहाँबाट सुरु: ${weakest.np}`} />
          </button>
        )}
      </Note>
      <ul className="grid gap-3 sm:grid-cols-2">
        {SOUND_SETS.map((set) => {
          const sc = scores[set.id]
          return (
            <li key={set.id} className="flex flex-col rounded-2xl border border-fr-line bg-surface p-4">
              <div className="flex items-start gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-fr-soft text-2xl" aria-hidden="true">{set.icon}</span>
                <div className="min-w-0 flex-1">
                  <h2 className="font-display text-lg font-semibold leading-snug"><Bi en={set.en} np={set.np} /></h2>
                  <p className="text-sm text-fr-mute"><BT t={set.why} /></p>
                </div>
                {sc && <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-bold ${sc.best >= 90 ? 'bg-green-600 text-white' : sc.best >= 70 ? 'bg-amber-400 text-slate-900' : 'bg-fr-red text-white'}`} title="Best ear-test score">{sc.best}%</span>}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <button onClick={() => setView({ set, mode: 'learn' })} className="btn bg-fr-soft py-1.5 text-sm">📖 <Bi en="Learn" np="सिक्ने" /></button>
                <button onClick={() => setView({ set, mode: 'ear' })} className="btn bg-fr-soft py-1.5 text-sm">👂 <Bi en="Ear test" np="कान" /></button>
                <button onClick={() => setView({ set, mode: 'speak' })} className="btn bg-fr-soft py-1.5 text-sm">🎤 <Bi en="Speak" np="बोल्ने" /></button>
                <Link to={set.lesson} className="ml-auto self-center text-xs font-semibold text-fr-link hover:underline"><Bi en="Lesson ›" np="पाठ ›" /></Link>
              </div>
            </li>
          )
        })}
      </ul>
      <PrevNext />
    </DocPage>
  )
}
