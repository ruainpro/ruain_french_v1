// How French words link in speech. Used by components/LinkGuide.tsx (Levels › A1 › Silent letters and linking).
// In a word, [x] marks the letter that links or disappears; in a pronunciation, [x] marks the syllable the link creates.
import { quiz, t, type Text } from './levels/types'

export type LinkKind = 'liaison' | 'slide' | 'drop' | 'glide'
export interface WordLink {
  kind: LinkKind
  a: string
  b: string
  /** Sound heard at the join */
  sound: string
  /** English-letter and Nepali-letter pronunciation */
  say: string
  dev: string
  en: string
  np: string
  /** Spelling when it changes: l'ami */
  written?: string
}

const make = (kind: LinkKind, sound: string, s: string): WordLink[] =>
  s.trim().split('\n').map((l) => {
    const [a, b, say, dev, en, np, written] = l.split('|').map((c) => c.trim())
    return { kind, sound, a, b, say, dev, en, np, written }
  })

export interface LinkGroup { id: string; kind: LinkKind; sound: string; tab: string; title: Text; rule: Text; links: WordLink[] }
const group = (id: string, kind: LinkKind, sound: string, tab: string, title: Text, rule: Text, s: string): LinkGroup =>
  ({ id, kind, sound, tab, title, rule, links: make(kind, sound, s) })

