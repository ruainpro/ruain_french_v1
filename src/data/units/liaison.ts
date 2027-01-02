// Unit 0.2, lesson 9 "When to link words": every line is « first word + next word | syllables | meaning ».
// In the syllables, s‿a = the letter that joins, ( ) = silent. The machine, the tutor, the games and the test are built from these lines. Text written for this site.
import { quiz, t, type Row, type Text } from '../levels/types'
import { pat, type Pattern, type Sign } from './wordbank'

export type LinkTag = 'z' | 't' | 'other' | 'when'
export const LINK_TAGS: { id: LinkTag; icon: string; en: string; np: string }[] = [
  { id: 'z', icon: '🐝', en: 's, x, z → Z', np: 's, x, z → Z' },
  { id: 't', icon: '🔨', en: 't, d → T', np: 't, d → T' },
  { id: 'other', icon: '👃', en: 'N, V, K, R', np: 'N, V, K, R' },
  { id: 'when', icon: '🚦', en: 'Link or not?', np: 'जोड्ने कि नजोड्ने?' },
]
export type LinkSound = 'z' | 't' | 'n' | 'v' | 'k' | 'r'
/** go = always link · maybe = your choice · stop = never link */
export type Light = 'go' | 'maybe' | 'stop'
export interface Pair { a: string; b: string; out: string; en: string; np: string; tag: LinkTag; sound?: LinkSound; light: Light; group: string; why: Text }
export const PAIRS: Pair[] = []

const p = (group: string, light: Light, id: string, name: Text, why: Text, lines: string): Pattern => {
  const rows = lines.trim().split('\n').map((l) => l.split(' | '))
  const made = pat(id, name, why, rows.map((r) => r.slice(1).join(' | ')).join('\n'))
  const sound = light === 'go' ? (group as LinkSound) : undefined
  rows.forEach(([ab], i) => {
    const [a, b] = ab.split(' + ')
    PAIRS.push({ a, b, out: `${a} ${b}`, en: made.words[i].en, np: made.words[i].np, sound, light, group, why, tag: light !== 'go' ? 'when' : group === 'z' || group === 't' ? group : 'other' })
  })
  return made
}
const sign = (id: string, s: string, name: Text, patterns: Pattern[]): Sign => ({ id, sign: s, hot: '‿', kind: 'accent', name, how: [], patterns })

