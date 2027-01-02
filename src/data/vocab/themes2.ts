// More themed lists: clothes, things at home, money and phone, free time, little words.
// One word per line: French | English | Nepali | priority (1 must know · 2 useful · 3 bonus) | m / f | trick in English | trick in Nepali
// Pictures and examples are in data/vocabExamples/6-more.ts
import type { VocabCategory, VocabList, VocabWord } from './animals'

const words = (groups: Record<string, string>): VocabWord[] =>
  Object.entries(groups).flatMap(([cat, lines]) => lines.trim().split('\n').map((l): VocabWord => {
    const [fr, en, np, p, g, memo, memoNp] = l.split('|').map((x) => x.trim())
    return { cat, fr, say: '', en, np, p: Number(p) as 1 | 2 | 3, g: (g || undefined) as 'm' | 'f' | undefined, memo: memo || undefined, memoNp: memoNp || undefined }
  }))
const cats = (s: string): VocabCategory[] => s.trim().split('\n').map((l) => { const [id, emoji, fr, en, np] = l.split('|').map((x) => x.trim()); return { id, emoji, fr, en, np } })

const clothes: VocabList = {
  id: 'vetements', emoji: '🧥', fr: 'Les vêtements', en: 'Clothes', np: 'लुगाफाटा', lessons: [],
  categories: cats(`
wear|👕|Les vêtements|Everyday clothes|दैनिक लुगा
winter|🧤|L'hiver|For winter|जाडोका लागि
buy|🛍️|Au magasin|In the shop|पसलमा`),
  words: words({
    wear: `
le pantalon|trousers, pants|पाइन्ट|1|m|One pair is singular in French: un pantalon.|एउटा पाइन्ट एकवचन हुन्छ: un pantalon।
la chemise|shirt|कमिज|1|f
la robe|dress|लामो लुगा (ड्रेस)|2|f|robe is a dress, not a bathrobe.|robe भनेको ड्रेस हो, नुहाएपछिको लुगा होइन।
la jupe|skirt|स्कर्ट|2|f
les souliers|shoes|जुत्ता|1|m|In France you will hear "les chaussures".|फ्रान्समा "les chaussures" सुनिन्छ।
les bas|socks|मोजा|2|m|In Québec: des bas. In France: des chaussettes.|क्युबेकमा des bas, फ्रान्समा des chaussettes।
le sac|bag|झोला|1|m
les lunettes|glasses|चस्मा|2|f`,
    winter: `
le manteau|coat|कोट|1|m|-eau is masculine and sounds like ओ.|-eau पुलिङ्ग हो र "ओ" सुनिन्छ।
les bottes|boots|बुट|1|f
les gants|gloves|पन्जा|2|m
le foulard|scarf|गलबन्दी|2|m
le chandail|sweater|स्विटर|2|m|In France: le pull.|फ्रान्समा: le pull।`,
    buy: `
la taille|size|साइज|1|f|Say your size: je fais du M.|आफ्नो साइज: je fais du M।
porter|to wear, to carry|लगाउनु, बोक्नु|1||One verb for "wear" and "carry".|"लगाउनु" र "बोक्नु" दुवैको एउटै क्रिया।
essayer|to try, to try on|लगाएर हेर्नु, प्रयास गर्नु|1||Before je, tu, il and ils the y becomes i: j'essaie.|je, tu, il, ils सँग y बदलिएर i हुन्छ: j'essaie।
la cabine d'essayage|fitting room|लुगा लगाएर हेर्ने कोठा|3|f`,
  }),
}

