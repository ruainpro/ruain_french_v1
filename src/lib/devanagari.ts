// French pronunciation in Nepali letters (Devanagari), for learners who read Nepali.
//
// Two sources, one renderer:
//   sayToDev("bon-zhoor")  → बोँजूर   (from the English-letter guide used in the data: reliable)
//   frToDev("Bonjour")     → बोँजूर   (from French spelling rules: approximate, used for sentences)
//   devFor(entry)          → hand-written `dev` if present, else from `say`, else from the French.
//
// The four nose sounds: on = ओँ / ohn · an, en = आँ / ahn · in, ain = एँ / an · un = अँ / uhn.
// Conventions: nasal vowels get chandrabindu (ँ); v → भ (as Nepali speakers say it); z / zh (the "s" in
// "measure") → ज; the French u (ü) → यु. Always confirm with the 🔊 audio.

import { toFrench } from './frenchNumbers.ts'

type Vowel = 'a' | 'e' | 'i' | 'o' | 'u' | 'uh' | 'ü'
type Tok = { t: 'C'; c: string } | { t: 'V'; v: Vowel; nasal?: boolean; /** Where a nose sound stands in the "say" text */ at?: [number, number]; /** è, ê, ai: the open e, written "eh" in English letters */ wide?: boolean } | { t: 'S'; s: string }

const CONS: Record<string, string> = {
  b: 'ब', d: 'द', f: 'फ', g: 'ग', k: 'क', l: 'ल', m: 'म', n: 'न', p: 'प', r: 'र', s: 'स', t: 'त',
  v: 'भ', w: 'व', y: 'य', z: 'ज', zh: 'ज', sh: 'श',
}
// [independent letter, vowel sign]
const VOW: Record<Vowel, [string, string]> = {
  a: ['आ', 'ा'], e: ['ए', 'े'], i: ['ई', 'ी'], o: ['ओ', 'ो'], u: ['ऊ', 'ू'], uh: ['उ', 'ु'], ü: ['यु', '्यु'],
}
const VIRAMA = '्'
const NASAL = 'ँ'

function render(toks: Tok[]): string {
  let out = ''
  let cluster: string[] = []
  const flush = () => {
    if (cluster.length) out += cluster.map((c) => CONS[c] ?? '').join(VIRAMA)
    cluster = []
  }
  for (const tk of toks) {
    if (tk.t === 'C') cluster.push(tk.c)
    else if (tk.t === 'S') {
      flush()
      out += tk.s
    } else {
      const [ind, sign] = VOW[tk.v]
      if (cluster.length) {
        const base = cluster.map((c) => CONS[c] ?? '').join(VIRAMA)
        cluster = []
        if (tk.v === 'uh' && tk.nasal) out += base + NASAL
        else out += base + sign + (tk.nasal ? NASAL : '')
      } else {
        out += tk.v === 'uh' && tk.nasal ? 'अँ' : ind + (tk.nasal ? NASAL : '')
      }
    }
  }
  flush()
  return out.replace(/\s+/g, ' ').trim()
}

/* ───────── The same sounds in English letters ───────── */

const SAY: Record<Vowel, string> = { a: 'a', e: 'ay', i: 'ee', o: 'o', u: 'oo', uh: 'uh', ü: 'ü' }
/** o = on, a = an / en, e = in / ain, uh = un */
const NOSE: Partial<Record<Vowel, string>> = { o: 'ohn', a: 'ahn', e: 'an', uh: 'uhn' }
type Sound = Exclude<Tok, { t: 'S' }>

