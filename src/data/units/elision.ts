// Unit 0.2, lesson 8 "Contractions (élision)": every line is « small word + next word | result | meaning ».
// The machine, the tutor, the games and the test are all built from these lines. In the result, ( ) = silent and · = syllable. Text written for this site.
import { quiz, t, type Row, type Text } from '../levels/types'
import { pat, type Pattern, type Sign } from './wordbank'

export type ElisionTag = 'je' | 'le' | 'que' | 'no'
export const ELISION_TAGS: { id: ElisionTag; icon: string; en: string; np: string }[] = [
  { id: 'je', icon: '🙋', en: "j' n' m' t' s'", np: "j' n' m' t' s'" },
  { id: 'le', icon: '🏠', en: "l' and d'", np: "l' र d'" },
  { id: 'que', icon: '❓', en: "c' qu' s'il", np: "c' qu' s'il" },
  { id: 'no', icon: '✋', en: 'No cut', np: 'नकाट्ने' },
]

export interface Combo {
  a: string
  b: string
  out: string
  en: string
  np: string
  tag: ElisionTag
  /** cut: le + ami = l'ami · keep: le + haricot · swap: ma + amie = mon amie */
  kind: 'cut' | 'keep' | 'swap'
  /** What people write when they forget the rule, or use it where they should not */
  cutForm: string
  keepForm: string
  pattern: string
  why: Text
}
export const COMBOS: Combo[] = []
const p = (tag: ElisionTag, id: string, name: Text, why: Text, lines: string): Pattern => {
  const rows = lines.trim().split('\n').map((l) => l.split(' | '))
  const made = pat(id, name, why, rows.map(([, syl, en, np]) => [syl, en, np].join(' | ')).join('\n'))
  rows.forEach(([ab], i) => {
    const [a, b] = ab.split(' + ')
    const { fr: out, en, np } = made.words[i]
    const cutForm = `${a.slice(0, -1)}'${b}`
    const keepForm = `${a} ${b}`
    COMBOS.push({ a, b, out, en, np, tag, kind: out === cutForm ? 'cut' : out === keepForm ? 'keep' : 'swap', cutForm, keepForm, pattern: id, why })
  })
  return made
}
const sign = (id: string, s: string, name: Text, patterns: Pattern[]): Sign => ({ id, sign: s, hot: "'", kind: 'accent', name, how: [], patterns })

