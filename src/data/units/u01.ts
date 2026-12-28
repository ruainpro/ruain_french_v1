// Unit 0.1: alphabet and accents. Follows the learner's syllabus (stage 0, pronunciation lessons 1-6). Text written for this site.
import { quiz, rows, t, texts, wrong } from '../levels/types'
import { SPELL_QUIZ } from './spelling'
import { scene, type Unit } from './types'

export const u01: Unit = {
  id: '0.1', fr: "L'alphabet et les accents", en: 'Alphabet and accents', np: 'वर्णमाला र accent', letters: true,
  stage: t('Stage 0 · Sounds (before A1)', 'चरण ० · आवाज (A1 अघि)'),
  goal: t('Say the 26 letters, understand every accent, and spell your own name aloud at a bank, clinic or office.', '२६ अक्षर भन्ने, हरेक accent बुझ्ने, र बैंक, क्लिनिक वा कार्यालयमा आफ्नो नाम हिज्जे गरेर भन्ने।'),
  lessons: [
    {
      id: 'alphabet', icon: '🔤', sign: 'ABC', fr: "L'alphabet", en: 'The alphabet', np: 'वर्णमाला', tool: 'board',
      video: { id: 'zzGVV5fG6Ec', title: 'The French alphabet' },
      what: t('French has the same 26 letters as English. The letters look the same, but their names are different.', 'फ्रेन्चमा अंग्रेजीकै २६ अक्षर छन्। अक्षर उस्तै देखिन्छन्, तर नाम फरक छन्।'),
      scenes: [
        scene(`G and J change places | G र J ले ठाउँ साट्छन्
[G] | gé | The name of G is « gé »: जे. It sounds like English J. | G को नाम « gé »: जे। अंग्रेजी J जस्तो सुनिन्छ।
[J] | ji | The name of J is « ji »: जी. It sounds like English G. | J को नाम « ji »: जी। अंग्रेजी G जस्तो सुनिन्छ।
[G] · [J] | gé, ji | Remember: G is जे, J is जी. The opposite of English. | सम्झनुहोस्: G = जे, J = जी। अंग्रेजीको ठ्याक्कै उल्टो।`),
        scene(`E and I trick everybody | E र I ले सबैलाई झुक्याउँछन्
[E] | e | E is « e »: उ, with round lips. It is not "ee". | E = « e »: उ, गोलो ओठ। "ई" होइन।
[I] | i | I is « i »: ई. It is not "eye". | I = « i »: ई। "आई" होइन।
m[e]n[u] | menu | Hear them in a word: le menu. | शब्दमा सुन्नुहोस्: le menu।`),
        scene(`H is written but never spoken | H लेखिन्छ तर बोलिँदैन
[H] | hache | The name of the letter is « hache »: आस. | अक्षरको नाम « hache »: आस।
[h]ôpital | - | Look at the word « hôpital ». It starts with h. | « hôpital » शब्द हेर्नुहोस्। h बाट सुरु हुन्छ।
{h}ôpital | hôpital | But the h is silent: ओपीताल. | तर h बोलिँदैन: ओपीताल।`),
        scene(`W and Y have long names | W र Y को नाम लामो छ
V + V | - | Put two V together. | दुई V सँगै राख्नुहोस्।
[W] | double vé | W is « double vé », double V. English says double U. | W = « double vé », डबल V। अंग्रेजीमा डबल U भनिन्छ।
[Y] | i grec | Y is « i grec », the Greek i. | Y = « i grec », ग्रीक i।`),
      ],
      how: texts(`Learn the names in families, not from A to Z. Eight names end in é: B, C, D, G, P, T, V, W. | A देखि Z होइन, समूहमा सिक्नुहोस्। आठ नाम é मा सकिन्छन्: B, C, D, G, P, T, V, W।
Seven names have the open è: at the start in F, L, M, N, R, S and in the middle in Z. | सात नाममा खुला è छ: F, L, M, N, R, S को सुरुमा, Z को बीचमा।
A, H and K have "a". I, J, X and Y have "i". U and Q have "u". E and O stand alone. | A, H, K मा "a"। I, J, X, Y मा "i"। U र Q मा "u"। E र O एक्लै।
For U, say ई and round your lips as if to whistle. | U का लागि ई भन्दै ओठ सिट्ठी बजाएजस्तो गोलो पार्नुहोस्।`),
      why: t('A consonant cannot be said alone, so each letter name adds a vowel: B needs é to become « bé », F needs è to become « effe ». Nepali does the same: क is really "k + a". That is why names come in families.', 'व्यञ्जन एक्लै बोल्न सकिँदैन, त्यसैले अक्षरको नाममा स्वर थपिन्छ: B + é = « bé », è + F = « effe »। नेपालीमा पनि त्यस्तै: क = "क् + अ"। त्यसैले नामहरू समूहमा मिल्छन्।'),
      words: rows(`la banque | the bank | बैंक
le jour | the day | दिन
la gare | the station | रेल स्टेसन
l'hôpital | the hospital | अस्पताल
le travail | work | काम
la ville | the city | सहर
le yogourt | the yogurt | दही`),
      ex: rows(`Le code est B, J, 4. | The code is B, J, 4. | कोड B, J, 4 हो।
Mon nom commence par un G. | My name starts with a G. | मेरो नाम G बाट सुरु हुन्छ।
C'est un E ou un I ? | Is it an E or an I? | यो E हो कि I?
Prenez la ligne A. | Take line A. | A लाइन लिनुहोस्।`),
      trick: t('Say « J’ai GG ». « J’ai » starts with the J sound, and G is called जे. For E and I think of « le lit » (the bed): e is उ, i is ई.', '« J’ai GG » भन्नुहोस्। G को नाम जे हो। E र I का लागि « le lit » (ओछ्यान) सम्झनुहोस्: e = उ, i = ई।'),
      tips: texts(`Sing the alphabet once a day, then say it backwards from Z. If you can do that, you know the names, not just the song. | दिनमा एकपटक वर्णमाला गाउनुहोस्, अनि Z बाट उल्टो भन्नुहोस्। त्यो सके गीत होइन, नाम नै आएको हो।
Read car plates aloud in French on the street. | सडकमा गाडीको नम्बर प्लेट फ्रेन्चमा पढ्नुहोस्।`),
      wrong: wrong(`G = "jee" | G = « gé » (जे) | "jee" is the French name of J, so people will write J. | "जी" त J को नाम हो, त्यसैले मान्छेले J लेख्छन्।
E = "ee" | E = « e » (उ) | "ee" is the French name of I. | "ई" त I को नाम हो।
W = "double u" | W = « double vé » | French sees two V, not two U. | फ्रेन्चमा दुई V हो, दुई U होइन।`),
      quiz: [
        ...quiz(`You hear "जे" (gé). Which letter? | "जे" (gé) सुन्नुभयो। कुन अक्षर? | G | J | E | G is « gé ». J is « ji ». | G = « gé », J = « ji »।
Which letter is called « i grec »? | « i grec » कुन अक्षर हो? | Y | I | J | It means "Greek i". | अर्थ "ग्रीक i"।
In « hôpital », how do you say the h? | « hôpital » मा h कसरी भनिन्छ? | It is silent | Like English h | Like ch | French h is never spoken. | फ्रेन्च h कहिल्यै बोलिँदैन।`),
        { question: 'Listen. Which letter do you hear?', questionNp: 'सुन्नुहोस्। कुन अक्षर हो?', listen: 'i', answer: 'I', options: ['I', 'E', 'A', 'Y'], why: 'I is « i »: ई.', whyNp: 'I = « i »: ई।' },
      ],
    },
    {
      id: 'aigu', icon: '↗️', sign: 'é', fr: "L'accent aigu", en: 'é: the rising accent', np: 'é: माथि जाने accent',
      video: { id: 'pLEKDUPjANs', title: 'é: accent aigu' },
      what: t('The accent aigu sits only on e. It gives one clear sound: a short, closed ए.', 'accent aigu केवल e माथि बस्छ। यसले एउटै स्पष्ट आवाज दिन्छ: छोटो, बन्द ए।'),
      scenes: [
        scene(`e + ´ = é | e + ´ = é
caf[e] | - | Without an accent, a final e is silent. This would be "caf". | accent नभए अन्तिम e बोलिँदैन। यो "काफ" हुन्थ्यो।
caf[´] | - | The accent comes down from the right. | accent दायाँबाट तल झर्छ।
caf[é] | café | Now the e must be spoken: काफे. | अब e बोल्नै पर्छ: काफे।`),
        scene(`The old s became é | पुरानो s, é भयो
e[s]tudiant | - | Long ago the word had an s, like English "student". | पहिले शब्दमा s थियो, अंग्रेजी "student" जस्तै।
e{s}tudiant | - | People stopped saying the s. | मानिसले s भन्न छोडे।
[é]tudiant | étudiant | The accent stands where the s was: étudiant. | s को ठाउँमा accent बस्यो: étudiant।`),
        scene(`One accent changes the time | एउटा accent ले समय बदल्छ
je parl[e] | je parle | I speak: the last e is silent. | म बोल्छु: अन्तिम e बोलिँदैन।
j'ai parl[é] | j'ai parlé | I spoke: é is spoken, so you hear the past. | मैले बोलेँ: é बोलिन्छ, त्यसैले भूतकाल सुनिन्छ।`),
      ],
      how: texts(`Look at the direction: the line goes up to the right, ´. | दिशा हेर्नुहोस्: रेखा दायाँतिर माथि जान्छ, ´।
Smile, keep the mouth almost closed, and say a short ए. Do not slide to "ay-ee". | मुस्कुराउनुहोस्, मुख झन्डै बन्द राखी छोटो ए भन्नुहोस्। "एइ" नबनाउनुहोस्।
é is always spoken, also at the end: café, santé, clé. | é सधैँ बोलिन्छ, अन्त्यमा पनि: café, santé, clé।
A word can have two or three: été, bébé, préféré. | एउटै शब्दमा दुई वा तीन हुन सक्छ: été, bébé, préféré।`),
      why: t('Latin had one letter e, but French has several e sounds. The accent tells you which one: é is always the closed one. In many words é also replaced an old "es": école (school), étudiant (student), épice (spice).', 'ल्याटिनमा एउटै e थियो, तर फ्रेन्चमा e का धेरै आवाज छन्। कुन आवाज भन्ने accent ले देखाउँछ: é सधैँ बन्द ए। धेरै शब्दमा é पुरानो "es" को ठाउँमा आयो: école (school), étudiant (student), épice (spice)।'),
      words: rows(`l'école | school | विद्यालय
la santé | health | स्वास्थ्य
la clé | the key | साँचो
l'employé | the employee | कर्मचारी
le numéro | the number | नम्बर
le bébé | the baby | बच्चा
le marché | the market | बजार`),
      ex: rows(`J'ai perdu ma clé. | I lost my key. | मैले साँचो हराएँ।
Votre numéro, s'il vous plaît ? | Your number, please? | तपाईंको नम्बर, कृपया?
Mon bébé est né à Montréal. | My baby was born in Montréal. | मेरो बच्चा मोन्ट्रियलमा जन्मियो।
J'ai travaillé hier. | I worked yesterday. | मैले हिजो काम गरेँ।`),
      trick: t('The accent goes UP like the corners of a smile. Smile and you get é. If a word starts with é, try an s: école → school, état → state, étrange → strange.', 'accent मुस्कानजस्तै माथि जान्छ। मुस्कुराउनुहोस्, é आउँछ। शब्द é बाट सुरु भए s राखेर हेर्नुहोस्: école → school, état → state, étrange → strange।'),
      tips: texts(`Every -té word is easy: liberté, santé, qualité, université. English often has -ty. | -té मा सकिने शब्द सजिला छन्: liberté, santé, qualité, université। अंग्रेजीमा प्रायः -ty हुन्छ।
Write the accent while you say the word. Hand and ear learn together. | शब्द भन्दै accent लेख्नुहोस्। हात र कान सँगै सिक्छन्।`),
      wrong: wrong(`J'ai travaille. | J'ai travaillé. | Without é it is not a past tense. | é बिना भूतकाल बन्दैन।
cafe | café | Without the accent, the e would be silent. | accent नभए e बोलिँदैन।
mére | mère | mother has the open sound: è. | mère मा खुला आवाज हुन्छ: è।`),
      quiz: quiz(`On which letter can the accent aigu sit? | accent aigu कुन अक्षरमा बस्छ? | e | a | o | Only on e. | केवल e मा।
« école » lost an old letter. English still has it. Which one? | « école » ले पुरानो अक्षर हरायो, अंग्रेजीमा अझै छ। कुन? | s | t | r | école = school. | école = school।
Which one means "I spoke"? | "मैले बोलेँ" कुन हो? | j'ai parlé | je parle | j'ai parle | The past form ends in é. | भूतकालको रूप é मा सकिन्छ।
How do you say é at the end of « santé »? | « santé » को अन्त्यको é कसरी? | I say it: ए | It is silent | Like "ee" | é is always spoken. | é सधैँ बोलिन्छ।`),
    },
    {
      id: 'grave', icon: '↘️', sign: 'è', fr: "L'accent grave", en: 'è, à, ù: the falling accent', np: 'è, à, ù: तल झर्ने accent',
      video: { id: 'RUOQxWz500g', title: 'è: accent grave' },
      what: t('On e it changes the sound: è is open. On a and u it changes nothing you hear: it only separates two words.', 'e मा यसले आवाज बदल्छ: è खुला हुन्छ। a र u मा आवाज बदलिँदैन: दुई शब्द मात्र छुट्याउँछ।'),
      scenes: [
        scene(`From é to è | é बाट è
pr[é]f[é]rer | préférer | To prefer: both are closed é. | मन पराउनु: दुवै बन्द é।
je préf[e]r[e] | - | In « je » the last e becomes silent. | « je » मा अन्तिम e मौन हुन्छ।
je préf[è]re | je préfère | The e before a silent e must open: è. | मौन e अघिको e खुल्नुपर्छ: è।`),
        scene(`a and à | a र à
elle [a] | elle a | a = has. It comes from « avoir ». | a = छ (सँग)। « avoir » बाट आएको।
[à] Toronto | à Toronto | à = in, at, to. Same sound, different word. | à = मा। आवाज उही, शब्द फरक।
elle [a] un rendez-vous [à] Toronto | elle a un rendez-vous à Toronto | Both in one sentence: she has an appointment in Toronto. | दुवै एउटै वाक्यमा: उनको टोरन्टोमा भेट्ने समय छ।`),
        scene(`ou and où | ou र où
thé [ou] café | thé ou café | ou = or: tea or coffee. | ou = वा: चिया वा कफी।
[où] ? | où | où = where. The only word in French with ù. | où = कहाँ। ù भएको फ्रेन्चको एक मात्र शब्द।`),
      ],
      how: texts(`Look at the direction: the line falls to the right, \`. | दिशा हेर्नुहोस्: रेखा दायाँतिर तल झर्छ, \`।
For è, drop the jaw and say the e of English "bet". | è का लागि बङ्गारा झारेर अंग्रेजी "bet" को e भन्नुहोस्।
Write è when the next syllable ends in a silent e: père, mère, je préfère, j'achète. | पछिल्लो अक्षरखण्डमा मौन e भए è लेख्नुहोस्: père, mère, je préfère, j'achète।
Usually no accent before a double consonant, or when a spoken consonant closes the syllable: elle, merci, avec are already open. | दोहोरो व्यञ्जनअघि, वा बोलिने व्यञ्जनले अक्षरखण्ड बन्द गर्दा प्रायः accent हुँदैन: elle, merci, avec पहिल्यै खुला छन्।`),
      why: t('A French word does not like two weak e in a row. When the last e is silent, the e before it becomes strong and open, and è shows it: acheter → j’achète. On à, là and où, the accent is a name tag for the eye: a (has) and à (at) sound the same, so writing keeps them apart.', 'फ्रेन्चलाई लगातार दुई कमजोर e मन पर्दैन। अन्तिम e मौन हुँदा अघिल्लो e बलियो र खुला हुन्छ, è ले त्यही देखाउँछ: acheter → j’achète। à, là, où मा accent आँखाका लागि नामपत्रजस्तै हो: a (छ) र à (मा) उस्तै सुनिन्छन्, लेखाइले छुट्याउँछ।'),
      words: rows(`le père | the father | बुबा
la mère | the mother | आमा
très | very | धेरै
après | after | पछि
la première fois | the first time | पहिलो पटक
déjà | already | पहिल्यै
voilà | here it is | यी लिनुहोस्`),
      ex: rows(`Où est la banque ? | Where is the bank? | बैंक कहाँ छ?
Je suis à la clinique. | I am at the clinic. | म क्लिनिकमा छु।
Ma mère est très fatiguée. | My mother is very tired. | मेरी आमा धेरै थाक्नुभएको छ।
J'achète du pain après le travail. | I buy bread after work. | म कामपछि रोटी किन्छु।`),
      trick: t('The accent goes DOWN, so your jaw goes down. For a or à, try « avait » (had): if it fits, write a with no accent. For ou, try « ou bien » (or else): if it fits, no accent.', 'accent तल झर्छ, त्यसैले बङ्गारा पनि तल। a कि à? « avait » राखेर हेर्नुहोस्: मिले accent बिनाको a। ou कि où? « ou bien » (अथवा) मिले accent छैन।'),
      tips: texts(`Say père, mère, frère together. They rhyme, and all three have è. | père, mère, frère सँगै भन्नुहोस्। तुक मिल्छ, तीनैमा è छ।
One word with both accents teaches both: élève (student). First smile, then drop the jaw. | दुवै accent सिकाउने एउटा शब्द: élève (विद्यार्थी)। पहिले मुस्कान, अनि बङ्गारा तल।`),
      wrong: wrong(`J'habite a Toronto. | J'habite à Toronto. | a = has, à = in. "I live has Toronto" makes no sense. | a = छ, à = मा।
Ou habitez-vous ? | Où habitez-vous ? | ou = or, où = where. | ou = वा, où = कहाँ।
èlle | elle | Two consonants after e already open it. No accent. | e पछि दुई व्यञ्जन भए आवाज आफैँ खुल्छ। accent चाहिँदैन।`),
      quiz: quiz(`Elle … un frère. | = | a | à | â | « Elle avait un frère » works, so write a. | « Elle avait » मिल्छ, त्यसैले a।
Je travaille … Montréal. | = | à | a | où | à = in a city. | सहरमा = à।
How many French words use ù? | कति फ्रेन्च शब्दमा ù हुन्छ? | one: où | about ten | hundreds | Only où (where). | केवल où (कहाँ)।
acheter → j'… | = | achète | achéte | achete | The last e is silent, so the e before it opens: è. | अन्तिम e मौन, त्यसैले अघिल्लो è।`),
    },
    {
      id: 'circonflexe', icon: '🎩', sign: 'ê', fr: "L'accent circonflexe", en: 'â ê î ô û: the hat', np: 'â ê î ô û: टोपी',
      video: { id: 'i0UjhQBadr0', title: 'ê: accent circonflexe' },
      what: t('The hat can sit on all five vowels: a, e, i, o, u. It often remembers a letter that disappeared.', 'टोपी पाँचै स्वरमा बस्न सक्छ: a, e, i, o, u। यसले प्रायः हराएको अक्षर सम्झाउँछ।'),
      scenes: [
        scene(`forest → forêt | forest → forêt
fore[s]t | - | Old French wrote « forest », exactly like English. | पुरानो फ्रेन्चमा « forest » लेखिन्थ्यो, ठ्याक्कै अंग्रेजीजस्तै।
fore{s}t | - | The s was no longer spoken, so it left. | s बोलिन छोड्यो, त्यसैले गयो।
for[ê]t | forêt | A hat stayed on the vowel to remember it. | सम्झनाका लागि स्वरमाथि टोपी बस्यो।`),
        scene(`hospital → hôpital | hospital → hôpital
ho[s]pital | - | The same story: start from the English word. | उही कथा: अंग्रेजी शब्दबाट सुरु।
ho{s}pital | - | Take the s away. | s हटाउनुहोस्।
h[ô]pital | hôpital | Put the hat on: hôpital. | टोपी लगाउनुहोस्: hôpital।`),
        scene(`The s comes back in the family | परिवारमा s फर्कन्छ
la f[ê]te | la fête | la fête: the party. | la fête: उत्सव।
le fe[s]tival | le festival | Its cousin « festival » kept the s. | यसको नातेदार « festival » मा s बाँकी छ।`),
        scene(`A hat can separate two words | टोपीले दुई शब्द छुट्याउँछ
[sur] la table | sur la table | sur = on. | sur = माथि।
je suis [sûr] | je suis sûr | sûr = sure. Same sound, different word. | sûr = पक्का। आवाज उही, शब्द फरक।`),
      ],
      how: texts(`ê sounds like è: open. fête, tête, forêt. | ê को आवाज è जस्तै खुला: fête, tête, forêt।
ô is a closed, round "oh": hôtel, bientôt, côté. | ô गोलो, बन्द "ओ": hôtel, bientôt, côté।
î and û sound just like i and u. â is close to a, often longer in Québec. | î र û को आवाज i र u कै। â झन्डै a, क्युबेकमा प्रायः लामो।
Since the 1990 spelling reform the hat is optional on many i and u: île or ile, août or aout. Both are correct. Learn the hat, but do not be surprised. | सन् १९९० को हिज्जे सुधारपछि धेरै i र u मा टोपी ऐच्छिक छ: île वा ile, août वा aout। दुवै सही। टोपीसहित सिक्नुहोस्, नदेखे अचम्म नमान्नुहोस्।`),
      why: t('Printers needed a sign to show "a letter was here". The hat does that job. English borrowed many of these words before the s disappeared, so English still shows you the old spelling: forest, hospital, island, feast, host.', 'छापाखानालाई "यहाँ एउटा अक्षर थियो" भन्ने चिन्ह चाहियो। टोपीले त्यही काम गर्छ। s हराउनुअघि नै अंग्रेजीले यी शब्द लियो, त्यसैले अंग्रेजीमा पुरानो हिज्जे अझै देखिन्छ: forest, hospital, feast, host।'),
      words: rows(`l'hôpital | the hospital | अस्पताल
l'hôtel | the hotel | होटल
la forêt | the forest | जंगल
la fête | the party | उत्सव
l'arrêt | the stop | बिसौनी
août | August | अगस्ट
bientôt | soon | चाँडै`),
      ex: rows(`L'arrêt d'autobus est là. | The bus stop is there. | बस बिसौनी त्यहाँ छ।
Elle est à l'hôpital. | She is at the hospital. | उनी अस्पतालमा छिन्।
À bientôt ! | See you soon! | चाँडै भेटौँला!
Vous êtes prêt ? | Are you ready? | तपाईं तयार हुनुहुन्छ?`),
      trick: t('See a hat? Put an s after that vowel and look for English: forêt → forest, hôpital → hospital, bête → beast, côte → coast. It does not work every time, but it works often.', 'टोपी देख्नुभयो? त्यो स्वरपछि s राखेर अंग्रेजी खोज्नुहोस्: forêt → forest, hôpital → hospital, bête → beast, côte → coast। सधैँ होइन, तर धेरैजसो मिल्छ।'),
      tips: texts(`Learn « vous êtes » as one picture. You will write it every day, always with the hat. | « vous êtes » एउटै चित्रजस्तै सिक्नुहोस्। दिनदिनै लेखिन्छ, सधैँ टोपीसहित।
Keep the hat on a, e and o, and on « sûr » (sure): there it is never optional. | a, e, o र « sûr » (पक्का) मा टोपी सधैँ राख्नुहोस्: त्यहाँ ऐच्छिक होइन।`),
      wrong: wrong(`vous etes | vous êtes | This is the most common missing hat. | सबैभन्दा धेरै छुट्ने टोपी यही हो।
hopital | hôpital | Hospital: the s left, the hat stayed. | s गयो, टोपी बस्यो।
Je suis sur. | Je suis sûr. | sur = on, sûr = sure. | sur = माथि, sûr = पक्का।`),
      quiz: quiz(`Which English word helps you with « forêt »? | « forêt » मा कुन अंग्रेजी शब्दले सघाउँछ? | forest | forty | fort | The hat hides an s. | टोपीले s लुकाउँछ।
On which letters can the hat sit? | टोपी कुन अक्षरमा बस्छ? | a, e, i, o, u | only e | only a and o | All five vowels. | पाँचै स्वरमा।
ê sounds like… | ê को आवाज… | è | é | silent e | Open sound. | खुला आवाज।
« la côte » is… | « la côte » को अर्थ… | the coast | the cost | the coat | Add an s: coste → coast. | s थप्नुहोस्: coste → coast।`),
    },
    {
      id: 'trema-cedille', icon: '🪝', sign: 'ë ç', fr: 'Le tréma et la cédille', en: 'ë, ï and ç: two dots and a hook', np: 'ë, ï र ç: दुई थोप्ला र अंकुसे',
      video: { id: 'krOkv7KoZu4', title: 'ë and ç' },
      what: t('Two dots separate two vowels. The hook under c turns "k" into "s".', 'दुई थोप्लाले दुई स्वर छुट्याउँछ। c मुनिको अंकुसेले "क" लाई "स" बनाउँछ।'),
      scenes: [
        scene(`Two dots cut the word | दुई थोप्लाले शब्द काट्छ
m[ai]s | mais | mais = but. The letters ai make one sound: मे. | mais = तर। ai को एउटै आवाज: मे।
m[a] · [ï]s | - | Two dots say: read me alone! | दुई थोप्लाले भन्छ: मलाई छुट्टै पढ!
ma[ï]s | maïs | maïs = corn. Two sounds: मा-ईस. | maïs = मकै। दुई आवाज: मा-ईस।`),
        scene(`Noël in two beats | Noël दुई तालमा
N[o] · [ë]l | - | o and e do not mix. | o र e मिसिँदैनन्।
No[ë]l | Noël | Noël: नो-एल. Christmas. | Noël: नो-एल। क्रिसमस।`),
        scene(`The hook makes c soft | अंकुसेले c नरम बनाउँछ
gar[c]on | - | Before a, o, u the letter c says "k". This would be "garkon". | a, o, u अघि c को आवाज "क"। यो "गार्कोँ" हुन्थ्यो।
gar[¸]on | - | Hang a small hook under it. | तल सानो अंकुसे झुन्ड्याउनुहोस्।
gar[ç]on | garçon | Now it says "s": गार्सोँ. | अब "स" भन्छ: गार्सोँ।`),
        scene(`When you do not need the hook | अंकुसे नचाहिने बेला
mer[c]i | merci | Before e, i and y, c already says "s". No hook. | e, i, y अघि c आफैँ "स" हुन्छ। अंकुसे चाहिँदैन।
je commen[c]e | je commence | I start: c before e, no hook. | म सुरु गर्छु: e अघि c, अंकुसे छैन।
nous commen[ç]ons | nous commençons | We start: now o follows, so add the hook to keep the "s". | हामी सुरु गर्छौँ: अब o आयो, "स" जोगाउन अंकुसे थप्नुहोस्।`),
      ],
      how: texts(`Tréma: say the vowel with dots apart from the one before: No-ël, ma-ïs, na-ïf. | Tréma: थोप्ला भएको स्वर अघिल्लोबाट छुट्टै: No-ël, ma-ïs, na-ïf।
c before a, o, u = क: café, comment, cuisine. | a, o, u अघि c = क: café, comment, cuisine।
c before e, i, y = स: cent, merci, cycle. | e, i, y अघि c = स: cent, merci, cycle।
ç before a, o, u = स: ça, garçon, reçu. Never write ç before e or i. | a, o, u अघि ç = स: ça, garçon, reçu। e वा i अघि कहिल्यै ç नलेख्नुहोस्।`),
      why: t('In French two vowels together usually make one new sound: ai = ए, oi = वा. The dots cancel that. The cédille keeps a word family sounding the same: France has a soft c, so « français » needs ç before a. The name means "little z", because the hook was once a small z.', 'फ्रेन्चमा दुई स्वर मिल्दा प्रायः नयाँ आवाज बन्छ: ai = ए, oi = वा। थोप्लाले त्यो रोक्छ। cédille ले शब्द परिवारको आवाज एउटै राख्छ: France मा नरम c छ, त्यसैले « français » मा a अघि ç चाहिन्छ। नामको अर्थ "सानो z" हो, किनकि अंकुसे पहिले सानो z थियो।'),
      words: rows(`Noël | Christmas | क्रिसमस
le maïs | corn | मकै
naïf | naive | सोझो
français | French | फ्रेन्च
le garçon | the boy | केटा
le reçu | the receipt | रसिद
la leçon | the lesson | पाठ`),
      ex: rows(`Je voudrais un reçu, s'il vous plaît. | I would like a receipt, please. | मलाई रसिद चाहियो, कृपया।
Ça va ? | How is it going? | सन्चै हुनुहुन्छ?
J'apprends le français. | I am learning French. | म फ्रेन्च सिक्दै छु।
Joyeux Noël ! | Merry Christmas! | क्रिसमसको शुभकामना!`),
      trick: t('Two dots are two eyes: they see two separate sounds. The hook of ç looks like a small s hanging under c, and that is the sound it makes.', 'दुई थोप्ला दुई आँखा हुन्: दुई छुट्टै आवाज देख्छन्। ç को अंकुसे c मुनि झुन्डिएको सानो s जस्तो छ, आवाज पनि त्यही।'),
      tips: texts(`« Ça » is one of the most used words in Canada: Ça va, Ça marche, C'est ça. Practise ç with it. | « Ça » क्यानडामा धेरै चल्ने शब्द हो: Ça va, Ça marche, C'est ça। यसैबाट ç अभ्यास गर्नुहोस्।
Remember the vowels a, o, u for the hook with « ça, garçon, reçu ». | अंकुसेका स्वर a, o, u « ça, garçon, reçu » बाट सम्झनुहोस्।`),
      wrong: wrong(`francais | français | Without the hook you say "frankais". | अंकुसे बिना "फ्राङ्के" हुन्छ।
merçi | merci | c before i is already "s". | i अघि c आफैँ "स" हो।
Noel | Noël | The dots keep o and e apart. | थोप्लाले o र e छुट्याउँछ।`),
      quiz: quiz(`Where do you need ç? | ç कहाँ चाहिन्छ? | re_u | mer_i | i_i | Before u, c would say "k": reçu. | u अघि c "क" हुन्थ्यो: reçu।
« maïs » means… | « maïs » को अर्थ… | corn | but | May | mais = but, mai = May, maïs = corn. | mais = तर, mai = मे महिना, maïs = मकै।
What do two dots tell you? | दुई थोप्लाले के भन्छ? | say the vowels apart | say it louder | the letter is silent | No-ël, na-ïf. | No-ël, na-ïf।
nous commen…ons | = | ç | c | s | o follows, so ç keeps the "s" sound. | पछि o छ, ç ले "स" जोगाउँछ।`),
    },
    {
      id: 'epeler', icon: '🗣️', sign: 'S-I-T-A', fr: 'Comment épeler en français', en: 'How to spell in French', np: 'फ्रेन्चमा कसरी हिज्जे गर्ने', tool: 'spell',
      video: { id: 'SIUx1OF0zIY', title: 'How to spell in French' },
      what: t('Put letters and accents together. Learn what to say for an accent, a double letter, a hyphen or an @, then spell any name, city or email.', 'अक्षर र accent सँगै मिलाउनुहोस्। accent, दोहोरो अक्षर, हाइफन वा @ लाई के भन्ने सिकेर जुनसुकै नाम, सहर वा इमेल हिज्जे गर्नुहोस्।'),
      scenes: [
        scene(`Letter, then accent | अक्षर, अनि accent
[Z] O É | zède | Say each letter by its name. | हरेक अक्षर नामले भन्नुहोस्।
Z [O] É | o | One at a time, with a small pause. | एक-एक गरी, सानो विश्रामसहित।
Z O [É] | e accent aigu | For é say: « e accent aigu ». | é का लागि: « e accent aigu »।
[Zoé] | Zoé | Then say the full name again. | अनि पूरा नाम फेरि भन्नुहोस्।`),
        scene(`Two of the same letter | एउटै अक्षर दुईपटक
be[l l]e | - | Two L together. | दुई L सँगै।
be[ll]e | deux elle | Say « deux L »: two L. | « deux L » भन्नुहोस्: दुई L।
[belle] | bé, e, deux elle, e | B, E, deux L, E. | B, E, deux L, E।`),
        scene(`One letter changes the word | एउटा अक्षरले शब्द बदल्छ
poi[s]on | poison | One S between vowels sounds like ज़. This is poison! | स्वरबीच एउटा S = ज़। यो विष हो!
poi[ss]on | poisson | Two S sound like स. This is fish. | दुई S = स। यो माछा हो।
poi[ss]on | pé, o, i, deux esse, o, enne | So say « deux S » clearly. | त्यसैले « deux S » स्पष्ट भन्नुहोस्।`),
        scene(`An email address | इमेल ठेगाना
sita[@]exemple.ca | arobase | @ is « arobase ». | @ = « arobase »।
sita@exemple[.]ca | point | The dot is « point ». | थोप्ला = « point »।
anne[-]marie | trait d'union | The hyphen is « trait d'union ». In emails many people say « tiret ». | हाइफन = « trait d'union »। इमेलमा धेरैले « tiret » भन्छन्।`),
      ],
      how: texts(`Start with « Ça s'écrit… » (it is written…), then say the letters. | « Ça s'écrit… » (यसरी लेखिन्छ…) बाट सुरु गरी अक्षर भन्नुहोस्।
Letter first, accent after: é = « e accent aigu », ç = « c cédille ». | पहिले अक्षर, अनि accent: é = « e accent aigu », ç = « c cédille »।
Same letter twice? Say « deux » once: belle = b, e, deux L, e. | एउटै अक्षर दुईपटक? « deux » भन्नुहोस्: belle = b, e, deux L, e।
Not clear? Add a word: « B comme banque », « V comme ville ». | स्पष्ट भएन? शब्द थप्नुहोस्: « B comme banque », « V comme ville »।`),
      why: t('French has many silent letters: Hébert, Renault, Thibault. Nobody can guess the spelling from the sound, so « Comment ça s’écrit ? » is a normal, polite question. Accents and double letters are part of the spelling. If you skip one, the clerk writes another name, or even another word: poisson (fish), poison (poison).', 'फ्रेन्चमा नबोलिने अक्षर धेरै छन्: Hébert, Renault, Thibault। आवाजबाट हिज्जे अनुमान गर्न सकिँदैन, त्यसैले « Comment ça s’écrit ? » सामान्य र विनम्र प्रश्न हो। accent र दोहोरो अक्षर हिज्जेकै भाग हुन्। छुट्यो भने अर्कै नाम, वा अर्कै शब्द लेखिन्छ: poisson (माछा), poison (विष)।'),
      words: rows(`épeler | to spell | हिज्जे गर्नु
le nom de famille | the family name | थर
le prénom | the first name | नाम
le code postal | the postal code | पोस्टल कोड
le courriel | the email (Québec) | इमेल
en majuscule | in capital letters | ठूलो अक्षरमा
en minuscule | in small letters | सानो अक्षरमा`),
      ex: rows(`Comment ça s'écrit ? | How is that written? | यो कसरी लेखिन्छ?
Pouvez-vous épeler votre nom ? | Can you spell your name? | तपाईंको नाम हिज्जे गर्न सक्नुहुन्छ?
Ça prend un accent ? | Does it take an accent? | यसमा accent लाग्छ?
Avec deux L ou un seul L ? | With two L or only one L? | दुई L कि एउटा मात्र L?
Pouvez-vous répéter, s'il vous plaît ? | Can you repeat, please? | फेरि भन्न सक्नुहुन्छ, कृपया?`),
      trick: t('A bird needs two wings to fly. « Deux L » sounds like « deux ailes » (two wings). So give belle, elle and ville two wings: LL.', 'चरालाई उड्न दुई पखेटा चाहिन्छ। « Deux L » र « deux ailes » (दुई पखेटा) उस्तै सुनिन्छ। त्यसैले belle, elle, ville लाई दुई पखेटा दिनुहोस्: LL।'),
      tips: texts(`Many people link « deux » to L, M, N, R and S with a z sound: deux‿L = दु ज़ेल. Both ways are fine. | धेरैले « deux » लाई L, M, N, R, S सँग ज़ ले जोड्छन्: deux‿L = दु ज़ेल। दुवै ठिक।
A Canadian postal code is always letter, number, letter, then number, letter, number. If you hear « deux » in the first half, it is the number 2: H2X. | क्यानडाको पोस्टल कोड सधैँ अक्षर, अंक, अक्षर, अनि अंक, अक्षर, अंक हुन्छ। पहिलो भागमा « deux » सुनिए त्यो अंक 2 हो: H2X।
Write your full name and practise its hard letters first: usually E, G, H, I, J and R. | पूरा नाम लेखेर गाह्रा अक्षर पहिले अभ्यास गर्नुहोस्: प्रायः E, G, H, I, J, R।
Group long names by three letters, as you do with a phone number. | लामो नाम तीन-तीन अक्षरमा टुक्र्याउनुहोस्, फोन नम्बरजस्तै।`),
      wrong: wrong(`é = "accent aigu e" | é = « e accent aigu » | Letter first, then the accent. | पहिले अक्षर, अनि accent।
LL = "L L" too fast | LL = « deux L » | Two quick L sound like one. | छिटो भनेका दुई L एउटै सुनिन्छ।
address, apartment, carrot | adresse, appartement, carotte | French and English double different letters. | फ्रेन्च र अंग्रेजीमा दोहोरो अक्षर फरक हुन्छ।
J'épelle mon nom est Sita. | Mon nom s'écrit S, I, T, A. | Use « s'écrit » before the letters. | अक्षरअघि « s'écrit » प्रयोग गर्नुहोस्।`),
      quiz: SPELL_QUIZ.slice(0, 10),
    },
  ],
  test: [
    ...([['gé', 'G', 'J', 'D', 'I'], ['e', 'E', 'I', 'A', 'O'], ['hache', 'H', 'A', 'K', 'X'], ['double vé', 'W', 'V', 'U', 'B']] as const).map(([listen, answer, ...o]) => ({
      question: 'Listen. Which letter is it?', questionNp: 'सुन्नुहोस्। कुन अक्षर हो?', listen, answer, options: [answer, ...o], why: `${answer} is « ${listen} ».`, whyNp: `${answer} = « ${listen} »।`,
    })),
    { question: 'Listen. Which name is spelled?', questionNp: 'सुन्नुहोस्। कुन नाम हिज्जे गरियो?', listen: 'zède, o, e accent aigu', answer: 'Zoé', options: ['Zoé', 'Zoe', 'Zoë', 'Joé'], why: 'zède, o, e accent aigu = Zoé.', whyNp: 'zède, o, e accent aigu = Zoé।' },
    ...quiz(`Vous … népalais ? | = | êtes | étes | etes | « vous êtes » always has the hat. | « vous êtes » मा सधैँ टोपी।
… est la gare ? | = | Où | Ou | Oú | où = where. | où = कहाँ।
Je suis … l'hôpital. | = | à | a | â | à = at. | à = मा।
Un re…u, s'il vous plaît. | = | ç | c | s | ç keeps the "s" before u. | u अघि ç ले "स" राख्छ।
J'ai travaill… hier. | = | é | e | è | The past form ends in é. | भूतकाल é मा सकिन्छ।
Mon p…re est cuisinier. | = | è | é | ê | Silent e at the end, so è opens. | अन्त्यमा मौन e, त्यसैले è।
Which pair has the same sound? | कुन जोडीको आवाज एउटै हो? | ou / où | mais / maïs | parle / parlé | The accent on où is only for the eye. | où को accent आँखाका लागि मात्र।
« une île » is… | « une île » को अर्थ… | an island | an aisle | oil | The hat hides the s of "isle". | टोपीले "isle" को s लुकाउँछ।
Which word is correct? | कुन शब्द सही? | merci | merçi | mérci | c before i is already "s". | i अघि c आफैँ "स"।
Which word is « b, e, deux L, e »? | « b, e, deux L, e » कुन शब्द हो? | belle | bele | bell | deux L = LL. | deux L = LL।
How do you say « LL » when you spell? | हिज्जे गर्दा « LL » कसरी? | deux L | L plus L | double vé | Two of the same letter: deux. | एउटै अक्षर दुई: deux।`),
  ],
  topic: ['a0', 'alphabet'],
  checks: [
    { id: 'u0.1-name', t: t('I can spell my name aloud in French', 'म आफ्नो नाम फ्रेन्चमा हिज्जे गरेर भन्न सक्छु') },
    { id: 'u0.1-abc', t: t('I can say all 26 letters without mixing G and J, or E and I', 'म G र J, E र I नझुक्किई २६ अक्षर भन्न सक्छु') },
    { id: 'u0.1-e', t: t('I can hear and say é and è', 'म é र è सुनेर छुट्याउन र भन्न सक्छु') },
    { id: 'u0.1-why', t: t('I can explain why these words have their accent: forêt, français, Noël, où', 'forêt, français, Noël, où मा किन accent छ, म भन्न सक्छु') },
  ],
}
