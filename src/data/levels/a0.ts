// A0: the sounds of French and survival words. index.ts adds the alphabet, linking, greeting, tu/vous and number topics.
import { lines, quiz, rows, t, texts, wrong, type Topic } from './types'

export const a0Sounds: Topic[] = [
  {
    id: 'voyelles', emoji: '👄', fr: 'Les voyelles : a, i, o, ou, u, oi', en: 'Vowels: a, i, o, ou, u, oi', np: 'स्वर: a, i, o, ou, u, oi',
    what: t('French vowels are short and pure: your mouth does not move while you say them. Several spellings can share one sound.', 'फ्रेन्च स्वर छोटा र सफा हुन्छन्: भन्दा मुख चल्दैन। धेरै हिज्जेको एउटै आवाज हुन सक्छ।'),
    formula: lines(`o#v + u#v = ou (ऊ)#a
o#v + i#v = oi (वा)#a
e#v + a#v + u#v = eau (ओ)#a`),
    how: texts(`a is "आ" and i is "ई": Canada, merci. y sounds like i: stylo. | a = "आ" र i = "ई": Canada, merci। y पनि i जस्तै: stylo।
o, ô, au and eau all say "ओ": vélo, hôtel, auto, eau. | o, ô, au र eau सबैको आवाज "ओ": vélo, hôtel, auto, eau।
ou is "ऊ": vous, jour. | ou = "ऊ": vous, jour।
u is not in Nepali or English. Say "ई", keep the tongue there, then round your lips as if to whistle: tu, rue. | u नेपालीमा छैन। "ई" भन्नुहोस्, जिब्रो त्यहीँ राख्नुहोस्, अनि सिट्ठी बजाउने जस्तो ओठ गोलो पार्नुहोस्: tu, rue।
oi is "वा": moi, trois, au revoir. | oi = "वा": moi, trois, au revoir।`),
    why: t('Latin had few vowel letters, but French grew many vowel sounds. Instead of new letters, French put two or three old letters together. So read the group as ONE sound, never letter by letter.', 'ल्याटिनमा स्वर अक्षर थोरै थिए, तर फ्रेन्चमा स्वरका आवाज धेरै भए। नयाँ अक्षरको सट्टा पुरानै दुई-तीन अक्षर जोडियो। त्यसैले समूहलाई एउटै आवाज मान्नुहोस्, अक्षर-अक्षर नपढ्नुहोस्।'),
    table: rows(`la rue | the street | सडक
la roue | the wheel | पाङ्ग्रा
l'eau | water | पानी
trois | three | तीन
le stylo | the pen | कलम
l'auto | the car | कार`),
    ex: rows(`Tu habites où ? | Where do you live? | तिमी कहाँ बस्छौ?
Je voudrais de l'eau. | I would like some water. | मलाई पानी चाहिएको थियो।
Voici trois photos. | Here are three photos. | यी तीन फोटो।
Au revoir et merci ! | Goodbye and thank you! | फेरि भेटौँला, धन्यवाद!`),
    pic: { k: 'machine', rows: [['o', 'u', 'ou = ऊ'], ['o', 'i', 'oi = वा'], ['a', 'u', 'au = ओ'], ['ई', '😗', 'u = tu']] },
    memo: t('For u: smile inside (ई), kiss outside (😗). For eau: three letters go swimming and only "ओ" comes out.', 'u का लागि: भित्र "ई", बाहिर चुम्बन (😗)। eau: तीन अक्षर पौडिन्छन्, बाहिर "ओ" मात्र आउँछ।'),
    tips: texts(`Practise in front of a mirror: say "ई … u … ई … u". Only your lips should move. | ऐना अगाडि "ई … u … ई … u" भन्नुहोस्। ओठ मात्र चल्नुपर्छ।
Every time you see two vowels together, stop and ask: is this a team? | दुई स्वर सँगै देख्दा सोध्नुहोस्: यो समूह हो कि?`),
    wrong: wrong(`tou | tu | "tou" is the word tout (all). Round your lips but keep the tongue at "ई". | "तू" भन्दा tout (सबै) सुनिन्छ। ओठ गोलो, जिब्रो "ई" मा।
mo-i | moi (mwa) | oi is one sound, "वा". | oi एउटै आवाज हो: "वा"।`),
    quiz: quiz(`Which word has the "ओ" sound? | "ओ" आवाज कुन शब्दमा छ? | eau | rue | trois | eau is always "ओ". | eau सधैँ "ओ" हो।
How do you say "oi"? | "oi" कसरी भनिन्छ? | wa | oy | oh-ee | moi, trois, voici all have "wa". | moi, trois, voici सबैमा "वा"।
Which word means "street"? | "सडक" कुन हो? | la rue | la roue | le roi | rue has u (lips round, tongue at ई); roue has ou. | rue मा u, roue (पाङ्ग्रा) मा ou।`),
  },
  {
    id: 'les-e', emoji: '😮', fr: 'Les sons de E : e, é, è, eu', en: 'The four sounds of E', np: 'E का चार आवाज',
    what: t('The letter e has several sounds. The accent and the letters after it tell you which one.', 'e अक्षरका धेरै आवाज छन्। accent र पछाडिको अक्षरले कुन हो भन्छ।'),
    formula: lines(`caf#o + é#v = ए, short#a
m#o + è#v + re#o = ऎ, open mouth#a
l#o + e#v = अ, weak#a
d#o + eu#v + x#o = अ, round lips#a`),
    how: texts(`é is closed "ए": café, télé. The endings -er and -ez sound the same: parler, vous parlez. | é = बन्द "ए": café, télé। -er र -ez को पनि यही आवाज: parler, vous parlez।
è, ê, ai and e + two consonants are open, like "e" in "bet": mère, fête, lait, merci. | è, ê, ai र e + दुई व्यञ्जन खुला हुन्छन्, "bet" जस्तै: mère, fête, lait, merci।
e without an accent in short words is a weak "अ": le, de, je. | साना शब्दमा accent नभएको e कमजोर "अ" हो: le, de, je।
e at the end of a long word is silent: table, Marie. | लामो शब्दको अन्त्यको e बोलिँदैन: table, Marie।
eu and œu: say "ए" and round your lips: deux, sœur. | eu र œu: "ए" भन्दै ओठ गोलो पार्नुहोस्: deux, sœur।`),
    why: t('e was the most common vowel, so it wore down in weak places (le, table) and stayed strong in others (mère). Accents were added as road signs, because the wrong e can change the time: je parle is now, j\'ai parlé is the past.', 'e सबैभन्दा धेरै प्रयोग हुने स्वर थियो, त्यसैले कमजोर ठाउँमा हरायो (le, table), अन्त बलियो रह्यो (mère)। गलत e ले समय नै बदल्छ, त्यसैले accent सडक चिन्हजस्तै थपियो: je parle अहिले, j\'ai parlé भूतकाल।'),
    table: rows(`le café | coffee | कफी
la mère | the mother | आमा
le lait | milk | दूध
deux | two | दुई
la sœur | the sister | दिदीबहिनी
parler | to speak | बोल्नु`),
    ex: rows(`Je parle anglais. | I speak English. | म अङ्ग्रेजी बोल्छु।
Ma mère est à la maison. | My mother is at home. | मेरी आमा घरमा हुनुहुन्छ।
Un café au lait, s'il vous plaît. | A coffee with milk, please. | एउटा दूध कफी दिनुहोस्।
J'ai deux sœurs. | I have two sisters. | मेरा दुई दिदीबहिनी छन्।`),
    pic: { k: 'icons', items: [['😁', 'é · café', 'smile, short', 'मुस्कान, छोटो'], ['😮', 'è · mère', 'jaw down, open', 'बङ्गारा तल, खुला'], ['😐', 'e · le', 'lazy mouth', 'अल्छी मुख'], ['😗', 'eu · deux', 'round lips', 'गोलो ओठ']] },
    memo: t('Four faces: smile (é), open (è), lazy (e), kiss (eu). Make the face first, then the sound comes.', 'चार अनुहार: मुस्कान (é), खुला (è), अल्छी (e), चुम्बन (eu)। पहिले अनुहार बनाउनुहोस्, अनि आवाज आउँछ।'),
    tips: texts(`le = one, les = many. The only difference is the e, so train it: le livre / les livres. | le = एक, les = धेरै। फरक e मा मात्र छ: le livre / les livres अभ्यास गर्नुहोस्।
-er, -é, -ez, -ai at the end of a verb: think "ए". | क्रियाको अन्त्यमा -er, -é, -ez, -ai: "ए" सम्झनुहोस्।`),
    wrong: wrong(`J'ai parle | J'ai parlé | Without é you say "parl", which is the present. | é बिना "पार्ल" हुन्छ, जुन वर्तमान हो।
les café | le café | "ले" with a strong ए means many. For one, use the weak e. | बलियो "ले" भन्दा धेरै बुझिन्छ। एउटाका लागि कमजोर e।`),
    quiz: quiz(`Which ending sounds different from the others? | कुन अन्त्यको आवाज फरक छ? | parle | parler | parlé | The final e of parle is silent; -er and -é say "ay". | parle को अन्तिम e बोलिँदैन; -er र -é "ए" हुन्छ।
Which letters give the open sound in "lait"? | "lait" मा खुला आवाज कुन अक्षरले दिन्छ? | ai | l | t | ai sounds like è, and the t is silent. | ai को आवाज è जस्तै, t बोलिँदैन।
In "table", the last e is… | "table" को अन्तिम e… | silent | like é | like è | e at the end of a long word is not said. | लामो शब्दको अन्त्यको e बोलिँदैन।`),
  },
  {
    id: 'nasales', emoji: '👃', fr: 'Les voyelles nasales : on, an, in', en: 'Nose vowels: on, an, in', np: 'नाके स्वर: on, an, in',
    what: t('A vowel + n or m often becomes one sound through the nose. You do not say the n. Nepali has this too: the ँ in हाँ.', 'स्वर + n वा m प्रायः नाकबाट निस्कने एउटै आवाज हुन्छ। n बोलिँदैन। नेपालीमा पनि छ: "हाँ" को चन्द्रबिन्दु।'),
    formula: lines(`b#o + on#v = bon (बोँ)#a
s#o + an#v = sans (साँ)#a
v#o + in#v = vin (भेँ)#a`),
    how: texts(`on, om: round lips, "ओँ": bon, nom, maison. | on, om: गोलो ओठ, "ओँ": bon, nom, maison।
an, am, en, em: open mouth, "आँ": dans, enfant, temps. | an, am, en, em: खुला मुख, "आँ": dans, enfant, temps।
in, im, ain, ein, un: smile, "एँ": vin, pain, plein, un. | in, im, ain, ein, un: मुस्कान, "एँ": vin, pain, plein, un।
The nose sound stops when a vowel or a second n/m follows: bon but bonne, un but une. | पछाडि स्वर वा अर्को n/m आए नाके आवाज हराउँछ: bon तर bonne, un तर une।`),
    why: t('People prepared the n too early, so the air went through the nose during the vowel, and then the n itself disappeared. Before another vowel the n was still needed, so it stayed: bon → bonne.', 'मानिसहरूले n को तयारी चाँडै गर्न थाले, त्यसैले स्वरकै बेला सास नाकबाट गयो, अनि n आफैँ हरायो। अर्को स्वरअगाडि n चाहिन्थ्यो, त्यसैले रह्यो: bon → bonne।'),
    table: rows(`le pain | bread | पाउरोटी
la maison | the house | घर
l'enfant | the child | बच्चा
le vin | wine | वाइन
le vent | wind | हावा
bon / bonne | good (m / f) | राम्रो / राम्री`),
    ex: rows(`Mon nom est Karki. | My name is Karki. | मेरो थर कार्की हो।
Les enfants sont dans la maison. | The children are in the house. | बच्चाहरू घरभित्र छन्।
Je voudrais du pain, s'il vous plaît. | I would like some bread, please. | मलाई पाउरोटी चाहिएको थियो।
C'est une bonne question. | That is a good question. | यो राम्रो प्रश्न हो।`),
    pic: { k: 'icons', items: [['😗👃', 'on · maison', 'round lips', 'गोलो ओठ: ओँ'], ['😮👃', 'an · enfant', 'open mouth', 'खुला मुख: आँ'], ['😁👃', 'in · pain', 'smile', 'मुस्कान: एँ']] },
    memo: t('"Un bon vin blanc" has all the nose sounds: un, bon, vin, blanc. Say it slowly five times a day.', '"Un bon vin blanc" मा सबै नाके आवाज छन्: un, bon, vin, blanc। दिनको पाँच पटक बिस्तारै भन्नुहोस्।'),
    tips: texts(`Hold your nose and say "bon". If it feels blocked, you are doing it right. | नाक थुनेर "bon" भन्नुहोस्। आवाज थुनियो भने सही हो।
Before b and p, French writes m, not n: temps, chambre, impossible. | b र p अगाडि n होइन m लेखिन्छ: temps, chambre, impossible।`),
    wrong: wrong(`bonn (bon) | bon (बोँ) | Do not close with an n. Leave the mouth open. | अन्त्यमा "न" नभन्नुहोस्। मुख खुला राख्नुहोस्।
un maison | une maison | un is a nose sound, une has a clear n. They also show gender. | un नाके, une मा स्पष्ट n। यसले लिङ्ग पनि देखाउँछ।`),
    quiz: quiz(`Which word does NOT have a nose vowel? | कुन शब्दमा नाके स्वर छैन? | bonne | bon | pain | nn + e brings the clear n back. | nn + e ले स्पष्ट n फर्काउँछ।
"en" in "enfant" sounds like… | "enfant" को "en" कस्तो सुनिन्छ? | an | in | on | en and an are the same nose sound. | en र an को नाके आवाज एउटै हो।
How do you write the nose sound before p? | p अगाडि नाके आवाज कसरी लेखिन्छ? | temps | tenps | tanps | Before p and b, n becomes m. | p र b अगाडि n को ठाउँमा m।`),
    more: '/my/unit/0.4',
  },
  {
    id: 'consonnes', emoji: '🔤', fr: 'C, G, S, CH, J, QU et H', en: 'Tricky consonants: c, g, s, ch, j, qu, h', np: 'झुक्याउने व्यञ्जन: c, g, s, ch, j, qu, h',
    what: t('c, g and s have two sounds each. The next letter decides which one.', 'c, g र s का दुई-दुई आवाज छन्। पछाडिको अक्षरले कुन हो तय गर्छ।'),
    formula: lines(`c#o + e, i, y#v = स#a
c#o + a, o, u#v = क#a
g#o + e, i, y#v = soft, like j#a
g#o + a, o, u#v = ग#a`),
    how: texts(`c is "स" before e, i, y (merci) and "क" before a, o, u (café). ç is always "स". | e, i, y अगाडि c = "स" (merci), a, o, u अगाडि "क" (café)। ç सधैँ "स"।
g before e, i, y and the letter j have one soft sound, like the "s" in "measure": rouge, bonjour. | e, i, y अगाडि g र j को एउटै नरम आवाज, "measure" को s जस्तै: rouge, bonjour।
ch is "श", never "च": chat, chez. | ch = "श", कहिल्यै "च" होइन: chat, chez।
qu is "क": qui, quatre. The u is silent. | qu = "क": qui, quatre। u बोलिँदैन।
One s between two vowels is "z": maison. ss is always "स": poisson. | दुई स्वरबीचको एउटा s = "z": maison। ss सधैँ "स": poisson।
h is never spoken: hôtel starts with "ओ". | h कहिल्यै बोलिँदैन: hôtel "ओ" बाट सुरु हुन्छ।`),
    why: t('e and i are made at the front of the mouth. Saying k just before them pulled the tongue forward until k became s. a, o and u are made at the back, so the hard sound survived. English does the same: city / cat.', 'e र i मुखको अगाडि बन्छन्। त्यसअघि "क" भन्दा जिब्रो अगाडि तानियो र "क" बदलिएर "स" भयो। a, o, u पछाडि बन्छन्, त्यसैले कडा आवाज रह्यो। अङ्ग्रेजीमा पनि: city / cat।'),
    table: rows(`merci | thank you | धन्यवाद
le garage | the garage | ग्यारेज
le chat | the cat | बिरालो
quatre | four | चार
le poisson | fish | माछा
l'hôtel | the hotel | होटल`),
    ex: rows(`Merci, c'est gentil. | Thank you, that is kind. | धन्यवाद, तपाईं दयालु हुनुहुन्छ।
Je cherche une chambre. | I am looking for a room. | म कोठा खोज्दै छु।
Qui est-ce ? | Who is it? | को हो?
La maison rouge est à gauche. | The red house is on the left. | रातो घर बायाँतिर छ।`),
    pic: { k: 'tree', q: { en: 'c or g: what comes next?', np: 'c वा g: पछि के आउँछ?' }, branches: [{ on: { en: 'e, i, y → soft', np: 'e, i, y → नरम' }, fr: 'merci, rouge', ex: 'cinq, gentil' }, { on: { en: 'a, o, u → hard', np: 'a, o, u → कडा' }, fr: 'café, garage', ex: 'comment, gauche' }] },
    memo: t('E and I are gentle people: next to them c and g speak softly. The word "garage" has both: hard ga, soft ge.', 'E र I नरम मान्छे हुन्: उनीहरूको छेउमा c र g नरम बोल्छन्। "garage" मा दुवै छ: कडा ga, नरम ge।'),
    tips: texts(`poison (z) and poisson (s): one s can kill you, two s feed you. | poison (विष) र poisson (माछा): एउटा s ले मार्छ, दुईटा s ले खुवाउँछ।
For j, start with "श" and add your voice until the throat vibrates. | j का लागि "श" बाट सुरु गरेर घाँटी कम्पन हुने गरी आवाज थप्नुहोस्।`),
    wrong: wrong(`tch-at | chat (शा) | ch is "श", not "च". | ch = "श", "च" होइन।
le hôtel | l'hôtel | h is silent, so the word starts with a vowel and le becomes l'. | h बोलिँदैन, शब्द स्वरबाट सुरु हुन्छ, त्यसैले le → l'।`),
    quiz: quiz(`Which word has the "k" sound? | "क" आवाज कुन शब्दमा छ? | café | merci | ici | c before a is hard; before i it is soft. | a अगाडि c कडा हुन्छ: café।
The s in "maison" sounds like… | "maison" को s कस्तो? | z | s | sh | One s between two vowels becomes z. | दुई स्वरबीचको एउटा s = z।
How do you say "ch" in "chez"? | "chez" को "ch" कस्तो? | sh | tch | k | ch is "sh" in French. | फ्रेन्चमा ch = "श"।`),
  },
  {
    more: '/my/combinations', id: 'graphies', emoji: '🧩', fr: 'ILLE, AIL, EIL, GN et TION', en: 'Letter teams: ille, ail, eil, gn, tion', np: 'अक्षर समूह: ille, ail, eil, gn, tion',
    what: t('Some groups of letters look hard, but each has one fixed sound. Learn the group once and you can read hundreds of words.', 'केही अक्षर समूह गाह्रो देखिन्छन्, तर हरेकको एउटै निश्चित आवाज छ। एक पटक सिके सयौँ शब्द पढ्न सकिन्छ।'),
    formula: lines(`f#o + ille#v = fille (फिय्)#a
trav#o + ail#v = travail (आय्)#a
sol#o + eil#v = soleil (एय्)#a
monta#o + gne#v = montagne (ञ)#a
sta#o + tion#v = station (स्योँ)#a`),
    how: texts(`ille is "ईय्": fille, famille. | ille = "ईय्": fille, famille।
ail / aille is "आय्": travail. eil / eille is "एय्": soleil, bouteille. | ail / aille = "आय्": travail। eil / eille = "एय्": soleil, bouteille।
ouille is "ऊय्": grenouille. euil is "अय्" with round lips: fauteuil. | ouille = "ऊय्": grenouille। euil = गोलो ओठ + "य्": fauteuil।
gn is exactly the Nepali "ञ": montagne, espagnol. | gn ठ्याक्कै नेपाली "ञ" हो: montagne, espagnol।
tion is "स्योँ", with s, not "शन": attention, station. | tion = "स्योँ", "शन" होइन: attention, station।`),
    why: t('The Latin word for daughter, filia, had a soft l made with the tongue against the roof of the mouth. That l slowly melted into "y", but the spelling kept both l letters.', 'छोरीको ल्याटिन शब्द filia मा जिब्रो तालुमा छुने नरम l थियो। त्यो l बिस्तारै "य" मा पग्लियो, तर हिज्जेमा दुवै l बसे।'),
    table: rows(`la famille | the family | परिवार
le travail | work | काम
le soleil | the sun | घाम
la bouteille | the bottle | बोतल
la montagne | the mountain | पहाड
la station | the station | स्टेसन`),
    ex: rows(`Ma famille habite au Népal. | My family lives in Nepal. | मेरो परिवार नेपालमा बस्छ।
Je cherche du travail. | I am looking for work. | म काम खोज्दै छु।
Il y a du soleil aujourd'hui. | It is sunny today. | आज घाम लागेको छ।
Attention à la marche ! | Watch the step! | खुड्किलोमा होस गर्नुहोस्!`),
    pic: { k: 'machine', rows: [['f', 'ille', 'fille = फिय्'], ['trav', 'ail', 'travail = आय्'], ['sol', 'eil', 'soleil = एय्'], ['monta', 'gne', 'montagne = ञ']] },
    memo: t('Two l after i are two skis: they slide into "य". Three words refuse to ski and keep the l: mille, ville, tranquille.', 'i पछिका दुई l स्की हुन्: "य" मा चिप्लिन्छन्। तीन शब्द स्की गर्दैनन् र l राख्छन्: mille, ville, tranquille।'),
    tips: texts(`Words ending in -tion are almost the same as in English and are always feminine: la solution, la question, la réservation. | -tion मा सकिने शब्द अङ्ग्रेजी जस्तै हुन्छन् र सधैँ स्त्रीलिङ्ग: la solution, la question, la réservation।
Nepali speakers have an advantage: ञ is already in your alphabet. | नेपालीभाषीलाई फाइदा: ञ हाम्रै वर्णमालामा छ।`),
    wrong: wrong(`fi-le | fille (फिय्) | ille has no l sound. File is another word (a line). | ille मा "ल" बोलिँदैन।
sta-shun | station (स्तास्योँ) | -tion has an s sound and ends in the nose. | -tion मा "स" र नाके अन्त्य हुन्छ।`),
    quiz: quiz(`In which word do you hear an l? | कुन शब्दमा "ल" सुनिन्छ? | ville | fille | famille | ville, mille and tranquille keep the l. | ville, mille र tranquille मा l बोलिन्छ।
gn in "montagne" is the same as… | "montagne" को gn कस्तो हो? | ny in "canyon" | gn in "signal" | n in "no" | It is the Nepali letter "nya". | यो नेपाली ञ हो।
The t in "attention" (last part, -tion) sounds like… | "attention" को अन्तिम -tion मा t कस्तो? | s | t | sh | -tion is said "syon". | -tion = "स्योँ"।`),
  },
  {
    id: 'rythme', emoji: '🥁', fr: "Le R et le rythme de la phrase", en: 'The French R and the rhythm', np: 'फ्रेन्च R र वाक्यको लय',
    what: t('The French r is made in the throat, not with the tongue tip. And French rhythm is flat: every syllable is equal, and only the last one is a little longer.', 'फ्रेन्च r घाँटीमा बन्छ, जिब्रोको टुप्पोले होइन। लय समान हुन्छ: सबै अक्षर बराबर, अन्तिम मात्र अलि लामो।'),
    formula: lines(`bon#o + JOUR#v = bon-JOUR#a
ca#o + na#o + DA#v = ca-na-DA#a
Je travaille#o + à Toronto#v = one long breath#a`),
    how: texts(`For r, keep the tongue tip down behind the lower teeth. Breathe out as if to clear your throat, softly: rue, merci. | r का लागि जिब्रोको टुप्पो तल्लो दाँतपछाडि राख्नुहोस्। घाँटी सफा गरेजस्तै नरम सास फाल्नुहोस्: rue, merci।
Clap once for each syllable, all with the same force: ca-na-da. | हरेक अक्षरमा उही बलले एक ताली: ca-na-da।
Make the last syllable of the group longer, not louder. | समूहको अन्तिम अक्षर लामो पार्नुहोस्, ठूलो स्वर होइन।
In a yes / no question the voice goes up at the end ↗. In a statement it goes down ↘. | हो / होइन प्रश्नमा अन्त्यमा स्वर माथि ↗। साधारण वाक्यमा तल ↘।`),
    why: t('French speakers hear a group of words as one long word. The longer last syllable works like a comma: it says "this group is finished". English marks each word with force instead, which is why French sounds fast at first.', 'फ्रेन्चमा शब्दहरूको समूह एउटै लामो शब्दजस्तो सुनिन्छ। अन्तिम लामो अक्षरले अल्पविरामजस्तै "समूह सकियो" भन्छ। अङ्ग्रेजीले हरेक शब्दमा बल दिन्छ, त्यसैले सुरुमा फ्रेन्च छिटो लाग्छ।'),
    table: rows(`merci | thank you | धन्यवाद
la rue | the street | सडक
le restaurant | the restaurant | रेस्टुरेन्ट
au revoir | goodbye | फेरि भेटौँला
le travail | work | काम
important | important | महत्त्वपूर्ण`),
    ex: rows(`Bonjour, je m'appelle Asha. | Hello, my name is Asha. | नमस्ते, मेरो नाम आशा हो।
Je travaille dans un restaurant. | I work in a restaurant. | म रेस्टुरेन्टमा काम गर्छु।
Vous parlez français ? | Do you speak French? | तपाईं फ्रेन्च बोल्नुहुन्छ?
Le mardi, je prends le train. | On Tuesdays I take the train. | मङ्गलबार म रेल चढ्छु।`),
    pic: { k: 'icons', items: [['👏', 'ca', 'same', 'बराबर'], ['👏', 'na', 'same', 'बराबर'], ['👏➖', 'da', 'longer', 'लामो'], ['↗', 'Ça va ?', 'question: up', 'प्रश्न: माथि'], ['↘', 'Ça va.', 'answer: down', 'उत्तर: तल']] },
    memo: t('French is a train: every wagon has the same size, and the last one stops slowly at the station.', 'फ्रेन्च रेल हो: हरेक डिब्बा बराबर, अन्तिम डिब्बा बिस्तारै रोकिन्छ।'),
    tips: texts(`Gargle a little water, then do the same without water: that is the place of the r. | अलि पानीले कुल्ला गर्नुहोस्, अनि पानी बिना त्यसै गर्नुहोस्: r को ठाउँ त्यही हो।
Shadowing: play a short sentence and speak at the same time as the voice, three times. | छायाँ अभ्यास: छोटो वाक्य बजाएर आवाजसँगै तीन पटक बोल्नुहोस्।`),
    wrong: wrong(`CA-na-da | ca-na-DA | English pushes the first syllable. French lengthens the last. | अङ्ग्रेजीले पहिलोमा बल दिन्छ, फ्रेन्चले अन्तिम लामो पार्छ।
merrci (rolled र) | merci | A rolled Nepali र is understood, but the throat r is easier to follow. | नेपाली "र" पनि बुझिन्छ, तर घाँटीको r प्रस्ट हुन्छ।`),
    quiz: quiz(`Where is the French r made? | फ्रेन्च r कहाँ बन्छ? | in the throat | with the tongue tip | with the lips | The tongue tip stays down. | जिब्रोको टुप्पो तल बस्छ।
Which syllable is longer in "restaurant"? | "restaurant" मा कुन अक्षर लामो? | the last | the first | the middle | The last syllable of the group is longer. | समूहको अन्तिम अक्षर लामो हुन्छ।
Your voice goes up at the end. You are… | अन्त्यमा स्वर माथि गयो। तपाईं… | asking a yes/no question | giving an order | finishing a statement | Vous parlez français ↗ is a question without changing any word. | शब्द नबदली स्वरले मात्र प्रश्न बन्छ।`),
  },
]

