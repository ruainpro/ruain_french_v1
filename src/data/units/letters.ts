// French letters: their names, how to spell with them, and every letter + accent combination.
export interface Letter { c: string; name: string; dev: string; fam: string; word: string; en: string; np: string }
const L = (s: string): Letter[] => s.trim().split('\n').map((l) => { const [c, name, dev, fam, word, en, np] = l.split(' | '); return { c, name, dev, fam, word, en, np } })

/** letter | name in French | Devanagari | sound family | word | English | Nepali */
export const LETTERS = L(`A | a | आ | a | l'ami | the friend | साथी
B | bé | बे | é | la banque | the bank | बैंक
C | cé | से | é | la carte | the card | कार्ड
D | dé | दे | é | le docteur | the doctor | डाक्टर
E | e | उ | e | le menu | the menu | मेनु
F | effe | एफ | è | la famille | the family | परिवार
G | gé | जे | é | la gare | the station | रेल स्टेसन
H | hache | आस | a | l'hôpital | the hospital | अस्पताल
I | i | ई | i | l'infirmière | the nurse | नर्स
J | ji | जी | i | le jour | the day | दिन
K | ka | का | a | le kilo | the kilo | किलो
L | elle | एल | è | le loyer | the rent | घरभाडा
M | emme | एम | è | la maison | the house | घर
N | enne | एन | è | le nom | the name | नाम
O | o | ओ | o | l'ordinateur | the computer | कम्प्युटर
P | pé | पे | é | la pharmacie | the pharmacy | औषधि पसल
Q | qu | क्यु | u | le quartier | the neighbourhood | टोल
R | erre | एर | è | la rue | the street | सडक
S | esse | एस | è | la santé | health | स्वास्थ्य
T | té | ते | é | le travail | work | काम
U | u | यु | u | l'université | the university | विश्वविद्यालय
V | vé | भे | é | la ville | the city | सहर
W | double vé | दुब्लु भे | é | le wagon | the train car | रेलको डिब्बा
X | ixe | ईक्स | i | le taxi | the taxi | ट्याक्सी
Y | i grec | ई ग्रेक | i | le yogourt | the yogurt (Québec) | दही
Z | zède | जेद | è | le zéro | the zero | शून्य`)

/** Letters whose names share a vowel are learned together */
export const FAMILIES: { id: string; en: string; np: string; cls: string }[] = [
  { id: 'é', en: 'ends in é', np: 'अन्त्यमा é (ए)', cls: 'border-sky-600 bg-sky-500/15' },
  { id: 'è', en: 'has è', np: 'è (खुला ए) भएको', cls: 'border-green-600 bg-green-500/15' },
  { id: 'a', en: 'has a', np: 'a (आ) भएको', cls: 'border-amber-600 bg-amber-500/15' },
  { id: 'i', en: 'has i', np: 'i (ई) भएको', cls: 'border-violet-600 bg-violet-500/15' },
  { id: 'u', en: 'has u', np: 'u (यु) भएको', cls: 'border-rose-600 bg-rose-500/15' },
  { id: 'e', en: 'e alone', np: 'e एक्लै', cls: 'border-stone-500 bg-stone-500/15' },
  { id: 'o', en: 'o alone', np: 'o एक्लै', cls: 'border-teal-600 bg-teal-500/15' },
]

/** Names that sound alike or trick English speakers: the listening game picks wrong answers from the same row */
export const CONFUSED = ['AEHI', 'GJDI', 'BVPD', 'UQOI', 'KQHA', 'CSZT', 'YIXJ', 'WVBU', 'MNLR', 'FSLX']

export const MARKS = [
  { id: 'aigu', mark: '´', en: 'accent aigu', np: 'accent aigu', arrow: '↗' },
  { id: 'grave', mark: '`', en: 'accent grave', np: 'accent grave', arrow: '↘' },
  { id: 'circ', mark: '^', en: 'accent circonflexe', np: 'accent circonflexe', arrow: '🎩' },
  { id: 'trema', mark: '¨', en: 'tréma', np: 'tréma', arrow: '••' },
  { id: 'cedille', mark: '¸', en: 'cédille', np: 'cédille', arrow: '🪝' },
] as const
export type MarkId = (typeof MARKS)[number]['id']

