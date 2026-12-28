// Lesson 6 of Unit 0.1, "How to spell in French": words to spell, spelling signs, people for the form game, and quiz questions.
// Text written for this site. The exercises are built from these lists in lib/spelling.ts.
import { quiz } from '../levels/types'

export type SpellTag = 'letter' | 'accent' | 'double' | 'sign'
export const TAGS: { id: SpellTag; icon: string; en: string; np: string }[] = [
  { id: 'letter', icon: '🔤', en: 'Letter names', np: 'अक्षरका नाम' },
  { id: 'accent', icon: '↗️', en: 'Accents', np: 'accent' },
  { id: 'double', icon: '👯', en: 'Double letters', np: 'दोहोरो अक्षर' },
  { id: 'sign', icon: '@', en: 'Signs', np: 'चिन्ह' },
]

export interface SpellWord { w: string; en: string; np: string }
const W = (s: string): SpellWord[] => s.trim().split('\n').map((l) => { const [w, en, np] = l.split(' | '); return { w, en, np } })
export interface SpellGroup { id: string; icon: string; en: string; np: string; words: SpellWord[] }
export const SPELL_GROUPS: SpellGroup[] = [
  { id: 'double', icon: '👯', en: 'Double', np: 'दोहोरो', words: W(`belle | beautiful (she) | राम्री
adresse | address (English has dd) | ठेगाना (अंग्रेजीमा dd)
pomme | apple | स्याउ
lettre | letter | चिठी, अक्षर
appartement | apartment (English has one p) | अपार्टमेन्ट (अंग्रेजीमा एउटा p)
carotte | carrot (English has rr) | गाजर (अंग्रेजीमा rr)
année | year | वर्ष
assurance | insurance | बीमा
immigration | immigration | आप्रवासन
programme | program | कार्यक्रम
poisson | fish | माछा
dessert | dessert | मिठाई`) },
  { id: 'accents', icon: '↗️', en: 'Accents', np: 'accent', words: W(`café | coffee | कफी
père | father | बुबा
forêt | forest | जंगल
garçon | boy | केटा
maïs | corn | मकै
élève | pupil | विद्यार्थी
français | French | फ्रेन्च
hôpital | hospital | अस्पताल
fenêtre | window | झ्याल
reçu | receipt | रसिद
déjà | already | पहिल्यै
goût | taste | स्वाद`) },
  { id: 'names', icon: '🙋', en: 'Names', np: 'नाम', words: W(`Zoé | first name | नाम
Sita | first name | नाम
Emma | first name | नाम
Hélène | first name | नाम
Noëlle | first name | नाम
François | first name | नाम
Jérôme | first name | नाम
Philippe | first name | नाम
Anjali | first name | नाम
Gurung | family name | थर
Shrestha | family name | थर
Pelletier | family name | थर`) },
  { id: 'cities', icon: '🍁', en: 'Cities', np: 'सहर', words: W(`Montréal | city in Québec | क्युबेकको सहर
Québec | city and province | सहर र प्रान्त
Ottawa | capital of Canada | क्यानडाको राजधानी
Lévis | city in Québec | क्युबेकको सहर
Gatineau | city in Québec | क्युबेकको सहर
Trois-Rivières | city in Québec | क्युबेकको सहर
Saint-Jérôme | city in Québec | क्युबेकको सहर
Moncton | city in New Brunswick | न्यु ब्रन्सविकको सहर
Winnipeg | city in Manitoba | म्यानिटोबाको सहर
Halifax | city in Nova Scotia | नोभा स्कोसियाको सहर`) },
  { id: 'codes', icon: '@', en: 'Email, code', np: 'इमेल, कोड', words: W(`H2X 1Y4 | postal code in Montréal | मोन्ट्रियलको पोस्टल कोड
K1P 5M7 | postal code in Ottawa | ओटावाको पोस्टल कोड
R3C 4T3 | postal code in Winnipeg | विनिपेगको पोस्टल कोड
sita@exemple.ca | email | इमेल
emma-roy@exemple.ca | email with a hyphen | हाइफन भएको इमेल
info_club@exemple.ca | email with an underscore | underscore भएको इमेल`) },
]
/** Words that work in games where the wrong answers are misspellings */
export const PLAIN = SPELL_GROUPS.filter((g) => g.id !== 'codes').flatMap((g) => g.words)

/** The chart: what you write, what you say, in Nepali letters, meaning */
export const CHART: { sign: string; say: string; dev: string; en: string; np: string }[] = `é | e accent aigu | उ आक्सोँ एग्यु | line going up | माथि जाने रेखा
è | e accent grave | उ आक्सोँ ग्राभ | line going down | तल झर्ने रेखा
ê | e accent circonflexe | उ आक्सोँ सीर्कोँफ्लेक्स | hat | टोपी
ë | e tréma | उ त्रेमा | two dots | दुई थोप्ला
ç | c cédille | से सेदीय | hook | अंकुसे
LL | deux elle | दु एल | the same letter twice | एउटै अक्षर दुईपटक
A | a majuscule | आ माज्युस्क्युल | capital letter | ठूलो अक्षर
a | a minuscule | आ मीन्युस्क्युल | small letter | सानो अक्षर
- | trait d'union | त्रे द्युन्योँ | hyphen | हाइफन
' | apostrophe | आपोस्त्रोफ | apostrophe | apostrophe
␣ | espace | एस्पास | space | खाली ठाउँ
@ | arobase | आरोबाज | at sign | @ चिन्ह
. | point | प्वाँ | dot | थोप्ला
_ | tiret bas | तीरे बा | underscore | तलको धर्को
œ | e dans l'o | उ दोँ लो | o and e joined: cœur | जोडिएको o र e: cœur`
  .split('\n').map((l) => { const [sign, say, dev, en, np] = l.split(' | '); return { sign, say, dev, en, np } })

