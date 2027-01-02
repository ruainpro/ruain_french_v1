// Unit 0.4, lessons 12 "on, om" and 13 "an, am, en, em". Lessons 14 to 17 are in nasal2.ts. Text written for this site.
// The word tutor, the faces, the letter machine, the games and the tests are all built from these lines.
import { t } from '../levels/types'
import { IEN, IN, OIN, UN } from './nasal2'
import { faces, gaps, hear, lines, next, Q, sign, type NoseId, type NoseLesson } from './noseKit'
import { pat } from './wordbank'

export * from './noseKit'

/* ───────── Lesson 12: on, om ───────── */
const ON: NoseLesson = {
  id: 'on',
  signs: [
    sign('on', 'on', t('on = ओँ', 'on = ओँ'), [
      pat('on-end', t('on at the end', 'अन्त्यमा on'), t('Round your lips, let the air go through your nose, and stop. The n is written, not spoken.', 'ओठ गोलो पार्नुहोस्, सास नाकबाट निकाल्नुहोस्, रोकिनुहोस्। n लेखिन्छ, बोलिँदैन।'), `
b[on] | good | राम्रो
n[on] | no | होइन
la mai·s[on] | the house | घर
le gar·ç[on] | the boy | केटा
le sa·v[on] | the soap | साबुन
le pan·ta·l[on] | the trousers | पाइन्ट
la sai·s[on] | the season | ऋतु
le ci·tr[on] | the lemon | कागती
le ba·ll[on] | the ball | बल`),
      pat('on-mid', t('on before a consonant', 'व्यञ्जनअघि on'), t('A consonant comes after on, so the n is only a nose sign: bon-jour.', 'on पछि व्यञ्जन छ, त्यसैले n नाकको चिन्ह मात्र हो: bon-jour।'), `
b[on]·jour | hello | नमस्ते
[on]z(e) | eleven | एघार
l'[on]cl(e) | the uncle | काका, मामा
le m[on]d(e) | the world | संसार
la m[on]tr(e) | the watch | घडी
la m[on]·ta·gn(e) | the mountain | हिमाल, पहाड
c[on]·ten(t) | happy | खुसी
la ré·p[on]s(e) | the answer | उत्तर
l[on](g) | long | लामो`),
      pat('on-small', t('mon, ton, son, on', 'mon, ton, son, on'), t('You will say these small words every day. Before a vowel, add a real n: mon‿ami.', 'यी साना शब्द दिनहुँ चाहिन्छन्। स्वरअघि साँचो n थप्नुहोस्: mon‿ami।'), `
m[on] frèr(e) | my brother | मेरो भाइ
t[on] sac | your bag | तिम्रो झोला
s[on] pèr(e) | his or her father | उसको बुबा
[on] parl(e) | we speak | हामी बोल्छौँ
m[on]‿a·mi | my friend | मेरो साथी`),
    ]),
    sign('om', 'om', t('om = the same sound', 'om = उही आवाज'), [
      pat('om-bp', t('om before b and p', 'b र p अघि om'), t('Same sound as on. Before b and p, French writes m, because b and p already close the lips.', 'on कै आवाज। b र p मा ओठ बन्द हुन्छ, त्यसैले त्यसअघि m लेखिन्छ।'), `
c[om]·bien | how much | कति
t[om]·be(r) | to fall | लड्नु
le n[om]br(e) | the number | संख्या
l'[om]br(e) | the shadow | छाया
c[om]·pren·dr(e) | to understand | बुझ्नु
c[om]·plet | full, complete | पूरा, भरिएको
la c[om]·pa·gni(e) | the company | कम्पनी
c[om](p)·te(r) | to count | गन्नु`),
      pat('om-name', t('nom and its family', 'nom र यसको परिवार'), t('Three words end in om and still use the nose. You need them on every form.', 'तीन शब्द om मा सकिन्छन् र नाकैबाट बोलिन्छन्। हरेक फारममा चाहिन्छ।'), `
le n[om] | the name | नाम
le pré·n[om] | the first name | पहिलो नाम
le sur·n[om] | the nickname | उपनाम`),
    ]),
    sign('tion', '-tion', t('-tion, -sion, -ion', '-tion, -sion, -ion'), [
      pat('tion', t('words in -tion', '-tion शब्द'), t('-tion says स्योँ. You already know many: they look English. Almost all take la.', '-tion = स्योँ। अंग्रेजीजस्तै देखिने हुँदा धेरै चिनेकै छन्। झन्डै सबैमा la लाग्छ।'), `
la sta·ti[on] | the station | स्टेसन
la na·ti[on] | the nation | राष्ट्र
la di·rec·ti[on] | the direction | दिशा
l'a·tten·ti[on] | attention | ध्यान
l'i·mmi·gra·ti[on] | immigration | अध्यागमन`),
      pat('ion', t('-sion, -ion', '-sion, -ion'), t('The ending is always योँ. Only the letter before it changes.', 'अन्त्य सधैँ योँ। अघिको अक्षर मात्र फरक।'), `
la té·lé·vi·si[on] | television | टेलिभिजन
l'a·vi[on] | the plane | हवाईजहाज
le ca·mi[on] | the truck | ट्रक
la ques·ti[on] | the question | प्रश्न`),
    ]),
    sign('verb', 'nous …ons', t('verbs', 'क्रिया'), [
      pat('v-they', t('they: ont, sont, vont, font', 'उनीहरू: ont, sont, vont, font'), t('The t is silent. Only the first letter changes the meaning, so say it clearly.', 't मौन। पहिलो अक्षरले मात्र अर्थ बदल्छ, त्यसैले स्पष्ट भन्नुहोस्।'), `
il·s‿[on](t) | they have | उनीहरूसँग छ
il(s) s[on](t) | they are | उनीहरू हुन्
il(s) v[on](t) | they go | उनीहरू जान्छन्
il(s) f[on](t) | they do | उनीहरू गर्छन्`),
      pat('v-we', t('we: nous …ons', 'हामी: nous …ons'), t('Every nous verb ends in ओँ. The s is silent. (Only sommes is different.)', 'nous को हरेक क्रिया ओँ मा सकिन्छ। s मौन। (sommes मात्र फरक।)'), `
nou(s) par·l[on](s) | we speak | हामी बोल्छौँ
nou(s) man·ge[on](s) | we eat | हामी खान्छौँ
nou(s) tra·va·ill[on](s) | we work | हामी काम गर्छौँ
nou·s‿a·v[on](s) | we have | हामीसँग छ`),
    ]),
    sign('x', '✕', t('no nose sound', 'नाके आवाज छैन'), [
      pat('x-double', t('nn or mm', 'nn वा mm'), t('Double n or m: say a clear o and a real n or m. bon = बोँ, bonne = बोन.', 'दुई n वा m: स्पष्ट ओ र साँचो न वा म। bon = बोँ, bonne = बोन।'), `
bo[nn](e) | good (feminine) | राम्री
la po[mm](e) | the apple | स्याउ
l'(h)o[mm](e) | the man | मानिस
la per·so[nn](e) | the person | व्यक्ति
do·[nn]e(r) | to give | दिनु
co[mm](e) | like, as | जस्तै`),
      pat('x-vowel', t('a vowel comes next', 'पछाडि स्वर'), t('The n or m belongs to the next syllable, so the nose sound stops: té-lé-phone.', 'n वा m अर्को खण्डमा जान्छ, त्यसैले नाके आवाज हुँदैन: té-lé-phone।'), `
le té·lé·pho[n](e) | the telephone | फोन
la to·[m]at(e) | the tomato | गोलभेँडा
le do·[m]i·cil(e) | the home address | घर, निवास
l'é·co·[n]o·mi(e) | the economy | अर्थतन्त्र`),
      pat('odd', t('three odd words', 'तीन अनौठा शब्द'), t('Learn these by heart: monsieur is मुस्यु, automne is ओतोन, and bonbon keeps its n before b.', 'यी कण्ठ गर्नुहोस्: monsieur = मुस्यु, automne = ओतोन, र bonbon मा b अघि पनि n।'), `
m[on]·sieu(r) | sir, Mr | महोदय, श्री
l'au·to[mn](e) | autumn | शरद ऋतु
le b[on]·b[on] | the sweet, candy | मिठाई`),
    ]),
  ],
  faces: faces(`beau = o = beautiful = सुन्दर ; bon = on = good = राम्रो ; bonne = n = good (feminine) = राम्री
seau = o = bucket = बाल्टिन ; son = on = his, her = उसको ; sonne = n = rings = घण्टी बज्छ
dos = o = back = ढाड ; don = on = gift, donation = दान ; donne = n = gives = दिन्छ
tôt = o = early = चाँडै ; ton = on = your = तिम्रो ; tonne = n = ton, 1000 kg = टन`),
  next: next(`b | t[om]ber | on | to fall | लड्नु
p | c[om]prendre | on | to understand | बुझ्नु
t | m[on]ter | on | to go up | माथि चढ्नु
d | m[on]de | on | world | संसार
s | rép[on]se | on | answer | उत्तर
n | bo[nn]e | n | good (feminine) | राम्री
m | po[mm]e | n | apple | स्याउ
e, a, i, o | télépho[n]e | n | telephone | फोन
⏹ | mais[on] | on | house | घर`),
  hear: hear(`bon ; bonne | good (masculine / feminine) | राम्रो / राम्री
beau ; bon | beautiful / good | सुन्दर / राम्रो
seau ; son | bucket / his, her | बाल्टिन / उसको
tôt ; ton | early / your | चाँडै / तिम्रो
le lion ; la lionne | the lion / the lioness | सिंह / सिंहिनी
le patron ; la patronne | the boss (man / woman) | मालिक / मालिक्नी
don ; donne | gift / gives | दान / दिन्छ
ils ont ; ils sont | they have / they are | छ / हुन्
ils vont ; ils font | they go / they do | जान्छन् / गर्छन्`),
  gaps: gaps(`c_bien | om | how much | कति
t_ber | om | to fall | लड्नु
le n_bre | om | the number | संख्या
c_prendre | om | to understand | बुझ्नु
c_plet | om | full | भरिएको
b_jour | on | hello | नमस्ते
la m_tagne | on | the mountain | हिमाल
la m_tre | on | the watch | घडी
c_tent | on | happy | खुसी
le pantal_ | on | the trousers | पाइन्ट
_ze | on | eleven | एघार
la rép_se | on | the answer | उत्तर
b_e | onn | good (feminine) | राम्री
la pers_e | onn | the person | व्यक्ति
la p_e | omm | the apple | स्याउ
c_e | omm | like, as | जस्तै`),
  taps: lines(`M[on] [on]cle a un ball[on] r[on]d. | My uncle has a round ball. | मेरो काकासँग गोलो बल छ।
B[on]jour monsieur, c'est une bonne questi[on]. | Hello sir, that is a good question. | नमस्ते महोदय, यो राम्रो प्रश्न हो।
Les garç[on]s v[on]t à la mais[on]. | The boys are going home. | केटाहरू घर जाँदै छन्।
C[om]bien coûte une pomme ? | How much is an apple? | एउटा स्याउको कति?
Quel est votre n[om] sur le téléphone ? | What is your name on the phone? | फोनमा तपाईंको नाम के छ?
Le téléphone sonne à [on]ze heures. | The phone rings at eleven. | एघार बजे फोन बज्छ।
Nous c[om]pren[on]s la leç[on]. | We understand the lesson. | हामी पाठ बुझ्छौँ।
[On] prend l'avi[on] pour M[on]tréal. | We take the plane to Montreal. | हामी मोन्ट्रियल जाने जहाज चढ्छौँ।
Cette personne est à la stati[on]. | This person is at the station. | यो व्यक्ति स्टेसनमा छ।`),
  read: lines(`B[on]jour, m[on] n[om] est Sim[on]. | Hello, my name is Simon. | नमस्ते, मेरो नाम Simon हो।
C[om]bien coûte ce pantal[on] ? | How much are these trousers? | यो पाइन्टको कति हो?
Mes [on]cles s[on]t à la mais[on]. | My uncles are at home. | मेरा काकाहरू घरमा छन्।
Nous av[on]s une bonne questi[on]. | We have a good question. | हामीसँग एउटा राम्रो प्रश्न छ।
Le garç[on] mange une pomme. | The boy is eating an apple. | केटा स्याउ खाँदै छ।
[On] prend l'avi[on] à [on]ze heures. | We take the plane at eleven. | हामी एघार बजे जहाज चढ्छौँ।`),
  story: lines(`B[on]jour ! M[on] prén[om] est Sim[on]. | Hello! My first name is Simon. | नमस्ते! मेरो नाम Simon हो।
J'habite une mais[on] à M[on]tréal. | I live in a house in Montreal. | म मोन्ट्रियलमा एउटा घरमा बस्छु।
M[on] [on]cle c[on]duit un cami[on]. | My uncle drives a truck. | मेरो काका ट्रक चलाउनुहुन्छ।
À la stati[on], [on] attend le métro. | At the station we wait for the metro. | स्टेसनमा हामी मेट्रो पर्खन्छौँ।
C'est une bonne sais[on] ! | It is a good season! | राम्रो ऋतु हो!`),
  quiz: [
    ...Q('nose', `How do you say « bon »? | « bon » कसरी भन्ने? | बोँ, through the nose | बोन, with a real n | बो, no nose | The n is not spoken. It sends the air through your nose. | n बोलिँदैन। यसले सास नाकतिर पठाउँछ।
In which word do you hear a real n? | कुन शब्दमा साँचो न सुनिन्छ? | bonne | bon | bonjour | Double n: no nose sound, a real n. | दुई n: नाके आवाज छैन, साँचो न।`),
    ...Q('spell', `Why is « combien » written with m? | « combien » मा m किन? | because b comes next | because it starts the word | because it is a question | Before b and p, French writes m. | b र p अघि m लेखिन्छ।
Choose the right spelling. | सही हिज्जे छान्नुहोस्। | tomber | tonber | tommber | b comes next, so om. One m only: the nose sound stays. | पछाडि b, त्यसैले om। एउटै m: नाके आवाज रहन्छ।`),
    ...Q('nose', `What do your lips do for « on »? | « on » मा ओठ कस्तो हुन्छ? | round, like a kiss | wide open | a big smile | on = round lips. Open lips would make an. | on = गोलो ओठ। खुला मुखले an हुन्छ।`),
    ...Q('read', `How do you say the end of « station »? | « station » को अन्त्य कसरी? | स्योँ | स्टेसन | त्योन | -tion = स्योँ, with the nose. | -tion = स्योँ, नाकबाट।
In « le nom », the m is… | « le nom » मा m… | not spoken: नोँ | spoken: नोम | spoken: नोन | nom, prénom and surnom end in the nose sound. | nom, prénom, surnom नाके आवाजमा सकिन्छन्।`),
    ...Q('nose', `Which word has NO nose sound? | कुन शब्दमा नाके आवाज छैन? | téléphone | maison | garçon | A vowel (e) comes after the n, so the n is real. | n पछि स्वर (e) छ, त्यसैले n साँचो हो।`),
    ...Q('ear', `You hear « ईल सोँ ». What does it mean? | « ईल सोँ » सुनियो। अर्थ? | they are | they have | they go | ils sont = they are. ils‿ont = ईल जोँ, they have. | ils sont = हुन्। ils‿ont = ईल जोँ, छ।
You hear बोन. Which word is it? | बोन सुनियो। कुन शब्द? | bonne | bon | beau | You hear a real n: the feminine, bonne. | साँचो न सुनियो: स्त्रीलिङ्ग, bonne।`),
    ...Q('read', `How do you say « monsieur »? | « monsieur » कसरी? | मुस्यु | मोँस्युर | मोनस्यु | It is an odd word: no nose sound and no r. | यो अनौठो शब्द हो: न नाके आवाज, न r।
What do all « nous » verbs in -ons share? | -ons मा सकिने « nous » का क्रियामा के उही छ? | they end in ओँ | the s is spoken | they end in ओन | nous parlons = नू पार्लोँ. The s is silent. | nous parlons = नू पार्लोँ। s मौन।`),
    ...Q('spell', `« le m_de » (the world). Which letters? | « le m_de » (संसार)। कुन अक्षर? | on | om | onn | d comes next, not b or p: write on. | पछाडि d छ, b वा p होइन: on लेख्नुहोस्।
Which word breaks the b rule? | कुन शब्दले b को नियम तोड्छ? | bonbon | tomber | nombre | bonbon is bon + bon, so it keeps n before b. | bonbon = bon + bon, त्यसैले b अघि पनि n।`),
    ...Q('ear', `« beau » and « bon »: what is different? | « beau » र « bon »: के फरक? | the air goes through the nose in bon | bon has a real n | nothing | The lips are the same. Only the nose changes. | ओठ उही। नाक मात्र फरक।`),
    ...Q('read', `« mon ami » sounds like… | « mon ami » कस्तो सुनिन्छ? | मोँ नामी | मोँ आमी | मो आमी | Nose sound, then a linking n before the vowel. | नाके आवाज, अनि स्वरअघि जोड्ने n।`),
  ],
}

