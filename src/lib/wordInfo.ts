// Everything the word pop-up shows: picture, examples, forms, pattern and words of the same kind.
import { COMBOS_ALL, type Combo } from '../data/combos'
import type { Row, Text } from '../data/levels/types'
import { vocabLists } from '../data/vocab'
import type { VocabList, VocabWord } from '../data/vocab/animals'
import basics from '../data/vocabExamples/1-basics'
import daily from '../data/vocabExamples/2-daily'
import world from '../data/vocabExamples/3-world'
import build from '../data/vocabExamples/4-build'
import animals from '../data/vocabExamples/5-animals'
import more from '../data/vocabExamples/6-more'
import { ADJ_RULES, BEFORE, conjugate, DAYS, ER_RULE, MONTHS, NOUN_REST, NOUN_RULES, PEOPLE, SEASONS, VERB_RULES, type Conjugation, type Pattern } from '../data/wordPatterns'
import { frToSay } from './devanagari'

interface Extra { pic?: string; built?: Text; ex: Row[] }
const EXTRA = new Map<string, Extra>()
let now: Extra = { ex: [] }
for (const raw of [basics, daily, world, build, animals, more].join('\n').split('\n')) {
  const line = raw.trim()
  if (!line) continue
  if (line[0] === '@') {
    const [fr, pic] = line.slice(1).split('|')
    now = { pic: pic?.trim(), ex: [] }
    EXTRA.set(fr.trim(), now)
  } else {
    const c = line.replace(/^~/, '').split(/\s=\s/).map((x) => x.trim())
    // « = » also appears inside a "how it is built" line: the Nepali half starts again with the same French words
    if (line[0] === '~') { const h = c.length / 2; now.built = { en: c.slice(0, h).join(' = '), np: c.slice(h).join(' = ') } }
    else now.ex.push([c[0], c[1], c[2]])
  }
}
export const extraKeys = () => [...EXTRA.keys()]

