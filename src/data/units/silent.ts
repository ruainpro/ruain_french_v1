// Unit 0.2, lesson 7 "Silent letters": every word is written with its silent letters in brackets, « peti(t) ».
// The tutor, the games, the test and the reading text are all built from these lists. Text written for this site.
import { quiz, t, type Row, type Text } from '../levels/types'
import { pat, type Sign } from './wordbank'

export type SilentTag = 'e' | 'end' | 'careful' | 'verb' | 'inside'
export const SILENT_TAGS: { id: SilentTag; icon: string; en: string; np: string }[] = [
  { id: 'e', icon: '⏰', en: 'Final e', np: 'अन्तिम e' },
  { id: 'end', icon: '😴', en: 'Last letters', np: 'अन्तिम अक्षर' },
  { id: 'careful', icon: '😃', en: 'CaReFuL', np: 'CaReFuL' },
  { id: 'verb', icon: '🏃', en: '-ent, -er, -ez', np: '-ent, -er, -ez' },
  { id: 'inside', icon: '🔍', en: 'h, u, inside', np: 'h, u, बीचमा' },
]
export const TAG_OF_SIGN: Record<string, SilentTag> = { e: 'e', ends: 'end', crfl: 'careful', heard: 'careful', er: 'verb', ent: 'verb', h: 'inside', u: 'inside', in: 'inside' }