export const ELISION_SIGNS: Sign[] = [
  sign('l', "l'", t('le and la', 'le र la'), [
    p('le', 'l-m', t("le → l'", "le → l'"), t("le + vowel: the e goes, and l' joins the next word. A silent h counts as a vowel.", "le + स्वर: e हट्छ, l' अर्को शब्दमा जोडिन्छ। मौन h स्वर नै मानिन्छ।"), `
le + ami | l'a·mi | the friend (man) | साथी (पुरुष)
le + hôtel | l'(h)ô·tel | the hotel | होटल
le + hôpital | l'(h)ô·pi·tal | the hospital | अस्पताल
le + argent | l'ar·gen(t) | the money | पैसा
le + appartement | l'a·ppar·te·men(t) | the apartment | अपार्टमेन्ट
le + homme | l'(h)omm(e) | the man | मानिस
le + hiver | l'(h)i·ver | winter | जाडो याम
le + autobus | l'au·to·bus | the bus | बस`),
    p('le', 'l-f', t("la → l'", "la → l'"), t("la loses its a in the same way. Now you cannot see if the word is masculine or feminine, so learn it with un or une: une école.", "la को a पनि त्यसै हट्छ। अब पुलिङ्ग कि स्त्रीलिङ्ग देखिँदैन, त्यसैले un वा une सँग सिक्नुहोस्: une école।"), `
la + amie | l'a·mi(e) | the friend (woman) | साथी (महिला)
la + école | l'é·col(e) | the school | विद्यालय
la + eau | l'eau | the water | पानी
la + heure | l'(h)eur(e) | the hour, the time | घण्टा, समय
la + adresse | l'a·dress(e) | the address | ठेगाना
la + assurance | l'a·ssu·ranc(e) | the insurance | बीमा
la + épicerie | l'é·pi·c(e)·ri(e) | the grocery store | किराना पसल
la + idée | l'i·dé(e) | the idea | विचार`),
    p('le', 'l-v', t("l' before a verb", "क्रियाअघि l'"), t("le and la also mean him, her or it. Before a verb with a vowel they become l' too.", "le र la को अर्थ उसलाई, त्यसलाई पनि हुन्छ। स्वरबाट सुरु हुने क्रियाअघि यी पनि l' हुन्छन्।"), `
je le + aime | je l'aim(e) | I love him | म उसलाई माया गर्छु
je la + écoute | je l'é·cout(e) | I listen to her | म उनको कुरा सुन्छु
tu le + as | tu l'a(s) | you have it | तिमीसँग त्यो छ`),
  ]),
  sign('j', "j'", t('je', 'je'), [
    p('je', 'j', t("je → j'", "je → j'"), t("je before a vowel is always j'. You will use this one every day.", "स्वरअघि je सधैँ j'। यो दिनहुँ चाहिन्छ।"), `
je + ai | j'ai | I have | मसँग छ
je + aime | j'aim(e) | I like, I love | मलाई मन पर्छ
je + habite | j'(h)a·bit(e) | I live (somewhere) | म बस्छु
je + arrive | j'a·rriv(e) | I am arriving | म आइपुग्दै छु
je + étudie | j'é·tu·di(e) | I study | म पढ्छु
je + écoute | j'é·cout(e) | I listen | म सुन्छु
je + attends | j'a·tten(ds) | I am waiting | म पर्खिँदै छु
je + y vais | j'y vai(s) | I am going there | म त्यहाँ जाँदै छु`),
  ]),
  sign('n', "n'", t('ne', 'ne'), [
    p('je', 'n', t("ne → n'", "ne → n'"), t("In a negative sentence, ne becomes n' before a vowel: je n'ai pas.", "नकारात्मक वाक्यमा स्वरअघि ne → n': je n'ai pas।"), `
je ne + ai pas | je n'ai pa(s) | I do not have | मसँग छैन
je ne + aime pas | je n'aim(e) pa(s) | I do not like | मलाई मन पर्दैन
il ne + est pas | il n'e(st) pa(s) | he is not | ऊ होइन
il ne + a pas | il n'a pa(s) | he does not have | ऊसँग छैन
il ne + y a pas | il n'y a pa(s) | there is not | त्यहाँ छैन
nous ne + avons pas | nou(s) n'a·von(s) pa(s) | we do not have | हामीसँग छैन`),
  ]),
  sign('mts', "m' t' s'", t('me, te, se', 'me, te, se'), [
    p('je', 'mts', t("me, te, se → m', t', s'", "me, te, se → m', t', s'"), t("me, te and se lose their e too: je m'appelle.", "me, te, se को e पनि हट्छ: je m'appelle।"), `
je me + appelle | je m'a·ppell(e) | my name is | मेरो नाम … हो
tu te + appelles | tu t'a·ppell(es) | your name is | तिम्रो नाम … हो
il se + appelle | il s'a·ppell(e) | his name is | उसको नाम … हो
elle se + habille | ell(e) s'(h)a·bill(e) | she gets dressed | उनी लुगा लगाउँछिन्
je te + aime | je t'aim(e) | I love you | म तिमीलाई माया गर्छु
elle me + aide | ell(e) m'aid(e) | she helps me | उनी मलाई सघाउँछिन्`),
  ]),
  sign('d', "d'", t('de', 'de'), [
    p('le', 'd', t("de → d'", "de → d'"), t("de before a vowel is d': of water, of money, from Ottawa.", "स्वरअघि de → d': पानीको, पैसाको, ओटावाबाट।"), `
un verre de + eau | un verr(e) d'eau | a glass of water | एक गिलास पानी
pas de + argent | pa(s) d'ar·gen(t) | no money | पैसा छैन
beaucoup de + amis | beau·cou(p) d'a·mi(s) | many friends | धेरै साथी
près de + ici | prè(s) d'i·ci | near here | यहाँनजिक
de + accord | d'a·ccor(d) | OK, agreed | हुन्छ, ठिक छ
de + Ottawa | d'O·tta·wa | from Ottawa | ओटावाबाट
de + où | d'où | from where | कहाँबाट`),
  ]),
  sign('c', "c'", t('ce', 'ce'), [
    p('que', 'c', t("ce + est → c'est", "ce + est → c'est"), t("ce loses its e before the verb être: c'est, c'était.", "être क्रियाअघि ce को e हट्छ: c'est, c'était।"), `
ce + est | c'e(st) | it is, this is | यो … हो
ce + était | c'é·tai(t) | it was | त्यो … थियो
ce + est ça | c'e(st) ça | that is right | हो, त्यही हो
ce + est combien | c'e(st) com·bien | how much is it | कति हो`),
  ]),
  sign('qu', "qu'", t('que', 'que'), [
    p('que', 'qu', t("que → qu'", "que → qu'"), t("que and every word that ends in que: parce que, jusque, lorsque, quelque.", "que र que मा सकिने सबै शब्द: parce que, jusque, lorsque, quelque।"), `
que + il | qu'il | that he | कि ऊ
que + elle | qu'ell(e) | that she | कि उनी
que + est-ce que c'est | qu'e(st)-c(e) que c'e(st) | what is it | यो के हो
parce que + il | par·c(e) qu'il | because he | किनभने ऊ
jusque + à | jus·qu'à | until, as far as | सम्म
lorsque + il | lors·qu'il | when he | जब ऊ
quelque + un | quel·qu'un | someone | कोही`),
  ]),
  sign('si', "s'il", t('si + il', 'si + il'), [
    p('que', 'si', t('si + il, ils only', 'si + il, ils मात्र'), t("si loses its i only before il and ils, because the same vowel comes twice. With elle and on it stays: si elle.", "si को i केवल il र ils अघि हट्छ, किनभने उही स्वर दुईपटक आउँछ। elle र on सँग रहन्छ: si elle।"), `
si + il | s'il | if he | यदि ऊ
si + ils | s'il(s) | if they | यदि उनीहरू
si + il vous plaît | s'il vou(s) plaî(t) | please | कृपया`),
    p('no', 'si-no', t('si + elle, on: no cut', 'si + elle, on: नकाट्ने'), t('si keeps its i before every word except il and ils.', 'il र ils बाहेक सबै शब्दअघि si को i रहन्छ।'), `
si + elle | si ell(e) | if she | यदि उनी
si + on | si on | if we, if people | यदि हामी`),
  ]),
  sign('no', '✋', t('do not cut', 'नकाट्नुहोस्'), [
    p('no', 'h-asp', t('special h', 'विशेष h'), t('A few h words block the cut. The h is still silent. Learn them with le or la.', 'केही h शब्दले काट्न दिँदैनन्। h मौन नै रहन्छ। le वा la सँगै सिक्नुहोस्।'), `
le + hockey | le (h)o·ckey | hockey | हक्की
le + haricot | le (h)a·ri·co(t) | the bean | सिमी
le + héros | le (h)é·ro(s) | the hero | नायक
la + honte | la (h)ont(e) | shame | लाज`),
    p('no', 'num', t('onze, huit, oui, yaourt', 'onze, huit, oui, yaourt'), t('These words refuse the cut too: le huit mai, le onze juin.', 'यी शब्दले पनि काट्न दिँदैनन्: le huit mai, le onze juin।'), `
le + huit mai | le (h)uit mai | the 8th of May | मे ८
le + onze juin | le onz(e) juin | the 11th of June | जुन ११
le + oui | le oui | the yes | "हो"
le + yaourt | le ya·our(t) | the yogurt | दही`),
    p('no', 'other', t('tu, qui, elle, une', 'tu, qui, elle, une'), t('These words keep all their letters in writing: tu as, qui est là. In fast speech you will hear « t’as », but do not write it in the exam.', 'लेख्दा यी शब्दका सबै अक्षर रहन्छन्: tu as, qui est là। छिटो बोल्दा « t’as » सुनिन्छ, तर परीक्षामा नलेख्नुहोस्।'), `
tu + as | tu a(s) | you have | तिमीसँग छ
qui + est là | qui e(st) là | who is there | को हो त्यहाँ
elle + arrive | ell(e) a·rriv(e) | she is arriving | उनी आइपुग्दै छिन्
une + amie | un(e) a·mi(e) | a friend (woman) | एक साथी (महिला)`),
    p('no', 'swap', t('ma → mon, ce → cet', 'ma → mon, ce → cet'), t('ma, ta, sa and ce (this) do not take an apostrophe. They change: mon amie, cet hôtel.', 'ma, ta, sa र ce (यो) मा apostrophe लाग्दैन। शब्द नै बदलिन्छ: mon amie, cet hôtel।'), `
ma + amie | mon a·mi(e) | my friend (woman) | मेरी साथी
ta + école | ton é·col(e) | your school | तिम्रो विद्यालय
sa + adresse | son a·dress(e) | his or her address | उसको ठेगाना
ce + hôtel | cet (h)ô·tel | this hotel | यो होटल
ce + homme | cet (h)omm(e) | this man | यो मानिस`),
  ]),
]

