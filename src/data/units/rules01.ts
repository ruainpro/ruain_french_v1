// Every spelling and speaking rule of Unit 0.1, for revision. Each rule: what it says, how to tell, examples, one check question.
import type { QuizQuestion } from '../../types'
import { rows, type Row, type Text } from '../levels/types'

export interface Rule { id: string; kind: 'say' | 'write'; name: Text; rule: Text; tell: Text; ex: Row[]; check: QuizQuestion }
export interface RuleGroup { id: string; icon: string; en: string; np: string; lesson: string; rules: Rule[] }

const two = (s: string): Text => { const [en, np] = s.split(' | '); return { en, np } }
/** Lines: name / rule / how to tell / examples … / ? question | Nepali or = | answer | wrong | wrong */
export const r = (kind: Rule['kind'], id: string, block: string): Rule => {
  const [name, rule, tell, ...rest] = block.trim().split('\n').map((l) => l.trim())
  const q = rest.pop()!.slice(2).split(' | ')
  const t = two(rule)
  return {
    id, kind, name: two(name), rule: t, tell: two(tell), ex: rows(rest.join('\n')),
    check: { question: q[0], questionNp: q[1] === '=' ? undefined : q[1], answer: q[2], options: q.slice(2), why: t.en, whyNp: t.np },
  }
}