const sign = (id: string, s: string, name: Text, patterns: Sign['patterns']): Sign => ({ id, sign: s, hot: '', kind: 'accent', name, how: [], patterns })
export const SILENT_SIGNS: Sign[] = [
  sign('e', 'e', t('e at the end', 'अन्त्यको e'), [
    pat('e-end', t('e at the end', 'अन्त्यको e'), t('The last e of a word is silent. Only very short words say it: le, je, de. And é is never silent.', 'शब्दको अन्तिम e बोलिँदैन। धेरै छोटा शब्दमा मात्र बोलिन्छ: le, je, de। é भने सधैँ बोलिन्छ।'), `
la tabl(e) | the table | टेबल
la ru(e) | the street | सडक
la port(e) | the door | ढोका
la Franc(e) | France | फ्रान्स
un(e) | a, one (feminine) | एउटा
la dat(e) | the date | मिति
la sa·lad(e) | the salad | सलाद
l'é·col(e) | the school | विद्यालय`),
    pat('e-wake', t('e wakes the letter before it', 'e ले अघिल्लो अक्षर ब्युँझाउँछ'), t('petit: t is silent. petite: the e is silent, but now you hear the t.', 'petit: t मौन। petite: e मौन, तर अब t सुनिन्छ।'), `
pe·tit(e) | small (feminine) | सानी
grand(e) | big (feminine) | ठूली
fran·çais(e) | French (feminine) | फ्रेन्च (स्त्री)
vert(e) | green (feminine) | हरियो
froid(e) | cold (feminine) | चिसो
chaud(e) | hot (feminine) | तातो
con·tent(e) | happy (feminine) | खुसी
l'é·tu·diant(e) | the student (woman) | छात्रा`),
    pat('e-mid', t('e in the middle', 'बीचको e'), t('Inside a longer word, e often disappears in normal speech. If you say a light उ, that is fine too.', 'लामो शब्दको बीचमा e प्रायः हराउँछ। हल्का उ भने पनि ठिक।'), `
sam(e)·di | Saturday | शनिबार
la bou·lan·g(e)·ri(e) | the bakery | बेकरी
main·t(e)·nan(t) | now | अहिले
a·ch(e)·te(r) | to buy | किन्नु
ra·pi·d(e)·men(t) | quickly | छिटो`),
  ]),
  sign('ends', 'd t p s x z', t('last consonant', 'अन्तिम व्यञ्जन'), [
    pat('td', t('t and d', 't र d'), t('At the end of a word, t and d are usually silent.', 'शब्दको अन्त्यमा t र d प्रायः मौन हुन्छन्।'), `
le cha(t) | the cat | बिरालो
pe·ti(t) | small | सानो
la nui(t) | the night | रात
le res·tau·ran(t) | the restaurant | रेस्टुरेन्ट
sa·lu(t) | hi, bye | नमस्ते, बाई
gran(d) | big | ठूलो
froi(d) | cold | चिसो
quan(d) | when | कहिले`),
    pat('sxz', t('s, x and z', 's, x र z'), t('At the end of a word, s, x and z are usually silent.', 'शब्दको अन्त्यमा s, x र z प्रायः मौन हुन्छन्।'), `
Pa·ri(s) | Paris | पेरिस
troi(s) | three | तीन
le tem(ps) | time, weather | समय, मौसम
deu(x) | two | दुई
le pri(x) | the price | मूल्य
la voi(x) | the voice | आवाज
le ri(z) | rice | भात, चामल
che(z) moi | at my place | मेरो घरमा`),
    pat('pg', t('p and g', 'p र g'), t('p and g are silent at the end of these words too.', 'यी शब्दको अन्त्यमा p र g पनि मौन।'), `
tro(p) | too much | धेरै बढी
beau·cou(p) | a lot | धेरै
le dra(p) | the bed sheet | तन्ना
le cham(p) | the field | खेत
lon(g) | long | लामो
le san(g) | blood | रगत`),
    pat('plural', t('plural -s and -x', 'बहुवचन -s र -x'), t('The plural s or x is silent. You hear the plural in the small word before: le livre, les livres.', 'बहुवचनको s वा x मौन। बहुवचन अगाडिको सानो शब्दमा सुनिन्छ: le livre, les livres।'), `
le(s) livr(es) | the books | किताबहरू
de(s) tabl(es) | some tables | केही टेबल
troi(s) ca·fé(s) | three coffees | तीन कफी
me(s) pa·ren(ts) | my parents | मेरा बाबुआमा
le(s) bu·reau(x) | the offices | कार्यालयहरू`),
  ]),
  sign('crfl', 'c r f l', t('CaReFuL: usually spoken', 'CaReFuL: प्रायः बोलिने'), [
    pat('crfl-yes', t('c, r, f, l: say them', 'c, r, f, l: बोल्नुहोस्'), t('The consonants of the English word CaReFuL are usually spoken at the end: c, r, f, l.', 'अंग्रेजी शब्द CaReFuL का व्यञ्जन c, r, f, l अन्त्यमा प्रायः बोलिन्छन्।'), `
a·vec | with | सँग
le sac | the bag | झोला
bon·jour | hello | नमस्ते
le jour | the day | दिन
neuf | nine | नौ
le chef | the boss, the chef | हाकिम, सेफ
l'(h)ô·tel | the hotel | होटल
a·vril | April | अप्रिल`),
    pat('crfl-no', t('but not in these words', 'तर यी शब्दमा होइन'), t('A few common words break the rule. Learn them by ear.', 'केही चल्तीका शब्दले नियम तोड्छन्। सुनेर सिक्नुहोस्।'), `
blan(c) | white | सेतो
le por(c) | pork | सुँगुरको मासु
l'es·to·ma(c) | the stomach | पेट
gen·ti(l) | kind | दयालु
l'ou·ti(l) | the tool | औजार`),
  ]),
  sign('er', '-er -ez', t('-er and -ez = ए', '-er र -ez = ए'), [
    pat('er', t('-er = ए', '-er = ए'), t('In verbs and longer words, -er says ए and the r is silent.', 'क्रिया र लामा शब्दमा -er को आवाज ए, र r मौन।'), `
par·le(r) | to speak | बोल्नु
man·ge(r) | to eat | खानु
é·cou·te(r) | to listen | सुन्नु
pre·mie(r) | first | पहिलो
jan·vie(r) | January | जनवरी
le pa·pie(r) | the paper | कागज`),
    pat('ez', t('-ez = ए', '-ez = ए'), t('-ez is the vous ending. It says ए, and the z is silent.', '-ez = vous को अन्त्य। आवाज ए, z मौन।'), `
vou(s) par·le(z) | you speak | तपाईं बोल्नुहुन्छ
vou(s) man·ge(z) | you eat | तपाईं खानुहुन्छ
ré·pé·te(z) | repeat! | दोहोर्‍याउनुहोस्!
a·sse(z) | enough | पर्याप्त`),
    pat('er-yes', t('short words: say the r', 'छोटा शब्द: r बोल्नुहोस्'), t('In these short words the r is spoken: mer, cher, hier.', 'यी छोटा शब्दमा r बोलिन्छ: mer, cher, hier।'), `
la mer | the sea | समुद्र
cher | expensive, dear | महँगो, प्रिय
(h)ier | yesterday | हिजो
fier | proud | गर्वित
l'(h)i·ver | winter | जाडो याम`),
  ]),
  sign('ent', '-ent', t('-ent: verb or not?', '-ent: क्रिया हो कि होइन?'), [
    pat('ent-verb', t('verb with ils, elles: silent', 'ils, elles को क्रिया: मौन'), t('After ils or elles, the ending -ent is completely silent: ils parlent sounds like il parle.', 'ils वा elles पछि -ent पूरै मौन: ils parlent र il parle उस्तै सुनिन्छ।'), `
il(s) parl(ent) | they speak | उनीहरू बोल्छन्
elle(s) mang(ent) | they eat (women) | उनीहरू खान्छन्
il(s) re·gard(ent) | they watch | उनीहरू हेर्छन्
elle(s) chant(ent) | they sing (women) | उनीहरू गाउँछन्
il(s) dans(ent) | they dance | उनीहरू नाच्छन्`),
    pat('ent-other', t('all other words: आँ', 'अरू शब्द: आँ'), t('In other words, -ent says आँ. Only the t is silent.', 'अरू शब्दमा -ent को आवाज आँ। t मात्र मौन।'), `
vrai·men(t) | really | साँच्चै
le mo·men(t) | the moment | क्षण
l'ar·gen(t) | money | पैसा
con·ten(t) | happy | खुसी
sou·ven(t) | often | प्रायः`),
  ]),
  sign('h', 'h', t('h is never spoken', 'h कहिल्यै बोलिँदैन'), [
    pat('h-start', t('h at the start', 'सुरुको h'), t('h makes no sound. The word starts with its vowel, so le and la become l’.', 'h को आवाज छैन। शब्द स्वरबाट सुरु हुन्छ, त्यसैले le र la → l’।'), `
l'(h)omm(e) | the man | मानिस
l'(h)eur(e) | the hour, the time | घण्टा, समय
l'(h)ô·pi·tal | the hospital | अस्पताल
l'(h)uil(e) | the oil | तेल
(h)a·bi·te(r) | to live (somewhere) | बस्नु`),
    pat('h-in', t('th = त', 'th = त'), t('In th, the h is silent too: just say त. (ch and ph are different: they are teams, श and फ.)', 'th मा पनि h मौन: त मात्र भन्नुहोस्। (ch र ph भने जोडी हुन्: श र फ।)'), `
le t(h)é | tea | चिया
le t(h)é·âtr(e) | the theatre | नाटकघर
la mé·t(h)od(e) | the method | विधि
les ma·t(h)s | maths | गणित`),
    pat('h-asp', t('h that keeps le, la', 'le, la राख्ने h'), t('Still silent, but with these words you keep le or la, and you do not link.', 'यहाँ पनि मौन, तर le वा la नै रहन्छ र शब्द जोडिँदैन।'), `
le (h)a·ri·co(t) | the bean | सिमी
le (h)o·ckey | hockey | हक्की
le (h)é·ro(s) | the hero | नायक
la (h)ont(e) | shame | लाज`),
  ]),
  sign('u', 'qu gu', t('u after q and g', 'q र g पछिको u'), [
    pat('qu', t('qu = क', 'qu = क'), t('q always brings u with it. The u is silent.', 'q सँग सधैँ u आउँछ। u मौन।'), `
q(u)i | who | को
q(u)atr(e) | four | चार
la q(u)es·tion | the question | प्रश्न
le q(u)ar·tie(r) | the neighbourhood | टोल
la mu·siq(ue) | music | सङ्गीत`),
    pat('gu', t('gue, gui = ग', 'gue, gui = ग'), t('The silent u keeps g hard before e and i. Without it, g would say soft ज.', 'मौन u ले e र i अघि g लाई ग राख्छ। नभए नरम ज हुन्थ्यो।'), `
la g(u)i·tar(e) | the guitar | गितार
le g(u)id(e) | the guide | गाइड
la lang(ue) | the language, tongue | भाषा, जिब्रो
long(ue) | long (feminine) | लामी
fa·ti·g(u)é | tired | थकित`),
  ]),
  sign('in', 'p m l g', t('silent inside', 'बीचमा मौन'), [
    pat('mid', t('hidden inside the word', 'शब्दभित्र लुकेका'), t('A few words hide a silent letter in the middle. Learn them one by one.', 'केही शब्दको बीचमा मौन अक्षर लुकेको हुन्छ। एक-एक गरी सिक्नुहोस्।'), `
se(p)t | seven | सात
com(p)·te(r) | to count | गन्नु
l'au·to(m)n(e) | autumn, fall | शरद ऋतु
le fi(l)s | the son (say the s) | छोरा (s बोलिन्छ)
le doi(gt) | the finger | औँला
vin(gt) | twenty | बीस
Mon(t)·ré·al | Montréal | मोन्ट्रियल
le cor(ps) | the body | शरीर`),
  ]),
  sign('heard', '!', t('rule breakers: say the last letter', 'नियम तोड्ने: अन्तिम अक्षर बोलिने'), [
    pat('loud', t('say the last letter', 'अन्तिम अक्षर बोल्नुहोस्'), t('Short words, borrowed words and some numbers keep their last consonant.', 'छोटा शब्द, अरू भाषाका शब्द र केही संख्यामा अन्तिम व्यञ्जन बोलिन्छ।'), `
le bus | the bus | बस
le gaz | gas | ग्यास
le sud | the south | दक्षिण
l'ouest | the west | पश्चिम
cinq | five | पाँच
six | six | छ
(h)uit | eight | आठ
le club | the club | क्लब`),
  ]),
]