export const LINK_GROUPS: LinkGroup[] = [
  group('z', 'liaison', 'z', 's, x, z → Z', t('Silent s, x, z wake up as "z"', 'मौन s, x, z ब्युँझिएर "ज" (z) बन्छन्'), t('The most common link. All plurals use it: les, des, mes, nous, vous, ils.', 'सबैभन्दा धेरै हुने जोड। सबै बहुवचनमा: les, des, mes, nous, vous, ils।'), `
le[s] | amis | lay [za] mee | ले [जा]मी | the friends | साथीहरू
vou[s] | avez | voo [za] vay | भू [जा]भे | you have | तपाईंसँग छ
nou[s] | habitons | noo [za] bee tohn | नू [जा]बीतोँ | we live | हामी बस्छौं
il[s] | ont | eel [zohn] | ईल [जोँ] | they have | उनीहरूसँग छ
deu[x] | enfants | duh [zahn] fahn | दु [जाँ]फाँ | two children | दुई बच्चा
che[z] | elle | shay [zel] | शे [जेल] | at her place | उनको घरमा
dan[s] | un sac | dahn [zuhn] sak | दाँ [जँ] साक | in a bag | झोलाभित्र
trè[s] | important | treh [zan] por tahn | त्रे [जेँ]पोर्ताँ | very important | धेरै महत्त्वपूर्ण`),
  group('t', 'liaison', 't', 't, d → T', t('Silent t and d wake up as "t"', 'मौन t र d ब्युँझिएर "त" बन्छन्'), t('Even d says "t": grand‿hôtel = grahn-t-otel.', 'd पनि "त" हुन्छ: grand‿hôtel = ग्राँ तोतेल।'), `
peti[t] | hôtel | puh tee [toh] tel | पुती [तो]तेल | small hotel | सानो होटल
gran[d] | hôtel | grahn [toh] tel | ग्राँ [तो]तेल | big hotel | ठूलो होटल
c'es[t] | un ami | say [tuhn] na mee | से [तँ] नामी | it is a friend | यो साथी हो
quan[d] | il pleut | kahn [teel] pluh | काँ [तील] प्लु | when it rains | पानी पर्दा
commen[t] | allez-vous ? | ko mahn [ta] lay voo | कोमाँ [ता]ले भू | how are you? | तपाईंलाई कस्तो छ?
ving[t] | ans | van [tahn] | भेँ [ताँ] | twenty years | बीस वर्ष`),
  group('n', 'liaison', 'n', 'n → N', t('The n in un, mon, en, on starts the next word', 'un, mon, en, on को n अर्को शब्दमा सर्छ'), t('The nose sound stays and a real "n" is added. With bon the nose sound goes away: bon = बोँ, bon‿ami = बो नामी.', 'नाके आवाज रहन्छ र साँचो "न" थपिन्छ। bon मा नाके आवाज हट्छ: bon = बोँ, bon‿ami = बो नामी।'), `
u[n] | ami | uhn [na] mee | अँ [ना]मी | a friend | एउटा साथी
mo[n] | école | mohn [nay] kol | मोँ [ने]कोल | my school | मेरो विद्यालय
o[n] | habite | ohn [na] beet | ओँ [ना]बीत | we live | हामी बस्छौं
e[n] | avion | ahn [na] vyohn | आँ [ना]भ्योँ | by plane | हवाईजहाजमा
e[n] | hiver | ahn [nee] vair | आँ [नी]भेर | in winter | जाडोमा
bo[n] | hôtel | bo [noh] tel | बो [नो]तेल | good hotel | राम्रो होटल`),
  group('rare', 'liaison', '★', 'r, p, f', t('Three rare links: r, p and f', 'कम हुने तीन जोड: r, p, f'), t('premier and dernier wake their r. trop may wake its p in careful speech. The f of neuf becomes "v", mainly before ans and heures.', 'premier र dernier को r ब्युँझिन्छ। trop को p ध्यान दिएर बोल्दा मात्र। neuf को f ले मुख्यतः ans र heures अघि "भ" (v) आवाज दिन्छ।'), `
premie[r] | étage | pruh myeh [ray] tazh | प्रुम्ये [रे]ताज | first floor | पहिलो तला
dernie[r] | arrêt | dair nyeh [ra] reh | देर्न्ये [रा]रे | last stop | अन्तिम बिसौनी
tro[p] | occupé | troh [po] kü pay | त्रो [पो]क्युपे | too busy | धेरै व्यस्त
neu[f] | ans | nuh [vahn] | नु [भाँ] | nine years | नौ वर्ष
neu[f] | heures | nuh [vur] | नु [भुर] | nine o'clock | नौ बजे`),
  group('slide', 'slide', '➜', 'spoken letter slides', t('A letter you already say slides over', 'पहिल्यै बोलिने अक्षर अर्को शब्दमा सर्छ'), t('Here nothing wakes up. The last consonant is always spoken, it just moves to start the next word. A silent final e does not stop it.', 'यहाँ केही ब्युँझिँदैन। अन्तिम व्यञ्जन सधैं बोलिन्छ, अर्को शब्दको सुरुमा मात्र सर्छ। मौन e ले रोक्दैन।'), `
ave[c] | elle | a veh [kel] | आभे [केल] | with her | उनीसँग
i[l] | a | ee [la] | ई [ला] | he has | ऊसँग छ
e[ll]e | est | eh [leh] | ए [ले] | she is | उनी हुन्
u[n]e | amie | ü [na] mee | यु [ना]मी | a friend (woman) | एक साथी (महिला)
se[pt] | heures | seh [tur] | से [तुर] | seven o'clock | सात बजे
ce[t] | homme | seh [tom] | से [तोम] | this man | यो मानिस
qua[tr]e | enfants | ka [trahn] fahn | का [त्राँ]फाँ | four children | चार बच्चा
no[tr]e | école | noh [tray] kol | नो [त्रे]कोल | our school | हाम्रो विद्यालय`),
  group('drop', 'drop', "'", "le → l'", t('A small word drops its vowel', 'सानो शब्दले आफ्नो स्वर छोड्छ'), t("This one is also written, with an apostrophe. It happens to le, la, je, me, te, se, ce, ne, de, que, and to si before il.", "यो लेखिन्छ पनि, apostrophe (') सँग। le, la, je, me, te, se, ce, ne, de, que मा, र il अघि si मा हुन्छ।"), `
l[e] | ami | [la] mee | [ला]मी | the friend | साथी | l'ami
l[a] | école | [lay] kol | [ले]कोल | the school | विद्यालय | l'école
j[e] | ai | [zhay] | [जे] | I have | मसँग छ | j'ai
j[e] | habite | [zha] beet | [जा]बीत | I live | म बस्छु | j'habite
n[e] | aime pas | [nem] pa | [नेम] पा | do not like | मन पर्दैन | n'aime pas
verre d[e] | eau | vair [doh] | भेर [दो] | glass of water | पानीको गिलास | verre d'eau
qu[e] | il | [keel] | [कील] | that he | कि ऊ | qu'il
s[i] | il vous plaît | [seel] voo pleh | [सील] भू प्ले | please | कृपया | s'il vous plaît`),
  group('glide', 'glide', '〰', 'vowel + vowel', t('Two vowels: keep the voice running', 'दुई स्वर: आवाज नरोक्नुहोस्'), t('No new letter appears. Do not stop your breath between the two vowels: say them in one line, like singing.', 'नयाँ अक्षर आउँदैन। दुई स्वरबीच सास नरोक्नुहोस्: गीत जस्तै एकै लहरमा।'), `
tu | as | tü [a] | त्यु [आ] | you have | तिमीसँग छ
et | elle | ay [el] | ए [एल] | and she | अनि उनी
j'ai | un ami | zhay [uhn] na mee | जे [अँ] नामी | I have a friend | मेरो एक साथी छ
Maya | habite ici | ma ya [a] bee tee see | माया [आ]बी तीसी | Maya lives here | माया यहाँ बस्छिन्`),
]