/** One word, cut into syllables with hyphens */
function sayWord(w: Sound[]): string {
  const vowels = w.flatMap((x, i) => (x.t === 'V' ? [i] : []))
  if (!vowels.length) return w.map((x) => (x.t === 'C' ? x.c : '')).join('')
  // Where each syllable starts: "tr", "bl", "bw", "sy" stay together, other consonant pairs are split
  const starts = [0]
  for (let k = 1; k < vowels.length; k++) {
    const at = vowels[k]
    const c = (j: number) => { const x = w[j]; return x?.t === 'C' ? x.c : '' }
    let from = at - vowels[k - 1] > 1 ? at - 1 : at
    if (at - vowels[k - 1] > 2 && ((/^[lr]$/.test(c(at - 1)) && /^[bdfgkptv]$/.test(c(at - 2))) || (/^[wy]$/.test(c(at - 1)) && c(at - 2) !== 'y'))) from = at - 2
    if (from === at - 2 && at - vowels[k - 1] > 3 && /^[wy]$/.test(c(at - 1)) && /^[lr]$/.test(c(at - 2)) && /^[bdfgkptv]$/.test(c(at - 3))) from = at - 3
    starts.push(from)
  }
  return starts.map((from, k) => {
    const to = starts[k + 1] ?? w.length
    return w.slice(from, to).map((x, j, syl) => {
      if (x.t === 'C') {
        const before = syl[j - 1]
        const after = syl[j + 1]
        // "nn", "mm": a real n or m, not the nose sound
        const real = (x.c === 'n' || x.c === 'm') && before?.t === 'V' && !before.nasal && /^(a|o|uh)$/.test(before.v) && !(after?.t === 'C' && after.c === 'y')
        return real ? x.c + x.c : x.c
      }
      if (x.nasal) return NOSE[x.v] ?? SAY[x.v] + 'n'
      const next = syl[j + 1]
      if (x.v === 'e') return x.wide || next ? 'eh' : 'ay'
      if (x.v === 'a' && next?.t === 'C' && next.c === 'y') return 'ah'
      if (x.v === 'o' && !next && k === starts.length - 1) return 'oh'
      return SAY[x.v]
    }).join('')
  }).join('-')
}

function renderSay(toks: Tok[]): string {
  let out = ''
  let word: Sound[] = []
  for (const x of toks) {
    if (x.t !== 'S') { word.push(x); continue }
    out += sayWord(word) + x.s
    word = []
  }
  return (out + sayWord(word)).replace(/\s+/g, ' ').trim()
}

const isLetter = (ch: string | undefined) => !!ch && /[a-zü]/.test(ch)
const isVowelCh = (ch: string | undefined) => !!ch && /[aeiouüy]/.test(ch)

/* ───────── From the English-letter guide ("say") ───────── */

const SAY_VOWELS: [string, Vowel][] = [
  ['oo', 'u'], ['ee', 'i'], ['ay', 'e'], ['eh', 'e'], ['ai', 'e'], ['oh', 'o'], ['ah', 'a'], ['uh', 'uh'],
  ['ü', 'ü'], ['a', 'a'], ['e', 'e'], ['i', 'i'], ['o', 'o'], ['u', 'uh'],
]

