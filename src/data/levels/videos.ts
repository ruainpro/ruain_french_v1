// Video lessons for each topic: "The perfect French with Dylane" on YouTube (free, explained in English).
// Every id was checked against YouTube's own title when it was added.
export interface Video { id: string; title: string }
const v = (s: string): Video[] => s.trim().split('\n').map((l) => { const [id, title] = l.split(' | '); return { id: id.trim(), title } })

export const CHANNEL = 'The perfect French with Dylane'
export const VIDEOS: Record<string, Video[]> = {
  // A0
  alphabet: v(`zzGVV5fG6Ec | The French alphabet
SIUx1OF0zIY | How to spell in French
pLEKDUPjANs | é: accent aigu
RUOQxWz500g | è: accent grave
i0UjhQBadr0 | ê: accent circonflexe
krOkv7KoZu4 | ë and ç`),
  voyelles: v(`a0qPvXdLkXs | U and OU
pVSE1MihOek | A
2CgN8BTMGGQ | I and Y
oCkvHe5H3HE | O, Ô, AU, EAU
UXHpF1T-2Gs | OI`),
  'les-e': v(`9XnE0yBimbU | The letter E
dbD-A4SsvwI | 6 ways to get the sound É
67cH_6oWKAQ | The sound È
k2YxHJAmJG4 | EU and ŒU`),
  nasales: v(`7JHRPmFwjmA | ON
PolfzaLGJns | AN, AM, EN, EM
R6fEqMYl0lg | IN, IM, AIN, EIN
qJp9nvXTza8 | UN, UM
vRa6kBfSnVk | IEN
M4vWyXDDeAk | OIN`),
  consonnes: v(`zk_JgOjOXFc | C: when it is s, g or k
jQzYHHAoffk | G
mbfoFj1zOQ4 | J
E9tabNjTDas | CH
N80AlAmYl2s | S and Z
wVmKR0uvAko | K and Q
1L8j3mJfsuU | H`),
  graphies: v(`IwWnzxii4rI | IL and ILLE
-F2qAucP5EI | AIL and AILLE
VsnBqibxOjQ | EIL, EILLE, AY
J29bGpIOnIg | OUILLE
XL7eDWU5d1E | N and GN
7Vu7oOLdKZU | T, TIEN, TION`),
  rythme: v(`qJagrntKXbY | The French R
RO6oP8gJBvU | Word stress
J04D8H0RSGI | Reading practice 1: spring
Lru_Y5NM-5c | Reading practice 3: Canada`),
  sons: v(`7bjno3LPyfA | Silent letters
SMxkYAoM6zs | When to link words
7LKpZL_lHWU | Contractions (élision)`),
  saluer: v(`eAh7LEfgs0I | 6 ways to say bonjour
93_3fPeMqxc | 15 ways to say goodbye
iWgRpYEmm4Q | 10 ways to say thank you
eymjKrLXdoI | 10 ways to say "you are welcome"`),
  'tu-vous': v('nyfRpRnyXmw | Subject pronouns, tu or vous'),
  nombres: v('xAkcc7Eq_iw | How to count from 1 to 1000'),
  survie: v(`D7ylvgV-Oic | 13 ways to say yes
s4_4Adwpmxc | 10 ways to say no
NZpWkuG4Bb0 | 25 expressions you should know`),
  // A1
  pronoms: v('nyfRpRnyXmw | Subject pronouns, on or nous\nrYVhuQeYTik | How to build a sentence'),
  etre: v('HyLhynKn1EU | Être in the present'),
  nationalite: v('pbcwY7btwZU | Countries, nationalities and languages\nC3nQDGEXqpw | Jobs'),
  'cest-ilest': v("JbCDNEs6gQY | C'est, ce sont or il est"),
  avoir: v('JFBw0-d1z48 | Avoir in the present'),
  'avoir-expressions': v('YgMwOKHqa_w | 20 expressions with avoir'),
  genre: v('_uhFV3lD_wg | Masculine and feminine nouns'),
  articles: v('DSiG8mYiwkI | Un, une, des\nOCs_5X5c0YA | Le, la, les'),
  pluriel: v('TZOvVRVnt9I | How to make a noun plural'),
  adjectifs: v('LS8MoEdb9zY | Where to place the adjective\nSiiG7asg67M | Colours'),
  possessifs: v('mikQZVl13VY | Mon, ma, mes'),
  demonstratifs: v('QaVuJI6Mkv0 | Ce, cet, cette, ces'),
  'verbes-er': v('5WiTJJ4N2jQ | Regular -er verbs\n3pCKrfQ07Fw | When to use the present'),
  'boot-verbes': v('NWMYu2-9JGw | Irregular -er verbs'),
  negation: v('40ZnnWck0Zk | Ne … pas and more'),
  questions: v('AX7q5imc2jk | How to ask a yes / no question'),
  'mots-questions': v('7n5OLZQvb4A | Quand, comment, pourquoi, où, combien\nfn8pOg7EjaM | Qui, que, quoi\nDZlrUNxG_ZA | Quel and lequel'),
  pronominaux: v('AwcaupnQGiY | Reflexive verbs'),
  heure: v('VHhUnT7bQqU | Time, measurements and quantities'),
  date: v('FsrTcqek5A4 | Prepositions of time\nVHhUnT7bQqU | Time and dates vocabulary'),
  meteo: v('wfjvSp6RP2Q | The weather\nVX7P-HKMfus | Impersonal verbs (il pleut, il faut)'),
  'ily-a-prepositions': v('nJhG9eFlD8o | Il y a\nZU8kRRX_vX8 | Prepositions of place'),
  contractions: v('tfeHqlVtepo | The preposition à\n0hYbqzB4saQ | The preposition de'),
  'aller-venir': v('wh1G9oaoTBI | Aller\n3uuOdA8TKtA | Venir and tenir'),
  pays: v('DS4n5KH48mQ | Aller + au, à la, en, chez\nirC5wFkFVwA | The preposition en'),
  faire: v('UiEURtoohCM | Faire\n5-jSzH92sdA | Jouer à, jouer de, faire de'),
  partitif: v('9rufc-nQj_M | Du, de la, des\nJP3sUHzDVYY | Food and drinks'),
  'verbes-ir-re': v('k7dcdWrgJ1s | -ir verbs\nPBoDSaoCtgU | -re verbs\ne-FR0sGT_H0 | Irregular -ir verbs'),
  'prendre-boire': v('dx_kMl7GFnA | Prendre\nIZugiOgPP4o | Mettre and battre'),
  'vouloir-pouvoir-devoir': v('2SdjK6S0zn8 | Devoir, vouloir, pouvoir'),
  'futur-proche': v('UlW3OHHkD5I | Going to: the futur proche'),
  'passe-compose': v('Eu9LgpItHR0 | How to build the passé composé'),
  toniques: v('11KUkGmjZ30 | Moi, toi, lui, elle…'),
  connecteurs: v('HIoW_gfFpGA | Mais, ou, et, donc, car…'),
  comparer: v('Ne431tdamsk | Comparative and superlative'),
  imperatif: v('MSCraoKtEAs | The imperative'),
  // A2
  'pc-avoir': v('muVni0GxE48 | Passé composé with avoir\n53Zl79_stIE | When the past participle agrees'),
  'pc-etre': v('iUBHlOT48w0 | Passé composé with être\nT1m5Vb2tuTo | Passé composé of reflexive verbs\nPDOCM0Qa7Hw | Negation and questions'),
  imparfait: v('CFSZqYHqnvA | How to build the imparfait\nxGjBJBPCtMA | When to use the imparfait'),
  'pc-ou-imparfait': v('CpRgC8zjGlY | Both in the same sentence\nDdKvg5v9G_0 | Passé composé or imparfait: full course\n0X9h1Ql_nMY | When to use the passé composé'),
  'passe-recent': v('fZQPc0pd4PU | Venir de: the recent past'),
  'futur-simple': v('ia3ASXXuAsA | The futur simple'),
  cod: v('aIvAR6GVz48 | Direct object pronouns'),
  coi: v('8m2IKjm8k7U | Indirect object pronouns'),
  'y-en': v('K066-1c-48Q | Object pronouns, y and en together'),
  relatifs: v('qDlBFrgIUKI | Qui, que, dont, où'),
  superlatif: v('Ne431tdamsk | Comparative and superlative\ns5pGmxfoO4I | Bon or bien'),
  durees: v('FsrTcqek5A4 | Prepositions of time\nnJhG9eFlD8o | Il y a = ago'),
  conditionnel: v('lfvXXk6nU_0 | The conditional'),
  adverbes: v('oMrL8Lph9dY | Adverbs\nAqF1NyyYytU | Where to place adverbs\nzWoYCud79Bw | Déjà, jamais, encore, toujours'),
  'quelquun-personne': v('KpIjnPMBck8 | Indefinite pronouns\n40ZnnWck0Zk | Ne … pas and more'),
  // Planned topics of B1 and B2: the key is the French title in the plan
  'Le subjonctif présent': v('f6GhTfztmX0 | How to form the subjunctive\ng4RTOqFjfsU | When to use the subjunctive\ng2vINYhNRwE | The subjunctive made easy'),
  'Si + imparfait, conditionnel': v('lfvXXk6nU_0 | The conditional'),
  'Le plus-que-parfait': v('jaDCV37skV0 | The plus-que-parfait'),
  'Dont, ce qui, ce que': v('lPDiYnYqQ2I | Ce qui, ce que, ce dont'),
  'Le gérondif': v('9drC7kPyJ_Q | Present participle and gérondif'),
  'La voix passive': v('fRX5_pP8usM | The passive voice'),
  'Si + plus-que-parfait': v('o-hxMuZwVzI | The past conditional'),
  'Lequel, auquel, duquel': v('qDlBFrgIUKI | Relative pronouns and lequel'),
}

