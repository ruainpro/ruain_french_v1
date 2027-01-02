// French text-to-speech using the device's built-in voices (works offline).
// Picks the best-sounding French voice automatically (neural / natural / enhanced voices first), and lets the
// learner choose an accent (France or Canada) or one exact voice in Settings. The choice is kept on this device.

export type Accent = 'auto' | 'fr-FR' | 'fr-CA'
interface VoicePrefs {
  accent: Accent
  /** Exact voice name chosen by the learner ('' = best automatic) */
  name: string
}

const KEY = 'fr-voice'
let prefs: VoicePrefs = { accent: 'auto', name: '' }
try {
  const raw = localStorage.getItem(KEY)
  if (raw) prefs = { ...prefs, ...JSON.parse(raw) }
} catch {
  /* private mode: keep defaults */
}

let voice: SpeechSynthesisVoice | null = null
const listeners = new Set<() => void>()

/** A function declaration (hoisted), because pickVoice() runs while this module is still loading. */
export function speechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}
/** Higher = better. Online neural voices sound far more natural than the old built-in ones. */
function quality(v: SpeechSynthesisVoice) {
  const n = v.name.toLowerCase()
  let q = 0
  if (/natural|neural|online|premium|enhanced|wavenet/.test(n)) q += 40
  if (/google/.test(n)) q += 25
  if (/microsoft/.test(n)) q += 10
  if (/(amélie|amelie|thomas|audrey|aurélie|chantal|denise|henri|sylvie|antoine|jean|vivienne|remy|rémy)/.test(n)) q += 8
  if (/compact|espeak/.test(n)) q -= 30
  return q
}

export function frenchVoices(): SpeechSynthesisVoice[] {
  if (!speechSupported()) return []
  return speechSynthesis
    .getVoices()
    .filter((v) => v.lang.toLowerCase().startsWith('fr'))
    .sort((a, b) => quality(b) - quality(a))
}

function pickVoice() {
  const all = frenchVoices()
  const named = prefs.name ? all.find((v) => v.name === prefs.name) : undefined
  const accent = prefs.accent === 'auto' ? undefined : all.find((v) => v.lang.replace('_', '-') === prefs.accent)
  voice = named ?? accent ?? all.find((v) => v.lang.replace('_', '-') === 'fr-FR') ?? all[0] ?? null
  listeners.forEach((f) => f())
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  pickVoice()
  speechSynthesis.onvoiceschanged = pickVoice
}


export const hasFrenchVoice = () => voice !== null
export const currentVoice = () => voice
export const voicePrefs = () => prefs

export function setVoicePrefs(p: Partial<VoicePrefs>) {
  prefs = { ...prefs, ...p }
  try {
    localStorage.setItem(KEY, JSON.stringify(prefs))
  } catch {
    /* not saved: still used for this visit */
  }
  pickVoice()
}

/** Re-render when voices load or the learner changes the voice. */
export function onVoicesChange(f: () => void) {
  listeners.add(f)
  return () => {
    listeners.delete(f)
  }
}

/** Speak French text. `slow` uses a slower rate. `onEnd` fires when finished. */
/** Counts every sound, so a list can tell that a newer one has started */
let turn = 0
export function speak(text: string, slow = false, onEnd?: () => void) {
  if (!speechSupported()) return
  turn++
  speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = voice?.lang ?? 'fr-FR'
  if (voice) u.voice = voice
  u.rate = slow ? 0.6 : 0.9
  if (onEnd) {
    u.onend = onEnd
    u.onerror = onEnd
  }
  speechSynthesis.speak(u)
}

/** Speak several lines one after another (for dialogues). `onLine` gets the line being read, and -1 at the end. */
export function speakAll(lines: string[], slow = false, onLine?: (i: number) => void) {
  let i = 0
  let mine = turn
  const next = () => {
    // Another button was pressed: stop here, do not cut the new sound off
    if (mine !== turn) return
    if (i >= lines.length) return void onLine?.(-1)
    onLine?.(i)
    speak(lines[i++], slow, next)
    mine = turn
  }
  next()
}
