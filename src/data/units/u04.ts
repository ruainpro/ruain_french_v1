// Unit 0.4: nasal vowels. Follows the learner's syllabus (stage 0, pronunciation lessons 12-17). Text written for this site.
import { quiz, rows, t, texts, wrong } from '../levels/types'
import { NOSE } from './nasal'
import { scene, type Unit } from './types'

export const u04: Unit = {
  id: '0.4', fr: 'Les voyelles nasales', en: 'Nose vowels', np: 'नाके स्वर', first: 12,
  stage: t('Stage 0 · Sounds (before A1)', 'चरण ० · आवाज (A1 अघि)'),
  goal: t('Say and hear the French nose sounds, and know which letters make them.', 'फ्रेन्च नाके आवाज भन्ने, सुनेर छुट्याउने, र कुन अक्षरले बनाउँछन् जान्ने।'),
  lessons: [
    {
      id: 'on-om', icon: '😗', sign: 'on', fr: 'Le son ON', en: 'The sound on, om', np: 'on, om को आवाज', tool: 'nose-on',
      video: { id: '7JHRPmFwjmA', title: 'ON, OM' },
      what: t('bon is not « bonn ». The n is written, but nobody says it: it sends the air through your nose. Nepali does this with ◌ँ.', 'bon = बोन होइन। n लेखिन्छ, तर बोलिँदैन: यसले सास नाकतिर पठाउँछ। नेपालीमा यही काम चन्द्रबिन्दु (◌ँ) ले गर्छ।'),
      scenes: [
        scene(`Three steps to on | on का तीन चरण
[o] | beau | 1. Say ओ with round lips, as in beau. | १. गोलो ओठले ओ भन्नुहोस्, beau जस्तै।
o + 👃 | - | 2. Keep the lips. Let the air go through your nose. | २. ओठ उस्तै राख्नुहोस्। सास नाकबाट निकाल्नुहोस्।
b[on] | bon | 3. Stop there. Your tongue never goes up for न. | ३. त्यहीँ रोकिनुहोस्। न का लागि जिब्रो माथि नलानुहोस्।`),
        scene(`b and p pull an m | b र p ले m तान्छन्
co[n]tent | content | t comes next: on, with n. | पछाडि t: on, n सँग।
co[?]bien | - | b comes next. Your lips already close for b… | पछाडि b। b का लागि ओठ बन्द हुन्छ…
co[m]bien | combien | …so French writes m. The sound is the same: कोँब्येँ. | …त्यसैले m लेखिन्छ। आवाज उही: कोँब्येँ।`),
        scene(`Double n switches the nose off | दोहोरो n ले नाक बन्द गर्छ
b[on] | bon | One n: nose sound. | एउटा n: नाके आवाज।
bo[nn]e | bonne | Two n and an e: a real न. बोन. | दुई n र e: साँचो न। बोन।
li[on] → lio[nn]e | lion, lionne | The same with the lion and the lioness. | सिंह र सिंहिनीमा पनि त्यस्तै।`),
        scene(`A vowel switches it off too | स्वरले पनि नाक बन्द गर्छ
télépho[n]e | téléphone | e follows the n. | n पछि e छ।
té · lé · pho · [n]e | téléphone | So n starts a new syllable, and you say it. | त्यसैले n ले नयाँ खण्ड सुरु गर्छ, र बोलिन्छ।
mais[on] | maison | Nothing follows: nose sound. | पछाडि केही छैन: नाके आवाज।`),
        scene(`-tion says स्योँ | -tion = स्योँ
sta[tion] | station | You know the word, but not this sound. | शब्द चिनेको, तर आवाज नयाँ।
sta[ss]ion | station | t says s… | t ले s भन्छ…
stass[ion] | station | …and -ion says योँ: स्तास्योँ. | …र -ion = योँ: स्तास्योँ।`),
      ],
      how: texts(`Round your lips as for ओ and let the air go through your nose: ओँ. | ओ जस्तै ओठ गोलो पार्नुहोस्, सास नाकबाट निकाल्नुहोस्: ओँ।
Do not say the n or m: bon = बोँ. | n वा m नबोल्नुहोस्: bon = बोँ।
Before b and p, write om: combien, tomber. The sound is the same. | b र p अघि om लेख्नुहोस्: combien, tomber। आवाज उही।
A vowel, or a second n or m, comes next? No nose sound: téléphone, bonne, pomme. | पछाडि स्वर, वा दोस्रो n वा m? नाके आवाज छैन: téléphone, bonne, pomme।`),
      why: t('Long ago people said both: bo-n. They let the air into the nose early, to be ready for the n. In the end the vowel did all the work and the n fell silent. Why om before b and p? All these letters close the lips. Nepali does the same: अन्त has न, but कम्पनी and सम्बन्ध have म.', 'पहिले मानिसहरू दुवै भन्थे: बो-न। n को तयारीमा सास चाँडै नाकतिर जान्थ्यो। अन्त्यमा सबै काम स्वरले गर्‍यो र n मौन भयो। b र p अघि om किन? m, b, p तीनैमा ओठ बन्द हुन्छ। नेपालीमा पनि त्यस्तै: अन्त मा न, तर कम्पनी र सम्बन्ध मा म।'),
      words: rows(`bon | good | राम्रो
bonjour | hello | नमस्ते
la maison | the house | घर
le nom | the name | नाम
combien | how much | कति
la station | the station | स्टेसन
onze | eleven | एघार`),
      ex: rows(`C'est combien ? | How much is it? | कति हो?
Mon nom est Simon. | My name is Simon. | मेरो नाम Simon हो।
Nous habitons à Montréal. | We live in Montreal. | हामी मोन्ट्रियलमा बस्छौँ।`),
      trick: t('Think of a horn 📯, a भोँपु. It is round at the end and it says ओँ. Make your lips the horn. And b, p are magnets 🧲 that pull an m.', 'भोँपु 📯 सम्झनुहोस्। यसको मुख गोलो हुन्छ र ओँ भन्छ। ओठलाई भोँपु बनाउनुहोस्। अनि b, p चुम्बक 🧲 हुन्, m तान्छन्।'),
      tips: texts(`Test yourself: hold your nose and say bon. If the sound gets blocked, you are doing it right. | जाँच: नाक थुनेर bon भन्नुहोस्। आवाज थुनियो भने ठिक गर्दै हुनुहुन्छ।
Put a finger behind your top teeth (in your mind). Your tongue must not touch it for bon. It touches for bonne. | माथिल्लो दाँतपछाडि औँला छ भन्ठान्नुहोस्। bon मा जिब्रोले छुनु हुँदैन। bonne मा छुन्छ।
Learn -tion words as a gift: station, nation, question, direction are almost English. Only the sound changes. | -tion का शब्द सित्तैमा पाइन्छन्: station, nation, question, direction अंग्रेजीजस्तै। आवाज मात्र फरक।
In the TEF, listen for the first sound of ont, sont, vont, font. The ending is always the same. | TEF मा ont, sont, vont, font को पहिलो आवाज सुन्नुहोस्। अन्त्य सधैँ उही हुन्छ।`),
      wrong: wrong(`bon = बोन | bon = बोँ | Do not say the n. | n नबोल्नुहोस्।
conbien | combien | m before b. | b अघि m।
bonne = बोँ | bonne = बोन | Double n: a real न. | दुई n: साँचो न।
station = स्टेसन | station = स्तास्योँ | -tion is स्योँ. | -tion = स्योँ।
monsieur = मोँस्युर | monsieur = मुस्यु | An odd word. Learn it by ear. | अनौठो शब्द। सुनेर सिक्नुहोस्।`),
      quiz: NOSE.on.quiz.slice(0, 10),
    },
    {
      id: 'an-en', icon: '😮', sign: 'an', fr: 'Le son AN', en: 'The sound an, am, en, em', np: 'an, am, en, em को आवाज', tool: 'nose-an',
      video: { id: 'PolfzaLGJns', title: 'AN, AM, EN, EM' },
      what: t('Four spellings, one sound: आँ. Open your mouth and speak through your nose, like हाँ without ह. Then learn to keep it apart from on.', 'चार हिज्जे, एउटै आवाज: आँ। मुख खोलेर नाकबाट भन्नुहोस्, ह बिनाको हाँ। अनि on सँग छुट्याउन सिक्नुहोस्।'),
      scenes: [
        scene(`Say हाँ, drop the ह | हाँ भन्नुहोस्, ह हटाउनुहोस्
[हाँ] | - | You already have this sound in Nepali: हाँ. | यो आवाज नेपालीमै छ: हाँ।
{ह} [आँ] = an | an | Without ह, with your mouth open: आँ. | ह बिना, मुख खोलेर: आँ।
gr[an]d | grand | Put it in a word: ग्राँ. The n and d are silent. | शब्दमा राख्नुहोस्: ग्राँ। n र d मौन।`),
        scene(`Four spellings, one sound | चार हिज्जे, एउटै आवाज
b[an]que | banque | an: बाँक | an: बाँक
ch[am]bre | chambre | am: शाँब्र | am: शाँब्र
v[en]dredi | vendredi | en: भाँद्रुदी. Never एन. | en: भाँद्रुदी। एन कहिल्यै होइन।
t[em]ps | temps | em: ताँ. The p and s are silent too. | em: ताँ। p र s पनि मौन।`),
        scene(`b and p pull an m again | b र p ले फेरि m तान्छन्
ce[n]tre | centre | t comes next: n. | पछाडि t: n।
déce[m]bre | décembre | b comes next: m. | पछाडि b: m।
te[m]pérature | température | p comes next: m. | पछाडि p: m।`),
        scene(`an or on? Look at the mouth | an कि on? मुख हेर्नुहोस्
v[en]t 😮 | vent | Open mouth: भाँ, the wind. | खुला मुख: भाँ, हावा।
v[on]t 😗 | vont | Round lips: भोँ, they go. | गोलो ओठ: भोँ, जान्छन्।
l[en]t · l[on]g | lent, long | लाँ is slow, लोँ is long. | लाँ = ढिलो, लोँ = लामो।`),
        scene(`en has three lives | en का तीन रूप
v[en]t | vent | 1. Usually आँ. | १. प्रायः आँ।
bi[en] | bien | 2. After i at the end: एँ. | २. अन्त्यमा i पछि: एँ।
ils parl{ent} | ils parlent | 3. After ils and elles: silent. | ३. ils र elles पछि: मौन।`),
      ],
      how: texts(`Open your mouth as for आ and let the air go through your nose: आँ. | आ जस्तै मुख खोल्नुहोस्, सास नाकबाट निकाल्नुहोस्: आँ।
Read an, am, en and em the same way. Do not say the n or m. | an, am, en, em एउटै तरिकाले पढ्नुहोस्। n वा m नबोल्नुहोस्।
Before b and p, write m: chambre, décembre, température. | b र p अघि m लेख्नुहोस्: chambre, décembre, température।
A vowel, or a second n or m, comes next? No nose sound: banane, année, femme. | पछाडि स्वर, वा दोस्रो n वा m? नाके आवाज छैन: banane, année, femme।`),
      why: t('Why two spellings, an and en? Long ago they were two sounds. Over time people opened their mouths more for en, until it became an. The sound changed, but the spelling stayed. That is why the ear cannot tell you which one to write: you learn it with the word.', 'an र en दुई हिज्जे किन? पहिले यी दुई फरक आवाज थिए। बिस्तारै en मा मुख झन् खुल्दै गयो र an जस्तै भयो। आवाज बदलियो, हिज्जे रह्यो। त्यसैले कुन लेख्ने कानले भन्दैन: शब्दसँगै सिक्नुपर्छ।'),
      words: rows(`dans | in | भित्र
grand | big | ठूलो
l'enfant | the child | बच्चा
la chambre | the bedroom | सुत्ने कोठा
vendredi | Friday | शुक्रबार
l'argent | the money | पैसा
le temps | time, weather | समय, मौसम`),
      ex: rows(`J'ai rendez-vous vendredi. | I have an appointment on Friday. | मेरो शुक्रबार भेट्ने समय छ।
Je travaille dans un restaurant. | I work in a restaurant. | म रेस्टुराँमा काम गर्छु।
Mon enfant a trente mois. | My child is thirty months old. | मेरो बच्चा तीस महिनाको छ।`),
      trick: t('Three words show three mouths: « grand » is big, so open big 😮. « long » is round 😗, like a tunnel. « bain » is a smile 😁 in a warm bath.', 'तीन शब्द, तीन मुख: « grand » ठूलो हो, त्यसैले मुख ठूलो खोल्नुहोस् 😮। « long » सुरुङजस्तै गोलो 😗। « bain » तातो पानीमा मुस्कान 😁।'),
      tips: texts(`Use a mirror. For an you can see inside your mouth. For on you see only a small hole. | ऐना हेर्नुहोस्। an मा मुखभित्र देखिन्छ। on मा सानो प्वाल मात्र।
Do not write « en » just because you hear आँ. Learn the word with its spelling: vendredi, but vacances. | आँ सुन्नेबित्तिकै en नलेख्नुहोस्। शब्द हिज्जेसँगै सिक्नुहोस्: vendredi, तर vacances।
Words in -ment and -ence are always en: appartement, patience. | -ment र -ence का शब्दमा सधैँ en: appartement, patience।
Learn sans, cent and sang as one sound, साँ. In the TEF the sentence tells you which one it is. | sans, cent, sang एउटै आवाज साँ हो। TEF मा कुन हो वाक्यले भन्छ।`),
      wrong: wrong(`vendredi = भेन्द्रेदी | vendredi = भाँद्रुदी | en is आँ, not एन. | en = आँ, एन होइन।
dans = दोँ | dans = दाँ | Open your mouth. दोँ is don (gift). | मुख खोल्नुहोस्। दोँ = don (दान)।
la chanbre | la chambre | m before b. | b अघि m।
femme = फाँ | femme = फाम | Double m: no nose sound. | दुई m: नाके आवाज छैन।
ils parlent = पार्लाँ | ils parlent = पार्ल | -ent after ils is silent. | ils पछि -ent मौन।`),
      quiz: NOSE.an.quiz.slice(0, 10),
    },
    {
      id: 'in-ain', icon: '😁', sign: 'in', fr: 'Le son IN', en: 'The sound in, im, ain, ein', np: 'in, im, ain, ein को आवाज', tool: 'nose-in',
      video: { id: 'R6fEqMYl0lg', title: 'IN, IM, AIN, EIN' },
      what: t('Many spellings, one sound: एँ. Smile, and speak through your nose. vin, pain, plein and sympa all have it.', 'धेरै हिज्जे, एउटै आवाज: एँ। मुस्काउनुहोस् र नाकबाट भन्नुहोस्। vin, pain, plein, sympa सबैमा यही छ।'),
      scenes: [
        scene(`Three steps to in | in का तीन चरण
[è] 😁 | lait | 1. Smile and say ए, mouth a little open, as in lait. | १. मुस्काएर ए भन्नुहोस्, मुख अलि खुला, lait जस्तै।
è + 👃 | - | 2. Keep the smile. Let the air go through your nose. | २. मुस्कान राख्नुहोस्। सास नाकबाट निकाल्नुहोस्।
v[in] | vin | 3. Stop there: भेँ. Your tongue does not go up for न. | ३. त्यहीँ रोकिनुहोस्: भेँ। न का लागि जिब्रो माथि जाँदैन।`),
        scene(`One sound, many coats | एउटै आवाज, धेरै लुगा
v[in] | vin | in: भेँ | in: भेँ
p[ain] | pain | ain: पेँ. Not पाइन. | ain: पेँ। पाइन होइन।
pl[ein] | plein | ein: प्लेँ | ein: प्लेँ
s[ym]pa | sympa | ym: सेँपा. y is the sister of i. | ym: सेँपा। y भनेको i की बहिनी।`),
        scene(`b and p pull an m | b र p ले m तान्छन्
c[in]q | cinq | q comes next: n. | पछाडि q: n।
t[im]bre | timbre | b comes next: m. | पछाडि b: m।
s[im]ple | simple | p comes next: m. | पछाडि p: m।`),
        scene(`The e that shows a woman | महिला जनाउने e
vois[in] | voisin | The neighbour is a man: भ्वाजेँ. | छिमेकी पुरुष: भ्वाजेँ।
voisi[ne] | voisine | Add e, and you hear a real न: भ्वाजीन. | e थप्नुहोस्, साँचो न सुनिन्छ: भ्वाजीन।
pl[ein] → plei[ne] | plein, pleine | The same with full: प्लेँ, प्लेन. | भरिएकोमा पनि: प्लेँ, प्लेन।`),
        scene(`Be careful with the price! | मूल्यमा होसियार!
c[in]q 😁 | cinq | Smile: सेँक. Five dollars. | मुस्कान: सेँक। पाँच डलर।
c[en]t 😮 | cent | Open mouth: साँ. A hundred dollars! | खुला मुख: साँ। सय डलर!`),
      ],
      how: texts(`Smile, open your mouth a little, and let the air go through your nose: एँ. | मुस्काउनुहोस्, मुख अलि खोल्नुहोस्, सास नाकबाट: एँ।
Read in, im, ain, ein, yn and ym the same way. | in, im, ain, ein, yn, ym एउटै तरिकाले पढ्नुहोस्।
Before b and p, write im: simple, timbre, important. | b र p अघि im लेख्नुहोस्: simple, timbre, important।
A vowel, or a second n or m, comes next? No nose sound: cuisine, semaine, immeuble. | पछाडि स्वर, वा दोस्रो n वा m? नाके आवाज छैन: cuisine, semaine, immeuble।`),
      why: t('Long ago pain, plein and vin had three different sounds. Little by little they became one, but people kept the old spelling because it shows the family of the word: main and manuel, faim and famine, plein and plenitude. So the strange letters help you guess new words.', 'पहिले pain, plein र vin तीन फरक आवाज थिए। बिस्तारै एउटै भए, तर पुरानो हिज्जे राखियो, किनभने त्यसले शब्दको परिवार देखाउँछ: main र manuel, faim र famine। त्यसैले अनौठो हिज्जेले नयाँ शब्द अनुमान गर्न सघाउँछ।'),
      words: rows(`cinq | five | पाँच
demain | tomorrow | भोलि
le matin | the morning | बिहान
le médecin | the doctor | डाक्टर
le pain | the bread | पाउरोटी
simple | simple | सरल
plein | full | भरिएको`),
      ex: rows(`J'ai rendez-vous demain matin. | I have an appointment tomorrow morning. | भोलि बिहान मेरो भेट्ने समय छ।
Je voudrais du pain, s'il vous plaît. | I would like some bread, please. | मलाई पाउरोटी दिनुहोस्।
Le train est plein. | The train is full. | रेल भरिएको छ।`),
      trick: t('A cousin with bread in the morning smiles 😁: « Mon cousin mange du pain le matin. » Three smiles in one sentence.', 'बिहान पाउरोटी खाने काकाको छोरा मुस्काउँछ 😁: « Mon cousin mange du pain le matin. » एउटै वाक्यमा तीन मुस्कान।'),
      tips: texts(`Say the ए of lait. Do not move your mouth: only add the nose. | lait को ए भन्नुहोस्, मुख नचलाई नाक मात्र थप्नुहोस्।
Listen for the last sound of voisin and voisine. It tells you if the person is a man or a woman. This is a common TEF listening detail. | voisin र voisine को अन्तिम आवाज सुन्नुहोस्। पुरुष कि महिला, त्यसैले भन्छ। TEF सुनाइमा यस्तो विवरण सोधिन्छ।
At the start of a word, in- and im- often mean "not": possible → impossible. | शब्दको सुरुमा in- र im- को अर्थ प्रायः "होइन": possible → impossible।
In numbers, repeat cinq, quinze, vingt, vingt-cinq until they are automatic. | cinq, quinze, vingt, vingt-cinq आफैँ नआउन्जेल दोहोर्याउनुहोस्।`),
      wrong: wrong(`pain = पाइन | pain = पेँ | ain is one sound. | ain एउटै आवाज हो।
vingt = भिङ्त | vingt = भेँ | The g and t are silent. | g र t मौन।
inportant | important | m before p. | p अघि m।
la voisin | la voisine | A woman: add e and say the n. | महिला: e थप्नुहोस् र n बोल्नुहोस्।
cinq = साँक | cinq = सेँक | Smile. Open mouth makes cent. | मुस्काउनुहोस्। खुला मुखले cent हुन्छ।`),
      quiz: NOSE.in.quiz.slice(0, 10),
    },
    {
      id: 'un-um', icon: '😐', sign: 'un', fr: 'Le son UN', en: 'The sound un, um', np: 'un, um को आवाज', tool: 'nose-un',
      video: { id: 'qJp9nvXTza8', title: 'UN, UM' },
      what: t('The first word you learn in French, un, has its own nose sound: अँ. Loose lips, air through the nose. Then une switches the nose off.', 'फ्रेन्चमा पहिलो शब्द un को आफ्नै नाके आवाज छ: अँ। ओठ खुकुलो, सास नाकबाट। अनि une मा नाक बन्द हुन्छ।'),
      scenes: [
        scene(`Say अँ | अँ भन्नुहोस्
[अ] | - | 1. Say a lazy अ with loose lips. | १. खुकुलो ओठले अ भन्नुहोस्।
अ + 👃 | - | 2. Let the air go through your nose: अँ. | २. सास नाकबाट निकाल्नुहोस्: अँ।
[un] | un | 3. That is the word un. Nothing else. | ३. un भनेको यत्ति हो।`),
        scene(`un or une? | un कि une?
[un] sac | un sac | Masculine: अँ साक. | पुलिङ्ग: अँ साक।
u[ne] table | une table | Feminine: यु with kiss lips, then a real न. | स्त्रीलिङ्ग: चुम्बनको ओठले यु, अनि साँचो न।
br[un] → bru[ne] | brun, brune | The same with brown. | खैरोमा पनि त्यस्तै।`),
        scene(`un before a vowel | स्वरअघि un
[un] café | un café | Before a consonant: only अँ. | व्यञ्जनअघि: अँ मात्र।
[un]‿ami | un ami | Before a vowel, a linking n: अँ नामी. | स्वरअघि जोड्ने n: अँ नामी।`),
        scene(`Two kinds of um | um का दुई रूप
parf[um] | parfum | Nose sound: पार्फँ. | नाके आवाज: पार्फँ।
alb[um] | album | A Latin word: a full ओम, आल्बोम. | ल्याटिन शब्द: पूरा ओम, आल्बोम।
maxim[um] | maximum | The same: माक्सीमोम. | त्यस्तै: माक्सीमोम।`),
      ],
      how: texts(`Loosen your lips, say अ and let the air go through your nose: अँ. | ओठ खुकुलो पारेर अ भन्नुहोस्, सास नाकबाट: अँ।
un is masculine, une is feminine. Only une has a real n. | un पुलिङ्ग, une स्त्रीलिङ्ग। साँचो न une मा मात्र।
Before a vowel, un adds a linking n: un‿ami, un‿hôpital. | स्वरअघि un ले n जोड्छ: un‿ami, un‿hôpital।
Before b, write um: humble. At the end, -um says ओम: album. Only parfum is different. | b अघि um: humble। अन्त्यमा -um = ओम: album। parfum मात्र फरक।`),
      why: t('Many people in Paris now say un like in, with a smile. In Québec and in many other places the two sounds are still different. If you say अँ, everybody understands you. If you hear एँ for un, do not worry: it is the same word.', 'पेरिसका धेरै मानिस अचेल un लाई in जस्तै मुस्काएर भन्छन्। क्युबेक र अरू धेरै ठाउँमा दुई आवाज अझै फरक छन्। अँ भन्नुभयो भने सबैले बुझ्छन्। un लाई एँ सुन्नुभयो भने नआत्तिनुहोस्: शब्द उही हो।'),
      words: rows(`un | a, one | एक
lundi | Monday | सोमबार
quelqu'un | someone | कोही
aucun | none | कुनै पनि छैन
brun | brown | खैरो
le parfum | the perfume, flavour | अत्तर, स्वाद`),
      ex: rows(`Un café, s'il vous plaît. | A coffee, please. | एउटा कफी दिनुहोस्।
Il y a quelqu'un ? | Is anyone there? | कोही हुनुहुन्छ?
On se voit lundi ? | Shall we meet on Monday? | सोमबार भेटौँ?`),
      trick: t('Think of a tired person on Monday 😐: « Un lundi… » The lips are too lazy to smile or to make a circle.', 'सोमबारको थकित मानिस सम्झनुहोस् 😐: « Un lundi… »। ओठलाई मुस्काउन वा गोलो हुन पनि अल्छी लाग्छ।'),
      tips: texts(`Learn every noun with un or une. Your ear hears the difference, so your memory keeps the gender. | हरेक नाम un वा une सँगै सिक्नुहोस्। कानले फरक सुन्छ, त्यसैले लिङ्ग सम्झिन्छ।
aucun problème = no problem. Use it every day at work. | aucun problème = कुनै समस्या छैन। काममा दिनहुँ भन्नुहोस्।
à jeun on a clinic paper means: do not eat before you come. | क्लिनिकको कागजमा à jeun भने: आउनुअघि केही नखानुहोस्।`),
      wrong: wrong(`un = उन | un = अँ | u and n make one sound. | u र n मिलेर एउटै आवाज।
un maison | une maison | maison is feminine. | maison स्त्रीलिङ्ग।
une = अँ | une = युन | Kiss lips and a real n. | चुम्बनको ओठ र साँचो न।
album = आल्बँ | album = आल्बोम | -um at the end is ओम. | अन्त्यको -um = ओम।`),
      quiz: NOSE.un.quiz.slice(0, 10),
    },
    {
      id: 'ien', icon: '🐶', sign: 'ien', fr: 'Le son IEN', en: 'The sound ien', np: 'ien को आवाज', tool: 'nose-ien',
      video: { id: 'vRa6kBfSnVk', title: 'IEN' },
      what: t('bien, rien, combien, je viens: you say ien all day. It is a quick य and then the smile sound एँ.', 'bien, rien, combien, je viens: दिनभरि ien भनिन्छ। छिटो य र त्यसपछि मुस्कानको एँ।'),
      scenes: [
        scene(`Build it: य + एँ | बनाउनुहोस्: य + एँ
b[i]… | - | 1. Start with a very short इ. It becomes य. | १. एकदम छोटो इ बाट सुरु। त्यो य बन्छ।
bi[en] | bien | 2. Add the smile sound: एँ. | २. मुस्कानको आवाज थप्नुहोस्: एँ।
b[ien] | bien | 3. One beat: ब्येँ. Not बि-एन. | ३. एकै झट्का: ब्येँ। बि-एन होइन।`),
        scene(`Man or woman? | पुरुष कि महिला?
canad[ien] | canadien | A man: कानाद्येँ. | पुरुष: कानाद्येँ।
canadie[nne] | canadienne | A woman: कानाद्येन, with a real न. | महिला: कानाद्येन, साँचो न।`),
        scene(`One person or many? | एक जना कि धेरै?
il v[ien]t | il vient | One person: भ्येँ. The t is silent. | एक जना: भ्येँ। t मौन।
ils vie[nn]{ent} | ils viennent | Many: भ्येन. The -ent is silent. | धेरै: भ्येन। -ent मौन।
il t[ien]t → ils tie[nn]{ent} | il tient, ils tiennent | tenir works the same way. | tenir पनि त्यस्तै।`),
        scene(`Not every ien | हरेक ien होइन
b[ien] | bien | End of the word: येँ. | शब्दको अन्त्य: येँ।
pati[en]t | patient | A noun in -ient: याँ, पास्याँ. | -ient को नाम: याँ, पास्याँ।
sci[en]ce | science | -ience: याँ too. | -ience: याँ नै।`),
      ],
      how: texts(`Say a quick य, then smile through your nose: येँ. | छिटो य भन्नुहोस्, अनि मुस्काएर नाकबाट: येँ।
A woman, or a feminine noun: -ienne, with a real n. | महिला वा स्त्रीलिङ्ग नाम: -ienne, साँचो न।
il vient, il tient: nose. ils viennent, ils tiennent: a real n. | il vient, il tient: नाक। ils viennent, ils tiennent: साँचो न।
client, patient, science: here en says आँ. | client, patient, science: यहाँ en = आँ।`),
      why: t('Why does the n come back in canadienne? The nose sound lives only when the n closes the syllable: ca-na-dien. Add -ne and the n starts a new syllable, ca-na-die-nne, so your tongue must touch it. It is the same rule as bon and bonne.', 'canadienne मा n किन फर्कन्छ? n ले खण्ड बन्द गर्दा मात्र नाके आवाज हुन्छ: ca-na-dien। -ne थप्दा n ले नयाँ खण्ड सुरु गर्छ, ca-na-die-nne, त्यसैले जिब्रोले छुनैपर्छ। bon र bonne कै नियम हो।'),
      words: rows(`bien | well | राम्ररी
rien | nothing | केही होइन
combien | how much | कति
le chien | the dog | कुकुर
canadien | Canadian (man) | क्यानडाली (पुरुष)
je viens | I come | म आउँछु
bienvenue | welcome | स्वागत`),
      ex: rows(`Je viens du Népal. | I come from Nepal. | म नेपालबाट आएको हुँ।
Ça va bien, merci. | I am well, thank you. | सन्चै छु, धन्यवाद।
Le technicien revient demain. | The technician comes back tomorrow. | प्राविधिक भोलि फर्कन्छ।`),
      trick: t('A Canadian dog 🐶 is fine and wants nothing: « Le chien canadien va bien, il ne veut rien. » Four times येँ.', 'क्यानडाली कुकुर 🐶 सन्चै छ, केही चाहिँदैन: « Le chien canadien va bien, il ne veut rien. » चार पटक येँ।'),
      tips: texts(`In the TEF, il vient or ils viennent changes the answer. Listen to the end of the verb. | TEF मा il vient कि ils viennent ले उत्तर बदल्छ। क्रियाको अन्त्य सुन्नुहोस्।
Your nationality is not in this family: népalais, népalaise. | तपाईंको नागरिकता यो परिवारमा पर्दैन: népalais, népalaise।
Learn jobs in pairs: pharmacien, pharmacienne. électricien, électricienne. | पेसा जोडीमा सिक्नुहोस्: pharmacien, pharmacienne।`),
      wrong: wrong(`bien = बिएन | bien = ब्येँ | One beat, no n. | एकै झट्का, n छैन।
Elle est canadien. | Elle est canadienne. | A woman: -ienne. | महिला: -ienne।
Ils vient demain. | Ils viennent demain. | Many people: viennent. | धेरै जना: viennent।
patient = पास्येँ | patient = पास्याँ | -ient in a noun is याँ. | नाममा -ient = याँ।`),
      quiz: NOSE.ien.quiz.slice(0, 10),
    },
    {
      id: 'oin', icon: '📍', sign: 'oin', fr: 'Le son OIN', en: 'The sound oin', np: 'oin को आवाज', tool: 'nose-oin',
      video: { id: 'M4vWyXDDeAk', title: 'OIN' },
      what: t('loin, besoin, moins, au coin: small words you need to find a place, a price or help. The sound is a quick व and then एँ.', 'loin, besoin, moins, au coin: ठाउँ, मूल्य वा मद्दत खोज्न चाहिने साना शब्द। आवाज: छिटो व र त्यसपछि एँ।'),
      scenes: [
        scene(`From kiss to smile | चुम्बनबाट मुस्कान
l[ou]… 😗 | - | 1. Round your lips for a quick व. | १. छिटो व का लागि ओठ गोलो।
l[oin] 😁 | loin | 2. Smile and use your nose: ल्वेँ. | २. मुस्काएर नाकबाट: ल्वेँ।`),
        scene(`oi + n | oi + n
l[oi] | loi | No n: ल्वा, the law. | n छैन: ल्वा, कानुन।
l[oin] | loin | One n: ल्वेँ, far. | एउटा n: ल्वेँ, टाढा।
m[oi] → m[oin]s | moi, moins | म्वा = me, म्वेँ = less. | म्वा = म, म्वेँ = कम।`),
        scene(`Add an e and the n wakes up | e थप्दा n ब्युँझन्छ
m[oin]s | moins | Nose: म्वेँ. | नाक: म्वेँ।
moi[ne] | moine | A real न: म्वान, a monk. | साँचो न: म्वान, भिक्षु।
patrimoi[ne] | patrimoine | The same: पात्रीम्वान. | त्यस्तै: पात्रीम्वान।`),
        scene(`Three groups that save you | तीन उपयोगी समूह
j'ai bes[oin] de… | j'ai besoin de | I need… | मलाई … चाहिन्छ
au m[oin]s | au moins | at least | कम्तीमा
m[oin]s cher | moins cher | cheaper | सस्तो`),
      ],
      how: texts(`Round lips for a quick व, then smile through your nose: वेँ. | छिटो व का लागि गोलो ओठ, अनि मुस्काएर नाकबाट: वेँ।
oi without n says वा: moi, loi, trois. | n बिनाको oi = वा: moi, loi, trois।
oi with n says वेँ: moins, loin, point. The last s or t is silent. | n सहितको oi = वेँ: moins, loin, point। अन्तिम s वा t मौन।
oine has a real n: patrimoine, avoine. | oine मा साँचो न: patrimoine, avoine।`),
      why: t('Why not व + आँ, if oi says वा? Because the nose sound of in is hidden inside: o + in. Read it as o, then in, very fast: व + एँ. That is all.', 'oi = वा भए oin किन व + आँ होइन? किनभने भित्र in लुकेको छ: o + in। o अनि in छिटो पढ्नुहोस्: व + एँ। यत्ति हो।'),
      words: rows(`loin | far | टाढा
le besoin | the need | आवश्यकता
moins | less | कम
le coin | the corner | कुनो
le point | the point | बिन्दु
rejoindre | to join | भेट्न जानु`),
      ex: rows(`J'ai besoin d'aide. | I need help. | मलाई मद्दत चाहिन्छ।
C'est loin d'ici ? | Is it far from here? | यहाँबाट टाढा छ?
C'est moins cher au marché. | It is cheaper at the market. | बजारमा सस्तो छ।`),
      trick: t('Look inside: l-o-in, bes-o-in. You see o 😗 and then in 😁. Kiss, then smile.', 'भित्र हेर्नुहोस्: l-o-in, bes-o-in। o 😗 र in 😁 देखिन्छ। पहिले गोलो, अनि मुस्कान।'),
      tips: texts(`« J'ai besoin de » + noun or verb is the most useful sentence starter for a newcomer. Make five sentences today. | « J'ai besoin de » + नाम वा क्रिया नयाँ आउनेका लागि सबैभन्दा उपयोगी। आज पाँच वाक्य बनाउनुहोस्।
au moins and moins are different: at least, and less. The TEF likes this trap. | au moins र moins फरक हुन्: कम्तीमा, र कम। TEF ले यही जाल राख्छ।
In a phone message you hear « Vous pouvez me joindre au… » + a number. joindre = to reach. | फोन सन्देशमा « Vous pouvez me joindre au… » + नम्बर सुनिन्छ। joindre = सम्पर्क गर्नु।`),
      wrong: wrong(`loin = लोइन | loin = ल्वेँ | o + in, very fast. | o + in, छिटो।
moins = मोइन्स | moins = म्वेँ | The s is silent. | s मौन।
J'ai besoin un docteur. | J'ai besoin d'un docteur. | besoin always needs de. | besoin सँग सधैँ de।
besoin = बेजोइन | besoin = बुज्वेँ | The s says ज़, and oin is one sound. | s = ज़, oin एउटै आवाज।`),
      quiz: NOSE.oin.quiz.slice(0, 10),
    },
  ],
  test: quiz(`Four mouths: which word has an open mouth? | चार मुख: कुन शब्दमा मुख खुला? | blanc | bon | vin | brun | an = आँ, mouth open. | an = आँ, मुख खुला।
Which word has a smile? | कुन शब्दमा मुस्कान? | pain | pont | banc | parfum | ain = एँ, a smile. | ain = एँ, मुस्कान।
In « un bon vin blanc », how many nose sounds are there? | « un bon vin blanc » मा कति नाके आवाज? | four different ones | two | three | one, four times | अँ, ओँ, एँ, आँ: all four. | अँ, ओँ, एँ, आँ: चारै।
Choose the right spelling. | सही हिज्जे छान्नुहोस्। | important | inportant | importent | inportent | p comes next: im. Then -ant. | पछाडि p: im। अनि -ant।
« la ch_bre » (the bedroom) | « la ch_bre » (सुत्ने कोठा) | am | an | en | on | b pulls an m, and the word has an a. | b ले m तान्छ, र शब्दमा a छ।
Which word has a real n? | कुन शब्दमा साँचो न छ? | cuisine | cousin | jardin | matin | An e comes after the n. | n पछि e छ।
« Ma voisine est canadienne. » Who is it? | « Ma voisine est canadienne. » को हो? | a woman | a man | two men | you cannot know | Both words end in a real n sound: a woman. | दुवै शब्द साँचो न मा सकिन्छन्: महिला।
« Ils viennent lundi. » How many people? | « Ils viennent lundi. » कति जना? | two or more | one man | one woman | nobody | viennent has a real n: many. il vient = one. | viennent मा साँचो न: धेरै। il vient = एक।
How do you say « patient »? | « patient » कसरी? | पास्याँ | पास्येँ | पाटिएन | पास्योँ | In nouns, -ient is याँ. | नाममा -ient = याँ।
You hear साँ dollars. How much is it? | साँ dollars सुनियो। कति? | 100 | 5 | 11 | 15 | cent = साँ. cinq = सेँक. | cent = साँ। cinq = सेँक।
How do you say « station »? | « station » कसरी? | स्तास्योँ | स्टेसन | स्तात्योन | स्तास्याँ | -tion = स्योँ. | -tion = स्योँ।
« J'ai besoin d'aide » means… | « J'ai besoin d'aide » को अर्थ… | I need help | I am far away | I have less help | I give help | avoir besoin de = to need. | avoir besoin de = चाहिनु।
« au moins cinq photos » means… | « au moins cinq photos » को अर्थ… | five photos or more | fewer than five photos | five photos only | no photos | au moins = at least. | au moins = कम्तीमा।
Which word ends in a real m? | कुन शब्द साँचो म मा सकिन्छ? | maximum | parfum | faim | nom | -um is ओम, except parfum. | -um = ओम, parfum बाहेक।
« ils parlent »: the last letters are… | « ils parlent »: अन्तिम अक्षर… | silent | आँ | एँ | एन्ट | After ils and elles, -ent is silent. | ils र elles पछि -ent मौन।`),
  topic: ['a0', 'nasales'],
  checks: [
    { id: 'u0.4-on', t: t('I can say bon and bonne so that they sound different', 'म bon र bonne फरक सुनिने गरी भन्न सक्छु') },
    { id: 'u0.4-an', t: t('I can say vent and vont so that they sound different', 'म vent र vont फरक सुनिने गरी भन्न सक्छु') },
    { id: 'u0.4-m', t: t('I can explain why combien and chambre have an m', 'combien र chambre मा किन m छ, म भन्न सक्छु') },
    { id: 'u0.4-in', t: t('I can say voisin and voisine so that people know if it is a man or a woman', 'पुरुष कि महिला थाहा हुने गरी म voisin र voisine भन्न सक्छु') },
    { id: 'u0.4-four', t: t('I can say « un bon vin blanc » with four different nose sounds', 'म « un bon vin blanc » चार फरक नाके आवाजमा भन्न सक्छु') },
    { id: 'u0.4-need', t: t('I can say what I need with « J’ai besoin de… »', 'म « J’ai besoin de… » ले आफूलाई चाहिने कुरा भन्न सक्छु') },
    { id: 'u0.4-read', t: t('I can read vendredi, novembre and station aloud without saying the n or m', 'म vendredi, novembre, station को n वा m नबोली पढ्न सक्छु') },
  ],
}