export const LIAISON_SIGNS: Sign[] = [
  sign('z', 'Z', t('s, x, z say z', 's, x, z = z'), [
    p('z', 'go', 'z-art', t('les, des, mes + noun', 'les, des, mes + नाम'), t('Plural words end in a silent s. Before a vowel it wakes up and says z.', 'बहुवचनका शब्द मौन s मा सकिन्छन्। स्वरअघि s ब्युँझेर z (ज) भन्छ।'), `
les + amis | le·s‿a·mi(s) | the friends | साथीहरू
les + enfants | le·s‿en·fan(ts) | the children | बच्चाहरू
des + oranges | de·s‿o·rang(es) | some oranges | केही सुन्तला
mes + amis | me·s‿a·mi(s) | my friends | मेरा साथीहरू
ces + hommes | ce·s‿(h)omm(es) | these men | यी मानिसहरू
vos + idées | vo·s‿i·dé(es) | your ideas | तपाईंका विचार`),
    p('z', 'go', 'z-pro', t('nous, vous, ils, elles + verb', 'nous, vous, ils, elles + क्रिया'), t('Always link the person and the verb: nous‿avons. You will say these every day.', 'व्यक्ति र क्रिया सधैँ जोड्नुहोस्: nous‿avons। यी दिनहुँ बोलिन्छन्।'), `
nous + avons | nou·s‿a·von(s) | we have | हामीसँग छ
vous + avez | vou·s‿a·ve(z) | you have | तपाईंसँग छ
vous + êtes | vou·s‿êt(es) | you are | तपाईं हुनुहुन्छ
ils + ont | il·s‿on(t) | they have | उनीहरूसँग छ
elles + arrivent | ell(e)·s‿a·rriv(ent) | they are arriving (women) | उनीहरू आइपुग्दै छन् (महिला)
nous + habitons | nou·s‿(h)a·bi·ton(s) | we live (somewhere) | हामी बस्छौँ`),
    p('z', 'go', 'z-num', t('deux, trois, six, dix', 'deux, trois, six, dix'), t('x says z too. Use it for ages, times and prices.', 'x ले पनि z भन्छ। उमेर, समय र मूल्यमा चाहिन्छ।'), `
deux + enfants | deu·x‿en·fan(ts) | two children | दुई बच्चा
trois + ans | troi·s‿an(s) | three years | तीन वर्ष
six + heures | si·x‿(h)eur(es) | six o'clock | छ बजे
dix + euros | di·x‿eu·ro(s) | ten euros | दस युरो`),
    p('z', 'go', 'z-small', t('chez, dans, sans, très', 'chez, dans, sans, très'), t('Short words lean on the next word, so they link.', 'साना शब्द अर्को शब्दमा टाँसिन्छन्, त्यसैले जोडिन्छन्।'), `
chez + elle | che·z‿ell(e) | at her place | उनको घरमा
dans + une heure | dan·s‿un(e) (h)eur(e) | in an hour | एक घण्टामा
sans + argent | san·s‿ar·gen(t) | without money | पैसाविना
très + important | trè·s‿im·por·tan(t) | very important | धेरै महत्त्वपूर्ण`),
  ]),
  sign('t', 'T', t('t and d say t', 't र d = t'), [
    p('t', 'go', 't-adj', t('petit, grand + noun', 'petit, grand + नाम'), t('An adjective before its noun links. Surprise: d says t. grand‿hôtel = ग्राँ तोतेल.', 'नामअघिको विशेषण जोडिन्छ। अचम्म: d ले t भन्छ। grand‿hôtel = ग्राँ तोतेल।'), `
un petit + enfant | un pe·ti·t‿en·fan(t) | a small child | एउटा सानो बच्चा
un petit + appartement | un pe·ti·t‿a·ppar·te·men(t) | a small apartment | एउटा सानो अपार्टमेन्ट
un grand + hôtel | un gran·d‿(h)ô·tel | a big hotel | एउटा ठूलो होटल
un grand + homme | un gran·d‿(h)omm(e) | a great man | महान् मानिस`),
    p('t', 'go', 't-num', t('huit, vingt, cent', 'huit, vingt, cent'), t('Numbers link with the noun after them. The t of vingt and cent wakes up.', 'अंक पछिको नामसँग जोडिन्छ। vingt र cent को t ब्युँझिन्छ।'), `
huit + heures | (h)ui·t‿(h)eur(es) | eight o'clock | आठ बजे
vingt + ans | vin(g)·t‿an(s) | twenty years | बीस वर्ष
vingt + euros | vin(g)·t‿eu·ro(s) | twenty euros | बीस युरो
cent + ans | cen·t‿an(s) | a hundred years | सय वर्ष`),
    p('t', 'go', 't-fix', t('quand and fixed phrases', 'quand र तयारी वाक्यांश'), t('Learn these as one piece: Comment‿allez-vous ? quand‿il, tout‿à fait.', 'यी एउटै टुक्रा भनेर सिक्नुहोस्: Comment‿allez-vous ? quand‿il, tout‿à fait।'), `
quand + il pleut | quan·d‿il pleu(t) | when it rains | पानी पर्दा
quand + on parle | quan·d‿on parl(e) | when we speak | बोल्दा
comment + allez-vous | co·mmen·t‿a·lle(z)-vou(s) | how are you | तपाईंलाई कस्तो छ
tout + à fait | tou·t‿à fai(t) | exactly, absolutely | एकदम`),
  ]),
  sign('n', 'N', t('n says n', 'n = n'), [
    p('n', 'go', 'n-art', t('un, mon, ton, son + noun', 'un, mon, ton, son + नाम'), t('Say the nose sound, then a real n that starts the next word: un‿ami = अँ नामी.', 'पहिले नाके आवाज, अनि अर्को शब्द सुरु गर्ने साँचो n: un‿ami = अँ नामी।'), `
un + ami | u·n‿a·mi | a friend | एउटा साथी
un + hôtel | u·n‿(h)ô·tel | a hotel | एउटा होटल
mon + école | mo·n‿é·col(e) | my school | मेरो विद्यालय
ton + idée | to·n‿i·dé(e) | your idea | तिम्रो विचार
son + adresse | so·n‿a·dress(e) | his or her address | उसको ठेगाना`),
    p('n', 'go', 'n-on', t('on + verb, en + word', 'on + क्रिया, en + शब्द'), t('on and en are short words, so they always link.', 'on र en साना शब्द हुन्, त्यसैले सधैँ जोडिन्छन्।'), `
on + a | o·n‿a | we have | हामीसँग छ
on + habite | o·n‿(h)a·bit(e) | we live (somewhere) | हामी बस्छौँ
en + hiver | e·n‿(h)i·ver | in winter | जाडोमा
en + avion | e·n‿a·vion | by plane | हवाईजहाजबाट
en + Ontario | e·n‿On·ta·ri·o | in Ontario | ओन्टारियोमा`),
    p('n', 'go', 'n-bon', t('bon + noun', 'bon + नाम'), t('bon loses its nose sound when it links: bon = बोँ, bon‿ami = बो नामी.', 'जोडिँदा bon को नाके आवाज हट्छ: bon = बोँ, bon‿ami = बो नामी।'), `
un bon + ami | un bo·n‿a·mi | a good friend | राम्रो साथी
un bon + hôtel | un bo·n‿(h)ô·tel | a good hotel | राम्रो होटल`),
  ]),
  sign('v', 'V', t('f says v', 'f = v'), [
    p('v', 'go', 'v', t('neuf + ans, heures', 'neuf + ans, heures'), t('Only for age and time. Everywhere else neuf keeps its f: neuf enfants = नुफ आँफाँ.', 'उमेर र समयमा मात्र। अरू ठाउँमा neuf को f रहन्छ: neuf enfants = नुफ आँफाँ।'), `
neuf + ans | neu·f‿an(s) | nine years | नौ वर्ष
neuf + heures | neu·f‿(h)eur(es) | nine o'clock | नौ बजे`),
  ]),
  sign('k', 'K', t('c and q say k', 'c र q = k'), [
    p('k', 'go', 'k', t('avec, cinq', 'avec, cinq'), t('You already say this k. It only slides over to start the next word.', 'यो k पहिल्यै बोलिन्छ। अर्को शब्द सुरु गर्न मात्र सर्छ।'), `
avec + elle | a·ve·c‿ell(e) | with her | उनीसँग
avec + un ami | a·ve·c‿un a·mi | with a friend | साथीसँग
cinq + ans | cin·q‿an(s) | five years | पाँच वर्ष
cinq + heures | cin·q‿(h)eur(es) | five o'clock | पाँच बजे`),
  ]),
  sign('r', 'R', t('r says r', 'r = r'), [
    p('r', 'go', 'r-wake', t('premier, dernier: the r wakes', 'premier, dernier: r ब्युँझिन्छ'), t('Alone, premier ends in ये. Before a vowel you hear the r.', 'एक्लै premier ये मा सकिन्छ। स्वरअघि r सुनिन्छ।'), `
le premier + étage | le pre·mie·r‿é·tag(e) | the first floor | पहिलो तला
mon premier + emploi | mon pre·mie·r‿em·ploi | my first job | मेरो पहिलो काम
le dernier + arrêt | le der·nie·r‿a·rrê(t) | the last stop | अन्तिम बिसौनी`),
    p('r', 'go', 'r-slide', t('pour, leur: the r slides', 'pour, leur: r सर्छ'), t('This r is always spoken. It slides over to the next word.', 'यो r सधैँ बोलिन्छ। अर्को शब्दमा सर्छ।'), `
pour + elle | pou·r‿ell(e) | for her | उनका लागि
leur + ami | leu·r‿a·mi | their friend | उनीहरूको साथी`),
  ]),
  sign('maybe', '🟡', t('your choice', 'तपाईंको इच्छा'), [
    p('maybe', 'maybe', 'maybe', t('after est, suis, sont, pas, trop', 'est, suis, sont, pas, trop पछि'), t('Both ways are correct. With the link it sounds more careful, as in the news. In daily life many people skip it.', 'दुवै सही। जोड्दा समाचारजस्तै औपचारिक सुनिन्छ। दैनिक जीवनमा धेरैले जोड्दैनन्।'), `
je suis + étudiant | je sui(s) é·tu·dian(t) | I am a student | म विद्यार्थी हुँ
il est + à Toronto | il e(st) à To·ron·to | he is in Toronto | ऊ टोरन्टोमा छ
ils sont + ici | il(s) son(t) i·ci | they are here | उनीहरू यहाँ छन्
pas + encore | pa(s) en·cor(e) | not yet | अझै छैन
trop + occupé | tro(p) o·ccu·pé | too busy | धेरै व्यस्त`),
  ]),
  sign('stop', '🔴', t('never link', 'कहिल्यै नजोड्ने'), [
    p('stop', 'stop', 'no-et', t('after et', 'et पछि'), t('et means "and". Its t never wakes up.', 'et = र। यसको t कहिल्यै ब्युँझिँदैन।'), `
un café et + un thé | un ca·fé e(t) un (th)é | a coffee and a tea | एउटा कफी र एउटा चिया
Paul et + Anna | Paul e(t) A·nna | Paul and Anna | Paul र Anna`),
    p('stop', 'stop', 'no-h', t('before a special h', 'विशेष h अघि'), t('The same h words that refuse the apostrophe refuse the link: le héros, les ✕ héros.', 'apostrophe नमान्ने उही h शब्दले जोड पनि मान्दैनन्: le héros, les ✕ héros।'), `
les + héros | le(s) (h)é·ro(s) | the heroes | नायकहरू
les + haricots | le(s) (h)a·ri·co(ts) | the beans | सिमी
en + haut | en (h)au(t) | upstairs, at the top | माथि`),
    p('stop', 'stop', 'no-noun', t('after a singular noun or a name', 'एकवचन नाम वा व्यक्तिको नामपछि'), t('The noun is finished, so its last letter keeps sleeping.', 'नाम सकियो, त्यसैले अन्तिम अक्षर सुतिरहन्छ।'), `
un restaurant + italien | un res·tau·ran(t) i·ta·lien | an Italian restaurant | इटालियन रेस्टुराँ
un étudiant + indien | un é·tu·dian(t) in·dien | an Indian student | भारतीय विद्यार्थी
Louis + arrive | Loui(s) a·rriv(e) | Louis is arriving | Louis आइपुग्दै छ`),
    p('stop', 'stop', 'no-num', t('before onze and oui', 'onze र oui अघि'), t('onze and oui refuse the link, as they refuse the apostrophe.', 'onze र oui ले apostrophe जस्तै जोड पनि मान्दैनन्।'), `
les + onze joueurs | le(s) onz(e) jou·eur(s) | the eleven players | एघार खेलाडी
mais + oui | mai(s) oui | but yes, of course | अवश्य`),
  ]),
]

