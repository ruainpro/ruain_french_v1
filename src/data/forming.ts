// How a combination is formed (/my/build and posters/forming.mjs): consonant + vowel → the right letters → a word.
import { SYLLABLES } from './combos.ts'
import type { Row, Text } from './levels/types'

export type SylRow = (typeof SYLLABLES)[number]
export type SylCell = SylRow['cells'][number]
const t = (en: string, np: string): Text => ({ en, np })

/** beau → b + eau, geon → ge + on, quoi → qu + oi */
export const splitCell = (letters: string): [string, string] => {
  const m = letters.match(/^(gn|ch|ph|th|qu(?=.)|gu(?=[eéèêi])|ge(?=[oa])|[a-zç])(.+)$/)!
  return [m[1], m[2]]
}
export const consonant = (r: SylRow) => r.c.split(' ')[0]

/** Why the consonant is written this way here */
export function whyConsonant(r: SylRow, c: string, v: string): Text {
  switch (`${consonant(r)}:${c}`) {
    case 'c:c': return t('Before a, o, u, write c.', 'a, o, u अघि c लेख्नुहोस्।')
    case 'c:qu': return /^[eéèêi]/.test(v) ? t('Before e or i, c would say स. So write qu. The u is silent.', 'e वा i अघि c ले स भन्छ। त्यसैले qu लेख्नुहोस्। u बोलिँदैन।') : t('A few question words keep qu: quoi, quand. Learn them as they are.', 'केही प्रश्न शब्दमा qu नै रहन्छ: quoi, quand। त्यत्तिकै सम्झनुहोस्।')
    case 'g:g': return t('Before a, o, u, g says ग.', 'a, o, u अघि g ले ग भन्छ।')
    case 'g:gu': return t('Before e or i, add a silent u. Without it, g says zh.', 'e वा i अघि नबोलिने u थप्नुहोस्। नत्र g ले zh भन्छ।')
    case 'j:j': return t('j says zh before every vowel.', 'j ले हरेक स्वर अघि zh भन्छ।')
    case 'j:g': return t('Before e or i, g also says zh. Learn which words use g.', 'e वा i अघि g ले पनि zh भन्छ। कुन शब्दमा g छ, सम्झनुहोस्।')
    case 'j:ge': return t('Before a or o, a silent e keeps g soft.', 'a वा o अघि नबोलिने e ले g लाई नरम राख्छ।')
    case 's:s': return t('At the start of a word, s says स.', 'शब्दको सुरुमा s ले स भन्छ।')
    case 's:c': return t('Before e or i, c says स.', 'e वा i अघि c ले स भन्छ।')
    case 's:ç': return t('Before a, o, u, the tail of ç keeps स.', 'a, o, u अघि ç को पुच्छरले स जोगाउँछ।')
    case 'z:s': return t('One s between two vowels says z.', 'दुई स्वर बीचको एउटा s ले z भन्छ।')
    case 'z:z': return t('z always says z.', 'z ले सधैँ z भन्छ।')
    case 'f:ph': return t('p + h = one sound, f.', 'p + h = एउटै आवाज, फ।')
    case 't:th': return t('The h is silent: th = t.', 'h बोलिँदैन: th = t।')
    case 'ch:ch': return t('c + h = one sound, श.', 'c + h = एउटै आवाज, श।')
    case 'gn:gn': return t('g + n = one sound, न्य.', 'g + n = एउटै आवाज, न्य।')
    default: return t('One letter, one sound. Nothing changes.', 'एउटा अक्षर, एउटा आवाज। केही फेरिँदैन।')
  }
}