const things: VocabList = {
  id: 'objets', emoji: '🪑', fr: 'Les objets de la maison', en: 'Things at home', np: 'घरका सामान', lessons: [],
  categories: cats(`
furniture|🛋️|Les meubles|Furniture|फर्निचर
kitchen|🍴|La cuisine|In the kitchen|भान्सामा
use|🔌|Chaque jour|Every day|दैनिक सामान`),
  words: words({
    furniture: `
la table|table|टेबल|1|f
la chaise|chair|कुर्सी|1|f|chaise sounds like the start of "chez".|chaise को सुरु "chez" जस्तै सुनिन्छ।
le lit|bed|ओछ्यान, खाट|1|m|The t is silent: लि.|t मौन: लि।
la lampe|lamp|बत्ती|2|f
le canapé|sofa|सोफा|2|m|In Québec you will also hear "le divan".|क्युबेकमा "le divan" पनि सुनिन्छ।`,
    kitchen: `
le frigo|fridge|फ्रिज|1|m|Short for le réfrigérateur.|le réfrigérateur को छोटो रूप।
l'assiette|plate|प्लेट|1|f
le verre|glass|गिलास|1|m|verre, vert and vers all sound the same.|verre, vert र vers को आवाज एउटै।
la tasse|cup|कप|1|f
la fourchette|fork|काँटा|2|f
le couteau|knife|चक्कु|2|m
la cuillère|spoon|चम्चा|2|f`,
    use: `
la clé|key|चाबी|1|f|Also written clef, same sound.|clef पनि लेखिन्छ, आवाज उही।
le téléphone|telephone|टेलिफोन|1|m
l'ordinateur|computer|कम्प्युटर|1|m
la télévision|television|टेलिभिजन|2|f
le savon|soap|साबुन|2|m|Nepali साबुन and savon come from the same old word.|नेपाली साबुन र savon एउटै पुरानो शब्दबाट आएका हुन्।
la serviette|towel, napkin|तौलिया, न्यापकिन|2|f
la poubelle|garbage bin|फोहोरको भाँडो|2|f|Named after Mr. Poubelle of Paris.|पेरिसका श्रीमान् Poubelle को नामबाट।
le chauffage|heating|हिटिङ|1|m
la laveuse|washing machine|लुगा धुने मेसिन|2|f|In France: la machine à laver.|फ्रान्समा: la machine à laver।`,
  }),
}

const services: VocabList = {
  id: 'services', emoji: '📱', fr: "L'argent, le téléphone et Internet", en: 'Money, phone & internet', np: 'पैसा, फोन र इन्टरनेट', lessons: [],
  categories: cats(`
money|🏦|L'argent|At the bank|बैंकमा
phone|📱|Téléphone et Internet|Phone and internet|फोन र इन्टरनेट
problem|🛠️|Un problème|When there is a problem|समस्या पर्दा`),
  words: words({
    money: `
la monnaie|change, coins|खुद्रा पैसा|1|f|monnaie is small change, not "money" (l'argent).|monnaie खुद्रा हो, "money" (l'argent) होइन।
le chèque|cheque|चेक|2|m
le virement|bank transfer|रकमान्तरण|2|m
le guichet automatique|ATM|एटीएम|1|m
les impôts|taxes|कर|1|m|The hat hides an s: impôt = impost.|टोपीले s लुकाउँछ: impôt = impost।
l'assurance|insurance|बीमा|1|f`,
    phone: `
le mot de passe|password|पासवर्ड|1|m|mot (word) + passe (pass).|mot (शब्द) + passe (पास)।
le forfait|phone plan, package|फोन प्याकेज|2|m
le message|message|सन्देश|1|m
le site Web|website|वेबसाइट|2|m
envoyer|to send|पठाउनु|1||y becomes i: j'envoie, nous envoyons.|y बदलिएर i: j'envoie, nous envoyons।
recevoir|to receive|पाउनु|1||ç keeps the s sound before o: je reçois.|o अघि ç ले स आवाज राख्छ: je reçois।`,
    problem: `
annuler|to cancel|रद्द गर्नु|1
le remboursement|refund|पैसा फिर्ता|2|m
brisé / brisée|broken|बिग्रिएको, फुटेको|1||In France you will hear "cassé".|फ्रान्समा "cassé" सुनिन्छ।
la plainte|complaint|उजुरी|3|f`,
  }),
}