/** One small sound changes the meaning. Which one do you hear? */
export const HEAR: { set: string[]; tag: LinkTag; en: string; np: string }[] = `ils ont ; ils sont | z | they have (z) / they are (s) | छ (ज) / हुन् (स)
vous avez ; vous savez | z | you have (z) / you know (s) | तपाईंसँग छ / तपाईंलाई थाहा छ
nous avons ; nous savons | z | we have (z) / we know (s) | हामीसँग छ / हामीलाई थाहा छ
il aime ; ils aiment | z | he likes / they like (z) | उसलाई / उनीहरूलाई मन पर्छ
elle arrive ; elles arrivent | z | she arrives / they arrive (z) | उनी / उनीहरू आइपुग्छन्
deux heures ; deux sœurs | z | two o'clock (z) / two sisters (s) | दुई बजे / दुई दिदीबहिनी
un ami ; les amis ; mes amis | other | a friend / the friends / my friends | एउटा साथी / साथीहरू / मेरा साथीहरू
neuf ans ; neuf enfants | other | nine years (v) / nine children (f) | नौ वर्ष / नौ बच्चा
un petit enfant ; un petit garçon | t | a small child (t) / a small boy | सानो बच्चा / सानो केटा
vingt ans ; cent ans | t | twenty years / a hundred years | बीस वर्ष / सय वर्ष
les héros ; les zéros | when | the heroes (no link) / the zeros | नायकहरू (जोड छैन) / शून्यहरू`
  .split('\n').map((l) => { const [set, tag, en, np] = l.split(' | '); return { set: set.split(' ; '), tag: tag as LinkTag, en, np } })

