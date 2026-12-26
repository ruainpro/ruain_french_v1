// A1, part 3: time and weather, places, daily life, saying more
import { lines, quiz, rows, t, texts, wrong, type TopicGroup } from './types'

export const a1Part3: TopicGroup[] = [
  {
    id: 'temps', emoji: '⏰', en: 'Time, dates and weather', np: 'समय, मिति र मौसम',
    topics: [
      {
        id: 'heure', emoji: '🕒', fr: "Quelle heure est-il ?", en: 'Telling the time', np: 'समय भन्ने',
        what: t('To say the time, use il est + number + heure(s).', 'समय भन्न: il est + अंक + heure(s)।'),
        formula: lines(`il est#v + trois#n + heures#o + dix#n
il est#v + trois#n + heures#o + moins#x + le quart#n`),
        how: texts(`Hour first, then minutes: il est trois heures dix (3:10). | पहिले घण्टा, अनि मिनेट: il est trois heures dix (३:१०)।
Quarter past: et quart. Half past: et demie. Quarter to: moins le quart. | सवा: et quart। साढे: et demie। पौने: moins le quart।
One o'clock has no -s: il est une heure. 12:00 is midi (day) or minuit (night). | एक बजे -s छैन: il est une heure। १२:०० = midi (दिन) वा minuit (राति)।
At a time: à: à neuf heures. | कुनै समयमा: à: à neuf heures।`),
        why: t('heure means "hour", so three o\'clock is literally "three hours". Official times use 24 hours (14 h 30) so nobody confuses morning and evening. Québec uses it on signs and schedules.', 'heure = घण्टा, त्यसैले तीन बजे = "तीन घण्टा"। बिहान-साँझ नझुक्कियोस् भनेर आधिकारिक समय २४ घण्टामा (14 h 30)। क्युबेकका तालिकामा यही हुन्छ।'),
        table: rows(`il est une heure | it is 1:00 | १ बज्यो
il est deux heures et quart | it is 2:15 | सवा दुई बज्यो
il est quatre heures et demie | it is 4:30 | साढे चार बज्यो
il est six heures moins le quart | it is 5:45 | पौने छ बज्यो
quatorze heures trente | 2:30 pm (official) | दिउँसो २:३०
midi / minuit | noon / midnight | मध्याह्न / मध्यरात`),
        ex: rows(`Quelle heure est-il ? | What time is it? | कति बज्यो?
Mon rendez-vous est à neuf heures et demie. | My appointment is at 9:30. | मेरो भेट साढे नौ बजे छ।
La banque ouvre à dix heures. | The bank opens at ten. | बैंक दस बजे खुल्छ।
Je travaille de huit heures à seize heures. | I work from 8 am to 4 pm. | म ८ बजेदेखि ४ बजेसम्म काम गर्छु।`),
        pic: { k: 'clock', times: [[3, 0, 'trois heures'], [3, 15, 'trois heures et quart'], [3, 30, 'trois heures et demie'], [3, 45, 'quatre heures moins le quart']] },
        memo: t('Right half of the clock = et (add). Left half = moins (subtract from the NEXT hour).', 'घडीको दायाँ आधा = et (जोड)। बायाँ आधा = moins (अर्को घण्टाबाट घटाउ)।'),
        tips: texts(`Nepali already has सवा, साढे, पौने: et quart, et demie, moins le quart. Same idea. | नेपालीको सवा, साढे, पौने = et quart, et demie, moins le quart।
Easy way: just read the numbers. 5:45 = cinq heures quarante-cinq. Always correct. | सजिलो तरिका: अंक मात्र पढ्नुहोस्। ५:४५ = cinq heures quarante-cinq। सधैं सही।
Set your phone to 24-hour time. | फोन २४ घण्टाको समयमा राख्नुहोस्।`),
        wrong: wrong(`Il est trois | Il est trois heures | Always say heures. | सधैं heures भन्नुहोस्।
quatorze heures et demie | quatorze heures trente | With 24-hour time, say the minutes as a number. | २४ घण्टे समयमा मिनेट अंकमा।`),
        quiz: quiz(`4:45 = | = | cinq heures moins le quart | quatre heures moins le quart | cinq heures et quart | Next hour minus a quarter. | अर्को घण्टाबाट सवा घटाउने।
19 h = | = | 7 pm | 9 pm | 9 am | 19 − 12 = 7. | १९ − १२ = ७।
Il est une ___ | = | heure | heures | heurs | One hour, no -s. | एक घण्टा, -s छैन।`),
        more: '/lesson/a1-nombres-vie',
      },
      {
        id: 'date', emoji: '📅', fr: 'Les jours, les mois, la date', en: 'Days, months and dates', np: 'बार, महिना र मिति',
        what: t('How to say the day, the date and the season.', 'बार, मिति र ऋतु भन्ने तरिका।'),
        formula: lines(`le#x + 15#n + mai#n
lundi#n = this Monday#o
le#x + lundi#n = every Monday#o`),
        how: texts(`Date: le + number + month: le 15 mai. Only the 1st is special: le premier mai. | मिति: le + अंक + महिना: le 15 mai। पहिलो मात्र विशेष: le premier mai।
Days and months have small letters. | बार र महिना सानो अक्षरमा।
lundi = this Monday. le lundi = every Monday. | lundi = यो सोमबार। le lundi = हरेक सोमबार।
Months: en mai. Seasons: en été, en automne, en hiver, but au printemps. | महिना: en mai। ऋतु: en été, en automne, en hiver, तर au printemps।`),
        why: t('French and Nepali name most days after the same planets. lundi = lune (moon) = सोम. mardi = Mars = मंगल. mercredi = Mercury = बुध. jeudi = Jupiter = बिही. vendredi = Venus = शुक्र.', 'फ्रेन्च र नेपालीका धेरै बार एउटै ग्रहबाट आएका हुन्। lundi = lune (चन्द्र) = सोम। mardi = Mars = मंगल। mercredi = Mercure = बुध। jeudi = Jupiter = बिही। vendredi = Vénus = शुक्र।'),
        table: rows(`lundi | Monday (Moon) | सोमबार
mardi | Tuesday (Mars) | मंगलबार
mercredi | Wednesday (Mercury) | बुधबार
jeudi | Thursday (Jupiter) | बिहीबार
vendredi | Friday (Venus) | शुक्रबार
samedi | Saturday | शनिबार
dimanche | Sunday | आइतबार
janvier, février, mars, avril | January to April | जनवरी, फेब्रुअरी, मार्च, अप्रिल
mai, juin, juillet, août | May to August | मे, जुन, जुलाई, अगस्ट
septembre, octobre, novembre, décembre | September to December | सेप्टेम्बर, अक्टोबर, नोभेम्बर, डिसेम्बर`),
        ex: rows(`Nous sommes le 3 mars. | Today is March 3. | आज मार्च ३ हो।
Je suis né le 12 août 1995. | I was born on August 12, 1995. (man) | म १२ अगस्ट १९९५ मा जन्मेको हुँ।
Je travaille le samedi. | I work on Saturdays. | म हरेक शनिबार काम गर्छु।
Il fait froid en hiver. | It is cold in winter. | जाडोयाममा चिसो हुन्छ।`),
        pic: { k: 'icons', items: [['🌙', 'lundi', 'Moon', 'सोम'], ['🔴', 'mardi', 'Mars', 'मंगल'], ['☿️', 'mercredi', 'Mercury', 'बुध'], ['⚡', 'jeudi', 'Jupiter', 'बिही'], ['💖', 'vendredi', 'Venus', 'शुक्र'], ['🛒', 'samedi', 'shopping day', 'शनि'], ['🏠', 'dimanche', 'rest day', 'आइत']] },
        memo: t('di = day. lun-di, mar-di, mercre-di… and di-manche puts it first.', 'di = बार। lun-di = सोम-बार, mar-di = मंगल-बार… dimanche मा di अगाडि।'),
        tips: texts(`Write today's date in French at the top of every page you study. | पढ्ने हरेक पानामा आजको मिति फ्रेन्चमा लेख्नुहोस्।
On Québec forms dates are often year-month-day: 2027-03-15. | क्युबेकका फारममा प्रायः वर्ष-महिना-दिन: 2027-03-15।`),
        wrong: wrong(`le un mai | le premier mai | Only the first uses "premier". | पहिलो दिन मात्र "premier"।
sur lundi | lundi | No word for "on". | "मा" का लागि शब्द चाहिँदैन।`),
        quiz: quiz(`"every Friday": | "हरेक शुक्रबार": | le vendredi | vendredi | en vendredi | le + day = habit. | le + बार = बानी।
मंगलबार = | = | mardi | mercredi | lundi | Mars = मंगल. | Mars = मंगल।
___ printemps | = | au | en | à | Spring is the exception. | वसन्त मात्र अपवाद।`),
        more: '/lesson/a1-ordinaux',
      },
      {
        id: 'meteo', emoji: '🌦️', fr: 'Quel temps fait-il ?', en: 'The weather', np: 'मौसम',
        what: t('Talk about the weather with il fait, il y a, and two special verbs.', 'il fait, il y a र दुई विशेष क्रियाले मौसमको कुरा गर्नुहोस्।'),
        formula: lines(`il fait#v + froid / chaud / beau#a
il y a#v + du#x + vent#n
il#x + pleut#v
il#x + neige#v`),
        how: texts(`il fait + adjective: il fait froid, il fait chaud, il fait beau. | il fait + विशेषण: il fait froid, il fait chaud, il fait beau।
il y a + noun: il y a du vent, il y a du soleil. | il y a + नाम: il y a du vent, il y a du soleil।
Rain and snow are verbs: il pleut, il neige. | पानी र हिउँ क्रिया हुन्: il pleut, il neige।
Temperature: il fait moins dix (−10). | तापक्रम: il fait moins dix (−१०)।`),
        why: t('This "il" is nobody. French needs a subject for every verb, so it uses an empty il, like "it" in "it is raining". Nepali does not need one: पानी पर्‍यो.', 'यो "il" कोही होइन। फ्रेन्चमा हरेक क्रियालाई कर्ता चाहिन्छ, त्यसैले खाली il राखिन्छ। नेपालीमा चाहिँदैन: पानी पर्‍यो।'),
        table: rows(`il fait beau | the weather is nice | मौसम राम्रो छ
il fait mauvais | the weather is bad | मौसम खराब छ
il fait froid | it is cold | चिसो छ
il fait chaud | it is hot | गर्मी छ
il pleut | it is raining | पानी परिरहेको छ
il neige | it is snowing | हिउँ परिरहेको छ
il y a du vent | it is windy | हावा चलेको छ`),
        ex: rows(`Quel temps fait-il aujourd'hui ? | What is the weather like today? | आज मौसम कस्तो छ?
Il fait moins vingt à Winnipeg ! | It is −20 in Winnipeg! | विनिपेगमा −२० छ!
Il neige, prends tes bottes. | It is snowing, take your boots. | हिउँ पर्दैछ, बुट लेऊ।
En été, il fait chaud à Montréal. | In summer it is hot in Montréal. | गर्मीमा मोन्ट्रियल तातो हुन्छ।`),
        pic: { k: 'icons', items: [['☀️', 'il fait beau', 'nice', 'राम्रो'], ['🥵', 'il fait chaud', 'hot', 'गर्मी'], ['❄️', 'il fait froid', 'cold', 'चिसो'], ['🌧️', 'il pleut', 'rain', 'पानी'], ['🌨️', 'il neige', 'snow', 'हिउँ'], ['💨', 'il y a du vent', 'wind', 'हावा']] },
        memo: t('il fait = how it FEELS. il y a = what is IN the sky. Rain and snow fall by themselves: il pleut, il neige.', 'il fait = कस्तो महसुस। il y a = आकाशमा के छ। पानी र हिउँ आफैं पर्छन्: il pleut, il neige।'),
        tips: texts(`Three colds: il fait froid (weather), j'ai froid (me), c'est froid (the soup). | तीन चिसो: il fait froid (मौसम), j'ai froid (म), c'est froid (सुप)।
Look out of the window every morning and say one sentence. | हरेक बिहान झ्यालबाहिर हेरेर एउटा वाक्य भन्नुहोस्।`),
        wrong: wrong(`Il est froid (weather) | Il fait froid | Weather uses faire. | मौसममा faire।
Il est pleuvoir | Il pleut | Rain is already a verb. | पानी पर्नु आफैं क्रिया हो।`),
        quiz: quiz(`Weather: "It is cold." | मौसम: "चिसो छ।" | Il fait froid | J'ai froid | Il est froid | Weather = il fait. | मौसम = il fait।
Il ___ du vent. | = | y a | fait | est | vent is a noun with du. | vent नाम हो, du सँग।
❄️ falling = | ❄️ पर्दैछ = | il neige | il pleut | il fait neige | neiger is a verb. | neiger क्रिया हो।`),
      },
    ],
  },
  {
    id: 'lieux', emoji: '🗺️', en: 'Places and moving around', np: 'ठाउँ र आवतजावत',
    topics: [
      {
        id: 'ily-a-prepositions', emoji: '📍', fr: 'Il y a, dans, sur, sous…', en: 'There is + where things are', np: 'छ + कहाँ छ',
        what: t('il y a = there is / there are. Then a small word says where.', 'il y a = छ / छन्। अनि सानो शब्दले कहाँ भन्छ।'),
        formula: lines(`il y a#v + un chat#n + sur#x + la table#n
il n'y a pas#v + de#x + chat#n`),
        how: texts(`il y a never changes: one or many. il y a un bus, il y a dix bus. | il y a कहिल्यै बदलिँदैन: il y a un bus, il y a dix bus।
Place word goes BEFORE the noun: sur la table. | ठाउँको शब्द नामको अगाडि: sur la table।
Some need de: à côté de, près de, en face de, à gauche de. de + le = du: à côté du café. | केहीलाई de चाहिन्छ: à côté de, près de, en face de, à gauche de। de + le = du: à côté du café।
Negative: il n'y a pas de… | नकारात्मक: il n'y a pas de…`),
        why: t('il y a is literally "it there has". Nepali puts place words after the noun (टेबलमाथि, घरभित्र). French, like English, puts them before. Turn the Nepali order around.', 'il y a को शाब्दिक अर्थ "त्यहाँ राख्छ"। नेपालीमा ठाउँको शब्द नामपछि (टेबलमाथि), फ्रेन्चमा अघि (sur la table)। नेपाली क्रम उल्टाउनुहोस्।'),
        table: rows(`dans | in, inside | भित्र
sur | on | माथि
sous | under | मुनि
devant | in front of | अगाडि
derrière | behind | पछाडि
entre | between | बीचमा
à côté de | next to | छेउमा
près de / loin de | near / far from | नजिक / टाढा
en face de | opposite, facing | सामुन्ने
à gauche / à droite | on the left / right | बायाँ / दायाँ`),
        ex: rows(`Il y a une pharmacie près d'ici ? | Is there a pharmacy near here? | यहाँ नजिकै औषधि पसल छ?
La banque est à côté du métro. | The bank is next to the subway. | बैंक मेट्रोको छेउमा छ।
Les clés sont dans mon sac. | The keys are in my bag. | साँचो मेरो झोलाभित्र छ।
Il n'y a pas de lait. | There is no milk. | दूध छैन।`),
        pic: { k: 'places' },
        memo: t('sur and sous look alike: suR = on the Roof, souS = in the Subsoil (under).', 'sur र sous मिल्दोजुल्दो: suR = Roof (छानामाथि), souS = Sub (मुनि)।'),
        tips: texts(`Put a pen on, under, in, behind your cup and say it each time. | कलम कपको माथि, मुनि, भित्र, पछाडि राख्दै हरेक पटक भन्नुहोस्।
Describing a picture is an exam task: start each sentence with il y a. | तस्बिर वर्णन परीक्षामा आउँछ: il y a बाट सुरु गर्नुहोस्।`),
        wrong: wrong(`Il y sont deux chats | Il y a deux chats | il y a is fixed. | il y a बदलिँदैन।
à côté de le café | à côté du café | de + le = du. | de + le = du।`),
        quiz: quiz(`Le chat est ___ la table. (under) | Le chat est ___ la table. (मुनि) | sous | sur | dans | sous = under. | sous = मुनि।
___ trois chambres. (There are) | ___ trois chambres. (छन्) | Il y a | Ils sont | Il y ont | il y a never changes. | il y a बदलिँदैन।
près ___ métro | = | du | de le | de la | de + le = du. | de + le = du।`),
        more: '/lesson/a1-prepositions',
      },
      {
        id: 'contractions', emoji: '🧲', fr: 'Au, aux, du, des', en: 'à and de + the', np: 'à र de + le/les जोडिने',
        what: t('à (to, at) and de (from, of) stick to le and les and become one word.', 'à (मा, तिर) र de (बाट, को) le र les सँग टाँसिएर एउटै शब्द बन्छन्।'),
        formula: lines(`à#x + le#x = au#x
à#x + les#x = aux#x
de#x + le#x = du#x
de#x + les#x = des#x`),
        how: texts(`Only le and les change. | le र les मात्र बदलिन्छन्।
la and l' stay: à la banque, à l'hôpital, de la gare, de l'école. | la र l' उस्तै: à la banque, à l'hôpital, de la gare, de l'école।
Same rule everywhere: aller au, parler du, près du, mal au. | सबैतिर एउटै नियम: aller au, parler du, près du, mal au।`),
        why: t('Said fast, "à le" and "de le" melted into one short sound over the centuries. English does it by ear (going to → gonna). In French the short form became the only correct one.', 'छिटो बोल्दा "à le", "de le" शताब्दीयौंमा एउटै छोटो आवाज बने। फ्रेन्चमा छोटो रूप नै एक मात्र सही रूप बन्यो।'),
        table: rows(`je vais au travail | I go to work | म काममा जान्छु
je vais à la clinique | I go to the clinic | म क्लिनिक जान्छु
je vais à l'école | I go to school | म विद्यालय जान्छु
je parle aux enfants | I speak to the children | म बच्चाहरूसँग बोल्छु
je viens du bureau | I come from the office | म कार्यालयबाट आउँछु
le nom des enfants | the children's names | बच्चाहरूको नाम`),
        ex: rows(`On se retrouve au restaurant ? | Shall we meet at the restaurant? | रेस्टुरेन्टमा भेटौं?
Elle est à l'hôpital. | She is at the hospital. | उनी अस्पतालमा छिन्।
Je rentre du travail à six heures. | I come home from work at six. | म छ बजे कामबाट फर्कन्छु।
C'est la voiture du voisin. | It is the neighbour's car. | यो छिमेकीको गाडी हो।`),
        pic: { k: 'machine', rows: [['à', 'le', 'au'], ['à', 'les', 'aux'], ['de', 'le', 'du'], ['de', 'les', 'des'], ['à', 'la', 'à la (no change)']] },
        memo: t('le and les are magnets 🧲: they snap onto à and de. la and l\' are wood: nothing sticks.', "le र les चुम्बक 🧲 हुन्: à र de मा टाँसिन्छन्। la र l' काठ हुन्: टाँसिँदैनन्।"),
        tips: texts(`Every time you write "à le" or "de le", stop: it is always wrong before a noun. | "à le" वा "de le" लेखेपछि रोकिनुहोस्: नामअघि सधैं गलत।
Owner order is the reverse of Nepali: छिमेकीको गाडी = la voiture du voisin. | धनीको क्रम नेपालीको उल्टो: छिमेकीको गाडी = la voiture du voisin।`),
        wrong: wrong(`Je vais à le bureau | Je vais au bureau | à + le = au. | à + le = au।
la voiture de le voisin | la voiture du voisin | de + le = du. | de + le = du।`),
        quiz: quiz(`Je vais ___ cinéma. | = | au | à la | à le | cinéma is masculine. | cinéma पुलिङ्ग।
Elle vient ___ université. | = | de l' | du | des | Vowel: de l'. | स्वर: de l'।
Il parle ___ clients. | = | aux | au | à les | à + les = aux. | à + les = aux।`),
        more: '/lesson/a1-prepositions',
      },
      {
        id: 'aller-venir', emoji: '🚶', fr: 'Aller et venir', en: 'to go and to come', np: 'जानु र आउनु',
        what: t('aller = to go (to a place). venir = to come (from a place).', 'aller = जानु (कुनै ठाउँमा)। venir = आउनु (कुनै ठाउँबाट)।'),
        formula: lines(`je#s + vais#v + à / au#x + place#n
je#s + viens#v + de / du#x + place#n`),
        how: texts(`aller ends in -er but is irregular: vais, vas, va, allons, allez, vont. | aller -er मा टुङ्गिए पनि अनियमित: vais, vas, va, allons, allez, vont।
venir: viens, viens, vient, venons, venez, viennent. | venir: viens, viens, vient, venons, venez, viennent।
Go TO = aller à. Come FROM = venir de. | …मा जानु = aller à। …बाट आउनु = venir de।
aller also asks about health: ça va ? comment allez-vous ? | aller ले सन्चो पनि सोध्छ: ça va ? comment allez-vous ?`),
        why: t('Like être, aller was built from different Latin verbs: one gave vais, vas, va, another gave allons, allez. English mixes too: go / went.', 'être जस्तै aller फरक ल्याटिन क्रियाबाट बन्यो: एउटाबाट vais, vas, va, अर्कोबाट allons, allez। अंग्रेजीमा पनि go / went।'),
        table: rows(`je vais / je viens | I go / I come | म जान्छु / आउँछु
tu vas / tu viens | you go / you come | तिमी जान्छौ / आउँछौ
il va / il vient | he goes / he comes | ऊ जान्छ / आउँछ
nous allons / nous venons | we go / we come | हामी जान्छौं / आउँछौं
vous allez / vous venez | you go / you come | तपाईं जानुहुन्छ / आउनुहुन्छ
ils vont / ils viennent | they go / they come | उनीहरू जान्छन् / आउँछन्`),
        ex: rows(`Je viens du Népal. | I come from Nepal. | म नेपालबाट आएको हुँ।
Nous allons à la bibliothèque. | We are going to the library. | हामी पुस्तकालय जाँदैछौं।
Vous allez au travail en bus ? | Do you go to work by bus? | तपाईं बसमा काममा जानुहुन्छ?
Ils viennent demain. | They are coming tomorrow. | उनीहरू भोलि आउँछन्।`),
        pic: { k: 'boot', forms: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'] },
        memo: t('V-shape: je, tu, il, ils start with V (vais, vas, va, vont). nous and vous start with A (allons, allez).', 'je, tu, il, ils = V (vais, vas, va, vont)। nous, vous = A (allons, allez)।'),
        tips: texts(`How you travel: en bus, en voiture, en métro, but à pied (on foot), à vélo. | कसरी जाने: en bus, en voiture, en métro, तर à pied (हिँडेर), à vélo।
Say where you are going each time you leave home: "Je vais au…" | घरबाट निस्कँदा हरेक पटक "Je vais au…" भन्नुहोस्।`),
        wrong: wrong(`Je vais Toronto | Je vais à Toronto | aller needs à. | aller लाई à चाहिन्छ।
Je alle | Je vais | aller is irregular. | aller अनियमित छ।`),
        quiz: quiz(`Ils ___ au parc. | = | vont | allent | va | ils → vont. | ils → vont।
Je viens ___ Népal. | = | du | de | au | le Népal: de + le = du. | le Népal: de + le = du।
Nous ___ à la gare. | = | allons | vaons | vont | nous starts with A. | nous = A बाट।`),
        more: '/lesson/a1-aller-faire',
      },
      {
        id: 'pays', emoji: '🌍', fr: 'En, au, aux, à, chez', en: 'Countries, cities and "at someone\'s place"', np: 'देश, सहर र कसैको घरमा',
        what: t('"in / to" changes with the place: city, country or person.', '"मा" ठाउँअनुसार बदलिन्छ: सहर, देश वा व्यक्ति।'),
        formula: lines(`à#x + city#n
en#x + feminine country#n
au#x + masculine country#n
chez#x + person#n`),
        how: texts(`City: à: à Toronto, à Katmandou. | सहर: à: à Toronto, à Katmandou।
Country ending in -e is usually feminine: en France, en Inde, en Chine. | -e मा टुङ्गिने देश प्रायः स्त्रीलिङ्ग: en France, en Inde, en Chine।
Other countries are usually masculine: au Canada, au Népal, au Japon. Starts with a vowel: en Iran. | अरू प्रायः पुलिङ्ग: au Canada, au Népal, au Japon। स्वरबाट सुरु: en Iran।
Plural: aux États-Unis. A person's place: chez Maya, chez le médecin, chez moi. | बहुवचन: aux États-Unis। व्यक्तिकहाँ: chez Maya, chez le médecin, chez moi।`),
        why: t('au is just à + le (le Canada) and aux is à + les (les États-Unis), so it is the magnet rule again. chez comes from a Latin word for "house".', 'au = à + le (le Canada), aux = à + les (les États-Unis): फेरि चुम्बक नियम। chez "घर" अर्थको ल्याटिन शब्दबाट आएको।'),
        table: rows(`à Montréal | in Montréal | मोन्ट्रियलमा
au Canada | in Canada | क्यानडामा
au Népal | in Nepal | नेपालमा
en Inde | in India | भारतमा
en Ontario | in Ontario | ओन्टारियोमा
au Québec | in the province of Québec | क्युबेक प्रान्तमा
à Québec | in Québec City | क्युबेक सिटीमा
aux États-Unis | in the United States | अमेरिकामा
chez moi | at my place | मेरो घरमा`),
        ex: rows(`J'habite au Canada, en Ontario. | I live in Canada, in Ontario. | म क्यानडाको ओन्टारियोमा बस्छु।
Mes parents habitent au Népal. | My parents live in Nepal. | मेरा बुबाआमा नेपालमा बस्नुहुन्छ।
Je vais chez le dentiste. | I am going to the dentist. | म दन्त चिकित्सककहाँ जाँदैछु।
Viens chez nous dimanche ! | Come to our place on Sunday! | आइतबार हाम्रो घर आऊ!`),
        pic: { k: 'tree', q: t('Where to?', 'कहाँ?'), branches: [{ on: t('A city', 'सहर'), fr: 'à', ex: 'à Toronto' }, { on: t('Country in -e, or starting with a vowel', '-e वा स्वरको देश'), fr: 'en', ex: 'en France' }, { on: t('Other country', 'अरू देश'), fr: 'au', ex: 'au Népal' }, { on: t('A person', 'व्यक्ति'), fr: 'chez', ex: 'chez Maya' }] },
        memo: t('E goes with En: FrancE, IndE, ChinE → en. No final e: Canada, Népal, Japon → au.', 'E लाई En: FrancE, IndE, ChinE → en। अन्त्यमा e छैन: Canada, Népal, Japon → au।'),
        tips: texts(`Exceptions in -e to remember: le Mexique, le Cambodge → au Mexique. | -e का अपवाद: le Mexique, le Cambodge → au Mexique।
Shop or person? à la boulangerie (place), chez le boulanger (person). | पसल कि व्यक्ति? à la boulangerie (ठाउँ), chez le boulanger (व्यक्ति)।`),
        wrong: wrong(`en Canada | au Canada | Canada is masculine. | Canada पुलिङ्ग।
à le médecin | chez le médecin | Person: chez. | व्यक्ति: chez।`),
        quiz: quiz(`Je suis né ___ Népal. | = | au | en | à | le Népal → au. | le Népal → au।
Elle habite ___ Inde. | = | en | au | à l' | Feminine, starts with a vowel. | स्त्रीलिङ्ग, स्वरबाट सुरु।
Je vais ___ Maya. | = | chez | à | en | A person: chez. | व्यक्ति: chez।`),
        more: '/lesson/a1-prepositions',
      },
    ],
  },
  {
    id: 'quotidien', emoji: '🍽️', en: 'Daily life verbs', np: 'दैनिक जीवनका क्रिया',
    topics: [
      {
        id: 'faire', emoji: '🛠️', fr: 'Le verbe faire', en: 'to do, to make', np: 'गर्नु, बनाउनु',
        what: t('faire does a lot of jobs: housework, sport, shopping, cooking and weather.', 'faire धेरै काम गर्छ: घरको काम, खेलकुद, किनमेल, पकाउने र मौसम।'),
        formula: lines(`je#s + fais#v + le ménage#n
je#s + fais#v + du#x + sport#n`),
        how: texts(`Forms: fais, fais, fait, faisons, faites, font. | रूप: fais, fais, fait, faisons, faites, font।
Chores: faire + le / la / les: faire la cuisine, faire les courses. | घरको काम: faire + le / la / les: faire la cuisine, faire les courses।
Sports and studies: faire + du / de la / de l': faire du vélo, faire de la natation. | खेलकुद र पढाइ: faire + du / de la / de l': faire du vélo, faire de la natation।`),
        why: t('French likes one general verb + a noun, where English has a special verb (to cook, to cycle). Nepali does the same with गर्नु: काम गर्नु, सफा गर्नु, किनमेल गर्नु.', 'फ्रेन्च एउटा सामान्य क्रिया + नाम मन पराउँछ। नेपालीमा पनि "गर्नु": काम गर्नु, सफा गर्नु, किनमेल गर्नु।'),
        table: rows(`je fais | I do | म गर्छु
tu fais | you do | तिमी गर्छौ
il fait | he does | ऊ गर्छ
nous faisons | we do | हामी गर्छौं
vous faites | you do | तपाईं गर्नुहुन्छ
ils font | they do | उनीहरू गर्छन्
faire les courses | to do the grocery shopping | किनमेल गर्नु
faire la cuisine | to cook | खाना पकाउनु
faire le ménage | to clean the house | घर सफा गर्नु`),
        ex: rows(`Qu'est-ce que vous faites ce soir ? | What are you doing tonight? | आज साँझ के गर्नुहुन्छ?
Je fais les courses le samedi. | I shop for groceries on Saturdays. | म शनिबार किनमेल गर्छु।
Mon fils fait du hockey. | My son plays hockey. | मेरो छोरा हकी खेल्छ।
Ils font la cuisine ensemble. | They cook together. | उनीहरू सँगै खाना पकाउँछन्।`),
        pic: { k: 'icons', items: [['🍳', 'faire la cuisine', 'cook', 'पकाउनु'], ['🛒', 'faire les courses', 'shop', 'किनमेल'], ['🧹', 'faire le ménage', 'clean', 'सफा गर्नु'], ['🚴', 'faire du vélo', 'cycle', 'साइकल'], ['🏒', 'faire du hockey', 'hockey', 'हकी'], ['🧳', 'faire un voyage', 'travel', 'यात्रा']] },
        memo: t('vous faites, vous êtes, vous dites: the only three common verbs where vous does not end in -ez.', 'vous faites, vous êtes, vous dites: vous मा -ez नहुने तीन सामान्य क्रिया।'),
        tips: texts(`nous faisons is said "fuh-zon": the ai sounds like a soft e. | nous faisons को आवाज "फुज़ोँ"।
If Nepali uses "गर्नु", try faire. | नेपालीमा "गर्नु" भए faire प्रयास गर्नुहोस्।`),
        wrong: wrong(`vous faisez | vous faites | Irregular form. | अनियमित रूप।
je fais le sport | je fais du sport | Sports take du / de la. | खेलकुदमा du / de la।`),
        quiz: quiz(`Vous ___ la cuisine ? | = | faites | faisez | font | vous → faites. | vous → faites।
Je fais ___ natation. | = | de la | la | du | natation is feminine. | natation स्त्रीलिङ्ग।
Ils ___ les courses. | = | font | faisent | sont | ils → font. | ils → font।`),
        more: '/lesson/a1-aller-faire',
      },
      {
        id: 'partitif', emoji: '🥖', fr: 'Du, de la, un kilo de…', en: 'some, and quantities', np: 'अलिकति र मात्रा',
        what: t('For food and things you cannot count, French says "some": du, de la, de l\'.', 'खाना र गन्न नमिल्ने कुरामा "अलिकति": du, de la, de l\'।'),
        formula: lines(`je mange#v + du#x + riz#n
un kilo#n + de#x + riz#n
je ne mange pas#v + de#x + riz#n`),
        how: texts(`Masculine: du riz. Feminine: de la soupe. Vowel: de l'eau. Countable plural: des œufs. | पुलिङ्ग: du riz। स्त्रीलिङ्ग: de la soupe। स्वर: de l'eau। गन्न मिल्ने बहुवचन: des œufs।
After a quantity: only de: un kilo de riz, beaucoup de lait, un peu de sel. | मात्रापछि: de मात्र: un kilo de riz, beaucoup de lait, un peu de sel।
After pas: only de: pas de lait. | pas पछि: de मात्र: pas de lait।
Likes keep le, la, les: j'aime le riz. | मनपर्नेमा le, la, les: j'aime le riz।`),
        why: t('You eat a PART of all the rice in the world, so French says "of the rice" (de + le = du). Once you give an exact amount or zero, "some" is not needed, so only de remains.', 'संसारको सबै भातको एक भाग मात्र खानुहुन्छ, त्यसैले "भातको (केही)" = de + le = du। मात्रा तोकेपछि वा शून्य भए "केही" चाहिँदैन, de मात्र रहन्छ।'),
        table: rows(`du pain | some bread | अलिकति पाउरोटी
de la viande | some meat | अलिकति मासु
de l'eau | some water | पानी
des légumes | some vegetables | तरकारी
une bouteille d'eau | a bottle of water | एक बोतल पानी
beaucoup de travail | a lot of work | धेरै काम
trop de sucre | too much sugar | धेरै बढी चिनी`),
        ex: rows(`Je bois du thé le matin. | I drink tea in the morning. | म बिहान चिया पिउँछु।
Je voudrais un kilo de tomates. | I would like a kilo of tomatoes. | मलाई एक किलो गोलभेंडा चाहिन्छ।
Il n'y a plus de lait. | There is no more milk. | अब दूध छैन।
Nous mangeons du riz et des lentilles. | We eat rice and lentils. | हामी दालभात खान्छौं।`),
        pic: { k: 'tree', q: t('What am I saying about the food?', 'खानाबारे के भन्दैछु?'), branches: [{ on: t('I eat / buy some', 'खान्छु / किन्छु (केही)'), fr: 'du / de la / des', ex: 'Je mange du pain.' }, { on: t('An amount, or not any', 'मात्रा वा शून्य'), fr: 'de', ex: 'un kilo de pain, pas de pain' }, { on: t('I like it in general', 'सामान्य रूपमा मन पर्छ'), fr: 'le / la / les', ex: "J'aime le pain." }] },
        memo: t('🍞 A slice = du pain. ⚖️ On the scale = un kilo DE pain. ❤️ In my heart = LE pain.', '🍞 एक टुक्रा = du pain। ⚖️ तराजुमा = un kilo DE pain। ❤️ मनमा = LE pain।'),
        tips: texts(`Verb test: manger, boire, acheter, prendre → du. aimer, adorer, détester, préférer → le. | क्रिया जाँच: manger, boire, acheter, prendre → du। aimer, adorer, détester, préférer → le।
Write your shopping list in French with amounts. | किनमेलको सूची मात्रासहित फ्रेन्चमा लेख्नुहोस्।`),
        wrong: wrong(`beaucoup du travail | beaucoup de travail | Quantity + de only. | मात्रा + de मात्र।
Je mange riz | Je mange du riz | French needs "some". | "केही" शब्द चाहिन्छ।`),
        quiz: quiz(`Je bois ___ eau. | = | de l' | du | de la | eau starts with a vowel. | eau स्वरबाट सुरु।
Un peu ___ sucre | = | de | du | des | Quantity → de. | मात्रा → de।
J'adore ___ chocolat. | = | le | du | de | Love in general → le. | सामान्य मन पर्ने → le।`),
        more: '/lesson/a1-articles',
      },
      {
        id: 'verbes-ir-re', emoji: '🏗️', fr: 'Finir, partir, attendre', en: '-ir and -re verbs', np: '-ir र -re क्रिया',
        what: t('Two smaller verb families: finir (to finish) and attendre (to wait). Plus the partir group.', 'दुई साना क्रिया परिवार: finir (सक्नु) र attendre (पर्खनु)। अनि partir समूह।'),
        formula: lines(`fin-ir#v → nous#s + fin#v + iss#x + ons#o
attend-re#v → j'#s + attend#v + s#o`),
        how: texts(`finir: fin- + is, is, it, issons, issez, issent. Same: choisir, réussir, remplir. | finir: fin- + is, is, it, issons, issez, issent। उस्तै: choisir, réussir, remplir।
attendre: attend- + s, s, nothing, ons, ez, ent. Same: vendre, répondre, entendre, perdre. | attendre: attend- + s, s, केही छैन, ons, ez, ent। उस्तै: vendre, répondre, entendre, perdre।
partir, sortir, dormir lose a consonant in the singular: je pars, nous partons. | partir, sortir, dormir एकवचनमा व्यञ्जन हराउँछ: je pars, nous partons।`),
        why: t('Latin had several verb families, and these are the survivors. The -iss- in finir also lives in English: finish. New French verbs almost never join these groups, so the list stays short.', 'ल्याटिनमा क्रियाका धेरै परिवार थिए, यी बाँचेका हुन्। finir को -iss- अंग्रेजीको "finish" मा पनि छ। नयाँ क्रिया यहाँ प्रायः आउँदैनन्, त्यसैले सूची छोटो छ।'),
        table: rows(`je finis / nous finissons | I finish / we finish | म सक्छु / हामी सक्छौं
vous choisissez | you choose | तपाईं छान्नुहुन्छ
j'attends / nous attendons | I wait / we wait | म पर्खन्छु / हामी पर्खन्छौं
il répond | he answers | ऊ जवाफ दिन्छ
je pars / nous partons | I leave / we leave | म जान्छु / हामी जान्छौं
je dors / nous dormons | I sleep / we sleep | म सुत्छु / हामी सुत्छौं`),
        ex: rows(`Je finis le travail à cinq heures. | I finish work at five. | म पाँच बजे काम सक्छु।
Nous attendons le bus. | We are waiting for the bus. | हामी बस पर्खंदैछौं।
Remplissez ce formulaire, s'il vous plaît. | Fill in this form, please. | कृपया यो फारम भर्नुहोस्।
Le train part à midi. | The train leaves at noon. | रेल मध्याह्नमा छुट्छ।`),
        pic: { k: 'boot', forms: ['finis', 'finis', 'finit', 'finissons', 'finissez', 'finissent'] },
        memo: t('More people, more letters: the plural of finir grows an extra -iss-, like a queue getting longer.', 'धेरै मान्छे, धेरै अक्षर: finir को बहुवचनमा -iss- थपिन्छ, लाइन लामो भए जस्तै।'),
        tips: texts(`attendre already means "wait FOR": no pour. J'attends le bus. | attendre मै "लाई पर्खनु" छ: pour चाहिँदैन। J'attends le bus।
Listen for the ending: il finit / ils finissent, il attend / ils attendent. The consonant tells you "many". | अन्त्य सुन्नुहोस्: il finit / ils finissent, il attend / ils attendent। व्यञ्जन सुनिए "धेरै"।`),
        wrong: wrong(`nous finons | nous finissons | Plural needs -iss-. | बहुवचनमा -iss-।
J'attends pour le bus | J'attends le bus | No pour. | pour चाहिँदैन।`),
        quiz: quiz(`Nous ___ (choisir) | = | choisissons | choisons | choisirons | -iss- in the plural. | बहुवचनमा -iss-।
Il ___ le bus. (attendre) | = | attend | attends | attendt | il has no ending in -re verbs. | -re मा il को अन्त्य छैन।
Je ___ à huit heures. (partir) | = | pars | partis | part | partir → je pars. | partir → je pars।`),
      },
      {
        id: 'prendre-boire', emoji: '☕', fr: 'Prendre, boire, mettre', en: 'to take, to drink, to put', np: 'लिनु, पिउनु, राख्नु',
        what: t('Irregular verbs you need every day for food, transport and clothes.', 'खाना, यातायात र लुगाका लागि दैनिक चाहिने अनियमित क्रिया।'),
        formula: lines(`je#s + prends#v + le bus#n
nous#s + prenons#v + un café#n`),
        how: texts(`prendre: prends, prends, prend, prenons, prenez, prennent. Same: apprendre (learn), comprendre (understand). | prendre: prends, prends, prend, prenons, prenez, prennent। उस्तै: apprendre (सिक्नु), comprendre (बुझ्नु)।
boire: bois, bois, boit, buvons, buvez, boivent. | boire: bois, bois, boit, buvons, buvez, boivent।
mettre: mets, mets, met, mettons, mettez, mettent. | mettre: mets, mets, met, mettons, mettez, mettent।`),
        why: t('These old verbs change their stem because the stress moves: it is on the stem in je bois, and on the ending in nous buvons. The vowel follows the stress.', 'यी पुराना क्रियामा जोड सर्छ, त्यसैले मूल बदलिन्छ: je bois मा जोड मूलमा, nous buvons मा अन्त्यमा। स्वर जोडअनुसार बदलिन्छ।'),
        table: rows(`je prends | I take | म लिन्छु
nous prenons | we take | हामी लिन्छौं
ils prennent | they take | उनीहरू लिन्छन्
je bois / nous buvons | I drink / we drink | म पिउँछु / हामी पिउँछौं
je mets / nous mettons | I put, put on / we put | म राख्छु, लगाउँछु / हामी राख्छौं
je comprends | I understand | म बुझ्छु
j'apprends | I learn | म सिक्छु`),
        ex: rows(`Je prends le métro tous les jours. | I take the subway every day. | म हरेक दिन मेट्रो चढ्छु।
Qu'est-ce que vous prenez ? | What will you have? | तपाईं के लिनुहुन्छ?
Nous buvons du thé. | We drink tea. | हामी चिया पिउँछौं।
Mets ton manteau, il fait froid. | Put on your coat, it is cold. | कोट लगाऊ, चिसो छ।`),
        pic: { k: 'boot', forms: ['bois', 'bois', 'boit', 'buvons', 'buvez', 'boivent'], boot: true },
        memo: t('com-PRENDRE = take together = understand. ap-PRENDRE = take in = learn. One verb gives you three.', 'com-PRENDRE = सँगै लिनु = बुझ्नु। ap-PRENDRE = भित्र लिनु = सिक्नु। एउटाबाट तीन।'),
        tips: texts(`In a café, order with prendre: "Je vais prendre un café." | क्याफेमा prendre: "Je vais prendre un café."
Meals: prendre le petit-déjeuner. In Québec: déjeuner, dîner, souper for the three meals. | खाजा: prendre le petit-déjeuner। क्युबेकमा तीन खाना: déjeuner, dîner, souper।`),
        wrong: wrong(`nous prendons | nous prenons | The d disappears in the plural. | बहुवचनमा d हराउँछ।
je bois un médicament | je prends un médicament | Medicine is taken, not drunk. | औषधि "लिने" हो।`),
        quiz: quiz(`Vous ___ le bus ? | = | prenez | prendez | prennent | No d in the plural. | बहुवचनमा d छैन।
Nous ___ de l'eau. | = | buvons | boivons | boisons | boire → nous buvons. | boire → nous buvons।
Je ne ___ pas. (understand) | Je ne ___ pas. (बुझ्नु) | comprends | apprends | prends | comprendre = understand. | comprendre = बुझ्नु।`),
      },
      {
        id: 'vouloir-pouvoir-devoir', emoji: '🚦', fr: 'Vouloir, pouvoir, devoir', en: 'want, can, must', np: 'चाहनु, सक्नु, पर्नु',
        what: t('Three helper verbs: I want to, I can, I must. A second verb follows in its basic form.', 'तीन सहायक क्रिया: चाहन्छु, सक्छु, पर्छ। पछाडि अर्को क्रिया मूल रूपमा आउँछ।'),
        formula: lines(`je#s + veux#v + travailler#v
je#s + peux#v + entrer ?#v
je#s + dois#v + partir#v`),
        how: texts(`vouloir: veux, veux, veut, voulons, voulez, veulent. | vouloir: veux, veux, veut, voulons, voulez, veulent।
pouvoir: peux, peux, peut, pouvons, pouvez, peuvent. | pouvoir: peux, peux, peut, pouvons, pouvez, peuvent।
devoir: dois, dois, doit, devons, devez, doivent. | devoir: dois, dois, doit, devons, devez, doivent।
Second verb never changes: je veux travailler. To be polite: je voudrais. | दोस्रो क्रिया बदलिँदैन: je veux travailler। शिष्ट: je voudrais।`),
        why: t('Only one verb per clause carries the person. The helper does the work, so the second verb rests in its dictionary form, like Nepali "जान सक्छु", where जान does not change.', 'एउटा मात्र क्रियाले कर्ता जनाउँछ। सहायकले काम गर्छ, दोस्रो मूल रूपमै बस्छ। नेपालीमा पनि "जान सक्छु" मा "जान" बदलिँदैन।'),
        table: rows(`je veux / nous voulons | I want / we want | म चाहन्छु / हामी चाहन्छौं
je peux / nous pouvons | I can / we can | म सक्छु / हामी सक्छौं
je dois / nous devons | I must / we must | मैले … पर्छ / हामीले … पर्छ
je voudrais | I would like | मलाई … चाहिएको थियो (शिष्ट)`),
        ex: rows(`Je voudrais prendre un rendez-vous. | I would like to make an appointment. | म भेट्ने समय लिन चाहन्छु।
Est-ce que vous pouvez répéter ? | Can you repeat? | के तपाईं दोहोर्याउन सक्नुहुन्छ?
Je dois travailler demain. | I have to work tomorrow. | मैले भोलि काम गर्नुपर्छ।
Nous voulons vivre au Canada. | We want to live in Canada. | हामी क्यानडामा बस्न चाहन्छौं।`),
        pic: { k: 'icons', items: [['💚', 'je veux', 'green light in my heart: want', 'चाहन्छु'], ['💪', 'je peux', 'strong arm: can', 'सक्छु'], ['👮', 'je dois', 'police: must', 'पर्छ'], ['🎩', 'je voudrais', 'polite hat: would like', 'शिष्ट: चाहन्थेँ']] },
        memo: t('veux and peux end in -x because they are eXtra: je veuX, je peuX. il ends in -t: veut, peut, doit.', 'veux, peux को अन्त्य -x: je veuX, je peuX। il मा -t: veut, peut, doit।'),
        tips: texts(`"Je voudrais" opens every door: shop, bank, phone, exam role-play. | "Je voudrais" ले सबै ढोका खोल्छ: पसल, बैंक, फोन, परीक्षा।
Emergency sentence: "Pouvez-vous parler plus lentement, s'il vous plaît ?" | आपत्कालीन वाक्य: "Pouvez-vous parler plus lentement, s'il vous plaît ?" (अलि बिस्तारै बोल्नुहुन्छ?)`),
        wrong: wrong(`je peux parle | je peux parler | Second verb in basic form. | दोस्रो क्रिया मूल रूपमा।
Je veux un café (to a server) | Je voudrais un café | veux sounds like an order. | veux आदेश जस्तो सुनिन्छ।`),
        quiz: quiz(`Je dois ___ . | = | partir | pars | parti | Infinitive after devoir. | devoir पछि मूल क्रिया।
Most polite: | सबैभन्दा शिष्ट: | Je voudrais | Je veux | Je dois | voudrais softens the request. | voudrais ले नम्र बनाउँछ।
Vous ___ m'aider ? (can) | Vous ___ m'aider ? (सक्नु) | pouvez | peuvez | peut | vous → pouvez. | vous → pouvez।`),
      },
    ],
  },
  {
    id: 'plus', emoji: '🚀', en: 'Say more', np: 'अझ धेरै भन्ने',
    topics: [
      {
        id: 'futur-proche', emoji: '🔮', fr: 'Le futur proche', en: 'The near future', np: 'नजिकको भविष्य',
        what: t('To say what you are going to do: aller + verb.', 'के गर्न लागेको भन्न: aller + क्रिया।'),
        formula: lines(`je#s + vais#v + travailler#v + demain#o
je#s + ne vais pas#v + travailler#v`),
        how: texts(`Put aller in the present: je vais, tu vas, il va, nous allons, vous allez, ils vont. | aller वर्तमानमा: je vais, tu vas, il va, nous allons, vous allez, ils vont।
Add the second verb in its basic form. | दोस्रो क्रिया मूल रूपमा थप्नुहोस्।
Negative: the sandwich holds only aller: je ne vais pas sortir. | नकारात्मक: स्यान्डविचले aller मात्र बेर्छ: je ne vais pas sortir।
Reflexive: je vais me reposer. | आफैंमाथि: je vais me reposer।`),
        why: t('The future is imagined as a place you walk to: "I am going to…". English uses the same picture. It lets you speak about the future with no new endings.', 'भविष्यलाई हिँडेर पुग्ने ठाउँ जस्तै सोचिन्छ: "म … गर्न जाँदैछु"। नयाँ अन्त्य नसिकी भविष्य भन्न मिल्छ।'),
        table: rows(`je vais manger | I am going to eat | म खान लागेको छु
tu vas voir | you are going to see | तिमी देख्नेछौ
on va partir | we are going to leave | हामी जान लागेका छौं
vous allez comprendre | you are going to understand | तपाईं बुझ्नुहुनेछ
demain / la semaine prochaine | tomorrow / next week | भोलि / अर्को हप्ता`),
        ex: rows(`Je vais passer le TEF en juin. | I am going to take the TEF in June. | म जुनमा TEF दिँदैछु।
Il va pleuvoir. | It is going to rain. | पानी पर्न लागेको छ।
Nous allons déménager à Québec. | We are going to move to Québec City. | हामी क्युबेक सिटी सर्दैछौं।
Elle ne va pas venir ce soir. | She is not going to come tonight. | उनी आज साँझ आउँदिनन्।`),
        pic: { k: 'timeline', past: "j'ai mangé", now: 'je mange', future: 'je vais manger' },
        memo: t('aller = your feet 👣 walking toward the action.', 'aller = कामतिर हिँड्ने तपाईंका खुट्टा 👣।'),
        tips: texts(`One small set (vais, vas, va, allons, allez, vont) + any verb = the whole future. | सानो सूची (vais, vas, va, allons, allez, vont) + कुनै क्रिया = पूरै भविष्य।
End your exam text with a plan: "L'année prochaine, je vais…" It shows a second tense. | परीक्षाको लेख योजनाले अन्त्य: "L'année prochaine, je vais…" अर्को काल देखिन्छ।`),
        wrong: wrong(`je vais à manger | je vais manger | No à before the verb. | क्रियाअघि à हुँदैन।
je vais mange | je vais manger | Basic form. | मूल रूप।`),
        quiz: quiz(`Nous ___ voyager. | = | allons | vont | sommes | aller + infinitive. | aller + मूल क्रिया।
Il va ___ . | = | pleuvoir | pleut | plu | Infinitive. | मूल क्रिया।
Negative of "je vais sortir": | "je vais sortir" को नकारात्मक: | je ne vais pas sortir | je vais ne sortir pas | je ne vais sortir pas | Wrap aller. | aller लाई बेर्नुहोस्।`),
        more: '/lesson/a1-aller-faire',
      },
      {
        id: 'passe-compose', emoji: '⏪', fr: 'Le passé composé (premiers pas)', en: 'The past: first steps', np: 'भूतकाल: पहिलो पाइला',
        what: t('To say what you did: avoir or être + past participle. At A1, learn the pattern and the most useful sentences.', 'के गर्नुभयो भन्न: avoir वा être + past participle। A1 मा ढाँचा र उपयोगी वाक्य सिक्नुहोस्।'),
        formula: lines(`j'#s + ai#v + mang-é#v
je#s + suis#v + all-é (-e)#v`),
        how: texts(`Most verbs: avoir + participle: j'ai travaillé. | धेरै क्रिया: avoir + participle: j'ai travaillé।
Participle: -er → -é, -ir → -i, -re → -u: mangé, fini, vendu. | Participle: -er → -é, -ir → -i, -re → -u: mangé, fini, vendu।
Learn: fait (done), pris (taken), eu (had), été (been), vu (seen). | कण्ठ: fait (गरेको), pris (लिएको), eu (भएको), été (भएको), vu (देखेको)।
Coming and going verbs, and reflexives, take être and agree: elle est allée, ils sont partis. | आउजाउ र आफैंमाथिका क्रिया être सँग, र मिल्छन्: elle est allée, ils sont partis।
Negative: je n'ai pas mangé. | नकारात्मक: je n'ai pas mangé।`),
        why: t('"I have the work finished" slowly became "I have finished the work". You HAVE the result, so avoir. With going and coming, YOU are changed: you ARE gone, so être, and the ending agrees with you. Compare: म गएको छु.', '"मसँग सकिएको काम छ" बिस्तारै "मैले काम सकेँ" बन्यो। नतिजा सँग छ, त्यसैले avoir। जाने-आउनेमा तपाईं आफैं बदलिनुहुन्छ, त्यसैले être। तुलना: म गएको छु।'),
        table: rows(`j'ai travaillé | I worked | मैले काम गरेँ
tu as fini | you finished | तिमीले सक्यौ
il a vendu | he sold | उसले बेच्यो
nous avons fait | we did | हामीले गर्‍यौं
elle est allée | she went | उनी गइन्
ils sont arrivés | they arrived | उनीहरू आइपुगे
je suis né / née | I was born (man / woman) | म जन्मेँ`),
        ex: rows(`Hier, j'ai travaillé dix heures. | Yesterday I worked ten hours. | हिजो मैले दस घण्टा काम गरेँ।
Je suis arrivé au Canada en 2024. | I arrived in Canada in 2024. (man) | म २०२४ मा क्यानडा आइपुगेँ।
Tu as mangé ? | Have you eaten? | तिमीले खायौ?
Je n'ai pas compris. | I did not understand. | मैले बुझिनँ।`),
        pic: { k: 'timeline', past: "j'ai mangé", now: 'je mange', future: 'je vais manger' },
        memo: t('être verbs live in a house 🏠: you arrive, enter, go up, come down, stay, go out, leave. Being born and dying happen there too. Everything else uses avoir.', 'être का क्रिया घरमा 🏠: आइपुग्ने, पस्ने, माथि जाने, तल झर्ने, बस्ने, निस्कने, जाने। जन्म र मृत्यु पनि। अरू सबै avoir।'),
        tips: texts(`A1 minimum: five sentences about yesterday and one about your arrival in Canada. Learn them whole. | A1 का लागि: हिजोका पाँच वाक्य र क्यानडा आएको एउटा वाक्य। पूरै कण्ठ गर्नुहोस्।
je mange / j'ai mangé: listen for the "é" at the end. | je mange / j'ai mangé: अन्त्यको "ए" सुन्नुहोस्।`),
        wrong: wrong(`J'ai allé | Je suis allé(e) | aller takes être. | aller सँग être।
Je mangé hier | J'ai mangé hier | Two parts are needed. | दुई भाग चाहिन्छ।`),
        quiz: quiz(`Hier, j'___ travaillé. | = | ai | suis | est | travailler takes avoir. | travailler सँग avoir।
Elle est ___ (aller) | = | allée | allé | aller | With être, agree: -e. | être सँग मिल्छ: -e।
Participle of "finir": | "finir" को participle: | fini | finé | finu | -ir → -i. | -ir → -i।`),
      },
      {
        id: 'toniques', emoji: '💥', fr: 'Moi, toi, lui, elle…', en: 'Strong pronouns', np: 'जोड दिने सर्वनाम',
        what: t('Special forms of "me, you, him" used alone, after small words, or to insist.', '"म, तिमी, ऊ" का विशेष रूप: एक्लै, साना शब्दपछि वा जोड दिन।'),
        formula: lines(`avec / pour / chez#x + moi#s
moi,#s + je#s + travaille#v`),
        how: texts(`je → moi, tu → toi, il → lui, elle → elle, nous → nous, vous → vous, ils → eux, elles → elles. | je → moi, tu → toi, il → lui, elle → elle, nous → nous, vous → vous, ils → eux, elles → elles।
After avec, pour, chez, sans, de: avec moi. | avec, pour, chez, sans, de पछि: avec moi।
Alone or after c'est: Qui ? Moi ! C'est lui. | एक्लै वा c'est पछि: Qui ? Moi ! C'est lui।
Me too: moi aussi. Me neither: moi non plus. | म पनि: moi aussi। म पनि (होइन): moi non plus।`),
        why: t('je is weak: it cannot stand without a verb. When you need a word that can stand on its own feet, French uses the strong form. In Nepali "म" does both jobs.', 'je कमजोर छ: क्रिया बिना उभिन सक्दैन। एक्लै उभिने शब्द चाहिँदा बलियो रूप आउँछ। नेपालीमा "म" ले दुवै काम गर्छ।'),
        table: rows(`moi | me | म, मलाई
toi | you | तिमी
lui | him | ऊ (पुरुष)
elle | her | ऊ (महिला)
nous / vous | us / you | हामी / तपाईं
eux | them (men, mixed) | उनीहरू
elles | them (women) | उनीहरू (महिला)
moi aussi | me too | म पनि`),
        ex: rows(`Tu viens avec moi ? | Are you coming with me? | तिमी मसँग आउँछौ?
Ce café est pour elle. | This coffee is for her. | यो कफी उनका लागि हो।
Moi, je préfère le thé. | Me, I prefer tea. | मलाई चाहिँ चिया मन पर्छ।
J'aime le hockey. — Moi aussi ! | I like hockey. — Me too! | मलाई हकी मन पर्छ। — मलाई पनि!`),
        pic: { k: 'icons', items: [['🙋', 'moi', 'me', 'म'], ['🫵', 'toi', 'you', 'तिमी'], ['👨', 'lui', 'him', 'ऊ'], ['👩', 'elle', 'her', 'उनी'], ['👨‍👩‍👦', 'eux', 'them', 'उनीहरू'], ['👭', 'elles', 'them, women', 'उनीहरू (महिला)']] },
        memo: t('Only four are new: moi, toi, lui, eux. The other four you already know.', 'नयाँ चार मात्र: moi, toi, lui, eux। बाँकी चार जानिसक्नुभयो।'),
        tips: texts(`"Et vous ?" after every answer keeps the conversation alive: "Je vais bien. Et vous ?" | हरेक जवाफपछि "Et vous ?" ले कुराकानी चलाउँछ: "Je vais bien. Et vous ?"
Nepali "चाहिँ" (म चाहिँ…) = Moi, je… | नेपालीको "म चाहिँ…" = Moi, je…`),
        wrong: wrong(`avec je | avec moi | Strong form after avec. | avec पछि बलियो रूप।
Moi travaille | Moi, je travaille | je must stay with the verb. | क्रियासँग je चाहिन्छ।`),
        quiz: quiz(`C'est pour ___ . (him) | C'est pour ___ . (उसका लागि, पुरुष) | lui | il | le | After pour: strong form. | pour पछि बलियो रूप।
chez ___ (them) | chez ___ (उनीहरूको घर) | eux | ils | leurs | ils → eux. | ils → eux।
"Me too!" | "म पनि!" | Moi aussi ! | Je aussi ! | Moi non plus ! | moi aussi = me too. | moi aussi = म पनि।`),
        more: '/lesson/a1-pronoms-sujets',
      },
      {
        id: 'connecteurs', emoji: '🔗', fr: 'Et, mais, parce que, donc', en: 'Linking words', np: 'जोड्ने शब्द',
        what: t('Small words that join ideas and make short sentences sound natural.', 'विचार जोड्ने साना शब्द, जसले छोटा वाक्यलाई स्वाभाविक बनाउँछन्।'),
        formula: lines(`idea 1#o + parce que#x + reason#o
idea 1#o + donc#x + result#o`),
        how: texts(`Add: et (and), aussi (also). Choose: ou (or). Contrast: mais (but). | थप्ने: et (र), aussi (पनि)। छान्ने: ou (वा)। विपरीत: mais (तर)।
Reason: parce que (qu' before a vowel). Result: donc, alors. | कारण: parce que (स्वरअघि qu')। नतिजा: donc, alors।
Order: d'abord, ensuite, après, enfin. | क्रम: d'abord, ensuite, après, enfin।
Goal: pour + basic verb: pour travailler. | उद्देश्य: pour + मूल क्रिया: pour travailler।`),
        why: t('Lists of short sentences sound like a robot. A link tells the listener how two ideas relate, so examiners look for them. parce que is literally "by this that", close to Nepali किनभने.', 'छोटा वाक्यको सूची रोबोट जस्तो सुनिन्छ। जोड्ने शब्दले दुई विचारको सम्बन्ध बताउँछ, त्यसैले परीक्षकले खोज्छन्। parce que = किनभने।'),
        table: rows(`et | and | र
ou | or | वा
mais | but | तर
parce que | because | किनभने
donc | so, therefore | त्यसैले
pour + verb | in order to | … गर्न
d'abord | first | पहिले
ensuite, après | then, after | त्यसपछि
enfin | finally | अन्त्यमा`),
        ex: rows(`J'apprends le français parce que je veux vivre au Québec. | I am learning French because I want to live in Québec. | म फ्रेन्च सिक्दैछु किनभने म क्युबेकमा बस्न चाहन्छु।
Je suis fatigué, mais je suis content. | I am tired, but I am happy. | म थकित छु, तर खुसी छु।
Il pleut, donc je prends le bus. | It is raining, so I take the bus. | पानी परेको छ, त्यसैले म बस चढ्छु।
D'abord, je mange ; ensuite, je travaille. | First I eat, then I work. | पहिले खान्छु, त्यसपछि काम गर्छु।`),
        pic: { k: 'icons', items: [['➕', 'et', 'and', 'र'], ['🔀', 'ou', 'or', 'वा'], ['↩️', 'mais', 'but', 'तर'], ['⬅️', 'parce que', 'because: looks back at the reason', 'किनभने: कारणतिर'], ['➡️', 'donc', 'so: looks forward to the result', 'त्यसैले: नतिजातिर'], ['🎯', 'pour', 'goal', 'उद्देश्य']] },
        memo: t('parce que looks back ⬅️ (why?). donc looks forward ➡️ (so what?).', 'parce que पछाडि हेर्छ ⬅️ (किन?)। donc अगाडि हेर्छ ➡️ (त्यसैले के?)।'),
        tips: texts(`The 3-link rule: put one mais, one parce que and one donc in every text you write. | ३-जोड नियम: हरेक लेखमा एउटा mais, एउटा parce que, एउटा donc।
ou (or) has no accent. où (where) has one. | ou (वा) मा accent छैन। où (कहाँ) मा छ।`),
        wrong: wrong(`parce que il pleut | parce qu'il pleut | que → qu' before a vowel. | स्वरअघि que → qu'।
pour je travaille | pour travailler | pour + basic verb. | pour + मूल क्रिया।`),
        quiz: quiz(`Je reste ici ___ il neige. | = | parce qu' | donc | mais | The snow is the reason. | हिउँ कारण हो।
J'ai faim, ___ je mange. | = | donc | parce que | ou | Eating is the result. | खानु नतिजा हो।
Il est riche, ___ il n'est pas heureux. | = | mais | donc | et donc | Contrast. | विपरीत।`),
        more: '/lesson/a1-petits-mots',
      },
      {
        id: 'comparer', emoji: '⚖️', fr: 'Plus, moins, aussi… que', en: 'Comparing', np: 'तुलना गर्ने',
        what: t('Say that something is more, less or equally big, cheap, good…', 'केही बढी, कम वा उत्तिकै ठूलो, सस्तो, राम्रो छ भन्ने।'),
        formula: lines(`plus#x + grand#a + que#x + Paul#n
moins#x + cher#a + que#x + le taxi#n
aussi#x + grand#a + que#x + moi#s`),
        how: texts(`Put plus, moins or aussi before the adjective, and que after it. | विशेषणअघि plus, moins वा aussi, पछाडि que।
The adjective still agrees with the first thing: Maya est plus grande que Paul. | विशेषण पहिलो वस्तुसँग मिल्छ: Maya est plus grande que Paul।
Irregular: bon → meilleur (better). bien → mieux (better, for actions). | अनियमित: bon → meilleur। bien → mieux (कामका लागि)।`),
        why: t('English adds -er (bigger); French always uses a separate word, one system for all adjectives. Nepali puts "भन्दा" after the second noun (पलभन्दा ठूलो); French que goes before it.', 'अंग्रेजीमा -er (bigger), फ्रेन्चमा सधैं छुट्टै शब्द। नेपालीमा "भन्दा" दोस्रो नामपछि (पलभन्दा ठूलो), फ्रेन्चमा que अघि।'),
        table: rows(`plus cher que | more expensive than | …भन्दा महँगो
moins cher que | less expensive than | …भन्दा सस्तो
aussi cher que | as expensive as | …जत्तिकै महँगो
meilleur que | better than (noun) | …भन्दा राम्रो
mieux que | better than (action) | …भन्दा राम्ररी`),
        ex: rows(`Le bus est moins cher que le taxi. | The bus is cheaper than the taxi. | बस ट्याक्सीभन्दा सस्तो छ।
Toronto est plus grande que Québec. | Toronto is bigger than Québec City. | टोरन्टो क्युबेक सिटीभन्दा ठूलो छ।
Ma sœur est aussi grande que moi. | My sister is as tall as me. | मेरी बहिनी मजत्तिकै अग्ली छिन्।
Ce café est meilleur. | This coffee is better. | यो कफी अझ मीठो छ।`),
        pic: { k: 'scale', rows: [['+', 'plus grand que', 'bigger than', '…भन्दा ठूलो'], ['=', 'aussi grand que', 'as big as', '…जत्तिकै ठूलो'], ['−', 'moins grand que', 'less big than', '…भन्दा कम ठूलो']] },
        memo: t('Maths signs: plus +, aussi =, moins −. que = भन्दा.', 'गणितका चिन्ह: plus +, aussi =, moins −। que = भन्दा।'),
        tips: texts(`Compare your old city and your new one in five sentences. It is a favourite exam topic. | पुरानो र नयाँ सहरको तुलना पाँच वाक्यमा गर्नुहोस्। परीक्षामा मनपर्ने विषय।
After que use strong pronouns: que moi, que lui, qu'eux. | que पछि बलियो सर्वनाम: que moi, que lui, qu'eux।`),
        wrong: wrong(`plus bon | meilleur | "Better" has its own word. | "अझ राम्रो" को छुट्टै शब्द।
plus grand de moi | plus grand que moi | que, not de. | que, de होइन।`),
        quiz: quiz(`Le train est ___ rapide que le bus. (+) | = | plus | moins | aussi | + = plus. | + = plus।
"better" for a noun: | नामका लागि "अझ राम्रो": | meilleur | mieux | plus bon | bon → meilleur. | bon → meilleur।
Il est plus grand que ___ . (me) | Il est plus grand que ___ . (म) | moi | je | mon | Strong pronoun after que. | que पछि बलियो सर्वनाम।`),
      },
      {
        id: 'imperatif', emoji: '📣', fr: "L'impératif", en: 'Orders, advice and directions', np: 'आदेश, सल्लाह र बाटो बताउने',
        what: t('Tell someone to do something: turn left, wait, come in!', 'कसैलाई केही गर्न भन्ने: बायाँ मोड, पर्ख, भित्र आऊ!'),
        formula: lines(`tu tournes#v → tourne !#v
vous tournez#v → tournez !#v
ne#x + tournez#v + pas#x`),
        how: texts(`Take the present form and drop the subject: vous tournez → tournez ! | वर्तमान रूप लिएर कर्ता हटाउनुहोस्: vous tournez → tournez !
With tu, -er verbs also lose the -s: tu tournes → tourne ! | tu सँग -er क्रियाको -s पनि हट्छ: tu tournes → tourne !
nous form = let's: allons-y ! | nous रूप = गरौं: allons-y !
Negative: ne … pas around it: ne fumez pas. | नकारात्मक: ne … pas: ne fumez pas।`),
        why: t('You are looking at the person, so saying "you" is not needed. Nepali does the same: बस्नुहोस्, आऊ. This is the one time French drops the subject.', 'व्यक्ति अगाडि नै छ, त्यसैले "तिमी" भन्नुपर्दैन। नेपालीमा पनि: बस्नुहोस्, आऊ। फ्रेन्चमा कर्ता हट्ने अवसर यही हो।'),
        table: rows(`entrez ! | come in! | भित्र आउनुहोस्!
attends ! | wait! (tu) | पर्ख!
allez tout droit | go straight ahead | सिधा जानुहोस्
tournez à gauche | turn left | बायाँ मोड्नुहोस्
prenez la première rue | take the first street | पहिलो बाटो लिनुहोस्
allons-y ! | let's go! | जाऔं!`),
        ex: rows(`Tournez à droite après la banque. | Turn right after the bank. | बैंकपछि दायाँ मोड्नुहोस्।
Signez ici, s'il vous plaît. | Sign here, please. | कृपया यहाँ सही गर्नुहोस्।
N'oublie pas ton passeport ! | Do not forget your passport! | राहदानी नबिर्स!
Prenez deux comprimés par jour. | Take two tablets a day. | दिनको दुई चक्की खानुहोस्।`),
        pic: { k: 'icons', items: [['⬆️', 'allez tout droit', 'straight', 'सिधा'], ['⬅️', 'tournez à gauche', 'left', 'बायाँ'], ['➡️', 'tournez à droite', 'right', 'दायाँ'], ['🛑', 'arrêtez', 'stop', 'रोक्नुहोस्'], ['✍️', 'signez ici', 'sign here', 'सही गर्नुहोस्'], ['🚭', 'ne fumez pas', 'no smoking', 'धूम्रपान नगर्नुहोस्']] },
        memo: t('droit (straight) and droite (right) differ by one e. The e adds a t sound, and with the T you Turn.', 'droit (सिधा) र droite (दायाँ) मा एउटा e को फरक। e ले t बोलाउँछ, र T = Turn (मोड)।'),
        tips: texts(`An order + s'il vous plaît = a polite request. | आदेश + s'il vous plaît = शिष्ट अनुरोध।
Read signs in shops and on the street: poussez (push), tirez (pull), attendez ici. | पसल र सडकका सङ्केत पढ्नुहोस्: poussez (धकेल्नुहोस्), tirez (तान्नुहोस्), attendez ici।`),
        wrong: wrong(`Tournes à gauche ! | Tourne à gauche ! | -er verbs drop -s with tu. | tu सँग -er को -s हट्छ।
Vous signez ici ! (as an order) | Signez ici ! | No subject in an order. | आदेशमा कर्ता हुँदैन।`),
        quiz: quiz(`To a stranger: ___ tout droit. | अपरिचितलाई: ___ tout droit. | Allez | Va | Vas | vous form. | vous रूप।
To a friend: ___ ! (écouter) | साथीलाई: ___ ! (écouter) | Écoute | Écoutes | Écoutez | No -s with -er verbs. | -er मा -s छैन।
tournez à droite = | = | turn right | go straight | turn left | droite = right. | droite = दायाँ।`),
      },
    ],
  },
]