/* ───────── Lesson 13: an, am, en, em ───────── */
const AN: NoseLesson = {
  id: 'an',
  signs: [
    sign('an', 'an', t('an = आँ', 'an = आँ'), [
      pat('an-end', t('an at the end', 'अन्त्यमा an'), t('Open your mouth as for आ and let the air go through your nose: आँ, like हाँ without ह. The last letters are silent.', 'आ जस्तै मुख खोल्नुहोस्, सास नाकबाट: आँ, ह बिनाको हाँ। अन्तिम अक्षर मौन।'), `
d[an](s) | in | भित्र
qu[an](d) | when | कहिले, जब
gr[an](d) | big, tall | ठूलो, अग्लो
bl[an](c) | white | सेतो
l'[en]·f[an](t) | the child | बच्चा
le res·tau·r[an](t) | the restaurant | रेस्टुराँ
main·te·n[an](t) | now | अहिले`),
      pat('an-mid', t('an before a consonant', 'व्यञ्जनअघि an'), t('A consonant follows, so you do not say the n: man-ger = माँजे.', 'पछाडि व्यञ्जन छ, त्यसैले n बोलिँदैन: man-ger = माँजे।'), `
m[an]·ge(r) | to eat | खानु
la b[an]qu(e) | the bank | बैंक
la vi[an]d(e) | the meat | मासु
fr[an]·çai(s) | French | फ्रेन्च
j[an]·vie(r) | January | जनवरी
les va·c[an]c(es) | the holidays | बिदा
l'o·r[an]g(e) | the orange | सुन्तला
la t[an]t(e) | the aunt | काकी, फुपू`),
    ]),
    sign('am', 'am', t('am = the same sound', 'am = उही आवाज'), [
      pat('am-bp', t('am before b and p', 'b र p अघि am'), t('Same sound as an. The next letter is b or p, so French writes m.', 'an कै आवाज। पछाडि b वा p छ, त्यसैले m लेखिन्छ।'), `
la ch[am]br(e) | the bedroom | सुत्ने कोठा
la j[am]b(e) | the leg | खुट्टा
la l[am]p(e) | the lamp | बत्ती
l'[am]·bu·l[an]c(e) | the ambulance | एम्बुलेन्स
le ch[am](p) | the field | खेत
le j[am]·bon | the ham | ह्याम
la c[am]·pa·gn(e) | the countryside | गाउँघर`),
    ]),
    sign('en', 'en', t('en = आँ too', 'en = आँ नै'), [
      pat('en-word', t('en in a word', 'शब्दमा en'), t('en sounds exactly like an. Do not say एन: vendredi = भाँद्रुदी.', 'en को आवाज ठ्याक्कै an जस्तै। एन नभन्नुहोस्: vendredi = भाँद्रुदी।'), `
v[en]·dre·di | Friday | शुक्रबार
le c[en]tr(e) | the centre | केन्द्र
l'ar·g[en](t) | the money | पैसा
le v[en](t) | the wind | हावा
[en]·tre(r) | to go in | भित्र पस्नु
pr[en]dr(e) | to take | लिनु
tr[en]t(e) | thirty | तीस
le r[en]·de(z)-vou(s) | the appointment | भेट्ने समय
co·mm[en](t) | how | कसरी`),
      pat('en-ment', t('-ment and -ence', '-ment र -ence'), t('Nouns and adverbs in -ment end in माँ. Do not mix them up with ils parlent, where -ent is silent.', '-ment मा सकिने नाम र क्रियाविशेषण = माँ। ils parlent सँग नझुक्किनुहोस्, त्यहाँ -ent मौन।'), `
l'a·ppar·te·m[en](t) | the apartment | अपार्टमेन्ट
le mé·di·ca·m[en](t) | the medicine | औषधि
vrai·m[en](t) | really | साँच्चै
l'ex·pé·ri[en]c(e) | the experience | अनुभव
la pa·ti[en]c(e) | patience | धैर्य
le cli·[en](t) | the customer | ग्राहक`),
    ]),
    sign('em', 'em', t('em = आँ too', 'em = आँ नै'), [
      pat('em-bp', t('em before b and p', 'b र p अघि em'), t('Same sound again. Three months end this way: septembre, novembre, décembre.', 'फेरि उही आवाज। तीन महिना यस्तै: septembre, novembre, décembre।'), `
le t[em](ps) | time, weather | समय, मौसम
sep·t[em]br(e) | September | सेप्टेम्बर
dé·c[em]br(e) | December | डिसेम्बर
l'[em]·ploi | the job | रोजगारी
[en]·s[em]bl(e) | together | सँगै
la t[em]·pé·ra·tur(e) | the temperature | तापक्रम
le prin·t[em](ps) | spring | वसन्त`),
    ]),
    sign('same', '=', t('same sound, different word', 'उही आवाज, फरक शब्द'), [
      pat('twins', t('words that sound alike', 'उस्तै सुनिने शब्द'), t('Your ear cannot tell them apart. The sentence tells you which one it is.', 'कानले छुट्याउन सक्दैन। वाक्यले कुन हो भन्छ।'), `
s[an](s) | without | विना
c[en](t) | a hundred | सय
le s[an](g) | the blood | रगत
d[an](s) la mai·son | in the house | घरभित्र
la d[en](t) | the tooth | दाँत
t[an](t) pi(s) | too bad | ठिकै छ, के गर्ने
le t[em](ps) pass(e) | time passes | समय बित्छ`),
      pat('rare', t('two rare spellings', 'दुई दुर्लभ हिज्जे'), t('aon and ean can also say आँ. You will not meet many.', 'aon र ean पनि आँ हुन्छन्। धेरै भेटिँदैनन्।'), `
le p[aon] | the peacock | मयूर
le f[aon] | the fawn | मृगको बच्चा
J[ean] | Jean (a man's name) | Jean (पुरुषको नाम)`),
    ]),
    sign('x', '✕', t('not this sound', 'यो आवाज होइन'), [
      pat('x-real', t('a real n or m', 'साँचो n वा m'), t('A vowel or a second n / m comes next: say आ and a real न or म.', 'पछाडि स्वर वा अर्को n / m: आ र साँचो न वा म भन्नुहोस्।'), `
le Ca·[n]a·da | Canada | क्यानडा
la ba·na[n](e) | the banana | केरा
l'a·[nn]é(e) | the year | वर्ष
l'â[n](e) | the donkey | गधा
l'a·[n]i·mal | the animal | जनावर
la gra·[mm]air(e) | the grammar | व्याकरण
la fe[mm](e) | the woman | महिला`),
      pat('ien', t('en that says एँ', 'एँ भन्ने en'), t('After i or é at the end of a word, en says एँ: bien, chien. Also examen and agenda.', 'शब्दको अन्त्यमा i वा é पछि en = एँ: bien, chien। examen र agenda पनि।'), `
bi[en] | well | राम्ररी
le chi[en] | the dog | कुकुर
l'e·xa·m[en] | the exam | परीक्षा
l'a·g[en]·da | the diary, planner | डायरी`),
      pat('mute', t('ils …ent: silent', 'ils …ent: मौन'), t('After ils or elles, -ent is only written. Nobody says it.', 'ils वा elles पछि -ent लेखिन्छ मात्र। कसैले बोल्दैन।'), `
il(s) parl(ent) | they speak | उनीहरू बोल्छन्
ell(es) m[an]g(ent) | they eat (women) | उनीहरू खान्छन् (महिला)`),
    ]),
  ],
  faces: faces(`vent = an = wind = हावा ; vont = on = (they) go = जान्छन् ; vin = in = wine = वाइन
banc = an = bench = बेन्च ; bon = on = good = राम्रो ; bain = in = bath = नुहाइ
cent = an = a hundred = सय ; son = on = his, her = उसको ; saint = in = holy = सन्त
lent = an = slow = ढिलो ; long = on = long = लामो ; lin = in = linen = लिनेन
an = an = year = वर्ष ; âne = n = donkey = गधा
Jean = an = a man's name = पुरुषको नाम ; Jeanne = n = a woman's name = महिलाको नाम`),
  next: next(`b | ch[am]bre | an | bedroom | सुत्ने कोठा
p | t[em]pérature | an | temperature | तापक्रम
t | c[en]tre | an | centre | केन्द्र
d | v[en]dredi | an | Friday | शुक्रबार
s | d[an]ser | an | to dance | नाच्नु
n | a[nn]ée | n | year | वर्ष
m | fe[mm]e | n | woman | महिला
e, a, i, o | bana[n]e | n | banana | केरा
⏹ | écr[an] | an | screen | स्क्रिन`),
  hear: hear(`vent ; vont ; vin | wind / (they) go / wine | हावा / जान्छन् / वाइन
banc ; bon ; bain | bench / good / bath | बेन्च / राम्रो / नुहाइ
lent ; long | slow / long | ढिलो / लामो
blanc ; blond | white / blond | सेतो / सुनौलो
le temps ; le thon | the weather / the tuna | मौसम / टुना माछा
cent ; son | a hundred / his, her | सय / उसको
cent ; cinq | a hundred / five | सय / पाँच
an ; âne | year / donkey | वर्ष / गधा
Jean ; Jeanne | a man / a woman | पुरुष / महिला
il vend ; ils vont | he sells / they go | ऊ बेच्छ / उनीहरू जान्छन्`),
  gaps: gaps(`la ch_bre | am | the bedroom | सुत्ने कोठा
la j_be | am | the leg | खुट्टा
la l_pe | am | the lamp | बत्ती
l'_bulance | am | the ambulance | एम्बुलेन्स
la b_que | an | the bank | बैंक
fr_çais | an | French | फ्रेन्च
m_ger | an | to eat | खानु
les vac_ces | an | the holidays | बिदा
j_vier | an | January | जनवरी
v_dredi | en | Friday | शुक्रबार
le c_tre | en | the centre | केन्द्र
l'arg_t | en | the money | पैसा
pr_dre | en | to take | लिनु
tr_te | en | thirty | तीस
déc_bre | em | December | डिसेम्बर
le t_ps | em | time, weather | समय, मौसम
l'_ploi | em | the job | रोजगारी
la t_pérature | em | the temperature | तापक्रम`),
  taps: lines(`Ma t[an]te a tr[en]te [an]s. | My aunt is thirty. | मेरी काकी तीस वर्षकी छिन्।
Je travaille d[an]s une b[an]que. | I work in a bank. | म बैंकमा काम गर्छु।
[En] déc[em]bre, il y a du v[en]t. | In December it is windy. | डिसेम्बरमा हावा चल्छ।
Comm[en]t va ta femme ? | How is your wife? | तिम्री श्रीमतीलाई कस्तो छ?
Je pr[en]ds le train v[en]dredi. | I am taking the train on Friday. | म शुक्रबार रेल चढ्छु।
Ma ch[am]bre est gr[an]de et bl[an]che. | My bedroom is big and white. | मेरो कोठा ठूलो र सेतो छ।
J'ai un r[en]dez-vous avec le médecin. | I have an appointment with the doctor. | डाक्टरसँग मेरो भेट्ने समय छ।
Le Canada est un gr[an]d pays. | Canada is a big country. | क्यानडा ठूलो देश हो।
Ils parlent bien fr[an]çais. | They speak French well. | उनीहरू राम्ररी फ्रेन्च बोल्छन्।`),
  read: lines(`J'ai un r[en]dez-vous v[en]dredi. | I have an appointment on Friday. | मेरो शुक्रबार भेट्ने समय छ।
Mon [en]f[an]t a c[en]t livres. | My child has a hundred books. | मेरो बच्चासँग सय किताब छन्।
Il y a une ch[am]bre d[an]s l'appartem[en]t. | There is one bedroom in the apartment. | अपार्टमेन्टमा एउटा सुत्ने कोठा छ।
Comm[en]t va votre t[an]te ? | How is your aunt? | तपाईंकी काकीलाई कस्तो छ?
Le c[en]tre est [en] face de la b[an]que. | The centre is opposite the bank. | केन्द्र बैंकको अगाडि छ।
Je cherche un [em]ploi depuis sept[em]bre. | I have been looking for a job since September. | म सेप्टेम्बरदेखि काम खोज्दै छु।
Les cli[en]ts m[an]gent des bananes. | The customers are eating bananas. | ग्राहकहरू केरा खाँदै छन्।`),
  story: lines(`[En] j[an]vier, il fait froid d[an]s ma ch[am]bre. | In January it is cold in my bedroom. | जनवरीमा मेरो कोठामा जाडो हुन्छ।
V[en]dredi, je vais à la b[an]que. | On Friday I go to the bank. | शुक्रबार म बैंक जान्छु।
Après, je m[an]ge au restaur[an]t avec ma t[an]te. | Then I eat at the restaurant with my aunt. | त्यसपछि म काकीसँग रेस्टुराँमा खान्छु।
Les [en]f[an]ts dem[an]dent une or[an]ge. | The children ask for an orange. | बच्चाहरू सुन्तला माग्छन्।
C'est un bon mom[en]t, tous [en]s[em]ble ! | It is a good moment, all together! | सबै सँगै, राम्रो समय!`),
  quiz: [
    ...Q('nose', `Which four spellings make the sound आँ? | कुन चार हिज्जेले आँ आवाज दिन्छन्? | an, am, en, em | on, om, un, um | in, im, ain, ein | Four spellings, one sound. | चार हिज्जे, एउटै आवाज।`),
    ...Q('read', `How do you say « vendredi »? | « vendredi » कसरी? | भाँद्रुदी | भेन्द्रेदी | भोँद्रुदी | en = आँ. Open your mouth and do not say n. | en = आँ। मुख खोल्नुहोस्, n नभन्नुहोस्।`),
    ...Q('spell', `Why do « chambre » and « décembre » have m? | « chambre » र « décembre » मा m किन? | b comes next | they are feminine | m is louder than n | Before b and p, write m. | b र p अघि m लेख्नुहोस्।`),
    ...Q('ear', `You hear भाँ. Which word is it? | भाँ सुनियो। कुन शब्द? | vent | vont | vin | Open mouth = vent (wind). vont = भोँ, vin = भेँ. | खुला मुख = vent (हावा)। vont = भोँ, vin = भेँ।`),
    ...Q('nose', `What does your mouth do for « an »? | « an » मा मुख कस्तो? | wide open | small and round | a smile | an is open. on is round. in is a smile. | an खुला। on गोलो। in मुस्कान।
In which word do you hear a real n? | कुन शब्दमा साँचो न सुनिन्छ? | banane | banque | blanc | A vowel (e) comes after the last n. | अन्तिम n पछि स्वर (e) छ।`),
    ...Q('read', `« ils parlent »: how do you say -ent? | « ils parlent »: -ent कसरी? | you do not say it | आँ | एन्ट | After ils and elles, -ent is silent: ईल पार्ल. | ils र elles पछि -ent मौन: ईल पार्ल।
How do you say « vraiment »? | « vraiment » कसरी? | भ्रेमाँ | भ्रेमेन्ट | भ्रेमोँ | It is not a verb, so -ment = माँ. | यो क्रिया होइन, त्यसैले -ment = माँ।`),
    ...Q('ear', `Which two words sound the same? | कुन दुई शब्द उस्तै सुनिन्छन्? | sans and cent | cent and son | cent and cinq | Both are साँ. The sentence tells you which one it is. | दुवै साँ। कुन हो वाक्यले भन्छ।`),
    ...Q('read', `In « bien », en says… | « bien » मा en = | एँ: ब्येँ | आँ: ब्याँ | nothing: बी | After i at the end, en says एँ. | अन्त्यमा i पछि en = एँ।`),
    ...Q('nose', `Which word has NO nose sound? | कुन शब्दमा नाके आवाज छैन? | femme | enfant | temps | femme = फाम. Double m, and the e says आ. | femme = फाम। दुई m, र e ले आ भन्छ।`),
    ...Q('spell', `« l'_ploi » (the job). Which letters? | « l'_ploi » (रोजगारी)। कुन अक्षर? | em | en | an | p comes next: em. | पछाडि p: em।
Choose the right spelling. | सही हिज्जे छान्नुहोस्। | la jambe | la janbe | la jemme | b comes next, so m: jambe. | पछाडि b, त्यसैले m: jambe।`),
    ...Q('ear', `You hear लोँ. Which word is it? | लोँ सुनियो। कुन शब्द? | long | lent | lin | Round lips = on: long. lent = लाँ (slow). | गोलो ओठ = on: long। lent = लाँ (ढिलो)।`),
    ...Q('read', `How do you say « paon » (peacock)? | « paon » (मयूर) कसरी? | पाँ | पाओन | पोँ | Rare spelling: aon = आँ. | दुर्लभ हिज्जे: aon = आँ।
« le client » ends in… | « le client » को अन्त्य… | आँ | एँ | एन्ट | client = क्ल्याँ. Here en keeps its आँ. | client = क्ल्याँ। यहाँ en = आँ।`),
    ...Q('spell', `You hear आँ. How do you know if it is an or en? | आँ सुनियो। an कि en कसरी थाहा हुन्छ? | learn the word: the sound is the same | an is longer | en is louder | The ear cannot help. Learn each word with its spelling. | कानले सघाउँदैन। शब्द हिज्जेसँगै सिक्नुहोस्।`),
  ],
}

export const NOSE: Record<NoseId, NoseLesson> = { on: ON, an: AN, in: IN, un: UN, ien: IEN, oin: OIN }
/** Without the marks: « m[on]·ta·gn(e) » → « montagne » */
export const plainNose = (s: string) => s.replace(/[[\]]/g, '')
