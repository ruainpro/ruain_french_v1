// Unit 0.2: reading rules. Follows the learner's syllabus (stage 0, pronunciation lessons 7-9). Text written for this site.
import { quiz, rows, t, texts, wrong } from '../levels/types'
import { ELISION_QUIZ } from './elision'
import { LIAISON_QUIZ } from './liaison'
import { SILENT_QUIZ } from './silent'
import { scene, type Unit } from './types'

export const u02: Unit = {
  id: '0.2', fr: 'Les règles de lecture', en: 'Reading rules', np: 'पढ्ने नियम', first: 7,
  stage: t('Stage 0 · Sounds (before A1)', 'चरण ० · आवाज (A1 अघि)'),
  goal: t('Read French aloud: know which letters to say, which to leave out, and how words join.', 'फ्रेन्च ठूलो स्वरमा पढ्ने: कुन अक्षर बोल्ने, कुन छोड्ने, र शब्द कसरी जोडिन्छन्, थाहा पाउने।'),
  lessons: [
    {
      id: 'muettes', icon: '😴', sign: '😴', fr: 'Les lettres muettes', en: 'Silent letters', np: 'नबोलिने अक्षर', tool: 'silent',
      video: { id: '7bjno3LPyfA', title: 'Silent letters' },
      what: t('French writes many letters that nobody says. A few short rules tell you which ones to leave out.', 'फ्रेन्चमा धेरै अक्षर लेखिन्छन् तर बोलिँदैनन्। केही छोटा नियमले कुन छोड्ने भन्छन्।'),
      scenes: [
        scene(`The last consonant sleeps | अन्तिम व्यञ्जन सुत्छ
peti[t] | - | Look at the last letter of « petit ». | « petit » को अन्तिम अक्षर हेर्नुहोस्।
peti{t} | petit | You do not say it: पुती. | यो बोलिँदैन: पुती।
gran{d} · tro{p} · troi{s} | grand, trop, trois | d, p, s, t, x and z usually sleep at the end. | अन्त्यमा d, p, s, t, x, z प्रायः सुत्छन्।`),
        scene(`e is an alarm clock | e अलार्म घडी हो
peti{t} | petit | petit: the t sleeps. | petit: t सुतेको छ।
petit[e] | - | Now an e comes. | अब e आयो।
peti[t]{e} | petite | The e is silent, but it wakes the t: पुतीत. | e मौन, तर t ब्युँझियो: पुतीत।`),
        scene(`CaReFuL letters stay awake | CaReFuL का अक्षर जागै रहन्छन्
[C] a [R] e [F] u [L] | - | Take the consonants of the English word « careful ». | अंग्रेजी शब्द « careful » का व्यञ्जन लिनुहोस्।
ave[c] · bonjou[r] | avec, bonjour | You say c and r at the end. | अन्त्यको c र r बोलिन्छ।
neu[f] · avri[l] | neuf, avril | You say f and l too. | f र l पनि बोलिन्छ।`),
        scene(`-ent: they speak, but it is silent | -ent: क्रियामा मौन
il parl{e} | il parle | He speaks: इल पार्ल. | ऊ बोल्छ: इल पार्ल।
il{s} parl[ent] | - | They speak. New letters, new sound? | उनीहरू बोल्छन्। नयाँ अक्षर, नयाँ आवाज?
il{s} parl{ent} | ils parlent | It sounds exactly the same: इल पार्ल. | ठ्याक्कै उस्तै सुनिन्छ: इल पार्ल।`),
        scene(`h and u hide too | h र u पनि लुक्छन्
{h}ôtel | hôtel | h is never spoken: ओतेल. | h कहिल्यै बोलिँदैन: ओतेल।
q{u}i | qui | u is silent after q: की. | q पछि u मौन: की।`),
      ],
      how: texts(`Look at the last consonant. d, g, p, s, t, x, z: do not say it. c, r, f, l: usually say it. | अन्तिम व्यञ्जन हेर्नुहोस्। d, g, p, s, t, x, z: नबोल्ने। c, r, f, l: प्रायः बोल्ने।
A final e is silent, but it wakes the consonant before it: petit, petite. | अन्तिम e मौन, तर अघिल्लो व्यञ्जन ब्युँझाउँछ: petit, petite।
After ils or elles, -ent is silent. In verbs, -er and -ez say ए. | ils वा elles पछि -ent मौन। क्रियामा -er र -ez = ए।
h is never spoken. u is silent in qu, gue and gui. | h कहिल्यै बोलिँदैन। qu, gue, gui मा u मौन।`),
      why: t('Long ago people said most of these letters. The sounds disappeared, but the writing stayed. The letters still have a job: they show the feminine (petit, petite), the plural (livre, livres) and who acts (il parle, ils parlent). Nepali does this too: we write राम, but we do not say the last "a".', 'धेरै पहिले यी अक्षर प्रायः बोलिन्थे। आवाज हरायो, लेखाइ रह्यो। तर अक्षरको काम अझै छ: स्त्रीलिङ्ग (petit, petite), बहुवचन (livre, livres) र कसले गर्छ (il parle, ils parlent) देखाउँछन्। नेपालीमा पनि छ: राम लेख्छौँ, तर अन्तिम "अ" बोल्दैनौँ।'),
      words: rows(`le chat | the cat | बिरालो
grand | big | ठूलो
grande | big (feminine) | ठूली
avec | with | सँग
ils parlent | they speak | उनीहरू बोल्छन्
parler | to speak | बोल्नु
l'hôtel | the hotel | होटल`),
      ex: rows(`Je voudrais trois cafés. | I would like three coffees. | मलाई तीन कफी चाहियो।
Vous parlez trop vite. | You speak too fast. | तपाईं धेरै छिटो बोल्नुहुन्छ।
Il fait froid à Québec. | It is cold in Québec City. | क्युबेक सहरमा जाडो छ।`),
      trick: t('Think of a bedroom. The last letter sleeps 😴. The e is an alarm clock ⏰: it makes no sound for you, but the letter before it wakes up. CaReFuL letters (c, r, f, l) usually stay awake.', 'सुत्ने कोठा सोच्नुहोस्। अन्तिम अक्षर सुत्छ 😴। e अलार्म घडी हो ⏰: आफू बोलिँदैन, तर अघिल्लो अक्षर ब्युँझिन्छ। CaReFuL का अक्षर (c, r, f, l) प्रायः जागै रहन्छन्।'),
      tips: texts(`Not sure? Leave the last consonant out. You will be right most of the time. | पक्का छैन? अन्तिम व्यञ्जन छोड्नुहोस्। धेरैजसो सही हुन्छ।
To write a silent letter, think of the feminine: grande tells you that grand ends in d. | मौन अक्षर लेख्न स्त्रीलिङ्ग सोच्नुहोस्: grande ले grand मा d छ भन्छ।
Pencil a line through the silent letters of a text, then read it aloud. After two weeks you will not need the pencil. | पाठका मौन अक्षर पेन्सिलले काटेर ठूलो स्वरमा पढ्नुहोस्। दुई हप्तापछि पेन्सिल चाहिँदैन।
A sleeping s, x, z, t or d can wake up before a vowel: les‿amis. That is linking, and it has its own lesson. | सुतेको s, x, z, t, d स्वरअघि ब्युँझिन सक्छ: les‿amis। यो शब्द जोड्ने नियम हो, छुट्टै पाठ छ।`),
      wrong: wrong(`Paris = पारीस | Paris = पारी | The last s is silent. | अन्तिम s मौन।
ils parlent = पार्लोँ | ils parlent = पार्ल | -ent after ils is never spoken. | ils पछिको -ent कहिल्यै बोलिँदैन।
hôtel = होतेल | hôtel = ओतेल | There is no ह sound in French. | फ्रेन्चमा ह आवाज छैन।
petite = पुतीते | petite = पुतीत | Say the t and stop. Do not add ए. | t मा रोकिनुहोस्। ए नथप्नुहोस्।`),
      quiz: SILENT_QUIZ.slice(0, 10),
    },
    {
      id: 'elision', icon: '✂️', sign: "l'", fr: "L'élision", en: 'Contractions (élision)', np: 'शब्द छोट्याउने (élision)', tool: 'elision',
      video: { id: '7LKpZL_lHWU', title: 'Contractions (élision)' },
      what: t("Why l'ami and not le ami? When two vowels meet, French cuts one and writes an apostrophe.", "le ami होइन, l'ami किन? दुई स्वर भेटिँदा फ्रेन्चले एउटा काटेर apostrophe लेख्छ।"),
      scenes: [
        scene(`Two vowels crash | दुई स्वर ठोक्किन्छन्
l[e] [a]mi | - | le + ami: e and a meet. Hard to say! | le + ami: e र a भेटिए। भन्न गाह्रो!
l{e} ami | - | The small word gives up its vowel. | सानो शब्दले आफ्नो स्वर छोड्छ।
l[']ami | l'ami | An apostrophe takes its place: लामी. | त्यसको ठाउँमा apostrophe: लामी।`),
        scene(`je becomes j' | je → j'
j[e] [ai] | - | je + ai: another crash. | je + ai: फेरि ठोक्कियो।
j{e} ai | - | The e goes away. | e हट्छ।
j[']ai | j'ai | I have: जे. One short word. | मसँग छ: जे। एउटै छोटो शब्द।`),
        scene(`h cannot stop it | h ले रोक्न सक्दैन
l[e] hôtel | - | hôtel starts with h… | hôtel h बाट सुरु हुन्छ…
le {h}[ô]tel | - | …but h is silent, so you hear o. | …तर h मौन, त्यसैले o सुनिन्छ।
l[']hôtel | l'hôtel | So we cut: लोतेल. | त्यसैले काट्छौँ: लोतेल।`),
        scene(`si is special | si विशेष छ
s[i] [i]l | - | si + il: the same vowel twice. | si + il: उही स्वर दुईपटक।
s[']il vous plaît | s'il vous plaît | Cut: s'il. | काट्नुहोस्: s'il।
si [e]lle | si elle | si + elle: no cut. | si + elle: नकाट्नुहोस्।`),
        scene(`Some words say no | केही शब्दले मान्दैनन्
le [h]ockey | le hockey | hockey, haricot, héros: keep le. | hockey, haricot, héros: le राख्नुहोस्।
le [o]nze | le onze | onze, huit, oui: keep le too. | onze, huit, oui: यहाँ पनि le।
m[a] amie → m[on] amie | mon amie | ma does not take an apostrophe. It changes to mon. | ma मा apostrophe लाग्दैन। mon हुन्छ।`),
      ],
      how: texts(`Look at the next word. Does it start with a vowel or a silent h? | अर्को शब्द हेर्नुहोस्। स्वर वा मौन h बाट सुरु हुन्छ?
Is the small word je, me, te, se, le, la, ce, de, ne or que? Take away its last vowel. | सानो शब्द je, me, te, se, le, la, ce, de, ne वा que हो? अन्तिम स्वर हटाउनुहोस्।
Put an apostrophe there, with no space: le + ami = l'ami. | त्यहाँ apostrophe राख्नुहोस्, खाली ठाउँ नछोडी: le + ami = l'ami।
Say it as one word: लामी. | एउटै शब्दजस्तै भन्नुहोस्: लामी।`),
      why: t('Two vowels side by side make the mouth stop. Every language finds a way out. English adds a letter: a apple → an apple. Nepali joins the vowels: विद्या + आलय = विद्यालय. French cuts one: le ami → l’ami. In French this is a rule, not a choice.', 'दुई स्वर सँगै आउँदा मुख अड्किन्छ। हरेक भाषाले उपाय निकाल्छ। अंग्रेजीले अक्षर थप्छ: a apple → an apple। नेपालीले स्वर जोड्छ (सन्धि): विद्या + आलय = विद्यालय। फ्रेन्चले एउटा काट्छ: le ami → l’ami। फ्रेन्चमा यो नियम हो, छान्न मिल्दैन।'),
      words: rows(`l'ami | the friend | साथी
l'école | the school | विद्यालय
j'ai | I have | मसँग छ
je n'ai pas | I do not have | मसँग छैन
c'est | it is | यो … हो
d'accord | OK | हुन्छ
s'il vous plaît | please | कृपया`),
      ex: rows(`J'habite près d'ici. | I live near here. | म यहाँनजिक बस्छु।
Je n'ai pas d'argent. | I do not have any money. | मसँग पैसा छैन।
S'il vous plaît, un verre d'eau. | A glass of water, please. | कृपया, एक गिलास पानी।`),
      trick: t('Think of two cars. The vowels crash 💥, the small word loses its last letter, and the apostrophe is the plaster 🩹 on that spot. Which words? Two letters and a final e (je, me, te, se, le, ce, de, ne), plus la and que.', 'दुई गाडी सोच्नुहोस्। स्वर ठोक्किन्छन् 💥, सानो शब्दको अन्तिम अक्षर हट्छ, apostrophe त्यहाँको पट्टी 🩹 हो। कुन शब्द? दुई अक्षर र अन्त्यमा e (je, me, te, se, le, ce, de, ne), अनि la र que।'),
      tips: texts(`Learn new words with un or une, not with l': une école, un hôtel. Then you always know the gender. | नयाँ शब्द l' सँग होइन, un वा une सँग सिक्नुहोस्: une école, un hôtel। लिङ्ग सधैँ थाहा हुन्छ।
Learn whole pieces, ready to use: j'ai, je n'ai pas, c'est, il n'y a pas, d'accord. | पूरै टुक्रा कण्ठ गर्नुहोस्: j'ai, je n'ai pas, c'est, il n'y a pas, d'accord।
After writing in the exam, look for je, le, la, de, ne and que before a vowel. It takes ten seconds and saves easy marks. | परीक्षामा लेखेपछि स्वरअघिका je, le, la, de, ne, que खोज्नुहोस्। दस सेकेन्डमा सजिलो अंक बच्छ।
du, au and des are another kind of contraction (de + le = du). They have their own lesson in A1. | du, au, des अर्कै खालको छोट्याइ हो (de + le = du)। A1 मा छुट्टै पाठ छ।`),
      wrong: wrong(`Je aime | J'aime | je + vowel is always j'. | je + स्वर सधैँ j'।
la école | l'école | la is cut too. | la पनि काटिन्छ।
l' ami | l'ami | No space after the apostrophe. | apostrophe पछि खाली ठाउँ हुँदैन।
s'elle | si elle | si is cut only before il and ils. | si केवल il र ils अघि काटिन्छ।
ma amie | mon amie | ma changes to mon before a vowel. | स्वरअघि ma → mon।`),
      quiz: ELISION_QUIZ.slice(0, 10),
    },
    {
      id: 'liaison', icon: '🔗', sign: 's‿a', fr: 'La liaison', en: 'When to link words', np: 'शब्द कहिले जोड्ने (liaison)', tool: 'liaison',
      video: { id: 'SMxkYAoM6zs', title: 'When to link words' },
      what: t('Why do you hear « lé zami » when you read « les amis »? A silent letter wakes up and joins the next word. Learn the six sounds, and when to link.', '« les amis » लेखेको किन « ले जामी » सुनिन्छ? मौन अक्षर ब्युँझेर अर्को शब्दमा जोडिन्छ। छ आवाज र कहिले जोड्ने सिक्नुहोस्।'),
      scenes: [
        scene(`A vowel wakes the letter | स्वरले अक्षर ब्युँझाउँछ
le{s} livres | les livres | Before a consonant the s sleeps: ले लीभ्र. | व्यञ्जनअघि s सुत्छ: ले लीभ्र।
les [a]mis | - | Now a vowel comes. The s wakes up. | अब स्वर आयो। s ब्युँझियो।
le[s‿a]mis | les amis | It joins the next word and says z: ले जामी. | अर्को शब्दमा जोडिएर z भन्छ: ले जामी।`),
        scene(`Some letters change their sound | केही अक्षरको आवाज बदलिन्छ
deu[x‿]ans | deux ans | x says z: दु जोँ. | x ले z भन्छ: दु जोँ।
gran[d‿]homme | grand homme | d says t: ग्रोँ तोम. | d ले t भन्छ: ग्रोँ तोम।
neu[f‿]heures | neuf heures | f says v: नु भुर. | f ले v भन्छ: नु भुर।`),
        scene(`n, k and r | n, k र r
u[n‿]ami | un ami | n starts the next word: अँ नामी. | n ले अर्को शब्द सुरु गर्छ: अँ नामी।
ave[c‿]elle | avec elle | The k slides over: आभे केल. | k सर्छ: आभे केल।
premie[r‿]étage | premier étage | The r wakes up: प्रुम्ये रेताज. | r ब्युँझिन्छ: प्रुम्ये रेताज।`),
        scene(`🟢 Always: the same team | 🟢 सधैँ: एउटै समूह
nou[s‿]avons | nous avons | person + verb | व्यक्ति + क्रिया
peti[t‿]enfant | petit enfant | adjective + noun | विशेषण + नाम
trè[s‿]important | très important | short word + the word it belongs to | सानो शब्द + त्यसको साथी शब्द`),
        scene(`🔴 Never | 🔴 कहिल्यै होइन
un café et ✕ un thé | un café et un thé | Never after et. | et पछि कहिल्यै हुँदैन।
les ✕ [h]éros | les héros | Special h. With a link it would be « les zéros »! | विशेष h। जोडे « les zéros » (शून्य) हुन्थ्यो!
un restaurant ✕ italien | un restaurant italien | Never after a singular noun. | एकवचन नामपछि कहिल्यै हुँदैन।`),
      ],
      how: texts(`Look at the next word. Does it start with a vowel or a silent h? No: no link. | अर्को शब्द हेर्नुहोस्। स्वर वा मौन h बाट सुरु हुन्छ? हुँदैन भने जोड छैन।
Do the two words belong together (les amis, nous avons, très utile)? Then link. | दुई शब्द एउटै समूहका हुन् (les amis, nous avons, très utile)? जोड्नुहोस्।
Is the first word et, a singular noun or a name? Never link. | पहिलो शब्द et, एकवचन नाम वा व्यक्तिको नाम हो? कहिल्यै नजोड्नुहोस्।
Choose the sound: s, x, z → z · t, d → t · n → n · f → v · c, q → k · r → r. | आवाज छान्नुहोस्: s, x, z → z · t, d → t · n → n · f → v · c, q → k · r → r।`),
      why: t('Long ago the French said these last letters all the time. Later they went silent, except before a vowel, where they help the voice to flow. Nepali knows this too. In sandhi (सन्धि), जगत् + ईश = जगदीश: the last consonant joins the vowel and even changes its sound. That is exactly what les‿amis and grand‿homme do.', 'पहिले फ्रेन्चले यी अन्तिम अक्षर सधैँ बोल्थे। पछि मौन भए, तर स्वरअघि बोलिन्छन्, किनभने आवाज सजिलै बग्छ। नेपालीमा पनि यस्तै छ: सन्धिमा जगत् + ईश = जगदीश: अन्तिम व्यञ्जन स्वरमा जोडिन्छ र आवाज पनि बदलिन्छ। les‿amis र grand‿homme मा ठ्याक्कै यही हुन्छ।'),
      words: rows(`les amis | the friends | साथीहरू
nous avons | we have | हामीसँग छ
un ami | a friend | एउटा साथी
un grand hôtel | a big hotel | एउटा ठूलो होटल
neuf heures | nine o'clock | नौ बजे
avec elle | with her | उनीसँग
Comment allez-vous ? | How are you? | तपाईंलाई कस्तो छ?`),
      ex: rows(`Vous avez deux enfants ? | Do you have two children? | तपाईंका दुई बच्चा छन्?
Nous habitons dans un petit appartement. | We live in a small apartment. | हामी सानो अपार्टमेन्टमा बस्छौँ।
Mon avion arrive à dix heures. | My plane arrives at ten o'clock. | मेरो जहाज दस बजे आइपुग्छ।`),
      trick: t('For the six sounds, think of 📺 « ZeN TV KoRea »: Z, N, T, V, K, R. For when to link, think of a family: a small word holds the hand 🤝 of the big word after it. et holds nobody\'s hand.', 'छ आवाजका लागि 📺 « ZeN TV KoRea » सम्झनुहोस्: Z, N, T, V, K, R। कहिले जोड्ने? परिवार सोच्नुहोस्: सानो शब्दले पछिको ठूलो शब्दको हात समात्छ 🤝। et ले कसैको हात समात्दैन।'),
      tips: texts(`Not sure if a link is required? Say it without the link and go on. A missing link is a small mistake. A link after et sounds strange. | पक्का छैन? नजोडी अगाडि बढ्नुहोस्। जोड छुट्नु सानो गल्ती हो। et पछि जोड्दा अनौठो सुनिन्छ।
Learn ages and times as one piece: deux‿ans, neuf‿heures, dix‿heures. You hear them in every listening exam. | उमेर र समय एउटै टुक्रा भनेर सिक्नुहोस्: deux‿ans, neuf‿heures, dix‿heures। हरेक सुनाइ परीक्षामा आउँछन्।
Listening: a strange word that starts with z, n or t is often a link. Take the sound away: « zami » → amis. | सुन्दा: z, n वा t बाट सुरु हुने अनौठो शब्द प्रायः जोड हो। आवाज हटाउनुहोस्: « जामी » → amis।
Draw ‿ under your text before you read it aloud. | ठूलो स्वरमा पढ्नुअघि पाठमा ‿ चिन्ह लगाउनुहोस्।`),
      wrong: wrong(`les amis = ले आमी | les amis = ले जामी | Always link les with a vowel. | स्वरअघि les सधैँ जोडिन्छ।
ils ont = ईल सोँ | ils ont = ईल जोँ | z = they have. s = they are. | ज = छ। स = हुन्।
grand homme = ग्रोँ दोम | grand homme = ग्रोँ तोम | d says t when it links. | जोडिँदा d ले t भन्छ।
les héros = ले जेरो | les héros = ले एरो | That is « les zéros »! The special h refuses the link. | त्यो « les zéros » हो! विशेष h ले जोड मान्दैन।
les zamis | les amis | You hear the z, but you do not write it. | z सुनिन्छ, लेखिँदैन।`),
      quiz: LIAISON_QUIZ.slice(0, 10),
    },
  ],
  test: [
    ...([['petite', ['petit', 'petits'], 'You hear the t, so there is an e after it.', 't सुनियो, त्यसैले पछि e छ।'], ['ils ont', ['ils sont', 'il a'], 'You hear z: they have.', 'ज सुनियो: उनीहरूसँग छ।'], ["je l'aime", ["j'aime", "je t'aime"], "You hear l: I love him or her.", 'ल सुनियो: उसलाई माया गर्छु।']] as const).map(([listen, o, why, whyNp]) => ({
      question: 'Listen. Which one do you hear?', questionNp: 'सुन्नुहोस्। कुन सुनियो?', listen, answer: listen, options: [listen, ...o], why, whyNp,
    })),
    ...quiz(`Which last letter do you say? | कुन अन्तिम अक्षर बोलिन्छ? | avec | trop | grand | c is in CaReFuL. p and d sleep. | c, CaReFuL मा छ। p र d सुत्छन्।
« ils parlent » sounds like… | « ils parlent » कस्तो सुनिन्छ? | il parle | il parlant | ils parlé | -ent is silent after ils. | ils पछि -ent मौन।
How do you say « trois »? | « trois » कसरी भन्ने? | त्र्वा | त्र्वास | त्रोइस | The last s is silent. | अन्तिम s मौन।
How does « hôtel » start? | « hôtel » कसरी सुरु हुन्छ? | ओ | हो | को | h is never spoken. | h कहिल्यै बोलिँदैन।
le + argent = ? | = | l'argent | le argent | la argent | Two vowels crash: e goes. | दुई स्वर ठोक्किए: e हट्छ।
Je … pas d'argent. | = | n'ai | ne ai | nai | ne + ai = n'ai. | ne + ai = n'ai।
Which one is correct? | कुन सही? | si elle vient | s'elle vient | se elle vient | si is cut only before il and ils. | si केवल il र ils अघि काटिन्छ।
Which one is correct? | कुन सही? | mon amie | ma amie | m'amie | Before a vowel, ma changes to mon. | स्वरअघि ma → mon।
In « deux enfants », you hear… | « deux enfants » मा सुनिन्छ… | z | ks | no link | x says z when it links. | जोडिँदा x = z।
In « un grand homme », you hear… | « un grand homme » मा सुनिन्छ… | t | d | no link | d says t when it links. | जोडिँदा d = t।
Where must you NOT link? | कहाँ जोड्न मिल्दैन? | un café et un thé | nous avons | très utile | Never after et. | et पछि कहिल्यै हुँदैन।
Which h refuses both l' and the link? | कुन h ले l' र जोड दुवै मान्दैन? | héros | homme | hôtel | le héros, les héros: no cut and no link. | le héros, les héros: न काट, न जोड।`),
  ],
  topic: ['a0', 'sons'],
  checks: [
    { id: 'u0.2-read', t: t('I can read a short text aloud without saying the silent letters', 'म मौन अक्षर नबोली छोटो पाठ ठूलो स्वरमा पढ्न सक्छु') },
    { id: 'u0.2-careful', t: t('I can explain CaReFuL and give one word for each letter', 'म CaReFuL बुझाएर हरेक अक्षरको एउटा शब्द भन्न सक्छु') },
    { id: 'u0.2-elision', t: t("I can turn je, le, la, de, ne and que into j', l', d', n', qu' without thinking", "म नसोची je, le, la, de, ne, que लाई j', l', d', n', qu' बनाउन सक्छु") },
    { id: 'u0.2-link', t: t('I can read les amis, un grand hôtel and neuf heures with the right link', 'म les amis, un grand hôtel, neuf heures सही जोडसहित पढ्न सक्छु') },
    { id: 'u0.2-pair', t: t('I can hear the difference between petit and petite', 'म petit र petite को फरक सुन्न सक्छु') },
  ],
}