/** How the vowel is made from its letters */
const VOWEL_WHY: Record<string, Text> = {
  'é': t('The accent ↗ means: smile.', '↗ चिन्हको अर्थ: मुस्कुराउनुहोस्।'),
  er: t('er at the end of a verb = é. The r is silent.', 'क्रियाको अन्त्यमा er = é। r बोलिँदैन।'),
  'è': t('The accent ↘ means: open your mouth.', '↘ चिन्हको अर्थ: मुख खोल्नुहोस्।'),
  'ê': t('The hat ^ means: open your mouth.', '^ टोपीको अर्थ: मुख खोल्नुहोस्।'),
  et: t('et at the end = è. The t is silent.', 'अन्त्यमा et = è। t बोलिँदैन।'),
  ei: t('Same sound as è. Open your mouth.', 'è जस्तै आवाज। मुख खोल्नुहोस्।'),
  ai: t('Same sound as è, as in lait (milk).', 'è जस्तै आवाज, lait (दूध) मा जस्तै।'),
  eau: t('Three letters, one sound. Alone, eau means water.', 'तीन अक्षर, एउटा आवाज। एक्लै eau को अर्थ पानी।'),
  au: t('Same sound as eau and o.', 'eau र o जस्तै आवाज।'),
  'ô': t('The hat ^ gives a long ओ.', '^ टोपीले लामो ओ बनाउँछ।'),
  ou: t('Say ऊ like a wolf: ouuu!', 'ब्वाँसोजस्तै ऊ भन्नुहोस्: ऊऊ!'),
  'oû': t('o + û = ऊ. The hat changes nothing.', 'o + û = ऊ। टोपीले केही फेर्दैन।'),
  eu: t('Say ए with kiss lips.', 'ओठ गोलो पारेर ए भन्नुहोस्।'),
  'œu': t('Same sound as eu. œ is o and e together.', 'eu जस्तै आवाज। œ = o र e सँगै।'),
  oi: t('Always वा. Never ओइ.', 'सधैँ वा। ओइ कहिल्यै होइन।'),
  an: t('Do not say the n. Send it to your nose.', 'n नभन्नुहोस्। नाकमा पठाउनुहोस्।'),
  am: t('Before b or p, an is written am.', 'b वा p अघि an लाई am लेखिन्छ।'),
  en: t('Same sound as an.', 'an जस्तै आवाज।'),
  on: t('Round lips. Do not say the n.', 'ओठ गोलो। n नभन्नुहोस्।'),
  in: t('Smile. Do not say the n.', 'मुस्कुराउनुहोस्। n नभन्नुहोस्।'),
  ain: t('Same sound as in. Smile.', 'in जस्तै आवाज। मुस्कुराउनुहोस्।'),
  aim: t('Same sound as in. The m is silent.', 'in जस्तै आवाज। m बोलिँदैन।'),
  ein: t('Same sound as in.', 'in जस्तै आवाज।'),
}
export const whyVowel = (column: string, v: string): Text => VOWEL_WHY[v] ?? (column === 'è' && v === 'e'
  ? t('e before two consonants opens: è.', 'दुई व्यञ्जन अघि e खुल्छ: è।')
  : t('One letter, one sound.', 'एउटा अक्षर, एउटा आवाज।'))

