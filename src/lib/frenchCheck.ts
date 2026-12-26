// Teacher-style checker for learner French (A1 → B1), used by the ✍️ Writing pad.
// It finds the mistakes Nepali / English speakers make most, explains each one in English and Nepali,
// and offers a one-tap fix. It is rule-based (works offline, instantly); for a full grammar check the pad
// can also ask LanguageTool online, only when the learner presses that button.
import { lessons } from '../data/lessons'
import { allListWords } from '../data/vocab'
import { usedConnectors, countWords } from './writingCheck'

export type IssueKind = 'grammar' | 'spelling' | 'style' | 'typo'
export interface Issue {
  id: string
  kind: IssueKind
  start: number
  end: number
  /** The text that was found (the fix only applies if it is still there) */
  find: string
  /** Replacement for text[start, end) */
  fix?: string
  /** For rules that fix many places at once */
  applyAll?: (text: string) => string
  en: string
  np: string
}

const L = '\\p{L}'
const VOWEL_START = /^[aeiouàâäéèêëîïôöûùüœh]/i
/** h aspiré: no elision, no liaison (le héros, la hache) */
const H_ASPIRE = /^(haricot|héros|hibou|hache|haut|hasard|honte|hollande|hockey|huit|huitième|hamburger|hall|hamster|hanche|handicap|harpe|hausse|hérisson|homard|hongrie|hurler|onze|onzième|oui|yaourt|yoga)/i

const apostrophe = (text: string) => (text.includes('’') ? '’' : "'")
const keepCase = (orig: string, rep: string) => (orig[0] === orig[0].toUpperCase() && orig[0] !== orig[0].toLowerCase() ? rep[0].toUpperCase() + rep.slice(1) : rep)

// ---------- gender dictionary built from the course (le chat, la maison…) ----------
let genderCache: Map<string, 'm' | 'f'> | null = null
function genders() {
  if (genderCache) return genderCache
  const m = new Map<string, 'm' | 'f'>()
  const add = (fr: string, g?: 'm' | 'f') => {
    const x = /^(le|la|un|une)\s+(\p{L}+)$/iu.exec(fr.trim())
    if (!x) return
    const art = x[1].toLowerCase()
    const gender = g ?? (art === 'le' || art === 'un' ? 'm' : 'f')
    m.set(x[2].toLowerCase(), gender)
  }
  for (const l of lessons) for (const s of l.sections) if (s.kind === 'table' || s.kind === 'cards') for (const e of s.items) add(e.fr, e.g)
  for (const w of allListWords) add(w.fr, w.g)
  // Everyday nouns learners use in their first texts
  const extra: [string, 'm' | 'f'][] = [
    ['maison', 'f'], ['famille', 'f'], ['ville', 'f'], ['voiture', 'f'], ['école', 'f'], ['femme', 'f'], ['fille', 'f'], ['mère', 'f'], ['sœur', 'f'], ['semaine', 'f'], ['journée', 'f'], ['langue', 'f'], ['table', 'f'], ['chambre', 'f'], ['cuisine', 'f'], ['rue', 'f'], ['banque', 'f'], ['pharmacie', 'f'], ['gare', 'f'], ['plage', 'f'], ['musique', 'f'], ['viande', 'f'], ['pomme', 'f'], ['eau', 'f'], ['amie', 'f'], ['personne', 'f'], ['question', 'f'], ['réponse', 'f'], ['année', 'f'], ['heure', 'f'], ['fois', 'f'], ['vie', 'f'], ['santé', 'f'], ['nourriture', 'f'], ['entreprise', 'f'], ['boulangerie', 'f'],
    ['travail', 'm'], ['père', 'm'], ['frère', 'm'], ['garçon', 'm'], ['homme', 'm'], ['ami', 'm'], ['pays', 'm'], ['livre', 'm'], ['café', 'm'], ['thé', 'm'], ['pain', 'm'], ['riz', 'm'], ['appartement', 'm'], ['bureau', 'm'], ['jour', 'm'], ['mois', 'm'], ['an', 'm'], ['week-end', 'm'], ['restaurant', 'm'], ['magasin', 'm'], ['parc', 'm'], ['bus', 'm'], ['métro', 'm'], ['train', 'm'], ['hôpital', 'm'], ['médecin', 'm'], ['problème', 'm'], ['temps', 'm'], ['matin', 'm'], ['soir', 'm'], ['quartier', 'm'], ['enfant', 'm'], ['chat', 'm'], ['chien', 'm'], ['téléphone', 'm'], ['ordinateur', 'm'], ['cours', 'm'], ['français', 'm'], ['anglais', 'm'], ['népali', 'm'], ['Canada', 'm'], ['Népal', 'm'],
  ]
  for (const [w, g] of extra) if (!m.has(w.toLowerCase())) m.set(w.toLowerCase(), g)
  genderCache = m
  return m
}

