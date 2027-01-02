// Rules of Unit 0.2 (reading), for revision. Same format as rules01.ts.
import { r, type RuleGroup } from './rules01'

export const RULES02: RuleGroup[] = [
  {
    id: 'silent', icon: '😴', en: 'Silent letters', np: 'नबोलिने अक्षर', lesson: 'muettes',
    rules: [
      r('say', 'last', `The last consonant usually sleeps | अन्तिम व्यञ्जन प्रायः सुत्छ
At the end of a word, d, g, p, s, t, x and z are usually silent. | शब्दको अन्त्यमा d, g, p, s, t, x र z प्रायः मौन।
Cover the last letter with your finger and read what is left. | अन्तिम अक्षर औँलाले छोपेर बाँकी पढ्नुहोस्।
grand | big: d is silent | ठूलो: d मौन
trop | too much: p is silent | धेरै बढी: p मौन
le prix | the price: x is silent | मूल्य: x मौन
? Which last letter is silent? | कुन अन्तिम अक्षर मौन? | trop | avec | neuf`),
      r('say', 'careful', `CaReFuL: say c, r, f, l | CaReFuL: c, r, f, l बोल्नुहोस्
These four are usually spoken at the end of a word. | यी चार अन्त्यमा प्रायः बोलिन्छन्।
Is the last letter in CaReFuL? Say it. | अन्तिम अक्षर CaReFuL मा छ? बोल्नुहोस्।
avec | with | सँग
bonjour | hello | नमस्ते
neuf | nine | नौ
avril | April | अप्रिल
? Which last letter do you say? | कुन अन्तिम अक्षर बोलिन्छ? | neuf | petit | trois`),
      r('say', 'careful-no', `Words that break CaReFuL | CaReFuL तोड्ने शब्द
In blanc, porc, estomac, gentil and outil the last letter is silent. | blanc, porc, estomac, gentil, outil मा अन्तिम अक्षर मौन।
There is no test for these. Learn the five words by ear. | यसको जाँच छैन। पाँच शब्द सुनेर सिक्नुहोस्।
blanc | white | सेतो
gentil | kind | दयालु
l'outil | the tool | औजार
? In which word is the last letter silent? | कुन शब्दको अन्तिम अक्षर मौन? | gentil | avril | hôtel`),
      r('say', 'final-e', `The final e is silent | अन्तिम e मौन
An e with no accent at the end is not spoken, and neither is -es. | अन्त्यको accent नभएको e बोलिँदैन, -es पनि।
Is it a word of two letters (le, je, de)? Then say उ. If not, the e is silent. | दुई अक्षरको शब्द (le, je, de)? उ भन्नुहोस्। नभए e मौन।
la table | the table | टेबल
la rue | the street | सडक
? Where is the e silent? | e कहाँ मौन छ? | porte | le | café`),
      r('say', 'wake', `e wakes the letter before it | e ले अघिल्लो अक्षर ब्युँझाउँछ
petit: the t is silent. petite: you hear the t. | petit: t मौन। petite: t सुनिन्छ।
Is there an e after the consonant? Say the consonant. | व्यञ्जनपछि e छ? व्यञ्जन बोल्नुहोस्।
petit | small (masculine) | सानो
petite | small (feminine) | सानी
grand | big (masculine) | ठूलो
grande | big (feminine) | ठूली
? Where do you hear the d? | d कहाँ सुनिन्छ? | grande | grand | froid`),
      r('say', 'er-ez', `-er and -ez say ए | -er र -ez = ए
In verbs and longer words the r or z is silent: parler, premier, vous parlez. | क्रिया र लामा शब्दमा r वा z मौन: parler, premier, vous parlez।
Is it a short word such as mer, cher, fier or hier? Then say the r. | mer, cher, fier, hier जस्तो छोटो शब्द? r बोल्नुहोस्।
parler | to speak: ए | बोल्नु: ए
vous parlez | you speak: ए | तपाईं बोल्नुहुन्छ: ए
la mer | the sea: r is spoken | समुद्र: r बोलिन्छ
? Where is the r silent? | r कहाँ मौन छ? | premier | mer | hier`),
      r('say', 'ent', `-ent after ils, elles is silent | ils, elles पछिको -ent मौन
ils parlent sounds like il parle. In words that are not verbs, -ent says आँ. | ils parlent = il parle जस्तै। क्रिया नभएको शब्दमा -ent = आँ।
Can you put ils or elles in front? Yes: silent. No: आँ. | अगाडि ils वा elles राख्न मिल्छ? मिले मौन। नमिले आँ।
ils parlent | they speak | उनीहरू बोल्छन्
elles mangent | they eat | उनीहरू खान्छन्
vraiment | really: आँ | साँच्चै: आँ
? Where is -ent silent? | -ent कहाँ मौन छ? | ils dansent | souvent | un moment`),
      r('say', 'h', `h is never spoken | h कहिल्यै बोलिँदैन
Start with the vowel: hôtel is ओतेल. In th, say only त. | स्वरबाट सुरु: hôtel = ओतेल। th मा त मात्र।
Read the word as if the h were not there. But ch = श and ph = फ are teams. | h नै छैन जस्तै पढ्नुहोस्। तर ch = श र ph = फ जोडी हुन्।
l'hôtel | the hotel | होटल
l'homme | the man | मानिस
le thé | tea | चिया
? How does « homme » start? | « homme » कसरी सुरु हुन्छ? | with the sound o | with ह | with a k sound`),
      r('say', 'qu-gu', `Silent u after q and g | q र g पछिको मौन u
qu = क. In gue and gui, the u keeps g = ग. | qu = क। gue र gui मा u ले g = ग राख्छ।
See qu? Say क. See gu + e or i? Say ग. | qu देखे क। gu + e वा i देखे ग।
qui | who | को
quatre | four | चार
la guitare | the guitar | गितार
? How do you say « qu »? | « qu » कसरी? | क | क्यु | क्व`),
      r('say', 'inside', `Hidden silent letters | लुकेका मौन अक्षर
sept, compter, automne, fils, doigt, vingt and Montréal hide a silent letter inside. | sept, compter, automne, fils, doigt, vingt, Montréal भित्र मौन अक्षर लुकेको छ।
Learn them with the ear, not the eye. | आँखाले होइन, कानले सिक्नुहोस्।
sept | seven: no p | सात: p मौन
l'automne | autumn: no m | शरद: m मौन
le fils | the son: no l, say the s | छोरा: l मौन, s बोलिन्छ
? Which letter is silent in « compter »? | « compter » मा बीचको कुन अक्षर मौन? | p | m | t`),
      r('write', 'find', `How to find a silent last letter | मौन अन्तिम अक्षर कसरी थाहा पाउने
Think of a longer word of the same family. There you hear the letter. | उही परिवारको लामो शब्द सोच्नुहोस्। त्यहाँ अक्षर सुनिन्छ।
Add e: grande → grand has a d, petite → petit has a t, française → français has an s. | e थप्नुहोस्: grande → grand मा d, petite → petit मा t, française → français मा s।
grande | so: grand | त्यसैले grand
verte | so: vert | त्यसैले vert
? You know « froide ». How do you write the masculine? | « froide » थाहा छ। पुलिङ्ग कसरी लेख्ने? | froid | froi | froit`),
    ],
  },
  {
    id: 'elision', icon: '✂️', en: 'Contractions', np: 'छोट्याउने', lesson: 'elision',
    rules: [
      r('write', 'el-crash', `Two vowels crash: cut one | दुई स्वर ठोक्किए एउटा काट्ने
A small word that ends in a vowel loses it before another vowel, and an apostrophe takes its place. | स्वरमा सकिने सानो शब्दको स्वर अर्को स्वरअघि हट्छ, त्यसको ठाउँमा apostrophe आउँछ।
Say the two words slowly. Does your mouth stop between two vowels? Cut. | दुई शब्द बिस्तारै भन्नुहोस्। दुई स्वरबीच मुख अड्किन्छ? काट्नुहोस्।
l'ami | le + ami | le + ami
j'ai | je + ai | je + ai
? le + argent = ? | = | l'argent | le argent | largent`),
      r('write', 'el-list', `Which words are cut? | कुन शब्द काटिन्छन्?
je, me, te, se, le, la, ce, de, ne, and every word that ends in que. | je, me, te, se, le, la, ce, de, ne, र que मा सकिने सबै शब्द।
Two letters and a final e? It is in the list. Add la and que. | दुई अक्षर र अन्त्यमा e? सूचीमा छ। la र que थप्नुहोस्।
je m'appelle | me + appelle | me + appelle
un verre d'eau | de + eau | de + eau
parce qu'il | que + il | que + il
? Which word can lose its vowel? | कुन शब्दको स्वर हट्न सक्छ? | ne | tu | qui`),
      r('write', 'el-h', `h does not stop the crash | h ले ठोक्किन रोक्दैन
h is silent, so hôtel, heure and homme start with a vowel sound: l'hôtel. | h मौन छ, त्यसैले hôtel, heure, homme स्वरबाट सुरु हुन्छन्: l'hôtel।
Cover the h. Is the next letter a vowel? Cut, unless the word is on the special list. | h छोप्नुहोस्। पछि स्वर छ? विशेष सूचीमा नभए काट्नुहोस्।
l'hôtel | the hotel | होटल
l'heure | the hour | घण्टा
j'habite | I live | म बस्छु
? je + habite = ? | = | j'habite | je habite | j'abite`),
      r('write', 'el-gender', `l' hides le or la | l' ले le वा la लुकाउँछ
You cannot see the gender in l'école or l'hôtel. | l'école वा l'hôtel मा लिङ्ग देखिँदैन।
Say it with un or une: une école, un hôtel. | un वा une सँग भन्नुहोस्: une école, un hôtel।
une école | so: la is hiding in l'école | l'école मा la लुकेको
un hôtel | so: le is hiding in l'hôtel | l'hôtel मा le लुकेको
? Which word is hiding in « l'eau » (une eau)? | « l'eau » (une eau) मा कुन शब्द? | la | le | les`),
      r('write', 'el-si', `si is cut only before il, ils | si केवल il, ils अघि काटिन्छ
s'il, s'ils, s'il vous plaît. But si elle, si on. | s'il, s'ils, s'il vous plaît। तर si elle, si on।
Is it i + i? Cut. Any other vowel? Keep si. | i + i हो? काट्नुहोस्। अरू स्वर? si राख्नुहोस्।
s'il vous plaît | please | कृपया
si elle | if she | यदि उनी
? if she = ? | यदि उनी = ? | si elle | s'elle | s'il`),
      r('write', 'el-stop', `Words that refuse the cut | काट्न नदिने शब्द
No cut before hockey, haricot, héros, honte, huit, onze, oui and yaourt. | hockey, haricot, héros, honte, huit, onze, oui, yaourt अघि काटिँदैन।
There is no test for these. Learn them with le or la in front. | यसको जाँच छैन। अगाडि le वा la राखेर सिक्नुहोस्।
le hockey | hockey | हक्की
le haricot | the bean | सिमी
le onze | the 11th | ११ गते
? Which one is correct? | कुन सही? | le haricot | l'haricot | la haricot`),
      r('write', 'el-tu', `tu, qui, elle, une keep every letter | tu, qui, elle, une का सबै अक्षर रहन्छन्
tu as, qui est là, elle arrive, une amie. In fast speech people say « t'as ». | tu as, qui est là, elle arrive, une amie। छिटो बोल्दा « t'as » भनिन्छ।
Is it on the list je, me, te, se, le, la, ce, de, ne, que? No? Then no apostrophe. | je, me, te, se, le, la, ce, de, ne, que को सूचीमा छ? छैन भने apostrophe लाग्दैन।
tu as | you have | तिमीसँग छ
qui est là | who is there | को हो त्यहाँ
? Which one do you write in the exam? | परीक्षामा कुन लेख्ने? | tu as | t'as | tu'as`),
      r('write', 'el-swap', `ma amie → mon amie | ma amie → mon amie
Before a vowel, ma, ta, sa change to mon, ton, son. ce (this) changes to cet. | स्वरअघि ma, ta, sa → mon, ton, son। ce (यो) → cet।
Do you want to say my, your, his, her or this? Change the word. No apostrophe. | मेरो, तिम्रो, उसको वा यो भन्नु छ? शब्द बदल्नुहोस्। apostrophe होइन।
mon amie | my friend (woman) | मेरी साथी
son adresse | his or her address | उसको ठेगाना
cet hôtel | this hotel | यो होटल
? this man = ? | यो मानिस = ? | cet homme | c'homme | ce homme`),
      r('say', 'el-one', `Say it as one word | एउटै शब्दजस्तै भन्नुहोस्
l'ami is लामी, not ल … आमी. There is no pause at the apostrophe. | l'ami = लामी, ल … आमी होइन। apostrophe मा रोकिँदैन।
Read it as if the apostrophe were not there. | apostrophe नै छैन जस्तै पढ्नुहोस्।
l'eau | the water | पानी
j'habite | I live | म बस्छु
d'accord | OK | हुन्छ
? How do you say « l'ami »? | « l'ami » कसरी भन्ने? | लामी | ल आमी | ले आमी`),
    ],
  },
  {
    id: 'liaison', icon: '🔗', en: 'Linking words', np: 'शब्द जोड्ने', lesson: 'liaison',
    rules: [
      r('say', 'lk-wake', `A vowel wakes the silent letter | स्वरले मौन अक्षर ब्युँझाउँछ
The last letter sleeps before a consonant and wakes before a vowel or a silent h. | अन्तिम अक्षर व्यञ्जनअघि सुत्छ, स्वर वा मौन h अघि ब्युँझिन्छ।
Look at the first sound of the next word. Vowel? The link is possible. | अर्को शब्दको पहिलो आवाज हेर्नुहोस्। स्वर? जोड सम्भव छ।
les livres | the books: no link | किताबहरू: जोड छैन
les amis | the friends: ले जामी | साथीहरू: ले जामी
? Where do you link? | कहाँ जोडिन्छ? | les enfants | les tables | les livres`),
      r('say', 'lk-z', `s, x, z → Z | s, x, z → Z
When they link, s, x and z all say z (ज). | जोडिँदा s, x, z सबैले z (ज) भन्छन्।
Plural words, nous, vous, ils, deux, trois, chez? Say z. | बहुवचन, nous, vous, ils, deux, trois, chez? z भन्नुहोस्।
vous avez | you have | तपाईंसँग छ
deux ans | two years | दुई वर्ष
chez elle | at her place | उनको घरमा
? In « six ans », the x says… | « six ans » मा x… | z | ks | s`),
      r('say', 'lk-t', `t, d → T | t, d → T
d says t when it links: grand‿hôtel. | जोडिँदा d ले t भन्छ: grand‿hôtel।
Do you see grand or quand before a vowel? Say t. | स्वरअघि grand वा quand देखियो? t भन्नुहोस्।
un grand homme | a great man | महान् मानिस
quand il pleut | when it rains | पानी पर्दा
vingt ans | twenty years | बीस वर्ष
? In « un grand hôtel », the d says… | « un grand hôtel » मा d… | t | d | z`),
      r('say', 'lk-n', `n → N | n → N
The nose sound stays and a real n starts the next word: un‿ami = अँ नामी. | नाके आवाज रहन्छ, साँचो n ले अर्को शब्द सुरु गर्छ: un‿ami = अँ नामी।
un, mon, ton, son, on, en before a vowel? Add n. | स्वरअघि un, mon, ton, son, on, en? n थप्नुहोस्।
mon école | my school | मेरो विद्यालय
en hiver | in winter | जाडोमा
un bon ami | a good friend: bon loses its nose sound | राम्रो साथी: bon को नाके आवाज हट्छ
? How do you say « un ami »? | « un ami » कसरी? | अँ नामी | अँ आमी | अँ जामी`),
      r('say', 'lk-rare', `V, K, R | V, K, R
f says v in neuf ans and neuf heures. The k of avec and cinq slides over. The r of premier and dernier wakes up. | neuf ans, neuf heures मा f = v। avec, cinq को k सर्छ। premier, dernier को r ब्युँझिन्छ।
Remember all six sounds: ZeN TV KoRea. | छ आवाज सम्झनुहोस्: ZeN TV KoRea।
neuf heures | nine o'clock | नौ बजे
avec elle | with her | उनीसँग
le premier étage | the first floor | पहिलो तला
? In « neuf ans », the f says… | « neuf ans » मा f… | v | f | z`),
      r('say', 'lk-go', `Always link the same team | एउटै समूह सधैँ जोड्ने
Small word + big word: article + noun, person + verb, number + noun, adjective + noun, très, chez, dans, en. | सानो + ठूलो शब्द: article + नाम, व्यक्ति + क्रिया, अंक + नाम, विशेषण + नाम, très, chez, dans, en।
Can you stop between them when you speak? No? Then link. | बोल्दा बीचमा रोकिन मिल्छ? मिल्दैन भने जोड्नुहोस्।
nous avons | we have | हामीसँग छ
un petit enfant | a small child | सानो बच्चा
très important | very important | धेरै महत्त्वपूर्ण
? Which link is required? | कुन जोड अनिवार्य? | vous avez | pas encore | je suis ici`),
      r('say', 'lk-maybe', `Your choice | तपाईंको इच्छा
After est, suis, sont, pas and trop you can link or not. | est, suis, sont, pas, trop पछि जोडे पनि, नजोडे पनि हुन्छ।
Daily talk: you can skip it. Careful speech: link. | दैनिक कुराकानी: छोड्न मिल्छ। औपचारिक: जोड्नुहोस्।
je suis étudiant | I am a student | म विद्यार्थी हुँ
pas encore | not yet | अझै छैन
? « il est à Toronto »: the link is… | « il est à Toronto »: जोड… | your choice | required | forbidden`),
      r('say', 'lk-stop', `Never link | कहिल्यै नजोड्ने
Not after et, not after a singular noun or a name, and not before a special h, onze or oui. | et पछि, एकवचन नाम वा व्यक्तिको नामपछि, र विशेष h, onze, oui अघि होइन।
Does the word refuse l'? Then it refuses the link too: le héros, les ✕ héros. | शब्दले l' मान्दैन? जोड पनि मान्दैन: le héros, les ✕ héros।
un café et un thé | a coffee and a tea | कफी र चिया
les héros | the heroes: ले एरो | नायकहरू: ले एरो
un restaurant italien | an Italian restaurant | इटालियन रेस्टुराँ
? Where is a link forbidden? | कहाँ जोड्न मिल्दैन? | les haricots | les hommes | les amis`),
      r('write', 'lk-write', `You hear it, you do not write it | सुनिन्छ, तर लेखिँदैन
The linking sound is never written: you hear « lé zami », you write les amis. | जोड्ने आवाज लेखिँदैन: « ले जामी » सुनिन्छ, les amis लेखिन्छ।
A new word seems to start with z or n? Take the sound away. Is it a word you know? | नयाँ शब्द z वा n बाट सुरु भएजस्तो छ? त्यो आवाज हटाउनुहोस्। चिनेको शब्द हो?
les amis | not: les zamis | les zamis होइन
un hôtel | not: un notel | un notel होइन
? You hear « dé zoranj ». You write… | « दे जोराँज » सुनियो। लेख्ने… | des oranges | des zoranges | dé oranges`),
    ],
  },
]