const pick = (id: string, i: number) => LINK_GROUPS.find((g) => g.id === id)!.links[i]
export const PICTURE_LINKS = [pick('z', 0), pick('n', 0), pick('t', 0), pick('slide', 0), pick('drop', 0)]

/** Number + ans / heures: every number links in its own way */
export const NUMBER_LINKS: [n: number, sound: string, ans: string, ansDev: string, h: string, hDev: string][] = [
  [1, 'n', 'un an', 'अँ नाँ', 'une heure', 'यु नुर'],
  [2, 'z', 'deux ans', 'दु जाँ', 'deux heures', 'दु जुर'],
  [3, 'z', 'trois ans', 'त्र्वा जाँ', 'trois heures', 'त्र्वा जुर'],
  [4, 'tr', 'quatre ans', 'का त्राँ', 'quatre heures', 'का त्रुर'],
  [5, 'k', 'cinq ans', 'सेँ काँ', 'cinq heures', 'सेँ कुर'],
  [6, 'z', 'six ans', 'सी जाँ', 'six heures', 'सी जुर'],
  [7, 't', 'sept ans', 'से ताँ', 'sept heures', 'से तुर'],
  [8, 't', 'huit ans', 'वी ताँ', 'huit heures', 'वी तुर'],
  [9, 'v', 'neuf ans', 'नु भाँ', 'neuf heures', 'नु भुर'],
  [10, 'z', 'dix ans', 'दी जाँ', 'dix heures', 'दी जुर'],
  [20, 't', 'vingt ans', 'भेँ ताँ', 'vingt heures', 'भेँ तुर'],
]

/** Word mixer: any first word with any noun (all masculine, so every pair is correct French) */
export interface First { w: string; sound: string; many: boolean; en: string; np: string; /** pronunciation before a consonant, when it differs from the word alone */ closed?: string }
export const FIRSTS: First[] = [
  { w: 'un', sound: 'n', many: false, en: 'a', np: 'एउटा' },
  { w: 'mon', sound: 'n', many: false, en: 'my', np: 'मेरो' },
  { w: 'bon', sound: 'n', many: false, en: 'good', np: 'राम्रो' },
  { w: 'petit', sound: 't', many: false, en: 'small', np: 'सानो' },
  { w: 'grand', sound: 't', many: false, en: 'big', np: 'ठूलो' },
  { w: 'premier', sound: 'r', many: false, en: 'first', np: 'पहिलो' },
  { w: 'les', sound: 'z', many: true, en: 'the', np: '' },
  { w: 'des', sound: 'z', many: true, en: 'some', np: 'केही' },
  { w: 'mes', sound: 'z', many: true, en: 'my', np: 'मेरा' },
  { w: 'deux', sound: 'z', many: true, en: 'two', np: 'दुई' },
  { w: 'trois', sound: 'z', many: true, en: 'three', np: 'तीन' },
  { w: 'six', sound: 'z', many: true, en: 'six', np: 'छ', closed: 'सी' },
  { w: 'huit', sound: 't', many: true, en: 'eight', np: 'आठ', closed: 'वी' },
  { w: 'dix', sound: 'z', many: true, en: 'ten', np: 'दस', closed: 'दी' },
]
export interface Second { one: string; many: string; type: 'vowel' | 'consonant' | 'wall'; en: [string, string]; np: string }
export const SECONDS: Second[] = [
  { one: 'ami', many: 'amis', type: 'vowel', en: ['friend', 'friends'], np: 'साथी' },
  { one: 'enfant', many: 'enfants', type: 'vowel', en: ['child', 'children'], np: 'बच्चा' },
  { one: 'hôtel', many: 'hôtels', type: 'vowel', en: ['hotel', 'hotels'], np: 'होटल' },
  { one: 'avion', many: 'avions', type: 'vowel', en: ['plane', 'planes'], np: 'हवाईजहाज' },
  { one: 'livre', many: 'livres', type: 'consonant', en: ['book', 'books'], np: 'किताब' },
  { one: 'héros', many: 'héros', type: 'wall', en: ['hero', 'heroes'], np: 'नायक' },
]