const OPPOSITE: Record<string, string> = { le: 'la', la: 'le', un: 'une', une: 'un', ce: 'cette', cette: 'ce', mon: 'ma', ma: 'mon', ton: 'ta', ta: 'ton', son: 'sa', sa: 'son' }
const MASC = new Set(['le', 'un', 'ce', 'mon', 'ton', 'son'])

// ---------- verb tables ----------
type P = 'je' | 'tu' | 'il' | 'nous' | 'vous' | 'ils'
const PERSON: Record<string, P> = { je: 'je', "j'": 'je', 'j’': 'je', tu: 'tu', il: 'il', elle: 'il', on: 'il', nous: 'nous', vous: 'vous', ils: 'ils', elles: 'ils' }
const IRREG: Record<string, Record<P, string>> = {
  être: { je: 'suis', tu: 'es', il: 'est', nous: 'sommes', vous: 'êtes', ils: 'sont' },
  avoir: { je: 'ai', tu: 'as', il: 'a', nous: 'avons', vous: 'avez', ils: 'ont' },
  aller: { je: 'vais', tu: 'vas', il: 'va', nous: 'allons', vous: 'allez', ils: 'vont' },
  faire: { je: 'fais', tu: 'fais', il: 'fait', nous: 'faisons', vous: 'faites', ils: 'font' },
}
const VERB_NP: Record<string, string> = { être: 'हुनु', avoir: 'छ (avoir)', aller: 'जानु', faire: 'गर्नु' }
const ER_ROOTS = ['parl', 'habit', 'travaill', 'aim', 'regard', 'écout', 'cherch', 'étudi', 'jou', 'donn', 'arriv', 'rest', 'pens', 'demand', 'chant', 'dans', 'cuisin', 'march', 'visit', 'téléphon', 'prépar', 'trouv', 'ador', 'détest', 'aid', 'mang', 'commenc', 'nag', 'rencontr', 'utilis', 'regrett', 'déménag', 'cherch', 'apport', 'gagn', 'oubli', 'pass', 'port', 'rentr', 'entr', 'tomb', 'lav', 'fum', 'invit']
function erForm(root: string, p: P) {
  if (p === 'nous') return root.endsWith('g') ? `${root}eons` : root.endsWith('c') ? `${root.slice(0, -1)}çons` : `${root}ons`
  return root + { je: 'e', tu: 'es', il: 'e', vous: 'ez', ils: 'ent' }[p]
}