/** In the data "ohn" is on, "on" and "ahn" are an / en, "an" is in. `loose`: "uhn" inside a word is a nose sound too (lundi = luhn-dee) */
function sayParse(say: string, loose = false): Tok[] {
  const s = say
    .toLowerCase()
    .replace(/\([^)]*\)/g, (x) => ' '.repeat(x.length)) // "(through the nose)" notes; the length stays the same
    .replace(/["“”]/g, '-')
  const toks: Tok[] = []
  let i = 0
  while (i < s.length) {
    const ch = s[i]
    if (ch === '-') { i++; continue } // syllable mark only
    if (!isLetter(ch)) { toks.push({ t: 'S', s: ch === '/' ? ' / ' : /[\s,.!?…]/.test(ch) ? (ch === ' ' ? ' ' : ch) : ch }); i++; continue }
    const vm = SAY_VOWELS.find(([p]) => s.startsWith(p, i))
    // "y" before a vowel is a consonant
    if (vm && !(ch === 'y')) {
      const from = i
      i += vm[0].length
      let nasal = false
      let v = vm[1]
      // a / o (+ h) followed by n or m that closes the syllable → nasal vowel ("bon", "kom-byan", "son")
      // "uhn" on its own = the nasal French "un"
      if (vm[0] === 'uh' && s[i] === 'n' && (loose || !isLetter(s[i - 3])) && !isLetter(s[i + 1])) {
        nasal = true
        i++
      } else if ((vm[1] === 'a' || vm[1] === 'o') && (s[i] === 'n' || s[i] === 'm')) {
        const after = s[i + 1]
        const closes = after === undefined || after === '-' || after === ' ' || after === '/' || after === ',' || after === '.' || after === '?' || after === '!' || after === '…'
        const beforeCons = isLetter(after) && !isVowelCh(after) && after !== 'n' && after !== 'm' && after !== 'y'
        if (s[i] === 'n' ? closes || beforeCons : (after === '-' && isLetter(s[i + 2]) && !isVowelCh(s[i + 2])) || beforeCons) {
          nasal = true
          i++
          v = vm[0] === 'oh' ? 'o' : vm[0] === 'a' ? 'e' : 'a'
        }
      }
      toks.push({ t: 'V', v, nasal, wide: v === 'e' && vm[0] !== 'ay', ...(nasal && { at: [from, i] as [number, number] }) })
      continue
    }
    if (s.startsWith('zh', i)) { toks.push({ t: 'C', c: 'zh' }); i += 2; continue }
    if (s.startsWith('sh', i)) { toks.push({ t: 'C', c: 'sh' }); i += 2; continue }
    if (ch === 'x') { toks.push({ t: 'C', c: 'k' }, { t: 'C', c: 's' }); i++; continue }
    if (ch === 'c' || ch === 'q') { toks.push({ t: 'C', c: 'k' }); i++; continue }
    if (ch === 'j') { toks.push({ t: 'C', c: 'zh' }); i++; continue }
    if (ch === 'h') { i++; continue }
    // double letters ("nn" = a real n after a vowel) → one consonant
    if (s[i + 1] === ch && CONS[ch]) { toks.push({ t: 'C', c: ch }); i += 2; continue }
    if (CONS[ch]) toks.push({ t: 'C', c: ch })
    i++
  }
  return toks
}

export const sayToDev = (say: string) => render(sayParse(say))

const noses = (toks: Tok[]) => toks.flatMap((x) => (x.t === 'V' && x.nasal ? [x] : []))
/** Some guides in the data write on and an alike. The French spelling decides which nose sound it is. */
function sayWithFrench(say: string, fr: string): Tok[] {
  const real = noses(frTokens(fr))
  const strict = sayParse(say)
  const toks = noses(strict).length === real.length ? strict : sayParse(say, true)
  const found = noses(toks)
  if (found.length !== real.length) return strict
  found.forEach((x, k) => { x.v = real[k].v })
  return toks
}
/** The guide text with every nose sound written the same way: ohn, ahn, an, uhn */
function sayText(say: string, fr: string): string {
  let out = say
  for (const x of noses(sayWithFrench(say, fr)).reverse()) if (x.at) out = out.slice(0, x.at[0]) + (NOSE[x.v] ?? '') + out.slice(x.at[1])
  return out
}

/* ───────── From French spelling (approximate) ───────── */

const WORDS: Record<string, string> = {
  // irregular or very common words, written in the "say" scheme
  est: 'eh', et: 'ay', les: 'lay', des: 'day', mes: 'may', tes: 'tay', ses: 'say', ces: 'say', cet: 'set',
  je: 'zhuh', le: 'luh', de: 'duh', ne: 'nuh', me: 'muh', te: 'tuh', se: 'suh', que: 'kuh', ce: 'suh',
  un: 'uhn', une: 'ün', six: 'sees', dix: 'dees', huit: 'weet', sept: 'set', neuf: 'nuhf', cinq: 'sank', vingt: 'van', vingts: 'van', étions: 'ay-tyohn',
  cent: 'son', oui: 'wee', femme: 'fam', fils: 'fees', ville: 'veel', mille: 'meel', plus: 'plü', août: 'oot',
  monsieur: 'muh-syuh', eux: 'uh', deux: 'duh', mars: 'mars', hier: 'yair', mer: 'mair', cher: 'shair', chère: 'shair',
  fier: 'fyair', hiver: 'ee-vair', sur: 'sür', tu: 'tü', du: 'dü', vu: 'vü', ou: 'oo', où: 'oo', quoi: 'kwa', qui: 'kee',
  aux: 'oh', au: 'oh', eau: 'oh', très: 'treh', mais: 'meh', fait: 'feh', ans: 'on', en: 'on', bien: 'byan', rien: 'ryan',
  chien: 'shyan', tiens: 'tyan', combien: 'kohn-byan', moins: 'mwan', loin: 'lwan', juin: 'zhwan',
  rupesh: 'roo-pesh', marie: 'ma-ree', sophie: 'so-fee', momo: 'mo-mo',
  soixante: 'swa-sont', dixième: 'dee-zyem', sixième: 'see-zyem', second: 'suh-gohn', examen: 'eg-za-man', exemple: 'eg-zonpl',
  bus: 'büs', médecin: 'mayd-san', médecins: 'mayd-san', payé: 'pay-yay', payer: 'pay-yay', samedi: 'samm-dee', peutêtre: 'puh-tetr', weekend: 'wee-kend', coïncidence: 'ko-an-see-dons',
  acheter: 'ash-tay', achetez: 'ash-tay', acheté: 'ash-tay', achetons: 'ash-tohn',
  gym: 'zheem', passeport: 'pas-por', passeports: 'pas-por', longtemps: 'lohn-ton', juillet: 'zhwee-yeh', test: 'test', tests: 'test', vancouver: 'von-koo-vair', sherbrooke: 'shair-brook', butwal: 'boot-wal',
  œufs: 'uh', bœufs: 'buh', œil: 'uhy', accueil: 'a-kuhy', recueil: 'ruh-kuhy', fauteuils: 'fo-tuhy', écureuils: 'ay-kü-ruhy', quille: 'keey', béquille: 'bay-keey', cuillère: 'kwee-yair', oignon: 'o-nyohn', oignons: 'o-nyohn',
  exact: 'eg-zakt', exacte: 'eg-zakt', exercice: 'eg-zair-sees', exercices: 'eg-zair-sees', excellent: 'ek-seh-lon', excellente: 'ek-seh-lont', lynx: 'lanks', paiement: 'peh-mon', paiements: 'peh-mon',
  // last letters that break the usual rule, or hidden silent letters
  porc: 'por', estomac: 'es-to-ma', tabac: 'ta-ba', gentil: 'zhon-tee', gentils: 'zhon-tee', outil: 'oo-tee', outils: 'oo-tee', automne: 'o-tonn', montréal: 'mohn-ray-al', boulangerie: 'boo-lonzh-ree',
  gaz: 'gaz', sud: 'süd', ouest: 'west', club: 'kluhb', plomb: 'plohn', banc: 'bon', bancs: 'bon', franc: 'fron', paon: 'pon', faon: 'fon', agenda: 'a-zhan-da', pays: 'pay-ee', paysage: 'pay-ee-zazh', paysages: 'pay-ee-zazh', jean: 'zhon', jeanne: 'zhann', hamster: 'amm-stair', hamsters: 'amm-stair', ram: 'ramm', hockey: 'o-kay', internet: 'an-tair-net', tennis: 'tay-nees', autobus: 'o-to-büs', épicerie: 'ay-pees-ree',
  football: 'foot-bol', pizza: 'peed-za', sandwich: 'sond-weetsh', sandwichs: 'sond-weetsh', loyers: 'lwa-yay', conseils: 'kohn-sehy', os: 'oss', cv: 'say-vay', roy: 'rwa', tremblay: 'tron-bleh', himalaya: 'ee-ma-la-ya',
  // Nepali names keep their own sound
  asha: 'a-sha', bikash: 'bee-kash', gita: 'gee-ta', hari: 'ha-ree', kiran: 'kee-rann', rai: 'ra-ee', thapa: 'ta-pa',
}

const VOWEL_LETTERS = 'aeiouyàâäéèêëîïôöûüùœ'
const isV = (ch: string | undefined) => !!ch && VOWEL_LETTERS.includes(ch)
const isC = (ch: string | undefined) => !!ch && /[a-zç]/.test(ch) && !isV(ch)

function frWord(w: string): Tok[] {
  if (WORDS[w]) return sayTokens(WORDS[w])
  const out: Tok[] = []
  const C = (c: string) => out.push({ t: 'C', c })
  const V = (v: Vowel, nasal = false, wide = false) => out.push({ t: 'V', v, nasal, wide })
  const n = w.length
  // nasal if the n / m is followed by a consonant (not n / m) or ends the word
  const nasalAt = (j: number) => (w[j] === 'n' || w[j] === 'm') && (j + 1 >= n || (isC(w[j + 1]) && w[j + 1] !== 'n' && w[j + 1] !== 'm' && w[j + 1] !== 'h'))
  const silentEnd = (j: number) => j === n - 1 || (j === n - 2 && (w[n - 1] === 's' || w[n - 1] === 't'))
  let i = 0
  while (i < n) {
    const r = w.slice(i)
    const at = (p: string) => r.startsWith(p)
    // vowels
    // "-il / -ill" after a vowel sounds like y: travail, soleil, écureuil, grenouille
    if (at('aill') || (at('ail') && i === n - 3)) { V('a'); C('y'); i += at('aill') ? 4 : 3; continue }
    if (at('eill') || (at('eil') && i === n - 3)) { V('e'); C('y'); i += at('eill') ? 4 : 3; continue }
    if (at('euill') || (at('euil') && i === n - 4)) { V('uh'); C('y'); i += at('euill') ? 5 : 4; continue }
    if (at('ouill') || (at('ouil') && i === n - 4)) { V('u'); C('y'); i += at('ouill') ? 5 : 4; continue }
    if (at('eau')) { V('o'); i += 3; continue }
    if (at('au')) { V('o'); i += 2; continue }
    if (at('oin') && nasalAt(i + 2)) { C('w'); V('e', true); i += 3; continue }
    // y between vowels works like two i: loyer = loi-ier, essayer = essai-ier, essuyer = essui-ier
    if (at('oy') && isV(w[i + 2])) { C('w'); V('a'); C('y'); i += 2; continue }
    if (at('uy') && isV(w[i + 2]) && i > 0 && isC(w[i - 1])) { C('w'); V('i'); C('y'); i += 2; continue }
    if (at('ay') && isV(w[i + 2]) && !/^may[ao]/.test(w)) { V('e', false, true); C('y'); i += 2; continue }
    if (at('oi') || at('oî')) { C('w'); V('a'); i += 2; continue }
    if (at('ou') || at('où') || at('oû')) { V('u'); i += 2; continue }
    if (at('ui') && i > 0 && isC(w[i - 1])) { C('w'); V('i'); i += 2; continue }
    if ((at('ain') || at('aim') || at('ein')) && nasalAt(i + 2)) { V('e', true); i += 3; continue }
    if (at('ai') || at('aî') || at('ei')) { V('e', false, true); i += 2; continue }
    // bien, vient, bientôt: in. client, science: the en of client says an
    if (at('ien') && nasalAt(i + 2) && !(/^ien(ce|ts?$)/.test(r) && !/^(re|de|main|con|sou)?[vt]ient$/.test(w))) { C('y'); V('e', true); i += 3; continue }
    // européen, moyen, examen
    if (/^ens?$/.test(r) && /[éym]/.test(w[i - 1] ?? '')) { V('e', true); i = n; continue }
    // emmener, ennui: the first n or m still makes the nose sound
    if (i === 0 && (/^emm(?!es?$)/.test(w) || at('ennu'))) { V('a', true); i += 2; continue }
    if (w === 'jeun' && at('eun')) { V('uh', true); i = n; continue }
    if (at('eu') || at('œu')) { V('uh'); i += 2; continue }
    if (at('œ')) { V('uh'); i += 1; continue }
    if ((at('an') || at('am') || at('en') || at('em')) && nasalAt(i + 1)) { V('a', true); i += 2; continue }
    if ((at('on') || at('om')) && nasalAt(i + 1)) { V('o', true); i += 2; continue }
    // album, maximum: a full « om ». parfum keeps the nose sound
    if (/^ums?$/.test(r) && !w.startsWith('parfum')) { V('o'); C('m'); i = n; continue }
    if ((at('un') || at('um')) && nasalAt(i + 1)) { V('uh', true); i += 2; continue }
    if ((at('in') || at('im') || at('yn') || at('ym')) && nasalAt(i + 1)) { V('e', true); i += 2; continue }
    if (at('é')) { V('e'); i++; continue }
    if (at('è') || at('ê') || at('ë')) { V('e', false, true); i++; continue }
    if (at('er') && i === n - 2) { V('e'); i += 2; continue }
    // papiers, premiers, étrangers: like the singular. fiers and tiers say the r
    if (at('ers') && i === n - 3 && /[ig]/.test(w[i - 1] ?? '') && !/^(f|t)iers$/.test(w)) { V('e'); i = n; continue }
    if ((at('ez') || at('et')) && i === n - 2) { V('e', false, at('et')); i += 2; continue }
    if (w[i] === 'e') {
      if (i === n - 1 || (i === n - 2 && w[n - 1] === 's' && n > 3)) { i++; continue } // silent final e / plural -es
      const n1 = w[i + 1], n2 = w[i + 2]
      if (n1 === 'x' || (n1 === 'c' && n2 === 'h' && isC(w[i + 3])) || (isC(n1) && isC(n2) && !(n1 + n2).match(/^(ch|ph|th|gn|qu|bl|br|cl|cr|dr|fl|fr|gl|gr|pl|pr|tr|vr)$/)) || (isC(n1) && n2 === undefined)) V('e')
      else V('uh')
      i++
      continue
    }
    if ('aàâä'.includes(w[i])) { V('a'); i++; continue }
    // i before another vowel glides to y: pied, vieux, oublier, premier
    // after two consonants it keeps its own sound too: oublier = oo-blee-yay, propriétaire, crier
    if (w[i] === 'i' && isV(w[i + 1]) && /[bcdfgptv][lr]$/.test(w.slice(0, i)) && (!/^i(e?s?|ent)$/.test(r) || w === 'client')) { V('i'); C('y'); i++; continue }
    if (w[i] === 'i' && i > 0 && isV(w[i + 1]) && !at('ill') && !(w[i + 1] === 'e' && (i + 2 === n || (w[i + 2] === 's' && i + 3 === n)))) { C('y'); i++; continue }
    if ('iîï'.includes(w[i])) {
      if (at('ill') && i > 0 && isC(w[i - 1]) && !w.startsWith('vill') && !w.startsWith('mill')) { V('i'); C('y'); i += 3; continue }
      V('i'); i++; continue
    }
    if ('oôö'.includes(w[i])) { V('o'); i++; continue }
    if ('uûüù'.includes(w[i])) { V('ü'); i++; continue }
    if (w[i] === 'y') { if (isV(w[i + 1])) C('y'); else V('i'); i++; continue }
    // consonants
    if (at('sc') && 'eiéèê'.includes(w[i + 2] ?? '-')) { C('s'); i += 2; continue }
    if (at('ck')) { C('k'); i += 2; continue }
    // technique, orchestre, psychologue: ch says k
    if (at('ch') && (/[nrl]/.test(w[i + 2] ?? '') || /^(orch|chor|chœ|psych|archéo|échos?$)/.test(w))) { C('k'); i += 2; continue }
    if (at('ch')) { C('sh'); i += 2; continue }
    if (at('ph')) { C('f'); i += 2; continue }
    if (at('th')) { C('t'); i += 2; continue }
    // station, attention: t says s (but question keeps its t)
    if ((at('tion') && w[i - 1] !== 's') || /^(im)?patien[ct]/.test(w.slice(0, i) + r) && at('tien')) { C('s'); i++; continue }
    if (at('gn')) { C('n'); C('y'); i += 2; continue }
    if (at('qu')) { C('k'); i += 2; continue }
    if (at('gu') && isV(w[i + 2])) { C('g'); i += 2; continue }
    const ch = w[i]
    const next = w[i + 1]
    if (ch === 'h') { i++; continue }
    if (ch === 'ç') { C('s'); i++; continue }
    if (ch === 'c') { if (next && 'eiyéèê'.includes(next)) C('s'); else if (!(i === n - 1 && n > 4 && w.endsWith('nc'))) C('k'); i += next === 'c' ? 2 : 1; continue }
    // mangeons, Georges: the e only keeps the g soft
    if (ch === 'g' && next === 'e' && /[aoâô]/.test(w[i + 2] ?? '')) { C('zh'); i += 2; continue }
    if (ch === 'g') { if (next && 'eiyéèêî'.includes(next)) C('zh'); else if (!silentEnd(i)) C('g'); i += next === 'g' ? 2 : 1; continue }
    if (ch === 'j') { C('zh'); i++; continue }
    if (ch === 'x') { if (i !== n - 1) { C('k'); C('s') } i++; continue }
    if (ch === 's') {
      if (next === 's') { C('s'); i += 2; continue }
      if (i === n - 1) { i++; continue }
      C(isV(w[i - 1]) && isV(next) ? 'z' : 's'); i++; continue
    }
    if ('dptz'.includes(ch) && silentEnd(i) && !(ch === 't' && next === 'e')) { i++; continue }
    if (CONS[ch]) { C(ch); i += next === ch ? 2 : 1; continue }
    i++
  }
  return out
}

const sayTokens = (say: string): Tok[] => sayParse(say)

const ELIDED: Record<string, string[]> = { l: ['l'], d: ['d'], j: ['zh'], m: ['m'], t: ['t'], s: ['s'], n: ['n'], c: ['s'], z: ['z'], qu: ['k'], lorsqu: ['l', 'o', 'r', 's', 'k'], jusqu: ['zh', 'ü', 's', 'k'] }

// Liaison: a silent last letter joins the next word when it starts with a vowel sound (les‿amis = ले जामी).
// Only after words where French always links (articles, pronouns, numbers, a few short words), so nouns never get false links.
const LINK_AFTER = new Set('les des ces mes tes ses nos vos leurs aux un aucun mon ton son nous vous ils elles on en dans chez sans sous très plus tout quand est deux trois six dix huit vingt cent petit grand gros bon premier dernier neuf'.split(' '))
const NO_LINK_BEFORE = /^(huit|onze|onzième|héros|haricots?|hibou|hache|hauts?|hollande|hockey|hamsters?|handicap|huitième|oui|yaourts?|yoga)$/
const LINK_SOUND: Record<string, string> = { s: 'z', x: 'z', z: 'z', t: 't', d: 't', n: 'n', f: 'v', r: 'r' }
const startsWithVowelSound = (w: string) => /^[aeiouyhàâéèêëîïôûùüœ]/.test(w) && !NO_LINK_BEFORE.test(w)

// These always say their last consonant. Before a vowel it moves to the next word (avec‿elle = आभे केल)
const SLIDE = /^(avec|cinq|sept|pour|leur)$/

function linkConsonant(word: string, next: string): string | null {
  if (word === 'comment') return next === 'allez' ? 't' : null
  if (!LINK_AFTER.has(word) || !startsWithVowelSound(next)) return null
  if (word === 'cent' && /^une?$/.test(next)) return null
  if (next === 'et') return word === 'vingt' ? 't' : null
  // « deux L », « deux N »: letter names are kept apart
  if (word === 'deux' && /^(effe|elle|emme|enne|erre|esse|ixe)$/.test(next)) return null
  if (word === 'neuf') return /^(ans|heures?)$/.test(next) ? 'v' : null
  return LINK_SOUND[word.slice(-1)] ?? null
}

/** A letter or digit standing alone is read by its name: « un G » → « un gé », « 4 » → « quatre » */
const ALONE: Record<string, string> = {
  A: 'a', B: 'bé', C: 'cé', D: 'dé', E: 'eu', F: 'effe', G: 'gé', H: 'ache', I: 'i', J: 'ji', K: 'ka', L: 'elle', M: 'emme', N: 'enne', O: 'o', P: 'pé', Q: 'ku', R: 'erre',
  S: 'esse', T: 'té', U: 'u', V: 'vé', W: 'double vé', X: 'ixe', Y: 'i grec', Z: 'zède',
  0: 'zéro', 1: 'un', 2: 'deux', 3: 'trois', 4: 'quatre', 5: 'cinq', 6: 'six', 7: 'sept', 8: 'huit', 9: 'neuf',
}
/** 911 is said « neuf un un » in Canada. A number that starts with 0 is read digit by digit. */
const readNumbers = (fr: string) =>
  fr.replace(/(?<!\d)(\d{1,2}) ?h(?: ?(\d{2}))?(?![\p{L}\d])/gu, (_x, h: string, m?: string) => `${+h === 1 ? 'une heure' : `${h} heures`}${m && m !== '00' ? ` ${m}` : ''}`).replace(/(\d{1,3}) (?=000(?!\d))/g, '$1').replace(/(?<![\d ]|\d )(\d) (?=\d{3}(?![\d-]| \d))/g, '$1').replace(/(?<![\p{L}\d'’])\d{2,9}(?![\p{L}\d])/gu, (d) => (d === '911' || d[0] === '0' ? [...d].map((x) => ALONE[x]).join(' ') : toFrench(+d)))
const nameAlone = (raw: string) =>
  // « e accent aigu », « c cédille »: the small letter is read by its name too
  readNumbers(raw).replace(/(?<![\p{L}\d'’])([aeiouc])(?= (accent|tréma|cédille))/gu, (c) => c.toUpperCase()).replace(/(?<![\p{L}\d'’])([A-Z]|\d)(?![\p{L}\d'’])/gu, (c, _g, at: number, all: string) => {
    const after = all.slice(at + 1)
    // « Y a-t-il », « A bientôt » and « M. Roy » are words, not letters
    if (/[AYO]/.test(c) && at === 0 && /^ \p{Ll}/u.test(after) && !/^ (accent|tréma)/.test(after)) return c
    if (c === 'M' && /^\. \p{Lu}/u.test(after)) return 'monsieur'
    return ALONE[c]
  })

// The verb ending -ent is silent: ils parlent = il parle. It is a verb after ils / elles, when it ends in -aient, or when the form is in this list.
const ENT_VERBS = new Set('sentent choisissent soutiennent réclament estiment proposent grimpent éloignent marchent craignent perdent concentrent parlent mangent regardent chantent dansent finissent partent habitent coûtent travaillent aiment viennent prennent veulent peuvent doivent savent arrivent jouent étudient écoutent boivent lisent écrivent disent commencent ferment ouvrent adorent augmentent cherchent demandent achètent préfèrent appellent attendent vendent répondent comprennent apprennent mettent sortent dorment servent courent connaissent reçoivent envoient paient permettent deviennent tiennent restent passent portent trouvent pensent rentrent tombent montent entrent gagnent coupent donnent utilisent oublient expliquent racontent traversent poussent tirent sonnent'.split(' '))
const muteEnt = (text: string) => text
  .replace(/(?<!\p{L})((?:ils|elles) (?:(?:ne|se|me|te|y|en|les|nous|vous|leur) |[nsmtl]')*\p{L}{2,})ent(?!\p{L})/gu, '$1e')
  .replace(/(?<!\p{L})\p{L}+ent(?!\p{L})/gu, (w) => (ENT_VERBS.has(w) || w.endsWith('aient') ? w.slice(0, -2) : w))

function frTokens(fr: string): Tok[] {
  const text = muteEnt(nameAlone(fr).toLowerCase().replace(/’/g, "'")).replace(/aujourd'hui/g, 'aujourdhui').replace(/est-ce/g, 'esse')
    // dit-on = dee ton, a-t-il = a teel, allez-y = a-lay zee: the last letter moves over
    .replace(/(?:-t-|(?<=[td])-)(?=(ils?|elles?|on)(?!\p{L}))/gu, " t'").replace(/(?<=[sz])-(?=(y|en)(?!\p{L}))/gu, " z'")
    .replace(/dix-(?=huit|neuf)/g, 'dize ').replace(/états-unis/g, 'états zunis').replace(/peut-être/g, 'peutêtre').replace(/week-end/g, 'weekend').replace(/compt/g, 'cont').replace(/cc(?=[eéèêi])/g, 'ks').replace(/maïs(?![a-zà-ÿ])/g, 'maïsse')
    // Avez-vous une… : no link after a pronoun that follows its verb (marked with _)
    .replace(/-(vous|nous|ils|elles|on)(?= )/g, ' $1_').replace(/quelqu'un(?= )/g, "quelqu'un_").replace(/-/g, ' ')
  const parts = text.split(/(\s+|[,.!?;:…«»"()/])/).filter((x) => x !== '')
  const toks: Tok[] = []
  let pending: string | null = null
  parts.forEach((part, idx) => {
    if (/^\s+$/.test(part)) return void toks.push({ t: 'S', s: ' ' })
    if (/^[,.!?;:…«»"()/]$/.test(part)) {
      pending = null
      return void toks.push({ t: 'S', s: /[,.!?;:]/.test(part) ? part : '' })
    }
    // l'hiver, j'ai, s'il, qu'est… → the elided word joins the next one
    const pieces = part.split("'")
    const tail = pieces.pop() ?? ''
    const last = tail.replace('_', '')
    if (pending) {
      toks.push({ t: 'C', c: pending })
      pending = null
    }
    for (const p of pieces) {
      const e = ELIDED[p]
      if (e) for (const c of e) toks.push(c.length === 1 && 'aeiouü'.includes(c) ? { t: 'V', v: c === 'ü' ? 'ü' : (c as Vowel) } : { t: 'C', c })
      else toks.push(...frWord(p))
    }
    const wt = frWord(last)
    // Link to the next word? (only across a single space)
    const next = /^\s+$/.test(parts[idx + 1] ?? '') ? parts[idx + 2] : undefined
    const nextWord = next?.split("'")[0]
    const link = nextWord && last === tail ? linkConsonant(last, nextWord) : null
    if (link) {
      // six, dix, huit, neuf say their last letter alone; before a vowel it moves to the next word (six‿ans = सी जोँ, neuf‿ans = नु भोँ)
      if (/^(six|dix|huit|neuf)$/.test(last) && wt[wt.length - 1]?.t === 'C') wt.pop()
      // bon loses its nose sound when the n moves over (bon‿hôtel = बो नोतेल)
      const end = wt[wt.length - 1]
      if (last === 'bon' && end?.t === 'V') wt[wt.length - 1] = { ...end, nasal: false }
      pending = link
    }
    // … and before a consonant they drop it: six dollars = see dollar (but dix-sept, six plus deux)
    else if (nextWord && /^(six|dix|huit)$/.test(last) && /^[a-zç]/.test(nextWord) && !startsWithVowelSound(nextWord) && !/^(sept|plus|moins|pour|de|du|et|ou|onze|oui|huit)$/.test(nextWord) && wt.at(-1)?.t === 'C') wt.pop()
    else if (nextWord && SLIDE.test(last) && startsWithVowelSound(nextWord) && wt.at(-1)?.t === 'C') pending = (wt.pop() as { c: string }).c
    toks.push(...wt)
  })
  return toks
}

export const frToDev = (fr: string) => render(frTokens(fr))
/** The same sound in English letters: Bonjour → bon-zhoor, les amis → lay za-mee */
export const frToSay = (fr: string) => renderSay(frTokens(fr))

/** Best Nepali-letter pronunciation for a word entry. */
export function devFor(e: { dev?: string; say?: string; fr: string }): string {
  if (e.dev) return e.dev
  if (e.say) return render(sayWithFrench(e.say, e.fr))
  return frToDev(e.fr)
}

/** Best English-letter pronunciation for a word entry. */
export const sayFor = (e: { say?: string; fr: string }) => (e.say ? sayText(e.say, e.fr) : frToSay(e.fr))