/** Invented people for "Fill in the form" */
export const PEOPLE = [
  { prenom: 'Sita', nom: 'Thapa', ville: 'Montréal', code: 'H2X 1Y4', courriel: 'sita@exemple.ca' },
  { prenom: 'Noëlle', nom: 'Côté', ville: 'Trois-Rivières', code: 'G9A 1B2', courriel: 'n.cote@exemple.ca' },
  { prenom: 'Jérôme', nom: 'Pelletier', ville: 'Ottawa', code: 'K1P 5M7', courriel: 'j-pelletier@exemple.ca' },
  { prenom: 'Anjali', nom: 'Gurung', ville: 'Gatineau', code: 'J8X 3R4', courriel: 'anjali_g@exemple.ca' },
]
export type FormField = keyof (typeof PEOPLE)[number]
export const FIELDS: { id: FormField; fr: string; en: string; np: string; lead: string }[] = [
  { id: 'prenom', fr: 'Prénom', en: 'First name', np: 'नाम', lead: "Mon prénom s'écrit" },
  { id: 'nom', fr: 'Nom', en: 'Family name', np: 'थर', lead: "Mon nom s'écrit" },
  { id: 'ville', fr: 'Ville', en: 'City', np: 'सहर', lead: "Ma ville s'écrit" },
  { id: 'code', fr: 'Code postal', en: 'Postal code', np: 'पोस्टल कोड', lead: 'Mon code postal, c’est' },
  { id: 'courriel', fr: 'Courriel', en: 'Email', np: 'इमेल', lead: 'Mon courriel, c’est' },
]

const Q = (tag: SpellTag, s: string) => quiz(s).map((q) => ({ ...q, tag }))
/** The first 10 are the quick quiz; the full test draws from all of them */
export const SPELL_QUIZ = [
  ...Q('accent', `How do you spell é aloud? | é कसरी हिज्जे गर्ने? | e accent aigu | accent aigu e | e accent grave | Letter first, then the accent. | पहिले अक्षर, अनि accent।
« e tréma » is… | « e tréma » = … | ë | ê | è | Tréma = two dots. | tréma = दुई थोप्ला।
How do you spell the ç of « garçon »? | « garçon » को ç कसरी हिज्जे गर्ने? | c cédille | s cédille | c accent aigu | The letter is c, and the hook is the cédille. | अक्षर c हो, अंकुसे cédille।`),
  ...Q('double', `« belle » is spelled… | « belle » को हिज्जे… | b, e, deux L, e | b, e, L, e | b, deux E, L, e | LL together: say « deux L ». | LL सँगै: « deux L » भन्नुहोस्।
Which word is « p, o, i, deux S, o, n »? | « p, o, i, deux S, o, n » कुन शब्द हो? | poisson (fish) | poison (poison) | pois (pea) | Two S = स: poisson. One S = ज़: poison. | दुई S = स: poisson। एउटा S = ज़: poison।
Which one is the French spelling? | फ्रेन्च हिज्जे कुन हो? | adresse | address | adrese | One d, then two s, and an e at the end. | एउटा d, दुई s, अन्त्यमा e।`),
  ...Q('sign', `What is « arobase »? | « arobase » के हो? | @ | . | - | You need it for your email. | इमेलमा चाहिन्छ।
« trait d'union » is… | « trait d'union » = … | - | _ | . | It is in Anne-Marie and Trois-Rivières. | Anne-Marie र Trois-Rivières मा हुन्छ।`),
  ...Q('letter', `The clerk asks « Comment ça s'écrit ? » You… | कर्मचारीले « Comment ça s'écrit ? » सोधे। तपाईं… | spell the word | say your age | say goodbye | "How is that written?" | "यो कसरी लेखिन्छ?"
You hear « gé ». You write… | « gé » सुन्नुभयो। लेख्ने… | G | J | D | G is जे in French. J is जी. | फ्रेन्चमा G = जे, J = जी।`),
  ...Q('accent', `Which name is « z, o, e accent aigu »? | « z, o, e accent aigu » कुन नाम? | Zoé | Zoë | Zoè | aigu = the line goes up. | aigu = रेखा माथि।
How do you write « school » in French? | फ्रेन्चमा « विद्यालय » कसरी लेख्ने? | école | ècole | ecole | It starts with é: e accent aigu. | é बाट सुरु: e accent aigu।`),
  ...Q('double', `Why is there no accent on the first e of « lettre »? | « lettre » को पहिलो e मा किन accent छैन? | a double letter follows | it is silent | it is a name | A double consonant already opens the e: elle, cette, lettre. | दोहोरो व्यञ्जनले e पहिल्यै खोल्छ: elle, cette, lettre।
Which one is the French spelling? | फ्रेन्च हिज्जे कुन हो? | carotte | carrot | carrote | One r, two t. English does the opposite. | एउटा r, दुई t। अंग्रेजीमा उल्टो।
How do you spell « Emma »? | « Emma » कसरी हिज्जे गर्ने? | e, deux M, a | e, M, a | deux E, M, a | MM = « deux M ». | MM = « deux M »।`),
  ...Q('sign', `In an email, « point » is… | इमेलमा « point » = … | . | , | : | exemple « point » ca = exemple.ca | exemple « point » ca = exemple.ca
« majuscule » means… | « majuscule » को अर्थ… | capital letter | small letter | double letter | A majuscule = A. Small is minuscule. | A majuscule = A। सानो = minuscule।`),
  ...Q('letter', `Not clear on the phone. You say « V … ville ». | फोनमा स्पष्ट भएन। « V … ville » भन्ने। | comme | avec | et | V comme ville = V as in "ville". | V comme ville = ville को V।`),
]