/** Is position i at the start of a clause (text start, or after . ! ? ; : , or a line break)? */
const clauseStart = (text: string, i: number) => /(^|[.!?;:,\n]\s*|\b(et|mais|donc|alors|que|qu’|qu'|quand|parce que|si)\s+)$/i.test(text.slice(Math.max(0, i - 12), i))

const ACCENTS: Record<string, string> = {
  francais: 'français', francaise: 'française', tres: 'très', ecole: 'école', etudiant: 'étudiant', etudiante: 'étudiante', deja: 'déjà', ete: 'été',
  pere: 'père', mere: 'mère', frere: 'frère', soeur: 'sœur', ca: 'ça', voila: 'voilà', apres: 'après', deuxieme: 'deuxième', troisieme: 'troisième',
  premiere: 'première', telephone: 'téléphone', cafe: 'café', numero: 'numéro', metro: 'métro', hopital: 'hôpital', foret: 'forêt', fenetre: 'fenêtre',
  tete: 'tête', fete: 'fête', hotel: 'hôtel', eleve: 'élève', quebec: 'Québec', montreal: 'Montréal', nepal: 'Népal', nepali: 'népali', nepalais: 'népalais',
  interessant: 'intéressant', interessante: 'intéressante', preferer: 'préférer', prefere: 'préfère', bientot: 'bientôt', noel: 'Noël', etre: 'être',
  meme: 'même', annee: 'année', journee: 'journée', idee: 'idée', resume: 'résumé', reponse: 'réponse', probleme: 'problème', systeme: 'système',
  cinema: 'cinéma', theatre: 'théâtre', medecin: 'médecin', education: 'éducation', experience: 'expérience', different: 'différent', difficile: 'difficile',
  etats: 'États', egalement: 'également', evidemment: 'évidemment', maniere: 'manière', derniere: 'dernière', espere: 'espère', esperer: 'espérer',
  celebre: 'célèbre', securite: 'sécurité', societe: 'société', universite: 'université', specialite: 'spécialité', qualite: 'qualité', sante: 'santé',
  arrete: 'arrête', fevrier: 'février', aout: 'août', decembre: 'décembre', debut: 'début', eglise: 'église', etranger: 'étranger', etrangere: 'étrangère',
}

const BE = new Set(['suis', 'es', 'est', 'sommes', 'êtes', 'sont'])

/** Run every rule. Issues are sorted by position and never overlap. */
export function checkFrench(text: string): Issue[] {
  const out: Issue[] = []
  const ap = apostrophe(text)
  const push = (x: Omit<Issue, 'id'>) => out.push({ ...x, id: `${x.kind}-${x.start}-${x.find}` })
  const each = (re: RegExp, f: (m: RegExpExecArray) => void) => {
    re.lastIndex = 0
    let m: RegExpExecArray | null
    while ((m = re.exec(text))) {
      f(m)
      if (m[0] === '') re.lastIndex++
    }
  }

  // 1. Être for age: je suis 25 ans → j'ai 25 ans
  const AGE: Record<string, string> = { 'je suis': `j${ap}ai`, 'tu es': 'tu as', 'il est': 'il a', 'elle est': 'elle a', 'on est': 'on a', 'nous sommes': 'nous avons', 'vous êtes': 'vous avez', 'ils sont': 'ils ont', 'elles sont': 'elles ont' }
  each(new RegExp(`(?<!${L})(je suis|tu es|il est|elle est|on est|nous sommes|vous êtes|ils sont|elles sont)(?=\\s+\\d+\\s+ans)`, 'giu'), (m) =>
    push({ kind: 'grammar', start: m.index, end: m.index + m[0].length, find: m[0], fix: keepCase(m[0], AGE[m[0].toLowerCase()]), en: 'Age uses avoir in French: « J’ai 25 ans » (I HAVE 25 years). Never « je suis 25 ans ».', np: 'उमेरमा avoir: « J’ai 25 ans » (मसँग २५ वर्ष)। « je suis 25 ans » होइन।' }),
  )

  // 2. Wrong form of être / avoir / aller / faire after a subject pronoun
  const allForms = [...new Set(Object.values(IRREG).flatMap((v) => Object.values(v)))].sort((a, b) => b.length - a.length).join('|')
  each(new RegExp(`(?<!${L})(je|j['’]|tu|il|elle|on|nous|vous|ils|elles)\\s*(${allForms})(?!${L})`, 'giu'), (m) => {
    const subj = m[1].toLowerCase()
    const p = PERSON[subj]
    const form = m[2].toLowerCase()
    if (!p) return
    if ((subj === 'nous' || subj === 'vous') && !clauseStart(text, m.index)) return // « il nous a dit »: object pronoun
    if (subj.startsWith('j') && subj !== 'je' && form !== 'ai') { /* j'ai only */ }
    const verbs = Object.entries(IRREG).filter(([, t]) => Object.values(t).includes(form))
    if (!verbs.length || verbs.some(([, t]) => t[p] === form)) return
    if (form === 'a' && subj === 'je') { /* « je a » → j'ai */ }
    const [verb, table] = verbs[0]
    const right = table[p]
    const fix = p === 'je' && VOWEL_START.test(right) ? `j${ap}${right}` : `${m[1].startsWith('j') ? 'je' : m[1]} ${right}`
    push({ kind: 'grammar', start: m.index, end: m.index + m[0].length, find: m[0], fix: keepCase(m[0], fix), en: `${verb}: with « ${subj} » the form is « ${right} ».`, np: `${verb} (${VERB_NP[verb]}): « ${subj} » सँग « ${right} » हुन्छ।` })
  })

  // 3. Regular -er verbs: wrong ending for the subject (tu parle → tu parles)
  const roots = [...new Set(ER_ROOTS)].sort((a, b) => b.length - a.length).join('|')
  each(new RegExp(`(?<!${L})(je|j['’]|tu|il|elle|on|nous|vous|ils|elles)\\s*((${roots})(e|es|ons|eons|çons|ez|ent))(?!${L})`, 'giu'), (m) => {
    const subj = m[1].toLowerCase()
    const p = PERSON[subj]
    if (!p) return
    if ((subj === 'nous' || subj === 'vous') && !clauseStart(text, m.index)) return
    const root = m[3].toLowerCase()
    const right = erForm(root, p)
    if (m[2].toLowerCase() === right) return
    const fix = p === 'je' ? (VOWEL_START.test(right) ? `j${ap}${right}` : `je ${right}`) : `${m[1]} ${right}`
    push({ kind: 'grammar', start: m.index, end: m.index + m[0].length, find: m[0], fix: keepCase(m[0], fix), en: `-er verb ending: ${subj} → ${right}. (je/il -e · tu -es · nous -ons · vous -ez · ils -ent)`, np: `-er क्रियाको अन्त्य: ${subj} → ${right}। (je/il -e · tu -es · nous -ons · vous -ez · ils -ent)` })
  })

  // 4. Missing elision: je aime → j'aime, le école → l'école, si il → s'il
  each(new RegExp(`(?<![${'\\p{L}'}’'-])(je|me|te|se|le|la|ne|de|que|si)\\s+(${L}+)`, 'giu'), (m) => {
    const w = m[1].toLowerCase()
    const next = m[2]
    if (!VOWEL_START.test(next) || H_ASPIRE.test(next)) return
    if (w === 'si' && !/^ils?$/i.test(next)) return
    if (/^y/i.test(next) && next.toLowerCase() !== 'y') return
    if ((w === 'le' || w === 'la') && /^(un|une|uns|unes)$/i.test(next)) return // « la une », « l'un » edge cases
    const fix = keepCase(m[1], w[0] === 'q' ? `qu${ap}` : `${w[0]}${ap}`) + next
    push({ kind: 'grammar', start: m.index, end: m.index + m[0].length, find: m[0], fix, en: `Elision: before a vowel or silent h, « ${w} » becomes « ${w === 'que' ? 'qu’' : `${w[0]}’`} ».`, np: `élision: स्वर वा नबोलिने h अघि « ${w} » → « ${w === 'que' ? 'qu’' : `${w[0]}’`} »।` })
  })

  // 5. à le / de les → au / des (not before an infinitive: « de le faire »)
  each(new RegExp(`(?<!${L})(à|a|de)\\s+(le|les)\\s+(${L}+)`, 'giu'), (m) => {
    const [, prep, art, next] = m
    if (/(er|ir|re|oir)$/i.test(next) && !genders().has(next.toLowerCase())) return
    if (prep.toLowerCase() === 'a' && art.toLowerCase() === 'le') return // « il a le livre » is avoir
    if (prep.toLowerCase() === 'a') return
    const map: Record<string, string> = { 'à le': 'au', 'à les': 'aux', 'de le': 'du', 'de les': 'des' }
    const key = `${prep.toLowerCase()} ${art.toLowerCase()}`
    const end = m.index + prep.length + 1 + art.length
    push({ kind: 'grammar', start: m.index, end, find: text.slice(m.index, end), fix: keepCase(prep, map[key]), en: `Contraction: « ${key} » is always « ${map[key]} » (je vais au parc, le prix des billets).`, np: `संक्षिप्त रूप: « ${key} » सधैं « ${map[key]} » हुन्छ।` })
  })

  // 6. Noun gender with the article (le maison → la maison)
  const G = genders()
  each(new RegExp(`(?<!${L})(le|la|un|une|ce|cette|mon|ma|ton|ta|son|sa)\\s+(${L}+)`, 'giu'), (m) => {
    const art = m[1].toLowerCase()
    const noun = m[2].toLowerCase()
    const g = G.get(noun) ?? G.get(noun.replace(/oe/g, 'œ'))
    if (!g) return
    const masc = MASC.has(art)
    if ((g === 'm') === masc) {
      if (art === 'ma' || art === 'ta' || art === 'sa') return
      return
    }
    // mon / ton / son are correct before a feminine noun that starts with a vowel (mon amie)
    if (masc && ['mon', 'ton', 'son'].includes(art) && VOWEL_START.test(noun)) return
    let right = OPPOSITE[art]
    if (right === 'ce' && VOWEL_START.test(noun)) right = 'cet'
    if (['ma', 'ta', 'sa'].includes(right) && VOWEL_START.test(noun)) return
    if ((right === 'le' || right === 'la') && VOWEL_START.test(noun) && !H_ASPIRE.test(noun)) right = `l${ap}`
    const fix = keepCase(m[1], right) + (right.endsWith(ap) ? '' : ' ') + m[2]
    push({ kind: 'grammar', start: m.index, end: m.index + m[0].length, find: m[0], fix, en: `Gender: « ${noun} » is ${g === 'f' ? 'feminine' : 'masculine'} → « ${fix} ». Learn every noun with its article.`, np: `लिङ्ग: « ${noun} » ${g === 'f' ? 'स्त्रीलिङ्ग' : 'पुलिङ्ग'} हो → « ${fix} »। हरेक नाम आर्टिकलसहित सिक्नुहोस्।` })
  })

  // 7. Missing « ne » in writing: je sais pas → je ne sais pas, c'est pas → ce n'est pas
  each(new RegExp(`(?<!${L})(je|j['’]|tu|il|elle|on|nous|vous|ils|elles|c['’])\\s*(?!ne\\b|n['’])(${L}+)\\s+(pas|jamais|plus|rien)(?!${L})`, 'giu'), (m) => {
    const subj = m[1]
    const verb = m[2]
    if (/^(ne|n|pas|y|en|le|la|les|lui|leur|me|te|se|nous|vous)$/i.test(verb)) return
    if (m[3].toLowerCase() === 'plus' && /^(est|sont|a|ai)$/i.test(verb)) return // « il est plus grand »: comparison
    const s = /^j/i.test(subj) ? 'je' : /^c/i.test(subj) ? 'ce' : subj
    const neg = VOWEL_START.test(verb) ? `n${ap}${verb}` : `ne ${verb}`
    push({ kind: 'style', start: m.index, end: m.index + m[0].length, find: m[0], fix: keepCase(subj, `${s} ${neg} ${m[3]}`), en: 'Spoken French drops « ne », but in WRITING (and the exam) keep both parts: ne … pas.', np: 'बोलीमा « ne » छुट्छ, तर लेखाइमा (र परीक्षामा) दुवै राख्नुहोस्: ne … pas।' })
  })

  // 8. After a negative: pas un / une / des / du → pas de (except with être: ce n'est pas un problème)
  each(new RegExp(`(?<!${L})(?:ne|n['’])\\s*(${L}+)\\s+pas\\s+(une|un|des|du|de la|de l['’])(?!${L})(\\s*)(${L}*)`, 'giu'), (m) => {
    if (BE.has(m[1].toLowerCase())) return
    const art = m[2]
    const startArt = m.index + m[0].length - m[4].length - m[3].length - art.length
    const vowel = !!m[4] && VOWEL_START.test(m[4]) && !H_ASPIRE.test(m[4])
    // « pas une amie » → « pas d’amie » (the space goes too); « pas une voiture » → « pas de voiture »
    const end = vowel ? startArt + art.length + m[3].length : startArt + art.length
    push({ kind: 'grammar', start: startArt, end, find: text.slice(startArt, end), fix: vowel ? `d${ap}` : 'de', en: 'After a negative, un / une / des / du / de la become « de » (d’ before a vowel): je n’ai pas de voiture.', np: 'नकारात्मकपछि un / une / des / du → « de » (स्वरअघि d’): je n’ai pas de voiture।' })
  })

  // 8b. « a » (has) used for « à » (to / in): j'habite a Toronto → j'habite à Toronto
  each(new RegExp(`(?<!${L})(habite|habites|habitons|habitez|habitent|vais|vas|va|allons|allez|vont|travaille|travailles|travaillons|travaillez|travaillent|suis|arrive|reste|commence|aime|j['’]ai mal)\\s+(a)(?=\\s+(\\p{Lu}|la\\s|l['’]|\\d|pied|côté|maison|cause))`, 'gu'), (m) => {
    const i = m.index + m[0].length - 1
    push({ kind: 'spelling', start: i, end: i + 1, find: 'a', fix: 'à', en: '« a » (no accent) is the verb "has". "To / in / at" is « à »: j’habite à Toronto.', np: '« a » = छ (avoir)। "मा / तिर" = « à »: j’habite à Toronto।' })
  })

  // 9. Fixed mistakes
  const FIXED: [RegExp, string, string, string][] = [
    [/(?<!\p{L})très beaucoup(?!\p{L})/giu, 'beaucoup', 'Never « très beaucoup »: beaucoup alone means "very much".', '« très beaucoup » कहिल्यै होइन: beaucoup एक्लै = धेरै।'],
    [/(?<!\p{L})il y ont(?!\p{L})/giu, 'il y a', '« il y a » never changes, even for plural: il y a trois chambres.', '« il y a » बहुवचनमा पनि बदलिँदैन।'],
    [/(?<!\p{L})je suis excitée?(?!\p{L})/giu, 'j’ai hâte', '« Je suis excité » can sound sexual in French. Say « J’ai hâte » (I can’t wait) or « Je suis content ».', '« Je suis excité » ले अर्कै अर्थ दिन सक्छ। « J’ai hâte » वा « Je suis content » भन्नुहोस्।'],
    [/(?<!\p{L})je suis d'accord avec ça(?!\p{L})/giu, 'je suis d’accord', 'Natural: « Je suis d’accord. »', 'स्वाभाविक: « Je suis d’accord. »'],
    [/(?<!\p{L})ou est(?!\p{L})/giu, 'où est', 'Where = « où » with an accent; « ou » means "or".', 'कहाँ = « où » (एक्सेन्टसहित); « ou » = वा।'],
    [/(?<!\p{L})beaucoup des(?!\p{L})/giu, 'beaucoup de', 'Quantity words take « de »: beaucoup de gens, beaucoup d’amis.', 'मात्रा बताउने शब्दपछि « de »: beaucoup de gens।'],
    [/(?<!\p{L})plus bon(ne)?s?(?!\p{L})/giu, 'meilleur', '« plus bon » does not exist: say « meilleur(e) » (better).', '« plus bon » हुँदैन: « meilleur(e) » भन्नुहोस्।'],
  ]
  for (const [re, fix, en, np] of FIXED) each(re, (m) => push({ kind: 'grammar', start: m.index, end: m.index + m[0].length, find: m[0], fix: keepCase(m[0], fix.replace('’', ap)), en, np }))

  // 10. Missing accents on common words
  each(new RegExp(`(?<!${L})(${Object.keys(ACCENTS).join('|')})(?!${L})`, 'giu'), (m) => {
    const right = ACCENTS[m[1].toLowerCase()]
    if (m[1].toLowerCase() === 'ca' && !/^(ca)$/i.test(m[1])) return
    push({ kind: 'spelling', start: m.index, end: m.index + m[0].length, find: m[0], fix: keepCase(m[0], right), en: `Spelling: « ${right} » needs its accent. Missing accents count as mistakes in the exam.`, np: `हिज्जे: « ${right} » मा एक्सेन्ट चाहिन्छ। परीक्षामा एक्सेन्ट नहुनु गल्ती हो।` })
  })

  // 11. Same word twice (except reflexive « nous nous », « vous vous »)
  each(new RegExp(`(?<!${L})(${L}+)\\s+\\1(?!${L})`, 'giu'), (m) => {
    if (/^(nous|vous)$/i.test(m[1])) return
    push({ kind: 'typo', start: m.index, end: m.index + m[0].length, find: m[0], fix: m[1], en: `Word written twice: « ${m[1]} ».`, np: `शब्द दुई पटक: « ${m[1]} »।` })
  })

  // 12. Capital letter at the start of a sentence
  each(/(^|[.!?]\s+)(\p{Ll})/gu, (m) => {
    const i = m.index + m[1].length
    push({ kind: 'typo', start: i, end: i + 1, find: m[2], fix: m[2].toUpperCase(), en: 'Start each sentence with a capital letter.', np: 'हरेक वाक्य ठूलो अक्षरबाट सुरु गर्नुहोस्।' })
  })

  // 13. French punctuation: a space before ? ! : ; (one fix for the whole text)
  const tight = text.match(/[\p{L}\d»)][?!:;]/gu)
  if (tight && tight.length) {
    const first = text.search(/[\p{L}\d»)][?!:;]/u)
    push({
      kind: 'style', start: first + 1, end: first + 2, find: text[first + 1],
      applyAll: (t) => t.replace(/([\p{L}\d»)])([?!:;])/gu, '$1 $2').replace(/(https?) :/g, '$1:'),
      en: `French typography puts a space before ? ! : ; (Ça va ? Oui !). ${tight.length} place(s).`, np: `फ्रेन्च लेखाइमा ? ! : ; अघि खाली ठाउँ (Ça va ?)। ${tight.length} ठाउँ।`,
    })
  }

  // Sort and drop overlapping issues (keep the first / most important)
  const order: Record<IssueKind, number> = { grammar: 0, spelling: 1, typo: 2, style: 3 }
  out.sort((a, b) => a.start - b.start || order[a.kind] - order[b.kind])
  const kept: Issue[] = []
  for (const x of out) if (!kept.some((k) => x.start < k.end && k.start < x.end && !k.applyAll && !x.applyAll)) kept.push(x)
  return kept
}