/** ‿ = link, ✕ = no link */
export const TRAFFIC: { tone: 'go' | 'maybe' | 'stop'; title: Text; items: [fr: string, en: string, np: string][] }[] = [
  {
    tone: 'go', title: t('Always link: the two words belong together', 'सधैं जोड्नुहोस्: दुई शब्द एउटै समूहका'),
    items: [
      ['les‿enfants', 'article + noun', 'article + नाम'],
      ['nous‿avons', 'pronoun + verb', 'सर्वनाम + क्रिया'],
      ['un grand‿hôtel', 'adjective + noun', 'विशेषण + नाम'],
      ['trois‿amis', 'number + noun', 'अंक + नाम'],
      ['en‿été', 'short word (en, dans, chez, sans) + noun', 'सानो शब्द (en, dans, chez, sans) + नाम'],
      ['très‿utile', 'très + adjective', 'très + विशेषण'],
    ],
  },
  {
    tone: 'maybe', title: t('You choose: more formal with the link', 'तपाईंको इच्छा: जोड्दा औपचारिक'),
    items: [
      ['Il est (‿) à Toronto', 'after est, sont, suis', 'est, sont, suis पछि'],
      ['pas (‿) encore', 'after pas', 'pas पछि'],
      ['trop (‿) occupé', 'after trop, beaucoup', 'trop, beaucoup पछि'],
    ],
  },
  {
    tone: 'stop', title: t('Never link', 'कहिल्यै नजोड्नुहोस्'),
    items: [
      ['un café et ✕ un thé', 'after et (and)', 'et (र) पछि'],
      ['les ✕ héros', 'before an "h wall": héros, haricots, hockey, haut', '"h पर्खाल" अघि: héros, haricots, hockey, haut'],
      ['le ✕ onze mai', 'before onze and oui', 'onze र oui अघि'],
      ['un restaurant ✕ italien', 'after a singular noun', 'एकवचन नामपछि'],
      ['Louis ✕ arrive', 'after a name', 'व्यक्तिको नामपछि'],
    ],
  },
]

/** [z] = a sleeping letter wakes, {k} = a spoken letter slides */
export const LINK_SENTENCES: [marked: string, dev: string, en: string, np: string][] = [
  ['Vous [z] avez deux [z] enfants ?', 'भू जाभे दु जाँफाँ ?', 'Do you have two children?', 'तपाईंका दुई बच्चा छन्?'],
  ['Nous [z] habitons dans [z] un petit [t] appartement.', 'नू जाबीतोँ दाँ जँ पुती तापार्तुमाँ', 'We live in a small apartment.', 'हामी सानो अपार्टमेन्टमा बस्छौं।'],
  ["C'est [t] un bon [n] hôtel.", 'से तँ बो नोतेल', 'It is a good hotel.', 'यो राम्रो होटल हो।'],
  ['Mon [n] avion arrive {v} à dix [z] heures.', 'मोँ नाभ्योँ आरी भा दी जुर', 'My plane arrives at ten.', 'मेरो जहाज दस बजे आइपुग्छ।'],
  ['Quel {l} âge {j} avez-vous ?', 'के ला जाभे भू ?', 'How old are you?', 'तपाईं कति वर्षको हुनुहुन्छ?'],
  ['Il {l} est neuf [v] heures.', 'ई ले नु भुर', 'It is nine o’clock.', 'नौ बज्यो।'],
]

const hear = (s: string, listen: string[]) => quiz(s).map((q, i) => ({ ...q, listen: listen[i] }))
export const LINK_QUIZ = hear(`
Which sound joins the two words? | दुई शब्द कुन आवाजले जोडिए? | z | t | n | no link | les‿amis: s says z. | les‿amis: s = "ज" (z)।
Which sound joins the two words? (a hotel) | दुई शब्द कुन आवाजले जोडिए? (होटल) | t | z | n | no link | grand‿hôtel: d says t. | grand‿hôtel: d = "त"।
Which sound joins the two words? (school) | दुई शब्द कुन आवाजले जोडिए? (विद्यालय) | n | z | t | no link | mon‿école: n moves over. | mon‿école: n सर्‍यो।
Is there a link here? | यहाँ जोड छ? | no link | z | t | n | livres starts with a consonant, so s stays asleep. | livres व्यञ्जनबाट सुरु हुन्छ, s सुतिरहन्छ।
Do you hear "they have" or "they are"? | "सँग छ" कि "हुन्" सुनियो? | they have | they are | they go | ils‿ont: z = have. | ils‿ont: "ज" = सँग छ।
Do you hear "have" or "are"? | "सँग छ" कि "हुन्"? | they are | they have | they do | ils sont: s = are. | ils sont: "स" = हुन्।
Which sound joins neuf and heures? | neuf र heures कुन आवाजले जोडिए? | v | f | n | z | neuf‿heures: f says v. | neuf‿heures: f = "भ" (v)।
Which sound starts the second word? | दोस्रो शब्द कुन आवाजबाट सुरु भयो? | k | z | t | no link | avec elle: the spoken c slides over. | avec elle: बोलिने c अर्को शब्दमा सर्‍यो।
`, ['les amis', 'un grand hôtel', 'mon école', 'les livres', 'ils ont', 'ils sont', 'neuf heures', 'avec elle'])