/** Sentences for "Build the bridges": ‿ = a link you must make. No optional links inside, so every gap has one right answer. */
export const BRIDGES: { s: string; en: string; np: string; why: Text }[] = `Nous‿avons deux‿enfants. | We have two children. | हाम्रा दुई बच्चा छन्। | Person + verb, number + noun. | व्यक्ति + क्रिया, अंक + नाम।
Ils‿ont deux‿appartements. | They have two apartments. | उनीहरूका दुई अपार्टमेन्ट छन्। | Person + verb, number + noun. | व्यक्ति + क्रिया, अंक + नाम।
Mon‿ami a neuf‿ans. | My friend is nine. | मेरो साथी नौ वर्षको छ। | ami ends in a vowel, so nothing can wake up before a. | ami स्वरमा सकिन्छ, त्यसैले a अघि ब्युँझिने अक्षर छैन।
Les haricots sont très‿épicés. | The beans are very spicy. | सिमी धेरै पिरो छ। | haricots has a special h: no link after les. | haricots मा विशेष h: les पछि जोड छैन।
On‿habite chez‿eux. | We live at their place. | हामी उनीहरूको घरमा बस्छौँ। | on + verb, chez + word. | on + क्रिया, chez + शब्द।
Je viens dans‿un‿an. | I am coming in a year. | म एक वर्षमा आउँछु। | Two links in a row: दाँ जँ नाँ. | लगातार दुई जोड: दाँ जँ नाँ।
Mes‿enfants parlent français et anglais. | My children speak French and English. | मेरा बच्चा फ्रेन्च र अंग्रेजी बोल्छन्। | Never link after et. | et पछि कहिल्यै नजोड्नुहोस्।
C'est pour les‿enfants et les‿amis. | It is for the children and the friends. | यो बच्चा र साथीहरूका लागि हो। | les + noun links. et never does. | les + नाम जोडिन्छ। et कहिल्यै जोडिँदैन।
Elles‿ont trois‿examens. | They have three exams. | उनीहरूका तीन परीक्षा छन्। | Person + verb, number + noun. | व्यक्ति + क्रिया, अंक + नाम।
En‿hiver, nous‿avons froid. | In winter we are cold. | जाडोमा हामीलाई जाडो हुन्छ। | froid starts with a consonant: no link. | froid व्यञ्जनबाट सुरु हुन्छ: जोड छैन।
Un bon‿ami et un petit‿enfant. | A good friend and a small child. | राम्रो साथी र सानो बच्चा। | Adjective + noun links. et never does. | विशेषण + नाम जोडिन्छ। et जोडिँदैन।
Les héros de mes‿enfants. | My children's heroes. | मेरा बच्चाका नायक। | héros has a special h, or it would sound like zéros! | héros मा विशेष h छ, नत्र zéros (शून्य) सुनिन्थ्यो!`
  .split('\n').map((l) => { const [s, en, np, a, b] = l.split(' | '); return { s, en, np, why: t(a, b) } })