/** One sound, several spellings: what comes next decides */
export interface Lane { write: string; next: Text; /** Letters that can follow, for the game */ before: string[]; word: Row; pic: string }
export interface Choice { id: string; dev: string; say: string; idea: Text; lanes: Lane[] }
const AOU = t('next: a, o, u', 'पछि: a, o, u'), EI = t('next: e, i', 'पछि: e, i')
export const CHOICES: Choice[] = [
  { id: 'k', dev: 'क', say: 'k', idea: t('c is afraid of e and i. There, qu helps.', 'c लाई e र i सँग डर लाग्छ। त्यहाँ qu आउँछ।'), lanes: [
    { write: 'c', next: AOU, before: ['a', 'o', 'ou'], word: ['[ca]fé', 'coffee', 'कफी'], pic: '☕' },
    { write: 'qu', next: EI, before: ['i', 'e'], word: ['[qui]', 'who', 'को'], pic: '🙋' }] },
  { id: 'g', dev: 'ग', say: 'g', idea: t('The silent u is a guard. It keeps g hard.', 'नबोलिने u पहरेदार हो। यसले ग जोगाउँछ।'), lanes: [
    { write: 'g', next: AOU, before: ['a', 'o', 'an'], word: ['[gâ]teau', 'cake', 'केक'], pic: '🎂' },
    { write: 'gu', next: EI, before: ['i', 'e'], word: ['[gui]tare', 'guitar', 'गितार'], pic: '🎸' }] },
  { id: 'zh', dev: 'ज', say: 'zh', idea: t('The silent e is a pillow. It keeps g soft.', 'नबोलिने e सिरानी हो। यसले g लाई नरम राख्छ।'), lanes: [
    { write: 'j', next: t('any vowel', 'कुनै पनि स्वर'), before: [], word: ['[jou]r', 'day', 'दिन'], pic: '🌞' },
    { write: 'g', next: EI, before: [], word: ['[gé]nial', 'great', 'गजब'], pic: '🤩' },
    { write: 'ge', next: t('next: a, o', 'पछि: a, o'), before: ['on'], word: ['pi[geon]', 'pigeon', 'परेवा'], pic: '🕊️' }] },
  { id: 's', dev: 'स', say: 's', idea: t('The tail of ç is a snake. It says sss.', 'ç को पुच्छर सर्प हो। यसले स्स्स भन्छ।'), lanes: [
    { write: 's', next: t('at the start of a word', 'शब्दको सुरुमा'), before: [], word: ['[sa]lade', 'salad', 'सलाद'], pic: '🥗' },
    { write: 'ss', next: t('between two vowels', 'दुई स्वर बीच'), before: [], word: ['poi[sson]', 'fish', 'माछा'], pic: '🐟' },
    { write: 'c', next: EI, before: [], word: ['[ci]néma', 'cinema', 'सिनेमा'], pic: '🎬' },
    { write: 'ç', next: AOU, before: ['on', 'a'], word: ['gar[çon]', 'boy', 'केटा'], pic: '👦' }] },
  { id: 'z', dev: 'ज़', say: 'z', idea: t('Alone between two vowels, s buzzes like a bee.', 'दुई स्वर बीच एक्लो s मौरीजस्तो गुन्जन्छ।'), lanes: [
    { write: 's', next: t('alone between two vowels', 'दुई स्वर बीच एक्लो'), before: [], word: ['mai[son]', 'house', 'घर'], pic: '🏠' },
    { write: 'z', next: t('in other places', 'अरू ठाउँमा'), before: [], word: ['[zé]ro', 'zero', 'शून्य'], pic: '0️⃣' }] },
]