export const a0Survival: Topic = {
  id: 'survie', emoji: '🆘', fr: 'Les phrases de survie', en: 'Survival phrases', np: 'काम चलाउने वाक्य',
  what: t('Ten ready sentences that keep a conversation alive when you know very little French.', 'थोरै फ्रेन्च आउँदा पनि कुराकानी चलाउने दस तयार वाक्य।'),
  formula: lines(`Je ne#x + comprends#v + pas#x
Vous pouvez#v + répéter#o + s'il vous plaît#x`),
  how: texts(`Learn each sentence as one block, like a song. The grammar comes later, in A1. | हरेक वाक्य गीतजस्तै एउटै टुक्रामा सिक्नुहोस्। व्याकरण A1 मा आउँछ।
Always start with bonjour, then your sentence, then s'il vous plaît or merci. | सधैँ bonjour बाट सुरु, अनि आफ्नो वाक्य, अनि s'il vous plaît वा merci।
When you are lost, choose one: repeat, slower, or "how do you say…?" | अलमलिँदा एउटा छान्नुहोस्: फेरि भन्नुहोस्, बिस्तारै, वा "कसरी भनिन्छ?"`),
  why: t('Your brain stores a phrase you use often as one single piece. You can then speak with no time spent on building it. Children learn their first language the same way.', 'धेरै प्रयोग हुने वाक्यलाई दिमागले एउटै टुक्रा बनाएर राख्छ। बनाउन समय लाग्दैन र तुरुन्त बोल्न सकिन्छ। बच्चाले पनि मातृभाषा यसरी नै सिक्छ।'),
  table: rows(`oui / non | yes / no | हो / होइन
pardon, excusez-moi | sorry, excuse me | माफ गर्नुहोस्
Je ne sais pas. | I don't know. | मलाई थाहा छैन।
Je suis perdu. / Je suis perdue. | I am lost (man / woman). | म हराएँ (पुरुष / महिला)।
Où sont les toilettes ? | Where are the toilets? | शौचालय कहाँ छ?
Aidez-moi ! | Help me! | मद्दत गर्नुहोस्!`),
  ex: rows(`Je ne comprends pas. | I don't understand. | मैले बुझिनँ।
Vous pouvez répéter, s'il vous plaît ? | Can you repeat, please? | फेरि भन्न सक्नुहुन्छ?
Plus lentement, s'il vous plaît. | More slowly, please. | अलि बिस्तारै, कृपया।
Comment dit-on « rent » en français ? | How do you say "rent" in French? | "rent" लाई फ्रेन्चमा के भनिन्छ?`),
  pic: { k: 'icons', items: [['🔁', 'répéter', 'again', 'फेरि'], ['🐢', 'lentement', 'slowly', 'बिस्तारै'], ['🤷', 'je ne sais pas', "I don't know", 'थाहा छैन'], ['🚻', 'les toilettes', 'toilets', 'शौचालय'], ['🆘', 'aidez-moi', 'help me', 'मद्दत']] },
  memo: t('🔁 🐢 🤷: repeat, slower, I don\'t know. Three signs that rescue you in any conversation, and in the speaking exam too.', '🔁 🐢 🤷: फेरि, बिस्तारै, थाहा छैन। यी तीन चिन्हले जुनसुकै कुराकानी र बोल्ने परीक्षामा पनि बचाउँछन्।'),
  tips: texts(`Asking to repeat in French is better than switching to English: it shows you can manage. | अङ्ग्रेजीमा जानुभन्दा फ्रेन्चमै "फेरि भन्नुहोस्" भन्नु राम्रो: तपाईं सम्हाल्न सक्नुहुन्छ भन्ने देखिन्छ।
Québec tip: people often answer merci with "bienvenue". In France they say "de rien". | Québec मा merci को जवाफ प्रायः "bienvenue", फ्रान्समा "de rien"।`),
  wrong: wrong(`Je suis pardon | Pardon | Pardon is a full sentence alone. | Pardon एक्लै पूरा वाक्य हो।
Répéter ! | Vous pouvez répéter ? | One bare verb sounds like an order on a sign. | क्रिया मात्र भन्दा आदेशजस्तो सुनिन्छ।`),
  quiz: quiz(`The person speaks too fast. You say: | व्यक्ति धेरै छिटो बोल्छ। तपाईं: | Plus lentement, s'il vous plaît. | Je suis perdu. | De rien. | lentement = slowly. | lentement = बिस्तारै।
"Je ne sais pas" means… | "Je ne sais pas" को अर्थ? | I don't know | I don't understand | I am not here | savoir = to know. | savoir = थाहा हुनु।
You want the French word for something. You ask: | कुनै कुराको फ्रेन्च शब्द चाहियो। सोध्नुहोस्: | Comment dit-on… ? | Combien… ? | Où sont… ? | dit-on = does one say. | dit-on = भनिन्छ।`),
}