const sentences = (s: string) => s.split('\n').map((l) => l.split(' | ') as unknown as Row)
export const READ: Row[] = sentences(`Vous‿avez deux‿enfants ? | Do you have two children? | तपाईंका दुई बच्चा छन्?
Nous‿habitons dans‿un petit‿appartement. | We live in a small apartment. | हामी सानो अपार्टमेन्टमा बस्छौँ।
Mon‿avion arrive à dix‿heures. | My plane arrives at ten o'clock. | मेरो जहाज दस बजे आइपुग्छ।
C'est mon premier‿emploi. | It is my first job. | यो मेरो पहिलो काम हो।
Mon fils a neuf‿ans. | My son is nine. | मेरो छोरा नौ वर्षको छ।
Les haricots sont très‿épicés. | The beans are very spicy. | सिमी धेरै पिरो छ।
Je viens avec‿un‿ami. | I am coming with a friend. | म साथीसँग आउँदै छु।`)
export const STORY: Row[] = sentences(`Je vais chez‿un‿ami. | I am going to a friend's place. | म साथीको घर जाँदै छु।
Il habite avec ses‿enfants. | He lives with his children. | ऊ आफ्ना बच्चासँग बस्छ।
Ils‿ont six‿ans et neuf‿ans. | They are six and nine years old. | उनीहरू छ र नौ वर्षका छन्।
Nous‿arrivons à deux‿heures. | We arrive at two o'clock. | हामी दुई बजे आइपुग्छौँ।
On‿a un petit cadeau pour les‿enfants. | We have a small gift for the children. | हामीसँग बच्चाहरूका लागि सानो उपहार छ।`)