/** Three phrases that differ by one small sound: which one do you hear? */
export const HEAR: { set: string[]; tag: ElisionTag; en: string; np: string }[] = `j'aime ; je l'aime ; je t'aime | je | I like / I love him / I love you | मन पर्छ / उसलाई माया / तिमीलाई माया
je m'appelle ; tu t'appelles ; il s'appelle | je | my / your / his name is | मेरो / तिम्रो / उसको नाम
il n'a pas ; il a ; il n'est pas | je | he has not / he has / he is not | छैन / छ / होइन
j'ai ; je n'ai pas ; tu as | je | I have / I have not / you have | मसँग छ / छैन / तिमीसँग छ
l'ami ; les amis ; un ami | le | the friend / the friends / a friend | साथी / साथीहरू / एक साथी
l'école ; les écoles ; des écoles | le | the school / the schools / some schools | विद्यालय / विद्यालयहरू / केही विद्यालय
d'accord ; d'abord ; d'où | le | OK / first / from where | हुन्छ / पहिले / कहाँबाट
qu'il ; qu'elle ; qui | que | that he / that she / who | कि ऊ / कि उनी / को
s'il ; si elle ; si on | que | if he / if she / if we | यदि ऊ / यदि उनी / यदि हामी
c'est ; c'était ; ce sont | que | it is / it was / these are | हो / थियो / यी हुन्`
  .split('\n').map((l) => { const [set, tag, en, np] = l.split(' | '); return { set: set.split(' ; '), tag: tag as ElisionTag, en, np } })