export const RULES: RuleGroup[] = [
  {
    id: 'letters', icon: '🔤', en: 'Letters and their sounds', np: 'अक्षर र आवाज', lesson: 'alphabet',
    rules: [
      r('say', 'families', `Letter names come in families | अक्षरका नाम समूहमा हुन्छन्
é family: B C D G P T V W. è family: F L M N R S Z. a: A H K. i: I J X Y. u: Q U. E and O are alone. | é समूह: B C D G P T V W। è समूह: F L M N R S Z। a: A H K। i: I J X Y। u: Q U। E र O एक्लै।
Say the name and listen to its vowel: bé, effe, ka, ji, ku. | नाम भनेर त्यसको स्वर सुन्नुहोस्: bé, effe, ka, ji, ku।
bé, cé, dé | B, C, D | बे, से, दे
effe, elle, emme | F, L, M | एफ, एल, एम
? Which letter is in the same family as B and T? | B र T कै समूहमा कुन अक्षर छ? | P | F | K`),
      r('say', 'gj', `G and J are swapped | G र J साटिएका छन्
G is « gé » (जे). J is « ji » (जी). It is the opposite of English. | G = « gé » (जे)। J = « ji » (जी)। अंग्रेजीको उल्टो।
Think of « J’ai GG »: G is जे. | « J’ai GG » सम्झनुहोस्: G = जे।
la gare | the station: G | रेल स्टेसन: G
le jour | the day: J | दिन: J
? What is the French name of J? | J को फ्रेन्च नाम के हो? | ji | gé | jay`),
      r('say', 'ei', `E is उ, I is ई | E = उ, I = ई
The name of E is « e » (उ, round lips). The name of I is « i » (ई). | E को नाम « e » (उ, गोलो ओठ)। I को नाम « i » (ई)।
Think of « le lit »: first उ, then ई. | « le lit » सम्झनुहोस्: पहिले उ, अनि ई।
le lit | the bed | ओछ्यान
le menu | the menu | मेनु
? You hear ई. Which letter is it? | ई सुन्नुभयो। कुन अक्षर? | I | E | A`),
      r('say', 'h', `H is always silent | H सधैँ मौन
Never say h. Start with the vowel after it. | h कहिल्यै नभन्नुहोस्। पछिको स्वरबाट सुरु गर्नुहोस्।
See an h at the start? Cover it with your finger and read. | सुरुमा h छ? औंलाले छोपेर पढ्नुहोस्।
l'hôpital | the hospital | अस्पताल
l'heure | the hour | घण्टा
l'homme | the man | पुरुष
? How does « l'homme » start? | « l'homme » कसरी सुरु हुन्छ? | with l + o | with h | with sh`),
      r('say', 'final', `The last consonant is usually silent | अन्तिम व्यञ्जन प्रायः मौन
Do not say final d, p, s, t, x, z. Often say final c, r, f, l. | अन्तिम d, p, s, t, x, z नभन्नुहोस्। अन्तिम c, r, f, l प्रायः भन्नुहोस्।
Is the last letter in the word "CaReFuL"? Then say it. But verbs in -er say é: parler. Some short words break the rule: bus, dix. | अन्तिम अक्षर "CaReFuL" मा छ? भए भन्नुहोस्। तर -er क्रियामा é: parler। केही छोटा शब्द फरक छन्: bus, dix।
petit | small: t is silent | सानो: t मौन
le prix | the price: x is silent | मूल्य: x मौन
avec | with: c is spoken | सँग: c बोलिन्छ
neuf | nine, new: f is spoken | नौ, नयाँ: f बोलिन्छ
? In which word do you say the last letter? | कुन शब्दमा अन्तिम अक्षर बोलिन्छ? | avec | grand | petit`),
      r('say', 'mute-e', `A final e without accent is silent | accent बिनाको अन्तिम e मौन
Do not say it, but say the consonant before it. | यसलाई नभन्नुहोस्, तर अघिल्लो व्यञ्जन भन्नुहोस्।
Compare petit (no t) and petite (t is heard). | तुलना: petit (t छैन), petite (t सुनिन्छ)।
la rue | the street | सडक
la table | the table | टेबल
petite | small (feminine): t is heard | सानी: t सुनिन्छ
? Where do you hear the t? | t कहाँ सुनिन्छ? | petite | petit | grand`),
      r('say', 'c', `C has two sounds | C का दुई आवाज
c = क before a, o, u and consonants. c = स before e, i, y. | a, o, u र व्यञ्जनअघि c = क। e, i, y अघि c = स।
Look at the next letter only. | पछिको अक्षर मात्र हेर्नुहोस्।
le café | coffee: क | कफी: क
la cuisine | the kitchen: क | भान्सा: क
cent | hundred: स | सय: स
merci | thank you: स | धन्यवाद: स
? In which word does c say स? | कुन शब्दमा c = स? | cent | café | cuisine`),
      r('say', 'g', `G has two sounds | G का दुई आवाज
g = ग before a, o, u and consonants. g = soft ज before e, i, y. | a, o, u र व्यञ्जनअघि g = ग। e, i, y अघि g = नरम ज।
Same test as c: look at the next letter. | c जस्तै जाँच: पछिको अक्षर हेर्नुहोस्।
la gare | the station: ग | स्टेसन: ग
grand | big: ग | ठूलो: ग
rouge | red: soft ज | रातो: नरम ज
manger | to eat: soft ज | खानु: नरम ज
? In which word is g soft (ज)? | कुन शब्दमा g नरम (ज)? | manger | gare | grand`),
      r('say', 's', `S between two vowels is z | दुई स्वरबीचको S = z
One s between vowels buzzes: z. Double ss stays स. | स्वरबीच एउटा s = z। दोहोरो ss = स।
Vowel + s + vowel? Say z. | स्वर + s + स्वर? z भन्नुहोस्।
la maison | the house: z | घर: z
le poison | poison: z | विष: z
le poisson | the fish: स | माछा: स
? Which word has the z sound? | z आवाज कुनमा छ? | poison | poisson | santé`),
      r('say', 'pairs', `Two letters, one sound | दुई अक्षर, एउटै आवाज
ch = श, ph = फ, th = त, qu = क, gn = न्य. | ch = श, ph = फ, th = त, qu = क, gn = न्य।
Read the pair together, never letter by letter. | जोडी सँगै पढ्नुहोस्, छुट्टाछुट्टै होइन।
la chaise | the chair | कुर्सी
la photo | the photo | फोटो
le thé | tea | चिया
quatre | four | चार
la ligne | the line | लाइन
? How do you say « th » in « thé »? | « thé » मा « th » कसरी? | त | थ | द`),
      r('say', 'vowels', `Vowel groups make one new sound | स्वरको समूह = एउटा नयाँ आवाज
ai = ए, au and eau = ओ, oi = वा, ou = ऊ. | ai = ए, au र eau = ओ, oi = वा, ou = ऊ।
Two vowels together and no dots? Say one sound. | दुई स्वर सँगै र थोप्ला छैन? एउटै आवाज भन्नुहोस्।
le lait | milk | दूध
le bureau | the office | कार्यालय
moi | me | म
vous | you | तपाईं
? How do you say « eau » in « bureau »? | « bureau » मा « eau » कसरी? | ओ | आउ | ऊ`),
      r('say', 'u-ou', `u is not ou | u र ou फरक हुन्
u: say ई with round lips. ou: say ऊ. | u: गोलो ओठले ई। ou: ऊ।
Can you hold ई and only move your lips? Then your u is right. | ई भन्दै ओठ मात्र चलाउनुहोस्। त्यही u हो।
tu | you (friend) | तिमी
tout | all | सबै
la rue | the street | सडक
la roue | the wheel | पाङ्ग्रा
? Which word has the ऊ sound? | ऊ आवाज कुनमा छ? | tout | tu | rue`),
    ],
  },
  {
    id: 'aigu', icon: '↗️', en: 'é', np: 'é', lesson: 'aigu',
    rules: [
      r('write', 'aigu-e', `The accent aigu goes only on e | accent aigu केवल e मा
You will never see it on a, i, o or u in French. | फ्रेन्चमा a, i, o, u मा यो कहिल्यै हुँदैन।
Do you see á or ó? It is not a French word. | á वा ó देख्नुभयो? त्यो फ्रेन्च शब्द होइन।
le café | coffee | कफी
la clé | the key | साँचो
? Which one can be French? | कुन फ्रेन्च हुन सक्छ? | é | á | ó`),
      r('say', 'aigu-say', `é is always spoken: ए | é सधैँ बोलिन्छ: ए
Short, closed, with a smile, also at the end of a word. | छोटो, बन्द, मुस्कुराएर, शब्दको अन्त्यमा पनि।
See é? Never skip it. -ée sounds the same as é. | é देख्नुभयो? कहिल्यै नछोड्नुहोस्। -ée र é उस्तै सुनिन्छन्।
la santé | health | स्वास्थ्य
l'année | the year | वर्ष
été | summer | गर्मी
? How many times do you say ए in « été »? | « été » मा ए कतिपटक? | 2 | 1 | 0`),
      r('write', 'past', `-é or -er? | -é कि -er?
After j’ai, tu as, il a… write -é. After another verb (je vais, je veux) or pour, write -er. | j’ai, tu as, il a… पछि -é। अर्को क्रिया (je vais, je veux) वा pour पछि -er।
Try « vendu / vendre ». « J’ai vendu » fits: write é. « Je vais vendre » fits: write er. | « vendu / vendre » राख्नुहोस्। « J’ai vendu » मिले é। « Je vais vendre » मिले er।
J'ai mangé. | I ate. | मैले खाएँ।
Je vais manger. | I am going to eat. | म खान लागेको छु।
C'est pour travailler. | It is for working. | यो काम गर्नका लागि हो।
? J'ai … hier. | = | travaillé | travailler | travaille`),
      r('write', 'old-s', `é at the start often replaced "es" | सुरुको é ले प्रायः "es" को ठाउँ लियो
école, étudiant, état once had an s. | école, étudiant, état मा पहिले s थियो।
Put s in place of é and look for an English word. | é को ठाउँमा s राखेर अंग्रेजी शब्द खोज्नुहोस्।
l'école | school | विद्यालय
l'étudiant | the student | विद्यार्थी
l'épice | the spice | मसला
? étrange = … | = | strange | orange | stranger`),
      r('write', 'te', `Nouns in -té: quality words | -té नाम: गुणका शब्द
English -ty is often French -té, usually feminine, with no extra e. | अंग्रेजी -ty प्रायः फ्रेन्च -té, प्रायः स्त्रीलिङ्गी, थप e छैन।
Does English say -ty? Write -té: quality, qualité. | अंग्रेजीमा -ty छ? -té लेख्नुहोस्: quality, qualité।
la liberté | freedom | स्वतन्त्रता
la société | society | समाज
l'université | the university | विश्वविद्यालय
? "security" in French is… | "security" फ्रेन्चमा… | la sécurité | la sécuritée | la securite`),
    ],
  },
  {
    id: 'grave', icon: '↘️', en: 'è, à, ù', np: 'è, à, ù', lesson: 'grave',
    rules: [
      r('write', 'grave-e', `è before a consonant + silent e | व्यञ्जन + मौन e अघि è
When the next syllable has a silent e, this e opens: è. | पछिल्लो अक्षरखण्डमा मौन e भए यो e खुल्छ: è।
Look at the end of the word: one consonant + e? Write è (or ê in words such as fête, même). | शब्दको अन्त्य हेर्नुहोस्: एउटा व्यञ्जन + e? è लेख्नुहोस् (fête, même जस्तामा ê)।
le père | the father | बुबा
le problème | the problem | समस्या
la bibliothèque | the library | पुस्तकालय
? Choose the correct word. | सही शब्द छान्नुहोस्। | la mère | la mére | la mere`),
      r('write', 'verb-switch', `Verbs that change: é or e → è | बदलिने क्रिया: é वा e → è
With je, tu, il, ils the ending is silent, so write è. With nous and vous go back to é or e. | je, tu, il, ils मा अन्त्य मौन, त्यसैले è। nous र vous मा é वा e फर्कन्छ।
Do you hear the ending? Yes (-ons, -ez): no è. No: è. | अन्त्य सुनिन्छ? सुनिए (-ons, -ez) è छैन। नसुनिए è।
je préfère | I prefer | म मन पराउँछु
nous préférons | we prefer | हामी मन पराउँछौँ
j'achète | I buy | म किन्छु
vous achetez | you buy | तपाईं किन्नुहुन्छ
? Nous … du pain. | = | achetons | achètons | achétons`),
      r('write', 'double', `No accent before a double consonant or x | दोहोरो व्यञ्जन वा x अघि accent छैन
In elle, cette, examen the e is written with no accent. The same is true when a spoken consonant closes the syllable: merci, avec. | elle, cette, examen मा e माथि accent हुँदैन। बोलिने व्यञ्जनले अक्षरखण्ड बन्द गर्दा पनि: merci, avec।
See ll, tt, ss, nn, rr or x after e? No accent on that e. | e पछि ll, tt, ss, nn, rr वा x छ? त्यो e मा accent छैन।
elle | she | उनी
cette | this (feminine) | यो
l'examen | the exam | परीक्षा
merci | thank you | धन्यवाद
? Choose the correct word. | सही शब्द छान्नुहोस्। | elle | èlle | élle`),
      r('write', 'es', `-ès at the end keeps its accent | अन्त्यको -ès मा accent रहन्छ
très, après, près, succès: the s is silent, è is open. A plain -es is silent: les tables. | très, après, près, succès: s मौन, è खुला। साधारण -es मौन: les tables।
Do you hear ए at the end? Write -ès. Do you hear nothing? Write -es. | अन्त्यमा ए सुनिन्छ? -ès। केही सुनिँदैन? -es।
très | very | धेरै
après | after | पछि
les tables | the tables: -es is silent | टेबलहरू: -es मौन
? Choose the correct word. | सही शब्द छान्नुहोस्। | très | tres | trés`),
      r('write', 'a', `a or à? | a कि à?
a = has. à = in, at, to. They sound the same. | a = छ (सँग)। à = मा, लाई। आवाज उस्तै।
Put « avait » (had). It fits: write a. It does not fit: write à. | « avait » राख्नुहोस्। मिले a। नमिले à।
Elle a un rendez-vous. | She has an appointment. | उनको भेट्ने समय छ।
Je suis à la banque. | I am at the bank. | म बैंकमा छु।
? Il … une voiture. | = | a | à | â`),
      r('write', 'ou', `ou or où? | ou कि où?
ou = or. où = where. où is the only French word with ù. | ou = वा। où = कहाँ। ù भएको एक मात्र शब्द où हो।
Put « ou bien » (or else). It fits: write ou. It does not fit: write où. | « ou bien » राख्नुहोस्। मिले ou। नमिले où।
Thé ou café ? | Tea or coffee? | चिया कि कफी?
Où habitez-vous ? | Where do you live? | तपाईं कहाँ बस्नुहुन्छ?
? … est la clinique ? | = | Où | Ou | Oû`),
      r('write', 'la', `la or là? | la कि là?
la = the (or her, it). là = there, here. | la = the (वा उनलाई, त्यसलाई)। là = त्यहाँ, यहाँ।
Put « ici » (here). It fits: write là. | « ici » (यहाँ) राख्नुहोस्। मिले là।
la maison | the house | घर
Il est là. | He is here / there. | उनी यहीँ छन्।
? Le docteur n'est pas … . | = | là | la | lâ`),
    ],
  },
  {
    id: 'hat', icon: '🎩', en: 'â ê î ô û', np: 'â ê î ô û', lesson: 'circonflexe',
    rules: [
      r('say', 'hat-say', `How to say the hat | टोपीको आवाज
ê = open ए, like è. ô = round ओ. î and û = same as i and u. â = आ. | ê = खुला ए, è जस्तै। ô = गोलो ओ। î र û = i र u कै। â = आ।
Only ê and ô really help your ear. The others are for the eye. | कानलाई ê र ô ले मात्र सघाउँछ। अरू आँखाका लागि।
la fête | the party | उत्सव
bientôt | soon | चाँडै
l'île | the island | टापु
? ê sounds like… | ê को आवाज… | è | é | silent e`),
      r('write', 'hat-s', `The hat often hides an old s | टोपीले प्रायः पुरानो s लुकाउँछ
Add s after the vowel and an English word often appears. | स्वरपछि s थप्दा प्रायः अंग्रेजी शब्द देखिन्छ।
Does English have an s there? Write the hat: hospital, hôpital. | अंग्रेजीमा त्यहाँ s छ? टोपी लगाउनुहोस्: hospital, hôpital।
la forêt | the forest | जंगल
l'hôpital | the hospital | अस्पताल
la côte | the coast | समुद्र किनार
? "honest" in French is… | "honest" फ्रेन्चमा… | honnête | honnète | honnéte`),
      r('write', 'hat-pairs', `The hat separates two words | टोपीले दुई शब्द छुट्याउँछ
sur = on, sûr = sure. du = of the, dû = had to. mur = wall, mûr = ripe. | sur = माथि, sûr = पक्का। du = को, dû = पर्‍यो। mur = भित्ता, mûr = पाकेको।
For sûr try « certain ». « Je suis certain » fits: write sûr. | sûr का लागि « certain » राख्नुहोस्। « Je suis certain » मिले sûr।
Je suis sûr. | I am sure. | म पक्का छु।
C'est sur la table. | It is on the table. | त्यो टेबलमाथि छ।
J'ai dû partir. | I had to leave. | म जानुपर्‍यो।
? Tu es … ? (= certain) | = | sûr | sur | sùr`),
      r('write', 'hat-1990', `Sometimes the hat is optional | कहिलेकाहीँ टोपी ऐच्छिक
Since 1990 many words with î and û may lose it: île or ile, coût or cout. Both are correct. Keep it on a, e, o and on sûr, dû, mûr. | १९९० देखि î र û भएका धेरै शब्दमा नलगाए पनि हुन्छ: île वा ile, coût वा cout। दुवै सही। a, e, o र sûr, dû, mûr मा राख्नुहोस्।
Not sure in the exam? Write the hat: the traditional spelling is always accepted. | परीक्षामा अन्योल? टोपी लगाउनुहोस्: पुरानो हिज्जे सधैँ मान्य छ।
l'île | the island (also ile) | टापु (ile पनि)
le goût | the taste (also gout) | स्वाद (gout पनि)
? Where must the hat stay? | टोपी कहाँ राख्नै पर्छ? | forêt | coût | île`),
    ],
  },
  {
    id: 'dots-hook', icon: '🪝', en: 'ë ï ç', np: 'ë ï ç', lesson: 'trema-cedille',
    rules: [
      r('say', 'dots', `Two dots: say the vowels apart | दुई थोप्ला: स्वर छुट्टाछुट्टै
The dots sit on the second vowel and stop the group: No-ël, ma-ïs. | थोप्ला दोस्रो स्वरमा बस्छ र समूह रोक्छ: No-ël, ma-ïs।
Cover the dots. Would you read one sound? The dots tell you to read two. | थोप्ला छोप्नुहोस्। एउटै आवाज हुन्थ्यो? थोप्लाले दुई भन्न लगाउँछ।
Noël | Christmas | क्रिसमस
le maïs | corn | मकै
mais | but: one sound | तर: एउटै आवाज
? How many syllables has « maïs »? | « maïs » मा कति अक्षरखण्ड? | 2 | 1 | 3`),
      r('write', 'hook', `ç before a, o, u to say स | स भन्न a, o, u अघि ç
Without the hook c would say क. | अंकुसे नभए c = क हुन्थ्यो।
Do you hear स, and is the next letter a, o or u? Write ç. | स सुनिन्छ र पछि a, o, u छ? ç लेख्नुहोस्।
français | French | फ्रेन्च
le garçon | the boy | केटा
le reçu | the receipt | रसिद
? Choose the correct word. | सही शब्द छान्नुहोस्। | la leçon | la lecon | la lesson`),
      r('write', 'no-hook', `Never ç before e, i, y | e, i, y अघि ç कहिल्यै होइन
There c already says स. | त्यहाँ c आफैँ स हो।
Next letter e, i or y? Plain c. | पछि e, i वा y? साधारण c।
merci | thank you | धन्यवाद
ici | here | यहाँ
? Choose the correct word. | सही शब्द छान्नुहोस्। | merci | merçi | mersi`),
      r('write', 'nous', `nous: keep the soft sound | nous: नरम आवाज जोगाउनुहोस्
-cer verbs take ç before -ons. -ger verbs keep an e before -ons. | -cer क्रियामा -ons अघि ç। -ger क्रियामा -ons अघि e।
Say je and nous. The c or g must sound the same in both. | je र nous भन्नुहोस्। दुवैमा c वा g को आवाज एउटै हुनुपर्छ।
nous commençons | we start | हामी सुरु गर्छौँ
nous mangeons | we eat | हामी खान्छौँ
? Nous … à midi. (manger) | = | mangeons | mangons | mançons`),
    ],
  },
  {
    id: 'spell', icon: '🗣️', en: 'Spelling aloud', np: 'हिज्जे गरेर भन्ने', lesson: 'epeler',
    rules: [
      r('say', 'order', `Letter first, then the accent | पहिले अक्षर, अनि accent
é = « e accent aigu », è = « e accent grave », ê = « e accent circonflexe », ë = « e tréma », ç = « c cédille ». | é = « e accent aigu », è = « e accent grave », ê = « e accent circonflexe », ë = « e tréma », ç = « c cédille »।
Picture your hand: it writes the letter first, the accent after. | हात सम्झनुहोस्: पहिले अक्षर लेख्छ, पछि accent।
e accent aigu | é | é
c cédille | ç | ç
? How do you spell ê aloud? | ê कसरी हिज्जे गर्ने? | e accent circonflexe | accent circonflexe e | e accent grave`),
      r('say', 'double-letter', `Same letter twice: deux | एउटै अक्षर दुईपटक: deux
LL is « deux L », SS is « deux S ». | LL = « deux L », SS = « deux S »।
Two of the same letter side by side? Say « deux » once. | एउटै अक्षर जोडिएको छ? एकपटक « deux » भन्नुहोस्।
deux elle | LL, as in Ella | LL, Ella मा
deux enne | NN, as in Anne | NN, Anne मा
? « deux T » is… | « deux T » = … | TT | T2 | DT`),
      r('say', 'signs', `Signs in emails and names | इमेल र नामका चिन्ह
@ = arobase, . = point, - = trait d’union (or tiret), ’ = apostrophe, _ = tiret bas. | @ = arobase, . = point, - = trait d’union (वा tiret), ’ = apostrophe, _ = tiret bas।
Say your own email aloud once now. It uses at least two of them. | अहिले आफ्नो इमेल एकपटक भन्नुहोस्। कम्तीमा दुई चिन्ह आउँछ।
arobase | @ | @
point | . | .
trait d'union | - | -
? What is « point » in an email? | इमेलमा « point » के हो? | . | @ | -`),
      r('say', 'comme', `Not clear? Add a word | स्पष्ट भएन? शब्द थप्नुहोस्
Say letter + « comme » + a word. Start with « Ça s’écrit… ». | अक्षर + « comme » + शब्द भन्नुहोस्। « Ça s’écrit… » बाट सुरु।
Use it for letters that sound close: B / V / P / D, M / N, F / S. | मिल्दो आवाजका लागि: B / V / P / D, M / N, F / S।
Ça s'écrit avec un B. | It is written with a B. | यो B ले लेखिन्छ।
B comme banque. | B as in "banque". | banque को B।
V comme ville. | V as in "ville". | ville को V।
? Complete: « B … banque ». | पूरा गर्नुहोस्: « B … banque »। | comme | avec | et`),
      r('say', 'wy', `W and Y have long names | W र Y को नाम लामो छ
W = « double vé ». Y = « i grec ». | W = « double vé »। Y = « i grec »।
W looks like two V. Y came from Greek. | W दुई V जस्तो देखिन्छ। Y ग्रीकबाट आयो।
le wagon | the train car | रेलको डिब्बा
le stylo | the pen | कलम
? « i grec » is… | « i grec » = … | Y | I | W`),
      r('write', 'capitals', `Capital letters keep their accents | ठूला अक्षरमा पनि accent रहन्छ
Write É, È, À, Ç when the word needs it. Some people leave them out, but the full form is clearer. | शब्दलाई चाहिए É, È, À, Ç लेख्नुहोस्। कतिले छोड्छन्, तर पूरा रूप स्पष्ट हुन्छ।
Write the word in small letters first. Any accent there stays. | पहिले सानो अक्षरमा लेख्नुहोस्। त्यहाँको accent रहन्छ।
École | School | विद्यालय
À bientôt ! | See you soon! | चाँडै भेटौँला!
Ça va ? | How is it going? | सन्चै हो?
? Best way to start a sentence with « à »: | « à » बाट वाक्य सुरु गर्दा: | À | A | Á`),
    ],
  },
]
export const ALL_RULES = RULES.flatMap((g) => g.rules)

