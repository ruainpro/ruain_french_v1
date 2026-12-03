// 🎤 "Say it": you speak the French, the browser listens, and you get a score with what it heard.
// Used in word tables (compact: result shows in a small bubble) and in Practice › Speak (large).
import { useEffect, useRef, useState } from 'react'
import { speak } from '../lib/speech'
import { Bi } from '../lib/i18n'
import { gradeSpeech, listenFrench, recognitionSupported, type SayResult } from '../lib/listen'

type State = { kind: 'idle' } | { kind: 'listening' } | { kind: 'result'; r: SayResult } | { kind: 'error'; code: string }

const MSG = {
  perfect: { icon: '✅', en: 'Excellent! It understood you.', np: 'उत्कृष्ट! तपाईंको कुरा बुझ्यो।' },
  close: { icon: '🟡', en: 'Close! Listen again and copy the sounds.', np: 'नजिक! फेरि सुनेर आवाज नक्कल गर्नुहोस्।' },
  retry: { icon: '🔁', en: 'Not yet. Listen 🔊, then try again slowly.', np: 'अझै भएन। 🔊 सुन्नुहोस्, अनि बिस्तारै फेरि प्रयास गर्नुहोस्।' },
}

function Mic({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
    </svg>
  )
}

export function SayFeedback({ state, text }: { state: State; text: string }) {
  if (state.kind === 'listening') return <div className="text-sm font-semibold text-fr-red"><Bi en="🎙️ Listening… say it now" np="🎙️ सुन्दैछ… अहिले भन्नुहोस्" /></div>
  if (state.kind === 'error')
    return (
      <div className="text-sm">
        {state.code === 'not-allowed' || state.code === 'service-not-allowed'
          ? <Bi en="🔒 Allow the microphone in your browser, then try again." np="🔒 ब्राउजरमा माइक्रोफोन अनुमति दिनुहोस्, अनि फेरि प्रयास गर्नुहोस्।" />
          : <Bi en="🤔 I didn't hear anything. Speak a little louder." np="🤔 केही सुनिएन। अलि ठूलो स्वरमा भन्नुहोस्।" />}
      </div>
    )
  if (state.kind !== 'result') return null
  const m = MSG[state.r.grade]
  return (
    <div className="space-y-1 text-sm">
      <div className="font-semibold">{m.icon} {state.r.score}% · <Bi en={m.en} np={m.np} /></div>
      {state.r.heard && (
        <div className="text-fr-mute"><Bi en="It heard:" np="यसले सुन्यो:" /> <i className="text-ink">“{state.r.heard}”</i></div>
      )}
      {state.r.grade !== 'perfect' && (
        <button onClick={() => speak(text, true)} className="font-semibold text-fr-link hover:underline">🐢 <Bi en="Hear it slowly" np="बिस्तारै सुन्नुहोस्" /></button>
      )}
    </div>
  )
}

export function useSayCheck(text: string, onResult?: (r: SayResult) => void) {
  const [state, setState] = useState<State>({ kind: 'idle' })
  const alive = useRef(true)
  useEffect(() => () => { alive.current = false }, [])
  const start = async () => {
    setState({ kind: 'listening' })
    try {
      const heard = await listenFrench()
      if (!alive.current) return
      if (!heard.length) return setState({ kind: 'error', code: 'no-speech' })
      const r = gradeSpeech(text, heard)
      setState({ kind: 'result', r })
      onResult?.(r)
    } catch (e) {
      if (alive.current) setState({ kind: 'error', code: (e as Error).message })
    }
  }
  const reset = () => setState({ kind: 'idle' })
  return { state, start, reset }
}

/** Small round 🎤 button with a result bubble (for word tables). Hidden when the browser cannot listen. */
export default function SayCheck({ text }: { text: string }) {
  const { state, start, reset } = useSayCheck(text)
  const [supported] = useState(recognitionSupported)
  if (!supported) return null
  const listening = state.kind === 'listening'
  return (
    <span className="relative inline-flex">
      <button
        onClick={start}
        aria-label={`Say “${text}” and check your pronunciation`}
        title="Say it: check your pronunciation"
        className={`grid size-11 place-items-center rounded-full transition ${listening ? 'animate-pulse bg-fr-red text-white' : 'bg-fr-soft text-fr-link hover:bg-fr-line'}`}
      >
        <Mic className="size-5" />
      </button>
      {state.kind !== 'idle' && (
        <span className="absolute right-0 top-full z-20 mt-1.5 w-64 rounded-xl border border-fr-line bg-surface p-3 text-left shadow-xl">
          <button onClick={reset} aria-label="Close" className="float-right -mr-1 -mt-1 px-1 text-fr-mute">×</button>
          <SayFeedback state={state} text={text} />
        </span>
      )}
    </span>
  )
}

/** Big 🎤 button for Practice › Speak. */
export function BigSayCheck({ text, onResult, disabled }: { text: string; onResult: (r: SayResult) => void; disabled?: boolean }) {
  const { state, start } = useSayCheck(text, onResult)
  const listening = state.kind === 'listening'
  return (
    <div className="flex flex-col items-center gap-3">
      <button
        onClick={start}
        disabled={disabled || listening}
        className={`grid size-20 place-items-center rounded-full text-white shadow-lg transition ${listening ? 'animate-pulse bg-fr-red' : 'bg-fr-blue hover:bg-fr-deep'} disabled:opacity-60`}
        aria-label="Speak"
      >
        <Mic className="size-9" />
      </button>
      <div className="min-h-10 max-w-sm text-center"><SayFeedback state={state} text={text} /></div>
    </div>
  )
}
