// One short example that proves the "why" of each topic: what you see → what it shows.
import { rows, type Row } from './types'

const list = rows(`alphabet | forêt → forest, hôpital → hospital, île → isle | The hat stands where the old s was. | टोपी भएको ठाउँमा पहिले s थियो।
sons | petit → petit‿ami | The t sleeps alone and wakes up before a vowel. | t एक्लै सुत्छ, स्वरअगाडि ब्युँझन्छ।
voyelles | beau = b + eau | Three letters, one sound: "bo". | तीन अक्षर, एउटै आवाज: "बो"।
les-e | je parle → j'ai parlé | One accent moves the sentence from now to the past. | एउटा accent ले वर्तमानबाट भूतकालमा लैजान्छ।
nasales | bon → bonne | The n is lost at the end, and comes back before a vowel. | अन्त्यमा n हराउँछ, स्वरअगाडि फर्कन्छ।
consonnes | garage | Hard g before a, soft g before e, in one word. | एउटै शब्दमा a अगाडि कडा g, e अगाडि नरम g।
graphies | fille, famille | The two l are written, but only "y" is heard. | दुई l लेखिन्छन्, तर "य" मात्र सुनिन्छ।
rythme | Vous parlez français. → Vous parlez français ? | Same words. Only the melody at the end makes the question. | उही शब्द। अन्त्यको स्वरले मात्र प्रश्न बनाउँछ।
saluer | bon + jour = bonjour ; bon + soir = bonsoir | "Good day" and "good evening", glued together. | "शुभ दिन" र "शुभ साँझ" जोडिएका।
tu-vous | Vous êtes prêt ? / Vous êtes prêts ? | One polite person or many people: same vous. | एक आदरणीय व्यक्ति वा धेरै जना: उही vous।
nombres | quatre-vingts = 4 × 20 | Four twenties make eighty. | चार बीस = असी।
survie | Je ne comprends pas. | You can say it perfectly today, before you learn the grammar of ne … pas. | ne … pas को व्याकरण नसिकी आजै यो वाक्य भन्न सकिन्छ।
pronoms | je parle, tu parles, ils parlent | Three spellings, one sound. Only je, tu, ils tells you who. | तीन हिज्जे, एउटै आवाज। को हो भन्ने je, tu, ils ले मात्र बताउँछ।
etre | je suis, tu es, nous sommes | Three shapes with nothing in common, like am, are, is. | am, are, is जस्तै एक-अर्कासँग नमिल्ने रूप।
nationalite | népalais → népalaise | The e wakes the s, and you hear "z". | e ले s लाई ब्युँझाउँछ र "z" सुनिन्छ।
cest-ilest | C'est un médecin. Il est gentil. | First identify who, then describe. | पहिले को हो चिनाउने, अनि वर्णन गर्ने।
avoir | J'ai une voiture. | je (the owner) comes first, not the car. | पहिले je (मालिक), गाडी होइन।
avoir-expressions | J'ai faim. = I have hunger. | faim is a thing you hold, like भोक. | faim एउटा नाम हो, "भोक" जस्तै।
genre | le problème, la solution | Nothing male or female here: the word itself has the gender. | यहाँ पुरुष-महिला केही छैन: लिङ्ग शब्दको हो।
articles | la table → les tables | table and tables sound the same. Only la / les changes. | table र tables एउटै सुनिन्छ। la / les मात्र फरक।
pluriel | le livre → les livres | You see the s, but you hear only le → les. | s देखिन्छ, तर सुनिने फरक le → les मात्र।
adjectifs | une petite voiture rouge | Small common word before, colour after. | सानो प्रचलित शब्द अगाडि, रङ पछाडि।
possessifs | ma amie ✗ → mon amie ✓ | mon lends its n so two vowels do not crash. | दुई स्वर नजुधून् भनेर mon को n प्रयोग हुन्छ।
demonstratifs | ce hôtel ✗ → cet hôtel ✓ | The t is only a bridge between two vowels. | t दुई स्वरबीचको पुल मात्र हो।
verbes-er | tu parles = ils parlent (same sound) | The endings are silent, so the subject does the work. | अन्त्य बोलिँदैन, त्यसैले कर्ताले काम गर्छ।
boot-verbes | nous mangons ✗ → nous mangeons ✓ | Without e, the g before o would be hard. | e नभए o अगाडिको g कडा हुन्थ्यो।
negation | Je ne marche pas. | Long ago: "I do not walk a step". Now simply "I do not walk". | पहिले: "एक पाइला हिँड्दिनँ"। अहिले: "हिँड्दिनँ"।
questions | Est-ce que tu viens ? = के तिमी आउँछौ ? | est-ce que stands where Nepali puts के. | नेपालीको "के" को ठाउँमा est-ce que।
mots-questions | qui, que, quand | qu in French, wh in English, क in Nepali: who, what, when. | फ्रेन्चमा qu, अङ्ग्रेजीमा wh, नेपालीमा क: को, के, कहिले।
pronominaux | Je lave la voiture. / Je me lave. | First the car gets clean, then I do. | पहिलोमा गाडी सफा हुन्छ, दोस्रोमा म।
heure | Il est quinze heures. | Fifteen hours = 3 p.m. No a.m. / p.m. is needed. | पन्ध्र बजे = दिउँसो ३। बिहान / बेलुका भन्नु पर्दैन।
date | lundi = lune + di | Moon day, just like सोमबार. | चन्द्रमाको दिन, सोमबार जस्तै।
meteo | Il pleut. | Nobody rains. il only fills the empty subject place. | कसैले पानी पार्दैन। il ले खाली कर्ताको ठाउँ भर्छ।
ily-a-prepositions | sur la table = टेबलमाथि | French: place word first. Nepali: place word last. | फ्रेन्च: स्थान शब्द पहिले। नेपाली: पछि।
contractions | à le parc ✗ → au parc ✓ | Say "à le" ten times fast and you will hear them melt. | "à le" दस पटक छिटो भन्नुहोस्, पग्लिएको सुनिन्छ।
aller-venir | je vais, nous allons | Two old verbs living in one, like go and went. | एउटै क्रियामा दुई पुराना क्रिया, go र went जस्तै।
pays | à + le Canada = au Canada | The country keeps its article, so the magnet rule works. | देशको article रहन्छ, त्यसैले चुम्बक नियम लाग्छ।
faire | faire la cuisine = खाना पकाउने काम गर्नु | One verb + a noun, like गर्नु in Nepali. | एउटा क्रिया + नाम, नेपालीको "गर्नु" जस्तै।
partitif | Je mange du riz. / Je ne mange pas de riz. | Part of the rice; then zero rice, so only de. | भातको केही भाग; अनि शून्य भात, त्यसैले de मात्र।
verbes-ir-re | nous finissons → English "finish" | The same -iss- lives in the English word. | अङ्ग्रेजी finish मा पनि उही -iss- छ।
prendre-boire | je bois → nous buvons | The voice moves to the ending, and the stem changes. | बल अन्त्यमा सर्छ, अनि मूल बदलिन्छ।
vouloir-pouvoir-devoir | Je peux venir. / Nous pouvons venir. | peux changes with the person; venir never does. | peux कर्तासँग बदलिन्छ; venir बदलिँदैन।
futur-proche | Je vais manger. = I am going to eat. | Word for word the same picture as English. | अङ्ग्रेजीसँग शब्द-शब्द मिल्छ।
passe-compose | J'ai mangé. / Elle est partie. | You have the meal; she is gone. | खाना "भयो" (avoir); ऊ "गएकी छे" (être)।
toniques | Qui veut du thé ? Moi ! | "Je !" cannot stand alone. Moi can. | "Je !" एक्लै उभिन सक्दैन। Moi सक्छ।
connecteurs | Il pleut. Je reste. → Il pleut, donc je reste. | One small word turns two facts into a reason. | एउटा सानो शब्दले दुई तथ्यलाई कारण बनाउँछ।
comparer | plus grand que Paul = पलभन्दा ठूलो | que sits before Paul; भन्दा sits after. | que पलअगाडि, "भन्दा" पलपछि।
imperatif | Tu viens. → Viens ! | Same verb, but the subject goes away. | उही क्रिया, कर्ता हट्छ।
pc-avoir | J'ai fini le rapport. | I hold a finished report. | मसँग सकिएको रिपोर्ट छ।
pc-etre | Elle est partie. = ऊ गएकी छे। | Both languages say "she IS gone", and both mark the woman. | दुवै भाषामा "छे" र स्त्रीलिङ्ग चिन्ह।
imparfait | je jouais = म खेल्थेँ | One verb form, like -थेँ in Nepali. | नेपालीको -थेँ जस्तै एउटै रूप।
pc-ou-imparfait | Je dormais quand le téléphone a sonné. | Sleep is the long line, the ring is the point on it. | निद्रा लामो रेखा, घण्टी त्यसमाथिको बिन्दु।
passe-recent | Je viens de manger. | "I come from eating": you have just left that action. | "खाएर आउँदै छु": भर्खरै सकियो।
futur-simple | je parler + ai = je parlerai | The ending is the verb avoir: ai, as, a… | अन्त्य avoir नै हो: ai, as, a…
cod | Je vois Paul. → Je le vois. | Paul is known, so a light word jumps before the verb. | पल थाहा भइसक्यो, हलुका शब्द क्रियाअगाडि जान्छ।
coi | Je parle à Maya. → Je lui parle. | lui already contains the à. | lui भित्रै à छ।
y-en | Je vais à la banque. → J'y vais. | One letter replaces four words. | एउटै अक्षरले पूरै ठाउँ जनाउँछ।
relatifs | l'homme qui parle / l'homme que je vois | qui is the doer; que receives the action. | qui काम गर्ने; que काम पाउने।
superlatif | plus grand → le plus grand | Add le, and "bigger" becomes "the biggest". | le थप्दा "अझ ठूलो" बाट "सबैभन्दा ठूलो"।
durees | J'habite ici depuis 2022. | Present tense, because I still live here. | वर्तमान काल, किनभने अझै यहीँ बस्छु।
conditionnel | Je veux un café. → Je voudrais un café. | The distance makes the wish soft. | दूरीले इच्छालाई नरम बनाउँछ।
adverbes | lente → lentement | "With a slow mind": -ment comes from Latin mente. | "बिस्तारो मनले": -ment ल्याटिन mente बाट।
quelquun-personne | Je vois quelqu'un. → Je ne vois personne. | personne closes the sandwich, so pas has no place. | personne ले स्यान्डविच बन्द गर्छ, त्यसैले pas चाहिँदैन।`)

// First column is the topic id, the rest is the example.
export const WHY: Record<string, Row> = Object.fromEntries((list as unknown as string[][]).map(([id, fr, en, np]) => [id, [fr, en, np] as Row]))