export interface Item extends VocabWord { list: VocabList }
const all: Item[] = vocabLists.flatMap((l) => l.words.map((w) => ({ ...w, list: l })))
/** « le chat » or « chat »: the themed word with its complete information */
const key = (fr: string) => fr.toLowerCase().replace(/’/g, "'").replace(/\s*\(.*?\)/g, '').replace(/[.…!?]/g, '').replace(/^(?:les?|la|une?|des) |^l'/, '').trim()
const byKey = new Map<string, Item>()
for (const w of all) { if (!byKey.has(w.fr)) byKey.set(w.fr, w); const k = key(w.fr); if (!byKey.has(k)) byKey.set(k, w) }
export const allItems = all
export const itemOf = (fr: string) => byKey.get(fr) ?? byKey.get(key(fr))
export const picOf = (w: VocabWord) => w.emoji ?? EXTRA.get(w.fr)?.pic ?? '🔤'
export const examplesOf = (fr: string): Row[] => EXTRA.get(fr)?.ex ?? []
export const builtOf = (fr: string) => EXTRA.get(fr)?.built
/** Without the [ ] marks */
export const clean = (m: string) => m.replace(/[[\]]/g, '')

/* ---------- Forms ---------- */
const IRREG: Record<string, string> = { œil: 'yeux', travail: 'travaux', bijou: 'bijoux', genou: 'genoux', hibou: 'hiboux', festival: 'festivals', bal: 'bals', carnaval: 'carnavals', pneu: 'pneus', bail: 'baux', CV: 'CV', 'après-midi': 'après-midi', 'grand-père': 'grands-pères', 'grand-mère': 'grands-mères', 'petit-déjeuner': 'petits-déjeuners' }
/** Plural of the main word of a noun group: « carte de crédit » → « cartes de crédit » */
export function plural(n: string) {
  const [, head, rest] = /^(\S+)(.*)$/.exec(n)!
  const one = (w: string) => IRREG[w] ?? (/[sxz]$/.test(w) ? w : /(eau|eu)$/.test(w) ? `${w}x` : /al$/.test(w) ? w.replace(/al$/, 'aux') : `${w}s`)
  // « permis de travail », « assurance maladie »: only the first word changes; an adjective after it changes too
  if (!rest || /^ (de|du|des|d'|à|en|au|aux)\b|^ d'/.test(rest)) return one(head) + rest
  return one(head) + rest.split(' ').map((w) => (w && ADJ_AFTER.test(w) ? one(w) : w)).join(' ')
}
const ADJ_AFTER = /(ent|ente|aire|ique|al|ale|el|elle|é|ée|ois|oise|ien|ienne|eur|eure|eux|euse|if|ive|blanc|blanche|noir|noire|polaire|bleu|bleue|gris|grise|fort|forte|froid|froide|chaud|chaude|rouge|vert|verte|sauvage|marin|marine)$/

export type Form = [label: Text, fr: string]
const t = (en: string, np: string): Text => ({ en, np })
export type Kind = 'noun' | 'people' | 'verb' | 'adj' | 'phrase'
export interface Info {
  kind: Kind
  pattern?: Pattern
  built?: Text
  forms: Form[]
  verb?: Conjugation
  /** Extra remark under the forms */
  note?: Text
}

/** You cannot count it: du pain, de la neige */
const MASS = new Set('pain riz viande poulet fromage sucre sel eau lait café thé jus argent savon chauffage monnaie soleil neige pluie vent fièvre musique travail'.split(' '))
/** Only one of it: la santé, l'immigration */
const ONLY = new Set(['santé', 'immigration', 'citoyenneté', 'résidence permanente'])
/** « ma personne », « mon heure » are possible but strange */
const NO_MY = new Set('personne homme heure minute nuage température montagne mer lac rivière arbre forêt prix soleil pluie neige vent mois soir nuit'.split(' '))
/** Gender of words that are always plural */
const MANY: Record<string, 'm' | 'f'> = { parents: 'm', légumes: 'm', fruits: 'm', soldes: 'm', yeux: 'm', impôts: 'm', souliers: 'm', bas: 'm', gants: 'm', vacances: 'f', urgences: 'f', compétences: 'f', lunettes: 'f', bottes: 'f' }
/** The same word for a woman (or for a man) */
const PAIR: Record<string, string> = { étudiant: 'une étudiante', infirmière: 'un infirmier', patron: 'une patronne', propriétaire: 'une propriétaire', collègue: 'une collègue', voisin: 'une voisine', ami: 'une amie', cousin: 'une cousine', chat: 'une chatte', chien: 'une chienne' }

const ADJ: Record<string, [f: string, mp?: string, rule?: keyof typeof ADJ_RULES]> = {
  grand: ['grande'], petit: ['petite'], bon: ['bonne', undefined, 'double'], mauvais: ['mauvaise', 'mauvais'], beau: ['belle', 'beaux', 'special'], nouveau: ['nouvelle', 'nouveaux', 'special'],
  vieux: ['vieille', 'vieux', 'special'], jeune: ['jeune'], gentil: ['gentille', undefined, 'double'], gros: ['grosse', 'gros', 'double'], blanc: ['blanche', undefined, 'special'], long: ['longue', undefined, 'special'],
  frais: ['fraîche', 'frais', 'special'], cher: ['chère', undefined, 'grave'], fier: ['fière', undefined, 'grave'], premier: ['première', undefined, 'grave'], dernier: ['dernière', undefined, 'grave'], léger: ['légère', undefined, 'grave'],
  inquiet: ['inquiète', undefined, 'grave'], complet: ['complète', undefined, 'grave'], marron: ['marron', 'marron', 'fixed'], orange: ['orange', 'orange', 'fixed'],
  heureux: ['heureuse', 'heureux', 'eux'], malheureux: ['malheureuse', 'malheureux', 'eux'], sérieux: ['sérieuse', 'sérieux', 'eux'], dangereux: ['dangereuse', 'dangereux', 'eux'], délicieux: ['délicieuse', 'délicieux', 'eux'], ennuyeux: ['ennuyeuse', 'ennuyeux', 'eux'], nerveux: ['nerveuse', 'nerveux', 'eux'],
  actif: ['active'], sportif: ['sportive'], neuf: ['neuve'], ancien: ['ancienne', undefined, 'double'], canadien: ['canadienne', undefined, 'double'],
}
function adjective(m: string, given?: string): Info {
  const a = ADJ[m]
  const f = a?.[0] ?? given ?? (m.endsWith('e') ? m : `${m}e`)
  const mp = a?.[1] ?? (/[sx]$/.test(m) ? m : /eau$/.test(m) ? `${m}x` : /al$/.test(m) ? m.replace(/al$/, 'aux') : `${m}s`)
  const rule = a?.[2] ?? (f === m ? 'same' : 'e')
  const before = BEFORE.includes(m)
  return {
    kind: 'adj', pattern: ADJ_RULES[rule],
    forms: [[t('he / le …', 'पुलिङ्ग'), m], [t('she / la …', 'स्त्रीलिङ्ग'), f], [t('they (m)', 'बहुवचन (पु.)'), mp], [t('they (f)', 'बहुवचन (स्त्री.)'), rule === 'fixed' ? m : `${f}s`]],
    note: before
      ? t(`Goes before the noun: ${m === 'beau' ? 'un beau jardin' : `un ${m} ${m === 'jeune' ? 'homme' : 'sac'}`}. Only a few short adjectives do this.`, `नामअघि आउँछ, नेपाली जस्तै: ${m === 'beau' ? 'un beau jardin' : `un ${m} ${m === 'jeune' ? 'homme' : 'sac'}`}। यस्ता विशेषण थोरै छन्।`)
      : t('Goes after the noun, or after être. In Nepali it comes before the noun.', 'नामपछि वा être पछि आउँछ। नेपालीमा भने नामअघि आउँछ।'),
  }
}

function noun(w: Item, n: string, g: 'm' | 'f', many: boolean): Info {
  const first = n.split(' ')[0]
  const last = many && first !== 'bas' ? first.replace(/s$/, '') : first
  const j = /^l'/.test(w.fr)
  const people = w.list.id === 'famille' && /^(père|mère|parents?|frère|sœur|fils|fille|enfants?|mari|femme|grand|oncle|tante|cousine?|bébé|ami|voisin|homme)/.test(n)
  const rule = NOUN_RULES.find((r) => r.g === g && r.end.test(last))?.p
  const pattern = people ? PEOPLE : rule ?? NOUN_REST[g === 'm' ? (last.endsWith('e') ? 'me' : 'mc') : last.endsWith('e') ? 'fe' : 'fc']
  if (many) return {
    kind: people ? 'people' : 'noun', pattern,
    forms: [[t('some', 'केही'), `des ${n}`], [t('the', 'निश्चित'), `les ${n}`], [t('my', 'मेरा'), `mes ${n}`], [t('these', 'यी'), `ces ${n}`]],
    note: n === 'yeux' ? t('One eye is un œil: a completely different form.', 'एउटा आँखा un œil हो: पूरै फरक रूप।') : t('Nearly always used for many, so it has les, des, mes.', 'प्रायः बहुवचनमै प्रयोग हुन्छ, त्यसैले les, des, mes।'),
  }
  const the = j ? `l'${n}` : g === 'm' ? `le ${n}` : `la ${n}`
  const my = `${g === 'm' || j ? 'mon' : 'ma'} ${n}`
  const this_ = `${g === 'f' ? 'cette' : j ? 'cet' : 'ce'} ${n}`
  const mass = MASS.has(n) && w.list.id !== 'animaux'
  const pl = w.pl?.replace(/^les /, '') ?? plural(n)
  const only = ONLY.has(n)
  const mine: Form[] = NO_MY.has(n) ? [] : [[t('my', 'मेरो'), my]]
  const other: Form[] = PAIR[n] ? [[PAIR[n].startsWith('une') ? t('a female', 'स्त्रीलिङ्ग') : t('a male', 'पुलिङ्ग'), PAIR[n]]] : []
  const forms: Form[] = only ? [[t('the', 'निश्चित'), the], ...mine, [t('this', 'यो'), this_]] : mass
    ? [[t('some', 'अलिकति'), j ? `de l'${n}` : g === 'm' ? `du ${n}` : `de la ${n}`], [t('the', 'निश्चित'), the], [t('no …', 'छैन'), j ? `pas d'${n}` : `pas de ${n}`], ...mine]
    : [[t('a / one', 'एउटा'), `${g === 'm' ? 'un' : 'une'} ${n}`], [t('the', 'निश्चित'), the], [t('many', 'धेरै'), `des ${pl}`], ...mine, [t('this', 'यो'), this_], ...other]
  const note = only ? t('There is only one, so it takes the, my or this, not a / one.', 'एउटै हुने कुरा, त्यसैले the, my, this मात्र आउँछ, a / one होइन।')
    : mass ? t("You don't count it, so say du, de la or de l'.", "गनिँदैन, त्यसैले du, de la वा de l' भनिन्छ।")
    : g === 'f' && j && mine.length ? t(`It is feminine, but before a vowel sound ma becomes mon: ${my}.`, `स्त्रीलिङ्ग हो, तर स्वर अघि ma बदलिएर mon हुन्छ: ${my}।`)
    : pl === n ? t('One or many: the spelling is the same. Only the small word changes.', 'एउटा वा धेरै: हिज्जे उही। सानो शब्द मात्र फेरिन्छ।')
    : /(aux|eaux|eux|oux)$/.test(pl) ? t(`For many it ends in x: ${n} → ${pl}.`, `धेरै हुँदा अन्त्यमा x: ${n} → ${pl}।`)
    : t('The plural s is silent. Listen to un / des to know how many.', 'बहुवचनको s मौन। un / des सुनेर सङ्ख्या थाहा पाइन्छ।')
  return { kind: people ? 'people' : 'noun', pattern, forms, note }
}

const j = (w: VocabWord) => /^l'/.test(w.fr)
const WHEN: Record<string, Pattern> = { lundi: DAYS, mardi: DAYS, mercredi: DAYS, jeudi: DAYS, vendredi: DAYS, samedi: DAYS, dimanche: DAYS, janvier: MONTHS, février: MONTHS, mars: MONTHS, avril: MONTHS, mai: MONTHS, juin: MONTHS, juillet: MONTHS, août: MONTHS, septembre: MONTHS, octobre: MONTHS, novembre: MONTHS, décembre: MONTHS, printemps: SEASONS, été: SEASONS, automne: SEASONS, hiver: SEASONS }

const ADJ_WORDS = new Set(['marié', 'célibataire', 'divorcé', 'malade', 'cher', 'brisé / brisée'])
export function infoOf(w: Item): Info {
  const built = builtOf(w.fr)
  const sentence = /[.…!?]|^(en|à|pas|un peu) /.test(w.fr)
  const inf = w.fr.replace(/\s*\(.*$/, '').split(' ')[0]
  if (w.list.id === 'verbes' || (/^to /.test(w.en) && !sentence && conjugate(inf))) {
    return { kind: 'verb', built, forms: [], verb: conjugate(inf) ?? undefined, pattern: VERB_RULES.find((r) => r.on.includes(inf))?.p ?? ER_RULE }
  }
  if ((w.list.id === 'adjectifs' && !sentence) || ADJ_WORDS.has(w.fr)) {
    const [m, f] = w.fr.split(/\s*\/\s*/)
    return { ...adjective(m, f && !f.startsWith('-') ? f : undefined), built }
  }
  const n = /^(le |la |les |l'|un |une |des )(.+)$/i.exec(w.fr)
  if (n && !sentence && !w.fr.includes('/')) {
    const g = w.g ?? MANY[n[2]] ?? (/^(le|un) /i.test(w.fr) ? 'm' : 'f')
    const info = noun(w, n[2], g, /^(les|des) /i.test(w.fr))
    const when = WHEN[n[2]]
    // Seasons: « en été » is what you really say
    if (when === SEASONS) return { kind: 'noun', built, pattern: when, forms: [[t('the', 'निश्चित'), w.fr], [t('in …', '… मा'), `${n[2] === 'printemps' ? 'au' : 'en'} ${n[2]}`], [t('this', 'यो'), `${j(w) ? 'cet' : 'ce'} ${n[2]}`], [t('next …', 'अर्को'), `${w.fr} prochain`]] }
    return { ...info, built, pattern: when ?? info.pattern }
  }
  const bareWord = WHEN[w.fr.toLowerCase()]
  if (bareWord) return { kind: 'noun', built, pattern: bareWord, forms: bareWord === DAYS ? [[t('this …', 'यो'), w.fr], [t('every …', 'हरेक'), `le ${w.fr}`], [t('next …', 'अर्को'), `${w.fr} prochain`], [t('last …', 'गएको'), `${w.fr} dernier`]] : bareWord === MONTHS ? [[t('in …', '… मा'), `en ${w.fr}`], [t('the 1st of …', '… १'), `le premier ${w.fr}`], [t('the 2nd of …', '… २'), `le deux ${w.fr}`]] : [] }
  return { kind: 'phrase', built, forms: [] }
}

/** Other words of the same small group: shown when there is no spelling pattern */
export const sameGroup = (w: Item) => {
  const near = w.list.words.filter((x) => x.fr !== w.fr)
  const own = near.filter((x) => x.cat === w.cat)
  return own.length >= 4 ? own : [...own, ...near.filter((x) => x.cat !== w.cat)].slice(0, 6)
}

/** Letter teams inside the word (eau, ch, tion …) that really give their sound here */
export function teamsIn(fr: string): { c: Combo; at: number; letters: string }[] {
  const text = fr.toLowerCase().replace(/^(les?|la|une?|des|l'|se|s') ?/, '')
  const out: { c: Combo; at: number; letters: string }[] = []
  const taken: [number, number][] = []
  const teams = COMBOS_ALL.filter((c) => c.group !== 'joins').flatMap((c) => lettersOf(c).map((l) => ({ c, l }))).sort((a, b) => b.l.length - a.l.length)
  for (const { c, l } of teams) {
    // An ending counts only at the end of a word: « parler », not « perruche »
    const at = c.group === 'endings' ? text.search(new RegExp(`(?<!${/^[aeiou]/.test(l) ? '(?<!q)[aeiouy]' : '$^'})${l}(?=e?s?(?:$|[ \\-.,!?]))`)) : text.indexOf(l)
    if (at < 0 || l.length < 2 || out.some((x) => x.c.id === c.id) || taken.some(([a, b]) => at < b && at + l.length > a)) continue
    const next = text[at + l.length] ?? ''
    if (/[aeiouy]?[nm]$/.test(l) && /[aeiouyéèêâîôûhnm]/.test(next)) continue
    const say = c.say.split(/\s*[,/·]\s*/)[0].trim()
    if (say && !frToSay(text).replace(/-/g, '').includes(say.replace(/-/g, ''))) continue
    out.push({ c, at, letters: l })
    taken.push([at, at + l.length])
  }
  return out.sort((a, b) => a.at - b.at).slice(0, 3)
}
const lettersOf = (c: Combo): string[] => [...new Set(c.words.flatMap(([fr]) => [...fr.matchAll(/\[([^\]]+)\]/g)].map((m) => m[1].toLowerCase())))].filter((l) => /^\p{L}+$/u.test(l)).slice(0, 5)

/* ---------- From any form to its word: « mangeons » → manger, « yeux » → les yeux ---------- */
let forms: Map<string, Item> | null = null
export function findItem(text: string): Item | undefined {
  const w = text.trim()
  const direct = itemOf(w)
  if (direct) return direct
  if (/\s/.test(w)) return undefined
  if (!forms) {
    forms = new Map()
    for (const it of all) {
      const i = infoOf(it)
      for (const f of [...(i.verb?.present ?? []), ...(i.verb ? [i.verb.past] : []), ...(i.kind === 'adj' ? i.forms.map((x) => x[1]) : i.kind === 'noun' || i.kind === 'people' ? i.forms.filter((x) => !/^(pas|en|au) /.test(x[1]) && !/ (prochain|dernier)$/.test(x[1])).map((x) => x[1]) : [])]) {
        const k = f.toLowerCase().split(/[\s']/).pop()!
        // « je suis » is être and « a » is avoir: short forms shared by two words keep the first one
        if (k.length > 1 && !forms.has(k) && f.split(' ').length < 4) forms.set(k, it)
      }
    }
  }
  return forms.get(w.toLowerCase().replace(/’/g, "'").replace(/^(?:[jdlmtscn]|qu)'/, ''))
}
