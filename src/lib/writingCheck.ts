// Live checks on a French text while the learner writes (exam simulator › writing).
// These are the things examiners check first and learners forget under time pressure.
// Simple pattern matching: it cannot judge grammar, but it catches missing parts of the task.
import type { WritingChecks } from '../data/examBank'
import type { Text } from '../data/syllabus'

export const CONNECTORS = [
  'd’abord', 'tout d’abord', 'premièrement', 'ensuite', 'puis', 'enfin', 'finalement', 'de plus', 'en plus', 'en outre', 'par ailleurs',
  'mais', 'cependant', 'pourtant', 'toutefois', 'néanmoins', 'en revanche', 'au contraire', 'par contre', 'alors que', 'tandis que', 'même si', 'bien que',
  'donc', 'alors', 'ainsi', 'c’est pourquoi', 'par conséquent', 'en effet', 'car', 'parce que', 'puisque', 'grâce à', 'à cause de',
  'par exemple', 'notamment', 'en conclusion', 'pour conclure', 'bref', 'en résumé', 'd’un côté', 'de l’autre', 'd’une part', 'd’autre part', 'cela dit', 'aussi',
  // time markers (stories)
  'quand', 'lorsque', 'pendant que', 'après', 'avant de', 'soudain', 'tout à coup', 'plus tard', 'le lendemain', 'au bout de', 'dès que',
]

const GREETINGS = /^\s*(salut|bonjour|bonsoir|coucou|cher|chère|chers|madame|monsieur|à qui de droit|allô)/i
const CLOSINGS = /(cordialement|bises|bisous|à bientôt|à plus|amicalement|bien à vous|salutations|à samedi|à dimanche|à demain|à tout à l’heure|à ce soir|je t’embrasse|veuillez agréer|merci d’avance|au plaisir)/i
const OPINION = /(à mon avis|selon moi|je (pense|crois|trouve|considère|estime) qu|il me semble|personnellement|d’après moi|pour moi|je partage|je suis (tout à fait |entièrement )?(d’accord|contre|pour|convaincu)|je ne suis pas d’accord)/i
// passé composé (avoir/être + participle) and imparfait endings
// (Unicode-aware: \b and \w do not treat é, è… as letters.)
const PC = /(?<!\p{L})(?:ai|as|a|avons|avez|ont|suis|es|est|sommes|êtes|sont)\s+(?:\p{L}+\s+)?\p{L}+(?:é|ée|és|ées|i|ie|is|it|u|ue|us|ert|erte|ait|aite)(?!\p{L})/giu
const IMP = /\p{L}{2,}(?:ais|ait|aient|ions|iez)(?!\p{L})/giu
const NOT_IMP = new Set(['mais', 'jamais', 'français', 'anglais', 'frais', 'désormais', 'souhaiterais', 'aimerais', 'voudrais', 'pourrais', 'serais', 'aurais', 'questions', 'informations', 'opinions', 'occasions', 'stations', 'solutions', 'émotions', 'relations'])
const TU = /(?<!\p{L})(?:tu|te|toi|ton|ta|tes)(?!\p{L})|(?<!\p{L})t’/iu
const VOUS = /(?<!\p{L})(?:vous|votre|vos)(?!\p{L})/iu
const STOP = new Set('le la les un une des de du et à au aux en dans pour par sur avec que qui ne pas est sont a ai je tu il elle on nous vous ils elles ce cette ces mon ma mes ton ta tes son sa ses notre nos votre vos leur leurs se me te y plus très mais ou où si c’est j’ai qu’il d’un d’une l’ d’ s’il'.split(' '))

export type Status = 'ok' | 'warn' | 'bad'
export interface CheckRow {
  id: string
  status: Status
  t: Text
}