/** right sentence | the same with a mistake | tag | meaning */
export const JUDGE: { good: string; bad: string; tag: ElisionTag; en: string; np: string }[] = `J'aime le café. | Je aime le café. | je | I like coffee. | मलाई कफी मन पर्छ।
Je m'appelle Sita. | Je me appelle Sita. | je | My name is Sita. | मेरो नाम Sita हो।
Je n'ai pas le temps. | Je ne ai pas le temps. | je | I do not have time. | मसँग समय छैन।
L'école est fermée. | La école est fermée. | le | The school is closed. | विद्यालय बन्द छ।
Tu as l'heure ? | Tu as la heure ? | le | Do you have the time? | कति बज्यो?
Elle habite près d'ici. | Elle habite près de ici. | le | She lives near here. | उनी यहाँनजिक बस्छिन्।
S'il pleut, je reste. | Si il pleut, je reste. | que | If it rains, I stay. | पानी परे म बस्छु।
Qu'est-ce que c'est ? | Que est-ce que c'est ? | que | What is it? | यो के हो?
Le hockey, c'est rapide. | L'hockey, c'est rapide. | no | Hockey is fast. | हक्की छिटो हुन्छ।
Si elle appelle, je réponds. | S'elle appelle, je réponds. | no | If she calls, I answer. | उनले फोन गरे म उठाउँछु।
C'est mon amie Léa. | C'est ma amie Léa. | no | This is my friend Léa. | यो मेरी साथी Léa हो।
Qui est là ? | Qu'est là ? | no | Who is there? | को हो त्यहाँ?`
  .split('\n').map((l) => { const [good, bad, tag, en, np] = l.split(' | '); return { good, bad, tag: tag as ElisionTag, en, np } })

/** Sentences to say in one breath. {e} = the vowel that is hiding */
const sentences = (s: string) => s.split('\n').map((l) => l.split(' | ') as unknown as Row)
export const READ: Row[] = sentences(`J{e}'ai rendez-vous à l{e}'hôpital. | I have an appointment at the hospital. | मेरो अस्पतालमा भेटघाट छ।
Je n{e}'ai pas d{e}'argent. | I do not have any money. | मसँग पैसा छैन।
J{e}'habite près d{e}'ici. | I live near here. | म यहाँनजिक बस्छु।
S{i}'il vous plaît, un verre d{e}'eau. | A glass of water, please. | कृपया, एक गिलास पानी।
Qu{e}'est-ce qu{e}'il fait ? | What is he doing? | ऊ के गर्दै छ?
C{e}'est l{a}'adresse de l{a}'école. | It is the address of the school. | यो विद्यालयको ठेगाना हो।
Il s{e}'appelle Omar et il n{e}'est pas ici. | His name is Omar and he is not here. | उसको नाम Omar हो र ऊ यहाँ छैन।
J{e}'attends l{e}'autobus. | I am waiting for the bus. | म बस पर्खिँदै छु।`)
export const STORY: Row[] = sentences(`Je m{e}'appelle Anna et j{e}'habite à Ottawa. | My name is Anna and I live in Ottawa. | मेरो नाम Anna हो र म ओटावामा बस्छु।
J{e}'ai un ami, il s{e}'appelle Omar. | I have a friend, his name is Omar. | मेरो एक साथी छ, उसको नाम Omar हो।
Il n{e}'aime pas l{e}'hiver. | He does not like winter. | उसलाई जाडो याम मन पर्दैन।
C{e}'est l{e}'anniversaire d{e}'Omar. | It is Omar's birthday. | Omar को जन्मदिन हो।
S{i}'il n{e}'a pas d{e}'argent, j{e}'achète le gâteau. | If he has no money, I buy the cake. | ऊसँग पैसा छैन भने म केक किन्छु।`)