/** The board of the "Learn" step: which letters sleep at the end or inside a word, and which stay awake */
export const BOARD: { c: string; awake?: boolean; word: string; en: string; np: string }[] = `e | tabl(e) | table | टेबल
d | gran(d) | big | ठूलो
g | lon(g) | long | लामो
h | (h)ôtel | hotel | होटल
p | tro(p) | too much | धेरै बढी
s | Pari(s) | Paris | पेरिस
t | cha(t) | cat | बिरालो
u | q(u)i | who | को
x | pri(x) | price | मूल्य
z | ri(z) | rice | भात
c | avec | with | सँग | !
r | bonjour | hello | नमस्ते | !
f | neuf | nine | नौ | !
l | avril | April | अप्रिल | !`.split('\n').map((l) => { const [c, word, en, np, a] = l.split(' | '); return { c, word, en, np, awake: !!a } })

/** masculine | feminine | meaning: the e wakes the last consonant, so the two sound different */
export interface Pair { a: string; b: string; en: string; np: string }
const P = (s: string): Pair[] => s.trim().split('\n').map((l) => { const [a, b, en, np] = l.split(' | '); return { a, b, en, np } })
export const DIFF = P(`peti(t) | petit(e) | small | सानो / सानी
gran(d) | grand(e) | big | ठूलो / ठूली
ver(t) | vert(e) | green | हरियो
froi(d) | froid(e) | cold | चिसो
chau(d) | chaud(e) | hot | तातो
françai(s) | français(e) | French | फ्रेन्च
conten(t) | content(e) | happy | खुसी
étudian(t) | étudiant(e) | student | छात्र / छात्रा
il fini(t) | il(s) finiss(ent) | he finishes / they finish | ऊ सक्छ / उनीहरू सक्छन्
il par(t) | il(s) part(ent) | he leaves / they leave | ऊ जान्छ / उनीहरू जान्छन्`)
export const SAME = P(`il parl(e) | il(s) parl(ent) | he speaks / they speak | ऊ बोल्छ / उनीहरू बोल्छन्
il mang(e) | il(s) mang(ent) | he eats / they eat | ऊ खान्छ / उनीहरू खान्छन्
ami | ami(e) | friend | साथी
joli | joli(e) | pretty | राम्रो / राम्री
parle(r) | parlé | to speak / spoken | बोल्नु / बोलेको
mange(r) | mange(z) | to eat / (you) eat | खानु / खानुहुन्छ
noir | noir(e) | black | कालो
cher | chèr(e) | dear, expensive | महँगो, प्रिय
la mer | la mèr(e) | the sea / the mother | समुद्र / आमा
espagnol | espagnol(e) | Spanish | स्पेनिस`)