/** Page of the learner's PDF guide that lists each topic */
export const BOOK_PAGE: Record<string, number> = {
  'alphabet': 9,
  'voyelles': 9,
  'les-e': 9,
  'nasales': 9,
  'consonnes': 10,
  'graphies': 9,
  'rythme': 10,
  'sons': 9,
  'saluer': 16,
  'tu-vous': 11,
  'nombres': 12,
  'survie': 16,
  'pronoms': 11,
  'etre': 11,
  'nationalite': 15,
  'cest-ilest': 12,
  'avoir': 11,
  'avoir-expressions': 16,
  'genre': 11,
  'articles': 11,
  'pluriel': 11,
  'adjectifs': 13,
  'possessifs': 12,
  'demonstratifs': 12,
  'verbes-er': 11,
  'boot-verbes': 11,
  'negation': 12,
  'questions': 13,
  'mots-questions': 13,
  'pronominaux': 11,
  'heure': 15,
  'date': 12,
  'meteo': 15,
  'ily-a-prepositions': 12,
  'contractions': 12,
  'aller-venir': 11,
  'pays': 12,
  'faire': 11,
  'partitif': 11,
  'verbes-ir-re': 11,
  'prendre-boire': 11,
  'vouloir-pouvoir-devoir': 11,
  'futur-proche': 13,
  'passe-compose': 12,
  'toniques': 13,
  'connecteurs': 14,
  'comparer': 13,
  'imperatif': 13,
  'pc-avoir': 12,
  'pc-etre': 12,
  'imparfait': 13,
  'pc-ou-imparfait': 13,
  'passe-recent': 13,
  'futur-simple': 13,
  'cod': 13,
  'coi': 13,
  'y-en': 13,
  'relatifs': 14,
  'superlatif': 13,
  'durees': 12,
  'conditionnel': 13,
  'adverbes': 14,
  'quelquun-personne': 14,
  'Le subjonctif présent': 14,
  'Si + imparfait, conditionnel': 13,
  'Le plus-que-parfait': 14,
  'Dont, ce qui, ce que': 14,
  'Le gérondif': 14,
  'La voix passive': 14,
  'Si + plus-que-parfait': 14,
  'Lequel, auquel, duquel': 14,
}