/* ---------- Accent finder: answer simple questions, get the letter ---------- */
export type Node =
  | { q: Text; opts: { t: Text; to: string }[] }
  | { out: string; t: Text; ex: Row }
const x = (en: string, np: string): Text => ({ en, np })
const yes = x('Yes', 'हो')
const no = x('No', 'होइन')
export const FINDER: Record<string, Node> = {
  start: { q: x('Which letter are you writing?', 'कुन अक्षर लेख्दै हुनुहुन्छ?'), opts: [{ t: x('e', 'e'), to: 'e1' }, { t: x('a', 'a'), to: 'a1' }, { t: x('u', 'u'), to: 'u1' }, { t: x('c', 'c'), to: 'c1' }, { t: x('i or o', 'i वा o'), to: 'i1' }] },
  e1: { q: x('Does a double consonant or x follow it (elle, cette, examen)?', 'पछि दोहोरो व्यञ्जन वा x छ (elle, cette, examen)?'), opts: [{ t: yes, to: 'e-none' }, { t: no, to: 'e2' }] },
  e2: { q: x('How does it sound?', 'आवाज कस्तो छ?'), opts: [{ t: x('Silent, or a weak उ', 'मौन, वा कमजोर उ'), to: 'e-weak' }, { t: x('Closed ए, with a smile', 'बन्द ए, मुस्कुराएर'), to: 'e-aigu' }, { t: x('Open ए, jaw down', 'खुला ए, बङ्गारा तल'), to: 'e3' }, { t: x('Apart from the vowel before', 'अघिल्लो स्वरबाट छुट्टै'), to: 'e-trema' }] },
  e3: { q: x('Does English have an s there (forest, feast), or is it être, même, tête, fenêtre, prêt?', 'अंग्रेजीमा त्यहाँ s छ (forest, feast), वा être, même, tête, fenêtre, prêt हो?'), opts: [{ t: yes, to: 'e-circ' }, { t: no, to: 'e4' }] },
  e4: { q: x('Does a spoken consonant close the syllable (mer-ci, avec)?', 'बोलिने व्यञ्जनले अक्षरखण्ड बन्द गर्छ (mer-ci, avec)?'), opts: [{ t: yes, to: 'e-closed' }, { t: no, to: 'e-grave' }] },
  'e-none': { out: 'e', t: x('No accent: the double consonant already opens the e.', 'accent छैन: दोहोरो व्यञ्जनले e पहिल्यै खोल्छ।'), ex: ['elle', 'she', 'उनी'] },
  'e-weak': { out: 'e', t: x('No accent on a silent or weak e.', 'मौन वा कमजोर e मा accent हुँदैन।'), ex: ['petite', 'small', 'सानी'] },
  'e-closed': { out: 'e', t: x('No accent: the consonant already opens the e.', 'accent छैन: व्यञ्जनले e पहिल्यै खोल्छ।'), ex: ['merci', 'thank you', 'धन्यवाद'] },
  'e-aigu': { out: 'é', t: x('Accent aigu: the line goes up.', 'accent aigu: रेखा माथि जान्छ।'), ex: ['la santé', 'health', 'स्वास्थ्य'] },
  'e-grave': { out: 'è', t: x('Accent grave: the line goes down.', 'accent grave: रेखा तल झर्छ।'), ex: ['le problème', 'the problem', 'समस्या'] },
  'e-circ': { out: 'ê', t: x('The hat: it often hides an s.', 'टोपी: प्रायः s लुकाउँछ।'), ex: ['la forêt', 'the forest', 'जंगल'] },
  'e-trema': { out: 'ë', t: x('Two dots: read it alone.', 'दुई थोप्ला: छुट्टै पढ्नुहोस्।'), ex: ['Noël', 'Christmas', 'क्रिसमस'] },
  a1: { q: x('Is it a word of one letter?', 'एउटै अक्षरको शब्द हो?'), opts: [{ t: yes, to: 'a2' }, { t: no, to: 'a3' }] },
  a2: { q: x('Can you say « avait » (had) instead?', 'यसको सट्टा « avait » भन्न मिल्छ?'), opts: [{ t: yes, to: 'a-has' }, { t: no, to: 'a-to' }] },
  a3: { q: x('Which case fits?', 'कुन अवस्था मिल्छ?'), opts: [{ t: x('là, voilà, déjà', 'là, voilà, déjà'), to: 'a-la' }, { t: x('English has an s there (castle), or it is âge, gâteau, théâtre', 'अंग्रेजीमा त्यहाँ s छ (castle), वा âge, gâteau, théâtre हो'), to: 'a-circ' }, { t: x('Neither', 'कुनै पनि होइन'), to: 'a-none' }] },
  'a-has': { out: 'a', t: x('a = has. No accent.', 'a = छ। accent छैन।'), ex: ['Elle a une question.', 'She has a question.', 'उनको एउटा प्रश्न छ।'] },
  'a-to': { out: 'à', t: x('à = in, at, to.', 'à = मा, लाई।'), ex: ['Je vais à Ottawa.', 'I am going to Ottawa.', 'म ओटावा जाँदै छु।'] },
  'a-la': { out: 'à', t: x('These few words end in à.', 'यी थोरै शब्द à मा सकिन्छन्।'), ex: ['déjà', 'already', 'पहिल्यै'] },
  'a-circ': { out: 'â', t: x('The hat on a.', 'a मा टोपी।'), ex: ['le château', 'the castle', 'दरबार'] },
  'a-none': { out: 'a', t: x('A plain a, as in most words.', 'धेरैजसो शब्दजस्तै साधारण a।'), ex: ['la banque', 'the bank', 'बैंक'] },
  u1: { q: x('Which case fits?', 'कुन अवस्था मिल्छ?'), opts: [{ t: x('It means "where"', 'अर्थ "कहाँ"'), to: 'u-grave' }, { t: x('sure, ripe, had to; or août, goût, coût', 'पक्का, पाकेको, पर्‍यो; वा août, goût, coût'), to: 'u-circ' }, { t: x('Neither', 'कुनै पनि होइन'), to: 'u-none' }] },
  'u-grave': { out: 'ù', t: x('Only in où.', 'केवल où मा।'), ex: ['Où est le métro ?', 'Where is the metro?', 'मेट्रो कहाँ छ?'] },
  'u-circ': { out: 'û', t: x('The hat on u.', 'u मा टोपी।'), ex: ['Je suis sûr.', 'I am sure.', 'म पक्का छु।'] },
  'u-none': { out: 'u', t: x('A plain u.', 'साधारण u।'), ex: ['la rue', 'the street', 'सडक'] },
  c1: { q: x('Do you hear स?', 'स सुनिन्छ?'), opts: [{ t: yes, to: 'c2' }, { t: no, to: 'c-hard' }] },
  c2: { q: x('Which letter comes next?', 'पछि कुन अक्षर छ?'), opts: [{ t: x('a, o or u', 'a, o वा u'), to: 'c-hook' }, { t: x('e, i or y', 'e, i वा y'), to: 'c-soft' }] },
  'c-hard': { out: 'c', t: x('A plain c: it says क.', 'साधारण c: आवाज क।'), ex: ['le café', 'coffee', 'कफी'] },
  'c-hook': { out: 'ç', t: x('Hang the hook to keep स.', 'स जोगाउन अंकुसे झुन्ड्याउनुहोस्।'), ex: ['le garçon', 'the boy', 'केटा'] },
  'c-soft': { out: 'c', t: x('No hook: c already says स here.', 'अंकुसे छैन: यहाँ c आफैँ स हो।'), ex: ['merci', 'thank you', 'धन्यवाद'] },
  i1: { q: x('Which case fits?', 'कुन अवस्था मिल्छ?'), opts: [{ t: x('i, said apart from the vowel before', 'i, अघिल्लो स्वरबाट छुट्टै'), to: 'i-trema' }, { t: x('i: English has an s there (isle), or it is dîner, boîte', 'i: अंग्रेजीमा त्यहाँ s छ (isle), वा dîner, boîte हो'), to: 'i-circ' }, { t: x('o: English has an s there (hospital, coast), or it is bientôt, drôle, contrôle', 'o: अंग्रेजीमा त्यहाँ s छ (hospital, coast), वा bientôt, drôle, contrôle हो'), to: 'o-circ' }, { t: x('Neither', 'कुनै पनि होइन'), to: 'i-none' }] },
  'i-trema': { out: 'ï', t: x('Two dots: read it alone.', 'दुई थोप्ला: छुट्टै पढ्नुहोस्।'), ex: ['le maïs', 'corn', 'मकै'] },
  'i-circ': { out: 'î', t: x('The hat on i.', 'i मा टोपी।'), ex: ["l'île", 'the island', 'टापु'] },
  'o-circ': { out: 'ô', t: x('The hat on o.', 'o मा टोपी।'), ex: ["l'hôpital", 'the hospital', 'अस्पताल'] },
  'i-none': { out: 'i, o', t: x('No accent, as in most words.', 'धेरैजसो शब्दजस्तै accent छैन।'), ex: ['le kilo', 'the kilo', 'किलो'] },
}