/** Words as trains of syllables. Round brackets: silent letters. The Nepali parts joined give the sound of the word. */
export interface Train { fr: string; en: string; np: string; pic: string; cars: [letters: string, dev: string][]; tip: Text }
const train = (cars: string, en: string, np: string, pic: string, tip: Text): Train => {
  const list = cars.split(' ').map((x) => x.split('=') as [string, string])
  return { fr: list.map((c) => c[0].replace(/[()]/g, '')).join(''), en, np, pic, cars: list, tip }
}
export const TRAINS: Train[] = [
  train('cha=शा peau=पो', 'hat', 'टोपी', '🎩', t('eau is one team. Never cut it.', 'eau एउटै जोडी हो। कहिल्यै नकाट्नुहोस्।')),
  train('bon=बोँ jour=जूर', 'hello', 'नमस्ते', '👋', t('bon (good) + jour (day) = good day.', 'bon (शुभ) + jour (दिन) = शुभ दिन।')),
  train('ma=मा tin=तेँ', 'morning', 'बिहान', '🌅', t('in at the end goes into your nose.', 'अन्त्यको in नाकमा जान्छ।')),
  train('mai=मे son=जोँ', 'house', 'घर', '🏠', t('One s between two vowels = z.', 'दुई स्वर बीच एउटा s = z।')),
  train('chan=शाँ son=सोँ', 'song', 'गीत', '🎶', t('n comes before this s, so it stays स.', 'यो s अघि n छ, त्यसैले स नै रहन्छ।')),
  train('cou=कू teau=तो', 'knife', 'चक्कु', '🔪', t('ou = ऊ and eau = ओ. Two teams, two sounds.', 'ou = ऊ, eau = ओ। दुई जोडी, दुई आवाज।')),
  train('oi=वा seau=जो', 'bird', 'चरा', '🐦', t('Six letters, only two beats.', 'छ अक्षर, तर दुई टुक्रा मात्र।')),
  train('pou=पू le(t)=ले', 'chicken', 'कुखुरा', '🍗', t('The last t is silent.', 'अन्तिम t बोलिँदैन।')),
  train('jar=जार् din=देँ', 'garden', 'बगैँचा', '🏡', t('Two consonants meet (r, d): cut between them.', 'दुई व्यञ्जन (r, d) भेटिए: बीचमा काट्नुहोस्।')),
  train('gar=गार् çon=सोँ', 'boy', 'केटा', '👦', t('The tail of ç keeps स before o.', 'o अघि ç को पुच्छरले स जोगाउँछ।')),
  train('che=शु val=भाल', 'horse', 'घोडा', '🐴', t('e at the end of a beat is lazy: उ.', 'टुक्राको अन्त्यको e खुकुलो हुन्छ: उ।')),
  train('pi=पी geon=जोँ', 'pigeon', 'परेवा', '🕊️', t('The e is silent. It keeps g soft.', 'e बोलिँदैन। यसले g लाई नरम राख्छ।')),
  train('gui=गी tar(e)=तार', 'guitar', 'गितार', '🎸', t('The u is silent. It keeps g hard.', 'u बोलिँदैन। यसले ग जोगाउँछ।')),
  train('ci=सी né=ने ma=मा', 'cinema', 'सिनेमा', '🎬', t('Three beats. Each starts with a consonant.', 'तीन टुक्रा। हरेक व्यञ्जनबाट सुरु हुन्छ।')),
  train('té=ते lé=ले phon(e)=फोन', 'telephone', 'टेलिफोन', '☎️', t('ph = f. The last e only wakes the n.', 'ph = f। अन्तिम e ले n लाई मात्र बोलाउँछ।')),
  train('cham=शाँ pi=पी gnon=न्योँ', 'mushroom', 'च्याउ', '🍄', t('am, not an, because p follows.', 'पछि p छ, त्यसैले an होइन am।')),
]
export const CUT_RULE = t('Start each beat with a consonant when you can. Never cut a team: eau, ou, an, ch, gn.', 'सकेसम्म हरेक टुक्रा व्यञ्जनबाट सुरु गर्नुहोस्। eau, ou, an, ch, gn जस्ता जोडी कहिल्यै नकाट्नुहोस्।')

/** The way every syllable is made */
export const RECIPE: (Text & { icon: string; more: Text })[] = [
  { icon: '👄', ...t('Say the consonant', 'व्यञ्जन भन्नुहोस्'), more: t('Put your lips or tongue in place.', 'ओठ वा जिब्रो ठाउँमा राख्नुहोस्।') },
  { icon: '😮', ...t('Add the vowel', 'स्वर थप्नुहोस्'), more: t('Make the face. A team of letters is one sound.', 'अनुहार बनाउनुहोस्। अक्षरको जोडी एउटै आवाज हो।') },
  { icon: '🧲', ...t('Join in one breath', 'एकै सासमा जोड्नुहोस्'), more: t('No stop between them, like ब + ा = बा.', 'बीचमा नरोकिनुहोस्, ब + ा = बा जस्तै।') },
  { icon: '✍️', ...t('Check the letters', 'अक्षर जाँच्नुहोस्'), more: t('For c, g and s, look at the next vowel.', 'c, g र s मा पछिको स्वर हेर्नुहोस्।') },
]