const Q = (tag: LinkTag, s: string) => quiz(s).map((q) => ({ ...q, tag }))
/** The first 10 are the quick quiz; the full test draws from all of them */
export const LIAISON_QUIZ = [
  ...Q('z', `In « les amis », the s sounds like… | « les amis » मा s को आवाज… | z | s | silent | Between les and a vowel, s wakes up and says z: ले जामी. | les र स्वरबीच s ब्युँझेर z भन्छ: ले जामी।
« ils ont » means… | « ils ont » को अर्थ… | they have | they are | they go | z = have (ils‿ont). s = are (ils sont). | ज = छ (ils‿ont)। स = हुन् (ils sont)।`),
  ...Q('when', `Which phrase has a link? | कुनमा जोड छ? | les enfants | les livres | les tables | enfants starts with a vowel. livres and tables do not. | enfants स्वरबाट सुरु हुन्छ। livres र tables होइनन्।
After « et » (and) you… | « et » (र) पछि… | never link | always link | choose | The t of et never wakes up. | et को t कहिल्यै ब्युँझिँदैन।`),
  ...Q('t', `In « un grand hôtel », the d sounds like… | « un grand hôtel » मा d को आवाज… | t | d | silent | When d links, it says t: ग्राँ तोतेल. | जोडिँदा d ले t भन्छ: ग्राँ तोतेल।`),
  ...Q('other', `How do you say « un ami »? | « un ami » कसरी भन्ने? | अँ नामी | अँ आमी | युन आमी | Nose sound first, then n starts the next word. | पहिले नाके आवाज, अनि n ले अर्को शब्द सुरु गर्छ।
In « neuf heures », the f sounds like… | « neuf heures » मा f को आवाज… | v | f | silent | f says v before ans and heures. | ans र heures अघि f ले v भन्छ।`),
  ...Q('when', `Which phrase has NO link? | कुनमा जोड हुँदैन? | les héros | les hommes | les hôtels | héros has a special h. With a link it would sound like « les zéros ». | héros मा विशेष h छ। जोडे « les zéros » सुनिन्थ्यो।
« je suis étudiant »: is the link required? | « je suis étudiant »: जोड्नै पर्छ? | no, you choose | yes, always | it is forbidden | After suis, est and sont, both ways are correct. | suis, est, sont पछि दुवै सही।`),
  ...Q('z', `In « deux ans », the x sounds like… | « deux ans » मा x को आवाज… | z | ks | silent | s, x and z all say z when they link. | जोडिँदा s, x, z सबैले z भन्छन्।`),
  ...Q('t', `In « vingt ans », which sound starts the second word? | « vingt ans » मा दोस्रो शब्द कुन आवाजबाट सुरु हुन्छ? | t | g | no sound | vingt‿ans = भेँ ताँ. | vingt‿ans = भेँ ताँ।
« Comment allez-vous ? » How do you say it? | « Comment allez-vous ? » कसरी भन्ने? | कोमाँ ताले भू | कोमाँ आले भू | कोमाँत साले भू | A fixed phrase: the t always links. | तयारी वाक्यांश: t सधैँ जोडिन्छ।`),
  ...Q('other', `In « avec elle », what happens? | « avec elle » मा के हुन्छ? | the k slides over | a z appears | nothing links | The c is always spoken. It moves: आभे केल. | c सधैँ बोलिन्छ। सर्छ मात्र: आभे केल।
In « le premier étage », you hear… | « le premier étage » मा सुनिन्छ… | an r before étage | a z before étage | no link | The silent r of premier wakes up. | premier को मौन r ब्युँझिन्छ।`),
  ...Q('when', `« un restaurant italien »: do you link? | « un restaurant italien »: जोड्ने? | no, never | yes, with t | you choose | Never after a singular noun. | एकवचन नामपछि कहिल्यै हुँदैन।
You hear « lé zami ». How do you write it? | « lé zami » सुनियो। कसरी लेख्ने? | les amis | les zamis | lé zami | The link is only a sound. You never write it. | जोड आवाज मात्र हो। लेखिँदैन।`),
  ...Q('z', `« vous avez » or « vous savez »: which one means "you have"? | « vous avez » र « vous savez »: "तपाईंसँग छ" कुन? | vous avez, with z | vous savez, with s | both | z = the link. s = the verb savoir (to know). | z = जोड। s = savoir क्रिया (थाहा हुनु)।`),
  ...Q('other', `« bon » is बोँ. How do you say « bon ami »? | « bon » = बोँ। « bon ami » कसरी? | बो नामी | बोँ आमी | बोँज आमी | When bon links, its nose sound goes away. | bon जोडिँदा नाके आवाज हट्छ।`),
]
