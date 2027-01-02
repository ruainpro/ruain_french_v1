// Rules of Unit 0.4 (nose vowels), for revision. Same format as rules01.ts.
import { r, type RuleGroup } from './rules01'

export const RULES04: RuleGroup[] = [
  {
    id: 'on', icon: '😗', en: 'The sound on, om', np: 'on, om को आवाज', lesson: 'on-om',
    rules: [
      r('say', 'on-say', `on = ओँ | on = ओँ
Round lips, air through the nose. The n is not spoken. | गोलो ओठ, सास नाकबाट। n बोलिँदैन।
Hold your nose and say it. If the sound gets blocked, it is right. | नाक थुनेर भन्नुहोस्। आवाज थुनियो भने ठिक।
bon | good | राम्रो
la maison | the house | घर
onze | eleven | एघार
? How do you say « non »? | « non » कसरी? | नोँ | नोन | नो`),
      r('say', 'on-off', `When the nose stops | नाके आवाज कहिले हुँदैन
If a vowel, or a second n or m, comes after it, say a real n or m. | पछाडि स्वर, वा दोस्रो n वा m आए साँचो न वा म भन्नुहोस्।
Look at the letter after the n: is it a vowel, n or m? Then no nose sound. | n पछिको अक्षर हेर्नुहोस्: स्वर, n वा m? नाके आवाज छैन।
bonne | good (feminine): बोन | राम्री: बोन
la pomme | the apple | स्याउ
le téléphone | the telephone | फोन
? Which word has NO nose sound? | कुनमा नाके आवाज छैन? | personne | garçon | pantalon`),
      r('say', 'tion', `-tion = स्योँ | -tion = स्योँ
The t says s, and -ion is a nose sound. After s, the t stays: question. | t ले s भन्छ, -ion नाके आवाज हो। s पछि t रहन्छ: question।
Does the word end in -tion? Say स्योँ, and use la. | -tion मा सकिन्छ? स्योँ भन्नुहोस्, र la राख्नुहोस्।
la station | the station | स्टेसन
l'attention | attention | ध्यान
la question | the question: केस्त्योँ | प्रश्न: केस्त्योँ
? How does « nation » end? | « nation » को अन्त्य कसरी? | स्योँ | सन | त्योन`),
      r('say', 'on-odd', `Odd words | अनौठा शब्द
nom, prénom and surnom use the nose. monsieur does not: मुस्यु. | nom, prénom, surnom नाकबाट। monsieur होइन: मुस्यु।
There is no test. Learn these four by ear. | जाँच छैन। चार शब्द सुनेर सिक्नुहोस्।
le nom | the name: नोँ | नाम: नोँ
monsieur | sir, Mr: मुस्यु | महोदय: मुस्यु
? How do you say « le nom »? | « le nom » कसरी? | लु नोँ | लु नोम | लु नोन`),
    ],
  },
  {
    id: 'an', icon: '😮', en: 'The sound an, am, en, em', np: 'an, am, en, em को आवाज', lesson: 'an-en',
    rules: [
      r('say', 'an-say', `an, am, en, em = आँ | an, am, en, em = आँ
Open mouth, air through the nose. Four spellings, one sound. | खुला मुख, सास नाकबाट। चार हिज्जे, एउटै आवाज।
Say हाँ without ह. | ह बिनाको हाँ भन्नुहोस्।
grand | big | ठूलो
vendredi | Friday: भाँद्रुदी | शुक्रबार: भाँद्रुदी
le temps | time, weather | समय, मौसम
? How do you say « en »? | « en » कसरी? | आँ | एन | ओँ`),
      r('say', 'an-on', `an or on? | an कि on?
an has an open mouth. on has round lips. The meaning changes. | an मा मुख खुला। on मा ओठ गोलो। अर्थ बदलिन्छ।
Look in a mirror: can you see inside your mouth? Then it is an. | ऐना हेर्नुहोस्: मुखभित्र देखिन्छ? त्यो an हो।
le vent | the wind: भाँ | हावा: भाँ
ils vont | they go: भोँ | जान्छन्: भोँ
long | long: लोँ | लामो: लोँ
? You hear लाँ. Which word is it? | लाँ सुनियो। कुन शब्द? | lent | long | lin`),
      r('say', 'en-lives', `The three lives of en | en का तीन रूप
Usually आँ. After i at the end of a word: एँ. After ils or elles, -ent is silent. | प्रायः आँ। शब्दको अन्त्यमा i पछि: एँ। ils वा elles पछि -ent मौन।
Is it a verb after ils? Silent. Does the word end in -ien? एँ. If not, आँ. | ils पछिको क्रिया? मौन। -ien मा सकिन्छ? एँ। नत्र आँ।
comment | how: कोमाँ | कसरी: कोमाँ
bien | well: ब्येँ | राम्ररी: ब्येँ
ils parlent | they speak: पार्ल | बोल्छन्: पार्ल
? In which word is en = एँ? | कुन शब्दमा en = एँ? | bien | vent | centre`),
      r('write', 'nose-m', `m before b and p | b र p अघि m
Write om, am or em before b and p. Everywhere else write n. The sound is the same. | b र p अघि om, am, em। अरू ठाउँमा n। आवाज उही।
b and p are magnets: they pull an m. bonbon is the exception. | b र p चुम्बक हुन्: m तान्छन्। bonbon अपवाद हो।
combien | how much | कति
la chambre | the bedroom | सुत्ने कोठा
décembre | December | डिसेम्बर
? Choose the right spelling. | सही हिज्जे छान्नुहोस्। | la jambe | la janbe | la jammbe`),
      r('write', 'an-or-en', `an or en? | an कि en?
The ear cannot tell you. Learn the spelling with the word. -ment and -ence always have en. | कानले भन्दैन। हिज्जे शब्दसँगै सिक्नुहोस्। -ment र -ence मा सधैँ en।
Does it end in आँस or माँ? Try -ence or -ment first. (vacances and maman are different.) | अन्त्यमा आँस वा माँ? पहिले -ence वा -ment सोच्नुहोस्। (vacances र maman फरक।)
l'appartement | the apartment | अपार्टमेन्ट
la patience | patience | धैर्य
les vacances | the holidays: an | बिदा: an
? Which spelling is right? | कुन हिज्जे सही? | vraiment | vraimant | vraimont`),
    ],
  },
  {
    id: 'in', icon: '😁', en: 'The sound in, ain, ein', np: 'in, ain, ein को आवाज', lesson: 'in-ain',
    rules: [
      r('say', 'in-say', `in, im, ain, ein, yn, ym = एँ | in, im, ain, ein, yn, ym = एँ
Smile, air through the nose. The n or m is not spoken. | मुस्कान, सास नाकबाट। n वा m बोलिँदैन।
Do you see i, y, ai or ei before the n? Smile. | n अघि i, y, ai वा ei छ? मुस्काउनुहोस्।
le matin | the morning | बिहान
le pain | the bread | पाउरोटी
sympa | friendly | मिलनसार
? How do you say « demain »? | « demain » कसरी? | दुमेँ | दुमाइन | दुमाँ`),
      r('say', 'in-ine', `-in or -ine? | -in कि -ine?
-in is the nose sound (a man). -ine has a real n (a woman). The same with -ain and -aine. | -in नाके आवाज (पुरुष)। -ine मा साँचो न (महिला)। -ain र -aine मा पनि।
Is there an e after the n? Say the n. | n पछि e छ? n बोल्नुहोस्।
le voisin, la voisine | the neighbour (man, woman) | छिमेकी (पुरुष, महिला)
prochain, prochaine | next | अर्को
? Which one is a woman? | कुन महिला हो? | la cousine | le cousin | le médecin`),
      r('write', 'im-bp', `im before b and p | b र p अघि im
The magnets b and p pull an m here too. | चुम्बक b र p ले यहाँ पनि m तान्छन्।
Look at the next letter. b or p? Write m. | अर्को अक्षर हेर्नुहोस्। b वा p? m लेख्नुहोस्।
simple | simple | सरल
important | important | महत्त्वपूर्ण
? Choose the right spelling. | सही हिज्जे छान्नुहोस्। | le timbre | le tinbre | le taimbre`),
    ],
  },
  {
    id: 'un', icon: '😐', en: 'The sound un, um', np: 'un, um को आवाज', lesson: 'un-um',
    rules: [
      r('say', 'un-say', `un = अँ, une = युन | un = अँ, une = युन
un: loose lips and the nose. une: kiss lips and a real n. | un: खुकुलो ओठ र नाक। une: चुम्बनको ओठ र साँचो न।
Masculine noun: अँ. Feminine noun: युन. | पुलिङ्ग नाम: अँ। स्त्रीलिङ्ग नाम: युन।
un sac | a bag | झोला
une table | a table | टेबल
un ami | a friend: अँ नामी | साथी: अँ नामी
? How do you say « lundi »? | « lundi » कसरी? | लँदी | लुन्दी | ल्युन्दी`),
      r('say', 'um-end', `-um at the end = ओम | अन्त्यको -um = ओम
Latin words say a full ओम: album, forum. parfum is the exception: पार्फँ. | ल्याटिन शब्दमा पूरा ओम: album, forum। parfum अपवाद: पार्फँ।
Does English have the same word? Then say ओम. | अंग्रेजीमा उस्तै शब्द छ? ओम भन्नुहोस्।
le maximum | the maximum | बढीमा
le parfum | the perfume | अत्तर
? Which word ends in the nose sound? | कुन शब्द नाके आवाजमा सकिन्छ? | parfum | album | forum`),
    ],
  },
  {
    id: 'ien', icon: '🐶', en: 'ien and oin', np: 'ien र oin', lesson: 'ien',
    rules: [
      r('say', 'ien-say', `ien = येँ | ien = येँ
A quick य, then the smile sound. | छिटो य, अनि मुस्कानको आवाज।
Is ien at the end of the word, or is it vient or tient? येँ. | ien शब्दको अन्त्यमा छ, वा vient, tient हो? येँ।
bien | well | राम्ररी
il vient | he comes | ऊ आउँछ
? How do you say « rien »? | « rien » कसरी? | र्येँ | रिएन | र्याँ`),
      r('say', 'ienne', `-ien, -ienne and viennent | -ien, -ienne र viennent
A woman: -ienne. Many people: ils viennent. Both have a real n. | महिला: -ienne। धेरै जना: ils viennent। दुवैमा साँचो न।
Do you hear a real n? It is a woman, or it is many people. | साँचो न सुनियो? महिला हो, वा धेरै जना हुन्।
canadienne | Canadian (woman) | क्यानडाली (महिला)
ils viennent | they come | उनीहरू आउँछन्
? « ils tiennent »: what do you hear at the end? | « ils tiennent »: अन्त्यमा के सुनिन्छ? | a real n | a nose sound | -ent`),
      r('say', 'oin-say', `oin = वेँ, oi = वा | oin = वेँ, oi = वा
With n: a quick व, then the smile sound. Without n: वा. | n सहित: छिटो व, अनि मुस्कानको आवाज। n बिना: वा।
Look for in inside the word: l-o-in. | शब्दभित्र in खोज्नुहोस्: l-o-in।
loin | far | टाढा
la loi | the law | कानुन
moins cher | cheaper | सस्तो
? How do you say « besoin »? | « besoin » कसरी? | बुज्वेँ | बेजोइन | बुज्वा`),
    ],
  },
]