/** Sentences to read aloud, with their silent letters */
export const READ: Row[] = `Mari(e) (h)abit(e) à Mon(t)réal. | Marie lives in Montréal. | Marie मोन्ट्रियलमा बस्छिन्।
Le peti(t) cha(t) e(st) gri(s). | The small cat is grey. | सानो बिरालो खरानी रङको छ।
Il(s) parl(ent) françai(s). | They speak French. | उनीहरू फ्रेन्च बोल्छन्।
Je voudrai(s) troi(s) café(s). | I would like three coffees. | मलाई तीन कफी चाहियो।
Vou(s) parle(z) tro(p) vit(e). | You speak too fast. | तपाईं धेरै छिटो बोल्नुहुन्छ।
Le(s) livr(es) coût(ent) cher. | The books are expensive. | किताबहरू महँगा छन्।
Me(s) paren(ts) mang(ent) beaucou(p) de ri(z). | My parents eat a lot of rice. | मेरा बाबुआमा धेरै भात खानुहुन्छ।
Il fai(t) froi(d) à Québec. | It is cold in Québec City. | क्युबेक सहरमा जाडो छ।`.split('\n').map((l) => l.split(' | ') as unknown as Row)
/** A short text for the "Words" step */
export const STORY: Row[] = `Je m'appell(e) Mari(e). | My name is Marie. | मेरो नाम Marie हो।
J'(h)abit(e) à Mon(t)réal avec mon fi(l)s. | I live in Montréal with my son. | म छोरासँग मोन्ट्रियलमा बस्छु।
Me(s) paren(ts) parl(ent) françai(s). | My parents speak French. | मेरा बाबुआमा फ्रेन्च बोल्नुहुन्छ।
Le sam(e)di, nou(s) mang(e)on(s) du ri(z). | On Saturdays, we eat rice. | शनिबार हामी भात खान्छौँ।
Il fai(t) froi(d), mai(s) le t(h)é e(st) chau(d). | It is cold, but the tea is hot. | जाडो छ, तर चिया तातो छ।`.split('\n').map((l) => l.split(' | ') as unknown as Row)