const leisure: VocabList = {
  id: 'loisirs', emoji: '⚽', fr: 'Les loisirs et les fêtes', en: 'Free time & parties', np: 'फुर्सद र उत्सव', lessons: [],
  categories: cats(`
fun|🎬|Les loisirs|Free time|फुर्सद
party|🎂|Les fêtes|Parties and holidays|उत्सव र बिदा
move|🏃|Bouger|Moving|चलफिर`),
  words: words({
    fun: `
la musique|music|सङ्गीत|1|f
le film|film, movie|फिल्म|1|m
le livre|book|किताब|1|m|un livre is a book, une livre is a pound.|un livre किताब, une livre पाउन्ड।
le sport|sport|खेलकुद|1|m|The t is silent: स्पोर.|t मौन: स्पोर।
le jeu|game|खेल|2|m
la chanson|song|गीत|2|f`,
    party: `
la fête|party, holiday|पार्टी, चाड|1|f|The hat hides an s: fête = feast.|टोपीले s लुकाउँछ: fête = feast।
l'anniversaire|birthday|जन्मदिन|1|m
le cadeau|gift|उपहार|1|m
les vacances|holidays, vacation|बिदा|1|f|Always plural in French.|फ्रेन्चमा सधैँ बहुवचन।
inviter|to invite|निम्तो दिनु|2`,
    move: `
jouer|to play|खेल्नु, बजाउनु|1||jouer à + sport, jouer de + instrument.|jouer à + खेल, jouer de + बाजा।
nager|to swim|पौडी खेल्नु|2
courir|to run|दौडिनु|2
marcher|to walk, to work (machine)|हिँड्नु, (मेसिन) चल्नु|1||Ça marche ! also means "OK, it works".|Ça marche ! को अर्थ "हुन्छ" पनि हो।
voyager|to travel|यात्रा गर्नु|1`,
  }),
}

const little: VocabList = {
  id: 'petits-mots', emoji: '🧷', fr: 'Les petits mots', en: 'Little words', np: 'साना शब्द', lessons: [],
  categories: cats(`
place|📍|Où ?|Where?|कहाँ?
often|🔁|Quand ? Combien de fois ?|How often?|कति पटक?
much|⚖️|Combien ?|How much?|कति?`),
  words: words({
    place: `
dans|in, inside|भित्र, मा|1
sur|on|माथि|1||sur = on, sous = under. Listen to the vowel.|sur = माथि, sous = मुनि। स्वर ध्यानले सुन्नुहोस्।
sous|under|मुनि|1
devant|in front of|अगाडि|1
derrière|behind|पछाडि|1
entre|between|बीचमा|2
à côté de|next to|छेउमा|1
chez|at the home of, at (a doctor)|को घरमा, (डाक्टर) कहाँ|1||English has no such word. chez moi = at my place.|chez moi = मेरो घरमा, मकहाँ।
ici|here|यहाँ|1
là-bas|over there|त्यहाँ|2`,
    often: `
toujours|always, still|सधैँ, अझै|1
souvent|often|प्रायः|1
parfois|sometimes|कहिलेकाहीँ|1
rarement|rarely|बिरलै|2
ne … jamais|never|कहिल्यै … न|1
déjà|already|पहिल्यै, भइसक्यो|1
encore|again, still|फेरि, अझै|1`,
    much: `
beaucoup de|a lot of|धेरै|1||After a quantity only "de", never "des".|परिमाणपछि "de" मात्र, "des" कहिल्यै होइन।
un peu de|a little|अलिकति|1
trop de|too much, too many|चाहिनेभन्दा धेरै|1
assez de|enough|पर्याप्त|2
plusieurs|several|थुप्रै|2
tout / toute|all, every|सबै|1`,
  }),
}

export const moreLists: VocabList[] = [clothes, things, services, leisure, little]