export interface Combo { out: string; base: string; mark: MarkId; dev: string; en: string; np: string; word: string; wEn: string; wNp: string }
/** Every letter + accent that French really uses (the last two are rare) */
export const COMBOS: Combo[] = `é | e | aigu | ए | closed "ay" sound, short, with a smile | छोटो "ए", मुस्कुराएर | le café | coffee | कफी
è | e | grave | ए (खुला) | open sound, like e in "bet" | खुला "ए", मुख बढी खोल्ने | la mère | the mother | आमा
à | a | grave | आ | same sound as a: it only marks a different word | a कै आवाज: अर्कै शब्द भनेर मात्र चिनाउँछ | à Montréal | in Montréal | मोन्ट्रियलमा
ù | u | grave | ऊ (où) | only in one word of the whole language: où | पूरै भाषामा एउटै शब्दमा: où | où | where | कहाँ
ê | e | circ | ए (खुला) | open sound, like è | è जस्तै खुला आवाज | la fête | the party | उत्सव
â | a | circ | आ | almost the same as a, often a little longer in Québec | झन्डै a जस्तै, क्युबेकमा प्रायः अलि लामो | le château | the castle | दरबार
î | i | circ | ई | same sound as i | i कै आवाज | l'île | the island | टापु
ô | o | circ | ओ | closed "oh", with round lips | गोलो ओठको "ओ" | l'hôpital | the hospital | अस्पताल
û | u | circ | यु | same sound as u | u कै आवाज | sûr | sure | पक्का
ë | e | trema | ए (छुट्टै) | say it apart from the vowel before | अगाडिको स्वरबाट छुट्टै भन्ने | Noël | Christmas | क्रिसमस
ï | i | trema | ई (छुट्टै) | say it apart from the vowel before | अगाडिको स्वरबाट छुट्टै भन्ने | le maïs | corn | मकै
ç | c | cedille | स | c says "s" before a, o, u | a, o, u अगाडि c को आवाज "स" | le garçon | the boy | केटा
ü | u | trema | यु | very rare: only a few words and foreign names | धेरै दुर्लभ: केही शब्द र विदेशी नाम मात्र | Müller | a German family name | जर्मन थर
ÿ | y | trema | ई | very rare: only in a few place names | धेरै दुर्लभ: केही ठाउँका नाममा मात्र | L'Haÿ-les-Roses | a town near Paris | पेरिसनजिकको सहर`
  .split('\n').map((l) => { const [out, base, mark, dev, en, np, word, wEn, wNp] = l.split(' | '); return { out, base, mark: mark as MarkId, dev, en, np, word, wEn, wNp } })
export const BASES = ['a', 'e', 'i', 'o', 'u', 'y', 'c']
export const comboOf = (base: string, mark: MarkId) => COMBOS.find((c) => c.base === base && c.mark === mark)

const DIGITS = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf']
const SIGNS: Record<string, string> = { '-': "trait d'union", "'": 'apostrophe', '’': 'apostrophe', '@': 'arobase', '.': 'point', _: 'tiret bas' }
const FULL: Record<string, string> = { aigu: 'accent aigu', grave: 'accent grave', circ: 'accent circonflexe', trema: 'tréma', cedille: 'cédille' }

export interface Spelled { shown: string; say: string }
/** "Noëlle" → N enne · O o · Ë e tréma · LL deux elle · E e */
export function spellOut(text: string): Spelled[] {
  const out: Spelled[] = []
  const chars = [...text.normalize('NFC').trim()]
  for (let i = 0; i < chars.length; i++) {
    const up = chars[i].toLocaleUpperCase('fr')
    if (/\s/.test(up)) { out.push({ shown: '␣', say: 'espace' }); continue }
    if (/\d/.test(up)) { out.push({ shown: up, say: DIGITS[+up] }); continue }
    if (SIGNS[up]) { out.push({ shown: up, say: SIGNS[up] }); continue }
    if (up === 'Œ') { out.push({ shown: up, say: 'e dans l’o' }); continue }
    const combo = COMBOS.find((c) => c.out === up.toLocaleLowerCase('fr'))
    const letter = LETTERS.find((l) => l.c === (combo?.base.toUpperCase() ?? up))
    if (!letter) continue // a sign French does not have
    const name = combo ? `${letter.name} ${combo.mark === 'cedille' ? 'cédille' : FULL[combo.mark]}` : letter.name
    if (chars[i + 1]?.toLocaleUpperCase('fr') === up) { out.push({ shown: up + up, say: `deux ${name}` }); i++ } else out.push({ shown: up, say: name })
  }
  return out
}