const Q = (tag: ElisionTag, s: string) => quiz(s).map((q) => ({ ...q, tag }))
/** The first 10 are the quick quiz; the full test draws from all of them */
export const ELISION_QUIZ = [
  ...Q('je', `je + aime = ? | = | j'aime | je aime | jaime | e and ai crash, so je loses its e and takes an apostrophe. | e र ai ठोक्किन्छन्, त्यसैले je को e हट्छ र apostrophe आउँछ।
Which word is hiding in « je m'appelle »? | « je m'appelle » मा कुन शब्द लुकेको छ? | me | ma | mon | me + appelle = m'appelle. | me + appelle = m'appelle।`),
  ...Q('le', `Which word is hiding in « l'école »? | « l'école » मा कुन शब्द लुकेको छ? | la | le | les | École is feminine: une école. | École स्त्रीलिङ्ग हो: une école।
Why do we write « l'hôtel »? | « l'hôtel » किन लेखिन्छ? | the h is silent | hotel is plural | hotel is feminine | You hear o first, so le meets a vowel. | पहिले o सुनिन्छ, त्यसैले le स्वरसँग ठोक्किन्छ।
Un verre … eau. | = | d' | de | du | de + eau = d'eau. | de + eau = d'eau।`),
  ...Q('que', `Which one is correct? | कुन सही? | s'il | si il | sil | si + il: the same vowel twice, so one i goes. | si + il: उही स्वर दुईपटक, त्यसैले एउटा i हट्छ।
ce + est = ? | = | c'est | ce est | s'est | ce loses its e before est. | est अघि ce को e हट्छ।`),
  ...Q('no', `Which one is correct? | कुन सही? | si elle | s'elle | se elle | si is cut only before il and ils. | si केवल il र ils अघि काटिन्छ।
Which one is correct? | कुन सही? | le hockey | l'hockey | la hockey | hockey has a special h: no cut. | hockey मा विशेष h छ: काटिँदैन।
How do you say "my friend" (a woman)? | "मेरी साथी" कसरी? | mon amie | ma amie | m'amie | Before a vowel, ma changes to mon. | स्वरअघि ma → mon।`),
  ...Q('je', `What does the apostrophe replace? | apostrophe ले के को ठाउँ लिन्छ? | a vowel | a consonant | a space | le + ami: the e goes, the apostrophe takes its place. | le + ami: e हट्छ, त्यसको ठाउँमा apostrophe।
In French, élision is… | फ्रेन्चमा élision… | always required | only for speaking | your choice | English can choose: do not, don't. French cannot. | अंग्रेजीमा छान्न मिल्छ: do not, don't। फ्रेन्चमा मिल्दैन।
il ne + a pas = ? | = | il n'a pas | il ne a pas | il na pas | ne + a = n'a. | ne + a = n'a।`),
  ...Q('le', `Beaucoup … amis. | = | d' | de | des | de + amis = d'amis. | de + amis = d'amis।`),
  ...Q('que', `« jusqu'à » is made of… | « jusqu'à » कसरी बन्छ? | jusque + à | jus + la | jusqu + a | Every word that ends in que can lose its e. | que मा सकिने हरेक शब्दको e हट्न सक्छ।
How do you ask "What is it?" | "यो के हो?" कसरी सोध्ने? | Qu'est-ce que c'est ? | Que est-ce que c'est ? | Qu'est-ce que ce est ? | Two cuts: que + est, and ce + est. | दुई ठाउँमा काटिन्छ: que + est, ce + est।`),
  ...Q('no', `The 8th of May is… | मे ८ = … | le huit mai | l'huit mai | la huit mai | huit and onze refuse the cut. | huit र onze ले काट्न दिँदैनन्।
In the exam, « tu + as » is written… | परीक्षामा « tu + as » लेख्ने… | tu as | t'as | tu'as | « t'as » is only for fast speech. | « t'as » छिटो बोल्दा मात्र।`),
]