const norm = (s: string) => s.toLowerCase().replace(/'/g, '’')

export function countWords(text: string) {
  return text.trim() ? text.trim().split(/\s+/).filter((w) => /[\p{L}\d]/u.test(w)).length : 0
}

export function usedConnectors(text: string) {
  const t = ` ${norm(text).replace(/[.,;:!?«»()\n]/g, ' ')} `
  // "parce que" also counts as "parce qu’" before a vowel
  return CONNECTORS.filter((c) => t.includes(` ${c} `) || (c.endsWith(' que') && t.includes(` ${c.slice(0, -1)}’`)) || (c === 'quand' && t.includes(' quand’')))
    .filter((c, _, all) => !all.some((o) => o !== c && o.includes(c) && t.includes(o))) // "d’abord" inside "tout d’abord"
}

export function analyse(text: string, c: WritingChecks, min: number, max: number): { words: number; rows: CheckRow[]; connectors: string[] } {
  const t = norm(text)
  const words = countWords(text)
  const rows: CheckRow[] = []
  const conns = usedConnectors(text)
  const paras = text.split(/\n\s*\n/).filter((p) => p.trim()).length

  rows.push(
    words === 0
      ? { id: 'count', status: 'warn', t: { en: `Write ${min}–${max} words.`, np: `${min}–${max} शब्द लेख्नुहोस्।` } }
      : words < min
        ? { id: 'count', status: 'bad', t: { en: `${words} words: ${min - words} more needed (too short loses points).`, np: `${words} शब्द: अझै ${min - words} चाहिन्छ।` } }
        : words > max
          ? { id: 'count', status: 'warn', t: { en: `${words} words: above ${max}. Cut repetition; extra words don’t earn points.`, np: `${words} शब्द: ${max} भन्दा बढी। दोहोरिएको काट्नुहोस्।` } }
          : { id: 'count', status: 'ok', t: { en: `${words} words: inside the range.`, np: `${words} शब्द: सीमाभित्र।` } },
  )

  if (c.letter) {
    rows.push(GREETINGS.test(text) ? { id: 'greet', status: 'ok', t: { en: 'Greeting found.', np: 'अभिवादन छ।' } } : { id: 'greet', status: 'bad', t: { en: 'Start with a greeting (Salut … ! / Madame, Monsieur,).', np: 'अभिवादनबाट सुरु गर्नुहोस्।' } })
    rows.push(CLOSINGS.test(t) ? { id: 'close', status: 'ok', t: { en: 'Closing formula found.', np: 'बिदाइको वाक्य छ।' } } : { id: 'close', status: words > min / 2 ? 'bad' : 'warn', t: { en: 'End with a closing (À bientôt ! / Cordialement,) and your name.', np: 'बिदाइ (À bientôt ! / Cordialement,) र नामसहित अन्त्य गर्नुहोस्।' } })
  }

  const hasTu = TU.test(t)
  const hasVous = VOUS.test(t)
  if (c.register === 'tu' && hasVous && hasTu) rows.push({ id: 'reg', status: 'bad', t: { en: 'You mix tu and vous. To a friend, use tu everywhere (ton, ta, te).', np: 'tu र vous मिसिए। साथीलाई सबैतिर tu।' } })
  else if (c.register === 'vous' && hasTu) rows.push({ id: 'reg', status: 'bad', t: { en: 'Formal text: replace tu / ton / ta with vous / votre.', np: 'औपचारिक लेख: tu लाई vous मा बदल्नुहोस्।' } })
  else if (c.register !== 'any' && words > 15) rows.push({ id: 'reg', status: 'ok', t: { en: `Register consistent (${c.register}).`, np: `शैली मिलेको (${c.register})।` } })
  else if (c.register === 'any' && hasTu && hasVous && words > 30) rows.push({ id: 'reg', status: 'warn', t: { en: 'Both tu and vous appear. Check you address the reader the same way throughout.', np: 'tu र vous दुवै छन्। पाठकलाई एकै तरिकाले सम्बोधन गर्नुहोस्।' } })

  const needConn = c.connectors
  rows.push(
    conns.length >= needConn
      ? { id: 'conn', status: 'ok', t: { en: `${conns.length} connectors: good logic.`, np: `${conns.length} जोड्ने शब्द: राम्रो।` } }
      : { id: 'conn', status: words > min / 2 ? 'bad' : 'warn', t: { en: `${conns.length}/${needConn} connectors. Add: d’abord, ensuite, cependant, donc, par exemple…`, np: `${conns.length}/${needConn} जोड्ने शब्द। थप्नुहोस्: d’abord, ensuite, cependant…` } },
  )

  rows.push(
    paras >= c.paragraphs
      ? { id: 'para', status: 'ok', t: { en: `${paras} paragraphs.`, np: `${paras} अनुच्छेद।` } }
      : { id: 'para', status: words > min / 2 ? 'bad' : 'warn', t: { en: `${paras}/${c.paragraphs} paragraphs. Leave an empty line between ideas.`, np: `${paras}/${c.paragraphs} अनुच्छेद। विचारबीच खाली लाइन छोड्नुहोस्।` } },
  )

  if (c.past) {
    const pc = (t.match(PC) ?? []).length
    const imp = (t.match(IMP) ?? []).filter((w) => !NOT_IMP.has(w)).length
    rows.push(
      pc >= 3 && imp >= 1
        ? { id: 'past', status: 'ok', t: { en: `Past tenses used (≈ ${pc} passé composé, ${imp} imparfait).`, np: `भूतकाल प्रयोग (≈ ${pc} passé composé, ${imp} imparfait)।` } }
        : { id: 'past', status: words > min / 2 ? 'bad' : 'warn', t: { en: `Tell it in the past: passé composé for events (j’ai vu, il est arrivé) + imparfait for description (il faisait, c’était). Found ≈ ${pc} + ${imp}.`, np: `भूतकालमा: घटनामा passé composé + वर्णनमा imparfait। ≈ ${pc} + ${imp} भेटियो।` } },
    )
  }

  if (c.opinion) {
    rows.push(OPINION.test(t) ? { id: 'op', status: 'ok', t: { en: 'Your opinion is clearly stated.', np: 'तपाईंको विचार स्पष्ट छ।' } } : { id: 'op', status: words > min / 3 ? 'bad' : 'warn', t: { en: 'State your opinion clearly: À mon avis… / Je pense que…', np: 'विचार स्पष्ट भन्नुहोस्: À mon avis… / Je pense que…' } })
    rows.push(/par exemple|notamment|comme moi|personnellement|quand j/.test(t) ? { id: 'ex', status: 'ok', t: { en: 'Example given.', np: 'उदाहरण छ।' } } : { id: 'ex', status: 'warn', t: { en: 'Support arguments with an example: Par exemple, … / Personnellement, …', np: 'तर्कलाई उदाहरणले बलियो: Par exemple…' } })
  }

  if (words >= 30 && !/[éèêàâçîôûù]/i.test(text)) rows.push({ id: 'acc', status: 'bad', t: { en: 'No accents at all: French needs é, è, à, ç… Missing accents are spelling mistakes.', np: 'एक्सेन्ट छैन: फ्रेन्चमा é, è, à, ç चाहिन्छ। नभए हिज्जे गल्ती।' } })

  // Repetition: same content word 4+ times
  const freq = new Map<string, number>()
  for (const w of t.split(/[^\p{L}’]+/u)) if (w.length > 3 && !STOP.has(w)) freq.set(w, (freq.get(w) ?? 0) + 1)
  const limit = Math.max(4, Math.ceil(words / 35))
  const rep = [...freq].filter(([, n]) => n >= limit).sort((a, b) => b[1] - a[1]).slice(0, 3)
  if (rep.length) rows.push({ id: 'rep', status: 'warn', t: { en: `Repeated: ${rep.map(([w, n]) => `${w} ×${n}`).join(', ')}. Use a synonym or a pronoun (le, la, cela).`, np: `दोहोरिएको: ${rep.map(([w, n]) => `${w} ×${n}`).join(', ')}। समानार्थी वा सर्वनाम प्रयोग गर्नुहोस्।` } })

  return { words, rows, connectors: conns }
}
