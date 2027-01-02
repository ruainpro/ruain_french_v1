// Turns numbers into French words and explains how each one is built.
// Spelling follows the traditional rules taught for TEF/TCF (hyphens only below 100, "et" with 1).
// Variant: 'fr' = France & Canada, 'be' = Belgium (septante, nonante), 'ch' = Switzerland (septante, huitante, nonante).

import { devFor, sayToDev } from './devanagari.ts'

export type Variant = 'fr' | 'be' | 'ch'

const UNITS = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf']
const TENS = ['', 'dix', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante', 'septante', 'huitante', 'nonante']

/** 0–99 */
function under100(n: number, v: Variant): string {
  if (n < 20) return UNITS[n]
  const t = Math.floor(n / 10)
  const u = n % 10
  // Regular pattern: France/Canada up to 69, Belgium also 70 and 90, Switzerland all.
  const regular = t <= 6 || v === 'ch' || (v === 'be' && t !== 8)
  if (regular) {
    if (u === 0) return TENS[t]
    if (u === 1) return `${TENS[t]} et un`
    return `${TENS[t]}-${UNITS[u]}`
  }
  if (t === 7) return n === 71 ? 'soixante et onze' : `soixante-${UNITS[n - 60]}`
  // 80–99: quatre-vingts, quatre-vingt-un … quatre-vingt-dix-neuf
  return n === 80 ? 'quatre-vingts' : `quatre-vingt-${UNITS[n - 80]}`
}

/** 0–999. `beforeMille`: vingt/cent lose their plural s before "mille". */
function under1000(n: number, v: Variant, beforeMille = false): string {
  if (n < 100) {
    const w = under100(n, v)
    return beforeMille && w.endsWith('quatre-vingts') ? w.slice(0, -1) : w
  }
  const h = Math.floor(n / 100)
  const r = n % 100
  const head = h === 1 ? 'cent' : `${UNITS[h]} cent${r === 0 && !beforeMille ? 's' : ''}`
  return r ? `${head} ${under100(r, v)}` : head
}

export function toFrench(n: number, v: Variant = 'fr'): string {
  if (!Number.isFinite(n) || n < 0) return ''
  n = Math.floor(n)
  if (n === 0) return 'zéro'
  const parts: string[] = []
  const billions = Math.floor(n / 1e9)
  const millions = Math.floor((n % 1e9) / 1e6)
  const thousands = Math.floor((n % 1e6) / 1000)
  const rest = n % 1000
  if (billions) parts.push(billions === 1 ? 'un milliard' : `${under1000(billions, v)} milliards`)
  if (millions) parts.push(millions === 1 ? 'un million' : `${under1000(millions, v)} millions`)
  if (thousands) parts.push(thousands === 1 ? 'mille' : `${under1000(thousands, v, true)} mille`)
  if (rest) parts.push(under1000(rest, v))
  return parts.join(' ')
}

/** "1234567" → "1 234 567" (French/Canadian style: spaces between thousands) */
export const formatFr = (n: number) => n.toLocaleString('fr-CA').replace(/[  ]/g, ' ')

export interface Block {
  text: string
  /** maths shown under the block, e.g. "60" or "4 × 20" */
  math: string
  tone: 'a' | 'b' | 'c' | 'd'
}

/** How the number is built, as coloured blocks. 77 → [soixante 60] + [dix-sept 17] */
export function explain(n: number, v: Variant = 'fr'): Block[] {
  n = Math.floor(Math.max(0, n))
  if (n >= 1000) {
    const out: Block[] = []
    const groups: [number, string, string][] = [
      [Math.floor(n / 1e9), 'milliard', '× 1 000 000 000'],
      [Math.floor((n % 1e9) / 1e6), 'million', '× 1 000 000'],
      [Math.floor((n % 1e6) / 1000), 'mille', '× 1 000'],
    ]
    for (const [g, word, mult] of groups) {
      if (!g) continue
      const words = word === 'mille' ? (g === 1 ? 'mille' : `${under1000(g, v, true)} mille`) : g === 1 ? `un ${word}` : `${under1000(g, v)} ${word}s`
      out.push({ text: words, math: `${formatFr(g)} ${mult}`, tone: out.length % 2 ? 'b' : 'a' })
    }
    const rest = n % 1000
    if (rest) out.push({ text: under1000(rest, v), math: formatFr(rest), tone: 'c' })
    return out
  }
  if (n >= 100) {
    const h = Math.floor(n / 100)
    const r = n % 100
    const out: Block[] = [{ text: h === 1 ? 'cent' : `${UNITS[h]} cent${r ? '' : 's'}`, math: h === 1 ? '100' : `${h} × 100`, tone: 'a' }]
    if (r) out.push(...explain(r, v).map((b, i) => ({ ...b, tone: (i ? 'd' : 'b') as Block['tone'] })))
    return out
  }
  if (n <= 16) return [{ text: UNITS[n], math: String(n), tone: 'a' }]
  if (n < 20) return [{ text: 'dix', math: '10', tone: 'a' }, { text: UNITS[n - 10], math: String(n - 10), tone: 'b' }]
  const t = Math.floor(n / 10)
  const u = n % 10
  const regular = t <= 6 || v === 'ch' || (v === 'be' && t !== 8)
  if (regular) {
    const out: Block[] = [{ text: TENS[t], math: String(t * 10), tone: 'a' }]
    if (u === 1) out.push({ text: 'et un', math: '1', tone: 'b' })
    else if (u) out.push({ text: UNITS[u], math: String(u), tone: 'b' })
    return out
  }
  if (t === 7) return [{ text: 'soixante', math: '60', tone: 'a' }, { text: n === 71 ? 'et onze' : UNITS[n - 60], math: String(n - 60), tone: 'b' }]
  const out: Block[] = [
    { text: 'quatre', math: '4', tone: 'a' },
    { text: n === 80 ? 'vingts' : 'vingt', math: '× 20', tone: 'c' },
  ]
  if (n > 80) out.push({ text: UNITS[n - 80], math: `+ ${n - 80}`, tone: 'b' })
  return out
}

export interface Hint {
  en: string
  np: string
}

/** Short rules that apply to this exact number. */
export function hints(n: number, v: Variant = 'fr'): Hint[] {
  const w = toFrench(n, v)
  const r = n % 100
  const out: Hint[] = []
  if (n >= 11 && n <= 16) out.push({ en: '11 to 16 are special words. Learn them by heart.', np: '११ देखि १६ विशेष शब्द हुन्। कण्ठ गर्नुहोस्।' })
  if (n >= 17 && n <= 19) out.push({ en: '17 to 19 = dix + the number: "ten-seven".', np: '१७–१९ = dix + संख्या: "दस-सात"।' })
  if (/ et (un|onze)\b/.test(w)) out.push({ en: 'Use "et" only with 1: 21, 31, 41, 51, 61 and 71 (soixante et onze).', np: '"et" केवल १ सँग: २१, ३१, ४१, ५१, ६१ र ७१।' })
  if (v === 'fr' && r >= 70 && r <= 79) out.push({ en: '70s = 60 + 10…19: soixante-dix, soixante-onze…', np: '७० का संख्या = ६० + १०…१९: soixante-dix, soixante-onze…' })
  if (v === 'fr' && r >= 80) out.push({ en: '80 = 4 × 20 (quatre-vingts). 90 = 4 × 20 + 10. Like counting in kodi (२०).', np: '८० = ४ × २० (quatre-vingts)। ९० = ४ × २० + १०। कोडी (२०) ले गन्ने जस्तै।' })
  if (/quatre-vingts\b/.test(w)) out.push({ en: 'quatre-vingts takes an s only when nothing follows it.', np: 'quatre-vingts मा s तब मात्र, जब पछाडि केही आउँदैन।' })
  if (/cents\b/.test(w)) out.push({ en: 'cents takes an s only when multiplied and nothing follows: deux cents, but deux cent un.', np: 'cents मा s तब मात्र, जब गुणन हुन्छ र पछाडि केही आउँदैन: deux cents, तर deux cent un।' })
  if (/\bmille\b/.test(w) && n >= 2000) out.push({ en: 'mille never takes an s: deux mille, trois mille.', np: 'mille मा कहिल्यै s लाग्दैन: deux mille।' })
  if (n >= 1000 && n < 2000) out.push({ en: 'Say "mille", never "un mille".', np: '"mille" भन्नुहोस्, "un mille" होइन।' })
  if (/millions?|milliards?/.test(w)) out.push({ en: 'million and milliard are nouns: deux millions (with s), un million de dollars.', np: 'million र milliard नाम हुन्: deux millions (s सहित)।' })
  if (v !== 'fr' && r >= 70) out.push({ en: 'Belgium and Switzerland use septante / nonante (Switzerland also huitante). France and Canada do not.', np: 'बेल्जियम र स्विट्जरल्याण्डमा septante / nonante। फ्रान्स र क्यानडामा होइन।' })
  return out
}

/* ───────── How each number really SOUNDS ─────────
   Built from the structure of the number (not from spelling), because French numbers
   don't sound like they are written: vingt-deux = "vant-duh" but quatre-vingt-deux = "ka-truh-van-duh". */

const U_SAY = ['zay-roh', 'uhn', 'duh', 'trwa', 'katr', 'sank', 'sees', 'set', 'weet', 'nuhf', 'dees', 'ohnz', 'dooz', 'trez', 'ka-torz', 'kanz', 'sez', 'dee-set', 'dee-zweet', 'deez-nuhf']
const T_SAY = ['', 'dees', 'van', 'tront', 'ka-ront', 'san-kont', 'swa-sont', 'sep-tont', 'wee-tont', 'no-nont']
/** tens before a unit: the final t is heard (vant-duh, tront-sank) */
const T_JOIN = ['', '', 'vant', 'tront', 'ka-ront', 'san-kont', 'swa-sont', 'sep-tont', 'wee-tont', 'no-nont']
/** tens + "et un": the t links to et (van-tay-uhn) */
const T_ET = ['', '', 'van-tay', 'tron-tay', 'ka-ron-tay', 'san-kon-tay', 'swa-son-tay', 'sep-ton-tay', 'wee-ton-tay', 'no-non-tay']

function say100(n: number, v: Variant): string {
  if (n < 20) return U_SAY[n]
  const t = Math.floor(n / 10)
  const u = n % 10
  const regular = t <= 6 || v === 'ch' || (v === 'be' && t !== 8)
  if (regular) return u === 0 ? T_SAY[t] : u === 1 ? `${T_ET[t]}-uhn` : `${T_JOIN[t]}-${U_SAY[u]}`
  if (t === 7) return n === 71 ? 'swa-son-tay-ohnz' : `swa-sont-${U_SAY[n - 60]}`
  return n === 80 ? 'ka-truh-van' : `ka-truh-van-${U_SAY[n - 80]}`
}
/** six, huit, dix lose their last sound before cent / mille / millions (six cents = see sahn) */
const shorten = (s: string) => s.replace(/sees$/, 'see').replace(/weet$/, 'wee').replace(/dees$/, 'dee')

function say1000(n: number, v: Variant): string {
  if (n < 100) return say100(n, v)
  const h = Math.floor(n / 100)
  const r = n % 100
  const head = h === 1 ? 'son' : `${shorten(U_SAY[h])} son`
  return r ? `${head} ${say100(r, v)}` : head
}

/** English-letter pronunciation of a number: 97 → "ka-truh-van-dee-set" */
export function numberSay(n: number, v: Variant = 'fr'): string {
  n = Math.floor(Math.max(0, n))
  if (n === 0) return U_SAY[0]
  const parts: string[] = []
  const m = Math.floor(n / 1e6)
  const k = Math.floor((n % 1e6) / 1000)
  const r = n % 1000
  if (m) parts.push(m === 1 ? 'uhn mee-lyohn' : `${shorten(say1000(m, v))} mee-lyohn`)
  if (k) parts.push(k === 1 ? 'meel' : `${shorten(say1000(k, v))} meel`)
  if (r) parts.push(say1000(r, v))
  return parts.join(' ')
}

/** Sound rules that apply to this number. */
export function soundHints(n: number, v: Variant = 'fr'): Hint[] {
  const r = n % 100
  const u = n % 10
  const out: Hint[] = []
  if (r === 21 || (r > 30 && r < 70 && u === 1)) out.push({ en: '“et un”: the t before “et” is heard: vingt‿et‿un = van-tay-uhn.', np: '"et un": et अगाडिको t सुनिन्छ: vingt et un = भेँते अँ।' })
  if (r >= 22 && r <= 29) out.push({ en: 'In 22–29 you hear the t of vingt: vant-duh, vant-sank.', np: '२२–२९ मा vingt को t सुनिन्छ: भेँत दु, भेँत सेँक।' })
  if (r === 20 || r === 80) out.push({ en: 'vingt alone: g and t are silent → “van”.', np: 'एक्लो vingt: g र t बोलिँदैन → "भेँ"।' })
  if (v === 'fr' && r > 80) out.push({ en: 'In 81–99 the t of vingt is silent: ka-truh-van-uhn, ka-truh-van-dees.', np: '८१–९९ मा vingt को t बोलिँदैन: कात्रु भेँ अँ, कात्रु भेँ दीस।' })
  if ((r >= 17 && r <= 19) || (v === 'fr' && ((r >= 77 && r <= 79) || r >= 97))) out.push({ en: 'dix-sept = dee-SET, dix-huit = dee-ZWEET, dix-neuf = deez-NUHF (the x sounds like z).', np: 'dix-sept = दी-सेत, dix-huit = दी-ज्वीत, dix-neuf = दीज-नफ (x को आवाज z)।' })
  if (/^(6|8)\d\d$|^(6|8|10)\d\d\d$/.test(String(n))) out.push({ en: 'Before cent / mille, six, huit, dix lose their last sound: six cents = see sahn.', np: 'cent / mille अगाडि six, huit, dix को अन्तिम आवाज हराउँछ: six cents = सी साँ।' })
  if (u === 7 && r !== 17) out.push({ en: 'sept: the p is always silent → “set”.', np: 'sept: p कहिल्यै बोलिँदैन → "सेत"।' })
  if (n === 5 || u === 5) out.push({ en: 'cinq: say the final q like k → “sank”.', np: 'cinq: अन्तिम q लाई k जस्तै → "सेँक"।' })
  return out
}

/** Nepali-letter pronunciation of a number, built from how it SOUNDS: 22 → भेँत्दु */
export const numberDev = (n: number, v: Variant = 'fr') => sayToDev(numberSay(n, v))

/** The 5 building rules of 0–99 (France & Canada). Used by the 0–99 map. */
export type NumGroup = 'base' | 'teen' | 'tens' | 'seventy' | 'eighty'
export function numGroup(n: number): NumGroup {
  if (n <= 16) return 'base'
  if (n < 20) return 'teen'
  if (n < 70) return 'tens'
  if (n < 80) return 'seventy'
  return 'eighty'
}

/** Does this French text spell exactly this number? (then the structure-based sound is safe to use) */
export const spellsNumber = (fr: string, n: number) =>
  fr.trim().toLowerCase().replace(/\s+/g, ' ') === toFrench(n)

/** Nepali-letter sound for any word entry; numbers use the structure-based sound. */
export const entryDev = (e: { fr: string; num?: number; dev?: string; say?: string }) =>
  e.num !== undefined && spellsNumber(e.fr, e.num) ? numberDev(e.num) : devFor(e)