const Q = (tag: SilentTag, s: string) => quiz(s).map((q) => ({ ...q, tag }))
/** The first 10 are the quick quiz; the full test draws from all of them */
export const SILENT_QUIZ = [
  ...Q('end', `Which last letter is silent? | कुन शब्दको अन्तिम अक्षर मौन छ? | grand | avec | neuf | d sleeps at the end. c and f are in CaReFuL, so you say them. | अन्त्यमा d मौन। c र f CaReFuL मा छन्, त्यसैले बोलिन्छन्।
How do you say « Paris » in French? | फ्रेन्चमा « Paris » कसरी? | पारी | पारीस | पेरिस | The last s is silent. | अन्तिम s मौन।`),
  ...Q('careful', `Which last letters do you usually say? | कुन अन्तिम अक्षर प्रायः बोलिन्छन्? | c, r, f, l | s, t, d, p | x, z, e | Think of CaReFuL. | CaReFuL सम्झनुहोस्।
In which word is the c silent? | कुन शब्दमा c मौन छ? | blanc | avec | sac | blanc breaks the CaReFuL rule. | blanc ले CaReFuL नियम तोड्छ।`),
  ...Q('e', `In which word do you hear the t? | कुन शब्दमा t सुनिन्छ? | petite | petit | chat | The silent e wakes the t. | मौन e ले t ब्युँझाउँछ।
The last e of « table » is… | « table » को अन्तिम e… | silent | like é | like è | A final e with no accent is silent. | accent नभएको अन्तिम e मौन।`),
  ...Q('verb', `« ils parlent » sounds exactly like… | « ils parlent » ठ्याक्कै कस्तो सुनिन्छ? | il parle | il parlait | ils parleront | After ils, -ent is silent, and so is the s of ils. | ils पछि -ent मौन, ils को s पनि मौन।
How do you say the end of « manger »? | « manger » को अन्त्य कसरी? | ए | एर | silent | -er in a verb says ए. | क्रियाको -er = ए।`),
  ...Q('inside', `How do you say the h in « hôtel »? | « hôtel » को h कसरी? | you do not say it | ह | like a k | h is always silent in French. | फ्रेन्चमा h सधैँ मौन।
Which letter is silent in « qui »? | « qui » मा कुन अक्षर मौन? | u | q | i | qu says क. | qu = क।`),
  ...Q('verb', `In which word is -ent NOT silent? | कुन शब्दमा -ent मौन छैन? | vraiment | ils mangent | elles chantent | It is not a verb, so -ent says आँ. | यो क्रिया होइन, त्यसैले -ent = आँ।
Where do you hear the r? | r कहाँ सुनिन्छ? | mer | parler | premier | Short words like mer, cher and hier keep their r. | mer, cher, hier जस्ता छोटा शब्दमा r बोलिन्छ।`),
  ...Q('careful', `Which last letter do you say? | कुन अन्तिम अक्षर बोलिन्छ? | le bus | gris | trois | bus is a borrowed word: say the s. | bus बाहिरबाट आएको शब्द हो: s बोलिन्छ।`),
  ...Q('end', `How do you hear that « les livres » is plural? | « les livres » बहुवचन हो भनेर कसरी थाहा हुन्छ? | from « les » | from the s of livres | you cannot hear it | le → les changes the sound. The s of livres is silent. | le → les मा आवाज बदलिन्छ। livres को s मौन।
You hear ग्राँ (big, masculine). How do you find the last letter? | ग्राँ (ठूलो) सुन्नुभयो। अन्तिम अक्षर कसरी थाहा पाउने? | think of « grande » | write what you hear | add an s | In grande you hear the d, so grand has a d. | grande मा d सुनिन्छ, त्यसैले grand मा d छ।`),
  ...Q('inside', `Which letter is silent in « sept »? | « sept » मा कुन अक्षर मौन? | p | s | t | Say सेत. The p is silent. | सेत भन्नुहोस्। p मौन।
Why is there a u in « guitare »? | « guitare » मा u किन छ? | to keep g = ग | to say ऊ | to show the feminine | Without u, gi would start with soft ज. | u नभए gi नरम ज हुन्थ्यो।`),
  ...Q('e', `grand → grande. What changes in the sound? | grand → grande: आवाजमा के बदलिन्छ? | you hear the d | you hear the e | nothing | The e stays silent, but it wakes the d. | e मौन नै रहन्छ, तर d ब्युँझाउँछ।`),
]