/** Apply one fix; returns null if the text changed under it. */
export function applyIssue(text: string, x: Issue): string | null {
  if (x.applyAll) return x.applyAll(text)
  if (x.fix === undefined || text.slice(x.start, x.end) !== x.find) return null
  return text.slice(0, x.start) + x.fix + text.slice(x.end)
}

export interface TextStats {
  words: number
  sentences: number
  avg: number
  connectors: string[]
  tips: { en: string; np: string }[]
  level: 'A1' | 'A2' | 'B1' | 'B2'
}

const PAST = /(?<!\p{L})(?:ai|as|a|avons|avez|ont|suis|es|est|sommes|êtes|sont)\s+\p{L}+(?:é|ée|és|ées|i|is|it|u|ue|us)(?!\p{L})/giu
const FUTURE_COND = /\p{L}{3,}(?:rai|ras|ra|rons|rez|ront|rais|rait|rions|riez|raient)(?!\p{L})/giu
const SUBORD = /(?<!\p{L})(qui|que|qu’|qu'|où|dont|quand|lorsque|parce que|parce qu|si|bien que|même si|alors que)(?!\p{L})/giu

/** Sentence statistics, coaching tips, and a rough feel of the level (not an exam score). */
export function textStats(text: string): TextStats {
  const words = countWords(text)
  const sents = text.split(/(?<=[.!?])\s+|\n+/).map((s) => s.trim()).filter((s) => countWords(s) > 0)
  const avg = sents.length ? Math.round((words / sents.length) * 10) / 10 : 0
  const connectors = usedConnectors(text)
  const tips: { en: string; np: string }[] = []
  if (words >= 20 && connectors.length === 0) tips.push({ en: 'Join ideas with linking words: et, mais, parce que, donc, ensuite.', np: 'जोड्ने शब्दले विचार जोड्नुहोस्: et, mais, parce que, donc, ensuite।' })
  if (sents.filter((s) => /^(je|j['’])/i.test(s)).length >= 3) tips.push({ en: 'Many sentences start with « Je ». Vary: « Le week-end, … », « Ensuite, … », « À mon avis, … ».', np: 'धेरै वाक्य « Je » बाट सुरु। बदल्नुहोस्: « Le week-end, … », « Ensuite, … »।' })
  if (sents.some((s) => countWords(s) > 28)) tips.push({ en: 'One sentence is very long (28+ words). Cut it in two for clarity.', np: 'एउटा वाक्य धेरै लामो (२८+ शब्द)। स्पष्टताका लागि दुई बनाउनुहोस्।' })
  if (words >= 30 && avg < 6) tips.push({ en: 'Sentences are very short. Combine some with « et », « mais », « qui ».', np: 'वाक्य धेरै छोटा। केहीलाई « et », « mais », « qui » ले जोड्नुहोस्।' })
  if (words >= 40 && !(text.match(PAST) ?? []).length) tips.push({ en: 'Add one sentence in the past (j’ai visité, je suis allé) to show more range.', np: 'दायरा देखाउन एउटा भूतकालको वाक्य थप्नुहोस् (j’ai visité)।' })
  if (words >= 40 && !/(à mon avis|je pense que|je trouve que|selon moi)/i.test(text)) tips.push({ en: 'Give your opinion once: « À mon avis, … » / « Je pense que … ».', np: 'एक पटक विचार दिनुहोस्: « À mon avis, … »।' })

  // Rough level feel from range: tenses, linking, subordinate clauses and sentence length
  let pts = 0
  if (connectors.length >= 2) pts++
  if (connectors.length >= 5) pts++
  if ((text.match(PAST) ?? []).length) pts++
  if ((text.match(FUTURE_COND) ?? []).length) pts++
  if ((text.match(SUBORD) ?? []).length >= 3) pts++
  if (avg >= 10) pts++
  const level = words < 15 ? 'A1' : pts <= 1 ? 'A1' : pts <= 3 ? 'A2' : pts <= 4 ? 'B1' : 'B2'
  return { words, sentences: sents.length, avg, connectors, tips, level }
}

/** Optional online check with LanguageTool (sends the text to languagetool.org). */
export async function languageTool(text: string): Promise<Issue[]> {
  const body = new URLSearchParams({ text, language: 'fr' })
  const r = await fetch('https://api.languagetool.org/v2/check', { method: 'POST', body })
  if (!r.ok) throw new Error(`LanguageTool ${r.status}`)
  const d = (await r.json()) as { matches: { message: string; offset: number; length: number; replacements: { value: string }[]; rule: { issueType: string } }[] }
  return d.matches.map((x) => ({
    id: `lt-${x.offset}-${x.length}`,
    kind: x.rule.issueType === 'misspelling' ? 'spelling' : x.rule.issueType === 'typographical' ? 'typo' : x.rule.issueType === 'style' ? 'style' : 'grammar',
    start: x.offset,
    end: x.offset + x.length,
    find: text.slice(x.offset, x.offset + x.length),
    fix: x.replacements[0]?.value,
    en: x.message,
    np: x.message,
  }))
}
