// French text-to-speech using the device's built-in voice (works offline).

let voice: SpeechSynthesisVoice | null = null

function pickVoice() {
  if (!('speechSynthesis' in window)) return
  const voices = speechSynthesis.getVoices()
  voice =
    voices.find((v) => v.lang === 'fr-FR') ??
    voices.find((v) => v.lang.toLowerCase().startsWith('fr')) ??
    null
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  pickVoice()
  speechSynthesis.onvoiceschanged = pickVoice
}

export const speechSupported = () => typeof window !== 'undefined' && 'speechSynthesis' in window

export const hasFrenchVoice = () => voice !== null

/** Speak French text. `slow` uses a slower rate. `onEnd` fires when finished. */
export function speak(text: string, slow = false, onEnd?: () => void) {
  if (!speechSupported()) return
  speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'fr-FR'
  if (voice) u.voice = voice
  u.rate = slow ? 0.6 : 0.9
  if (onEnd) u.onend = onEnd
  speechSynthesis.speak(u)
}

/** Speak several lines one after another (for dialogues). */
export function speakAll(lines: string[], slow = false) {
  let i = 0
  const next = () => {
    if (i < lines.length) speak(lines[i++], slow, next)
  }
  next()
}
