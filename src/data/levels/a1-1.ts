// A1, part 1: sounds and first words, who I am
import { lines, quiz, rows, t, texts, wrong, type TopicGroup } from './types'

export const a1Part1: TopicGroup[] = [
  {
    id: 'start', emoji: '👋', en: 'First sounds and first words', np: 'पहिलो आवाज र पहिलो शब्द',
    topics: [
      {
        id: 'alphabet', emoji: '🔤', fr: "L'alphabet et les accents", en: 'The alphabet and accents', np: 'वर्णमाला र accent चिन्ह',
        what: t('French uses the same 26 letters as English, plus small marks (accents) that change the sound or the meaning.', 'फ्रेन्चमा अंग्रेजीकै २६ अक्षर छन्, साथै साना चिन्ह (accent) छन् जसले आवाज वा अर्थ बदल्छन्।'),
        formula: lines(`e#o + ´#x = é#a
e#o + \`#x = è#a
c#o + ¸#x = ç#a`),
        how: texts(`é (accent aigu): closed sound, like "ए". The mark goes up: smile and say it short. | é (accent aigu): बन्द आवाज, "ए" जस्तै। चिन्ह माथि जान्छ: मुस्कुराएर छोटो भन्नुहोस्।
è and ê: open sound, like "e" in "bet". Open your mouth more. | è र ê: खुला आवाज, "bet" को "e" जस्तै। मुख अलि बढी खोल्नुहोस्।
ç (cédille): c says "s" before a, o, u: français, ça. | ç (cédille): a, o, u अगाडि c को आवाज "स" हुन्छ: français, ça।
On a and u, the accent mostly separates two words that sound the same: a (has) / à (at), ou (or) / où (where). | a र u मा accent ले प्रायः एउटै सुनिने दुई शब्द छुट्याउँछ: a (छ) / à (मा), ou (वा) / où (कहाँ)।`),
        why: t('Old French kept adding sounds to Latin letters that had no sign for them. Accents were added so the reader knows which "e" to say. The hat (ê, ô) often marks a lost "s": forêt = forest, hôpital = hospital.', 'ल्याटिन अक्षरमा फ्रेन्चका सबै आवाजका चिन्ह थिएनन्। कुन "e" भन्ने थाहा होस् भनेर accent थपियो। टोपी (ê, ô) ले प्रायः हराएको "s" देखाउँछ: forêt = forest, hôpital = hospital।'),
        table: rows(`le café | coffee | कफी
la mère | the mother | आमा
la forêt | the forest | जंगल
français | French | फ्रेन्च
où | where | कहाँ
Noël | Christmas | क्रिसमस`),
        ex: rows(`Mon nom s'écrit S-U-N-I-L. | My name is spelled S-U-N-I-L. | मेरो नाम S-U-N-I-L लेखिन्छ।
Comment ça s'écrit ? | How is that spelled? | यो कसरी लेखिन्छ?
É, accent aigu. | É, acute accent. | É, accent aigu।
Où est l'hôpital ? | Where is the hospital? | अस्पताल कहाँ छ?`),
        pic: { k: 'icons', items: [['↗️', 'é', 'goes up: closed, like ए', 'माथि जान्छ: बन्द, ए'], ['↘️', 'è', 'goes down: open mouth', 'तल झर्छ: मुख खुला'], ['🎩', 'ê', 'a hat: hides a lost "s"', 'टोपी: हराएको "s"'], ['🪝', 'ç', 'a hook: c becomes s', 'अंकुसे: c → स']] },
        memo: t('Up mark = lips up in a smile (é). Down mark = jaw goes down (è). A hat hides an old "s".', 'माथि जाने चिन्ह = मुस्कान (é)। तल झर्ने चिन्ह = बङ्गारा तल (è)। टोपीभित्र पुरानो "s" लुकेको छ।'),
        tips: texts(`G and J swap names compared with English: G is "jay-soft" (जे), J is "ji" (जि). Learn: "J'ai Gigi". | G र J को नाम अंग्रेजीको उल्टो हुन्छ: G = "जे", J = "जि"।
Spell your own full name aloud every morning. You need it at the bank, the clinic and in the exam. | हरेक बिहान आफ्नो पूरा नाम हिज्जे गरेर भन्नुहोस्। बैंक, क्लिनिक र परीक्षामा चाहिन्छ।`),
        wrong: wrong(`francais | français | Without ç, "ca" sounds like "ka". | ç बिना "ca" को आवाज "का" हुन्छ।
Ou est Maya ? | Où est Maya ? | ou = or, où = where. | ou = वा, où = कहाँ।`),
        quiz: quiz(`Which word means "where"? | "कहाँ" कुन हो? | où | ou | on | The accent on où separates it from ou (or). | où को accent ले ou (वा) बाट छुट्याउँछ।
Why does "français" have ç? | "français" मा किन ç छ? | so c sounds like s | so c sounds like k | to show plural | Before a, o, u a normal c sounds like k. | a, o, u अगाडि साधारण c को आवाज "क" हुन्छ।
The hat in "forêt" often shows a lost… | "forêt" को टोपीले के हराएको देखाउँछ? | s | t | r | forêt = forest: the s disappeared. | forêt = forest: s हरायो।`),
        more: '/lesson/a1-alphabet',
      },
      {
        id: 'sons', emoji: '🔇', fr: 'Les lettres muettes et la liaison', en: 'Silent letters and linking', np: 'नबोलिने अक्षर र आवाज जोड्ने',
        what: t('Most last consonants are written but not said. When the next word starts with a vowel, some of them wake up and link the two words.', 'धेरैजसो अन्तिम व्यञ्जन लेखिन्छ तर बोलिँदैन। अर्को शब्द स्वरबाट सुरु भए केही अक्षर ब्युँझिएर दुई शब्द जोड्छन्।'),
        formula: lines(`petit#o → peti#a
les#x + amis#n → lé-z-ami#a`),
        how: texts(`Do not say final -s, -t, -d, -x, -p: Paris, petit, grand, deux, beaucoup. | अन्तिम -s, -t, -d, -x, -p नभन्नुहोस्: Paris, petit, grand, deux, beaucoup।
Often say final C, R, F, L (the letters in "CaReFuL"): avec, bonjour, neuf, hôtel. But the -er of verbs is just "é": parler. | अन्तिम C, R, F, L प्रायः भन्नुहोस् ("CaReFuL"): avec, bonjour, neuf, hôtel। तर क्रियाको -er = "ए": parler।
Final -e is silent, but it lets the consonant before it sound: petit (no t) / petite (t). | अन्तिम -e बोलिँदैन, तर अगाडिको व्यञ्जन बोल्न दिन्छ: petit (t छैन) / petite (t)।
Before a vowel, link: s and x sound like z, d sounds like t: les‿enfants, grand‿homme. | स्वरअघि जोड्नुहोस्: s र x को आवाज "ज" (z), d को "त": les‿enfants, grand‿homme।`),
        why: t('Long ago these letters were spoken. Speech became shorter, but the spelling stayed. Linking keeps the old sound because French likes consonant + vowel, with no gap between words.', 'पहिले यी अक्षर बोलिन्थे। बोली छोटो भयो, हिज्जे उही रह्यो। फ्रेन्चलाई व्यञ्जन + स्वर मन पर्छ, त्यसैले जोड्दा पुरानो आवाज फर्कन्छ।'),
        table: rows(`les amis | the friends (lé-z-ami) | साथीहरू
vous avez | you have (vou-z-avé) | तपाईंसँग छ
un enfant | a child (un-n-enfant) | एउटा बच्चा
petit | small, masculine: t is silent | सानो: t बोलिँदैन
petite | small, feminine: t is said | सानी: t बोलिन्छ`),
        ex: rows(`Les enfants sont petits. | The children are small. | बच्चाहरू साना छन्।
Vous avez un appartement ? | Do you have an apartment? | तपाईंसँग अपार्टमेन्ट छ?
Nous habitons à Montréal. | We live in Montréal. | हामी मोन्ट्रियलमा बस्छौं।
Ils ont deux enfants. | They have two children. | उनीहरूका दुई बच्चा छन्।`),
        pic: { k: 'links' },
        memo: t('The last letter is asleep 😴. A vowel next door knocks and wakes it up.', 'अन्तिम अक्षर सुतेको छ 😴। छेउको स्वरले ढोका ढकढक्याएर उठाउँछ।'),
        tips: texts(`CaReFuL: the final letters C, R, F, L are usually spoken. | CaReFuL: अन्तिम C, R, F, L प्रायः बोलिन्छन्।
Never link after "et" (and): un café et / un thé. | "et" (र) पछि कहिल्यै नजोड्नुहोस्: un café et / un thé।`),
        wrong: wrong(`Pari-s | Pari(s) | The final s of Paris is silent. | Paris को अन्तिम s बोलिँदैन।
ils sont for "they have" | ils‿ont | "z" = have (ont), "s" = are (sont). | "ज" (z) = छ (ont), "स" = हुन् (sont)।`),
        quiz: quiz(`In "les enfants", the s sounds like… | "les enfants" मा s को आवाज… | z | s | silent | s between two vowel sounds links as z. | स्वरअघि जोडिँदा s = "ज" (z)।
Which final letter do you hear? | कुन शब्दको अन्तिम अक्षर बोलिन्छ? | avec | petit | Paris | beaucoup | C is one of the CaReFuL letters. | C, CaReFuL अक्षरमध्ये एक हो।
Where is the t spoken? | t कहाँ बोलिन्छ? | petite | petit | et | The final e lets the t sound. | अन्तिम e ले t बोल्न दिन्छ।`),
        more: '/lesson/a1-liaison',
      },
      {
        id: 'saluer', emoji: '👋', fr: 'Saluer et être poli', en: 'Greetings and polite words', np: 'अभिवादन र शिष्ट शब्द',
        what: t('The small words that open and close every conversation: hello, please, thank you, goodbye.', 'हरेक कुराकानी सुरु र अन्त्य गर्ने साना शब्द: नमस्ते, कृपया, धन्यवाद, बिदा।'),
        formula: lines(`Bonjour#o + madame / monsieur#n
Je m'appelle#v + Maya#n`),
        how: texts(`Say "Bonjour" first, always, before you ask anything. Add madame or monsieur. | केही सोध्नुअघि सधैं पहिले "Bonjour" भन्नुहोस्। madame वा monsieur थप्नुहोस्।
Day: bonjour. Evening: bonsoir. Going to bed: bonne nuit. Friends: salut. | दिउँसो: bonjour। साँझ: bonsoir। सुत्ने बेला: bonne nuit। साथी: salut।
Please: s'il vous plaît (vous) / s'il te plaît (tu). | कृपया: s'il vous plaît (vous) / s'il te plaît (tu)।`),
        why: t('Bonjour is just "bon" (good) + "jour" (day), glued together. S\'il vous plaît means "if it pleases you". In French culture, skipping bonjour feels rude, like skipping नमस्ते.', 'Bonjour = "bon" (राम्रो) + "jour" (दिन)। S\'il vous plaît = "यदि तपाईंलाई मन पर्छ भने"। bonjour नभन्नु नमस्ते नगरे जस्तै अशिष्ट लाग्छ।'),
        table: rows(`Bonjour | Hello, good day | नमस्ते
Bonsoir | Good evening | शुभ साँझ
Merci beaucoup | Thank you very much | धेरै धन्यवाद
De rien | You are welcome | केही छैन, स्वागत छ
Bienvenue | You are welcome (Québec); welcome | स्वागत छ
Pardon / Excusez-moi | Sorry / Excuse me | माफ गर्नुहोस्
Au revoir | Goodbye | फेरि भेटौंला
Bonne journée | Have a good day | दिन शुभ रहोस्`),
        ex: rows(`Bonjour madame, je m'appelle Maya. | Hello ma'am, my name is Maya. | नमस्ते म्याडम, मेरो नाम माया हो।
Comment allez-vous ? | How are you? (polite) | तपाईंलाई कस्तो छ?
Ça va bien, merci. Et vous ? | I am fine, thanks. And you? | ठीक छ, धन्यवाद। अनि तपाईंलाई?
Un café, s'il vous plaît. | A coffee, please. | एउटा कफी, कृपया।`),
        pic: { k: 'icons', items: [['☀️', 'Bonjour', 'day', 'दिउँसो'], ['🌆', 'Bonsoir', 'evening', 'साँझ'], ['🛏️', 'Bonne nuit', 'bedtime only', 'सुत्ने बेला मात्र'], ['✌️', 'Salut', 'friends: hi and bye', 'साथी: भेट्दा र छुट्टिँदा']] },
        memo: t('Follow the sun: jour (sun up), soir (sun down), nuit (in bed).', 'घाम हेर्नुहोस्: jour (घाम छ), soir (घाम डुब्यो), nuit (ओछ्यानमा)।'),
        tips: texts(`Magic order in any shop: Bonjour → question → s'il vous plaît → merci → bonne journée. | पसलमा जादुई क्रम: Bonjour → प्रश्न → s'il vous plaît → merci → bonne journée।
In the speaking exam, start with bonjour and end with merci, au revoir. | बोल्ने परीक्षा bonjour बाट सुरु र merci, au revoir ले अन्त्य गर्नुहोस्।`),
        wrong: wrong(`Bonne nuit (arriving at 7 pm) | Bonsoir | Bonne nuit is only for going to sleep. | Bonne nuit सुत्ने बेला मात्र।
Je m'appelle est Maya | Je m'appelle Maya | "m'appelle" is already the verb. | "m'appelle" नै क्रिया हो, est चाहिँदैन।`),
        quiz: quiz(`You enter an office at 7 pm. You say… | साँझ ७ बजे कार्यालय पस्दा… | Bonsoir | Bonne nuit | Au revoir | Bonsoir is the evening hello. | साँझको अभिवादन bonsoir हो।
"Please" to a bank worker: | बैंक कर्मचारीलाई "कृपया": | s'il vous plaît | s'il te plaît | de rien | Strangers get vous. | अपरिचितलाई vous।
Reply to "Merci": | "Merci" को जवाफ: | De rien | Bonjour | Pardon | De rien = it is nothing. | De rien = केही छैन।`),
        more: '/lesson/u01',
      },
      {
        id: 'tu-vous', emoji: '🤝', fr: 'Tu ou vous ?', en: 'Two words for "you"', np: '"तिमी" कि "तपाईं"?',
        what: t('French has two words for "you", just like Nepali: tu = तिमी, vous = तपाईं. Vous is also "you all".', 'नेपालीजस्तै फ्रेन्चमा दुई "you" छन्: tu = तिमी, vous = तपाईं। धेरै जनालाई पनि vous।'),
        formula: lines(`tu#s + verb with -s#v
vous#s + verb with -ez#v`),
        how: texts(`One friend, child or family member: tu. | एक जना साथी, बच्चा वा परिवार: tu।
Stranger, boss, office, older person: vous. | अपरिचित, हाकिम, कार्यालय, ठूलाबडा: vous।
Two or more people, even friends: always vous. | दुई वा बढी जना, साथी भए पनि: सधैं vous।`),
        why: t('Speaking to one person as if they were many shows respect. Nepali also has a respectful form (तपाईं), so your instinct is already right.', 'एक जनालाई धेरै जना जस्तै सम्बोधन गर्नु आदर हो। नेपालीमा तपाईं/हजुर भन्ने बानी छ, त्यसैले तपाईंको अनुमान प्रायः सही हुन्छ।'),
        table: rows(`tu parles | you speak (one friend) | तिमी बोल्छौ
vous parlez | you speak (polite or many) | तपाईं बोल्नुहुन्छ
tu es | you are | तिमी हौ
vous êtes | you are | तपाईं हुनुहुन्छ`),
        ex: rows(`Tu habites où ? | Where do you live? (friend) | तिमी कहाँ बस्छौ?
Vous habitez où ? | Where do you live? (polite) | तपाईं कहाँ बस्नुहुन्छ?
Les enfants, vous êtes prêts ? | Children, are you ready? | बच्चाहरू, तिमीहरू तयार छौ?
On peut se tutoyer ? | Can we say "tu" to each other? | हामी "तिमी" भन्न सक्छौं?`),
        pic: { k: 'tree', q: t('Who am I talking to?', 'म कोसँग बोल्दैछु?'), branches: [{ on: t('One friend, child, family', 'एक साथी, बच्चा, परिवार'), fr: 'tu', ex: 'Tu vas bien ?' }, { on: t('One stranger, boss, office', 'अपरिचित, हाकिम, कार्यालय'), fr: 'vous', ex: 'Vous allez bien ?' }, { on: t('Two or more people', 'दुई वा बढी जना'), fr: 'vous', ex: 'Vous allez bien ?' }] },
        memo: t('If you would say तपाईं, say vous. If you would say तिमी, say tu.', 'तपाईं भन्ने ठाउँमा vous। तिमी भन्ने ठाउँमा tu।'),
        tips: texts(`Not sure? Say vous. It is never rude. | निश्चित छैन? vous भन्नुहोस्। कहिल्यै अशिष्ट हुँदैन।
Exam: a letter to an office = vous everywhere. Do not mix tu and vous in one text. | परीक्षा: कार्यालयलाई पत्र = सबैतिर vous। एउटै लेखमा tu र vous नमिसाउनुहोस्।`),
        wrong: wrong(`Bonjour monsieur, tu vas bien ? | Bonjour monsieur, vous allez bien ? | Monsieur needs vous. | monsieur सँग vous।
vous parles | vous parlez | vous takes -ez. | vous सँग -ez।`),
        quiz: quiz(`To your doctor: | डाक्टरलाई: | vous | tu | il | A professional gets vous. | पेशेवर व्यक्तिलाई vous।
To two close friends: | दुई मिल्ने साथीलाई: | vous | tu | nous | More than one person is always vous. | एकभन्दा बढी = vous।
Vous ___ français ? | = | parlez | parles | parle | vous → -ez. | vous → -ez।`),
        more: '/lesson/u01',
      },
      {
        id: 'nombres', emoji: '🔢', fr: 'Les nombres', en: 'Numbers 0 to 100', np: 'अंक ० देखि १००',
        what: t('You need numbers for prices, phone numbers, age, time and addresses.', 'मूल्य, फोन नम्बर, उमेर, समय र ठेगानाका लागि अंक चाहिन्छ।'),
        formula: lines(`vingt#n + deux#n = vingt-deux (22)#a
soixante#n + dix#n = soixante-dix (70)#a
quatre#n + vingts#n = quatre-vingts (80)#a
quatre-vingt#n + dix#n = quatre-vingt-dix (90)#a`),
        how: texts(`Learn 0 to 16 by heart. 17, 18, 19 are dix-sept, dix-huit, dix-neuf (10+7, 10+8, 10+9). | ० देखि १६ कण्ठ गर्नुहोस्। १७, १८, १९ = dix-sept, dix-huit, dix-neuf (१०+७, १०+८, १०+९)।
21, 31, 41, 51, 61 use "et un": vingt et un. | २१, ३१, ४१, ५१, ६१ मा "et un": vingt et un।
70 = 60+10, 75 = 60+15, 80 = 4×20, 90 = 4×20+10, 99 = 4×20+19. | ७० = ६०+१०, ७५ = ६०+१५, ८० = ४×२०, ९० = ४×२०+१०, ९९ = ४×२०+१९।`),
        why: t('Part of old France counted in twenties, like fingers and toes. That is why 80 is still "four twenties". Belgium and Switzerland say septante (70) and nonante (90), but Canada uses the French way.', 'पुरानो फ्रान्सका केही ठाउँमा बीस-बीस गरेर गनिन्थ्यो (हात र खुट्टाका औंला)। त्यसैले ८० अझै "चार बीस" हो। बेल्जियम र स्विट्जरल्यान्डमा septante (70), nonante (90) भनिन्छ, तर क्यानडामा फ्रान्सकै तरिका।'),
        table: rows(`un, deux, trois, quatre, cinq | 1, 2, 3, 4, 5 | १, २, ३, ४, ५
six, sept, huit, neuf, dix | 6, 7, 8, 9, 10 | ६, ७, ८, ९, १०
onze, douze, treize | 11, 12, 13 | ११, १२, १३
quatorze, quinze, seize | 14, 15, 16 | १४, १५, १६
vingt, trente, quarante | 20, 30, 40 | २०, ३०, ४०
cinquante, soixante | 50, 60 | ५०, ६०
soixante-dix | 70 | ७०
quatre-vingts | 80 | ८०
quatre-vingt-dix | 90 | ९०
cent | 100 | १००`),
        ex: rows(`Ça coûte vingt-cinq dollars. | It costs 25 dollars. | यसको २५ डलर पर्छ।
J'habite au soixante-douze, rue King. | I live at 72 King Street. | म ७२ किङ स्ट्रिटमा बस्छु।
Ma mère a quatre-vingt-un ans. | My mother is 81. | मेरी आमा ८१ वर्षकी हुनुहुन्छ।
Il y a quatre-vingt-dix-neuf places. | There are 99 seats. | ९९ सिट छन्।`),
        pic: { k: 'machine', rows: [['60', '10', 'soixante-dix = 70'], ['4 × 20', '0', 'quatre-vingts = 80'], ['4 × 20', '10', 'quatre-vingt-dix = 90'], ['4 × 20', '19', 'quatre-vingt-dix-neuf = 99']] },
        memo: t('80 = four people. Each has 20 fingers and toes: 4 × 20.', '८० = चार जना मान्छे। हरेकका २० औंला: ४ × २०।'),
        tips: texts(`When you hear "soixante…" wait: it can be 60–69 or 70–79. When you hear "quatre-vingt…" it can be 80–99. | "soixante…" सुनेपछि पर्खनुहोस्: ६०–७९। "quatre-vingt…" = ८०–९९।
Read car plates and prices aloud in French. It trains your ear for the listening test. | गाडीका नम्बर र मूल्य फ्रेन्चमा पढ्नुहोस्। सुन्ने परीक्षाको तयारी हुन्छ।`),
        wrong: wrong(`septante (in Canada) | soixante-dix | Canada says soixante-dix. | क्यानडामा soixante-dix।
quatre-vingts-un | quatre-vingt-un | The -s disappears when another number follows. | पछाडि अर्को अंक आए -s हट्छ।`),
        quiz: quiz(`soixante-quinze = | = | 75 | 65 | 95 | 60 + 15. | ६० + १५।
92 = | = | quatre-vingt-douze | quatre-vingts-deux | soixante-douze | 80 + 12. | ८० + १२।
21 = | = | vingt et un | vingt-un | vingt-onze | "et" appears with un. | un सँग "et"।`),
        more: '/lesson/01-nombres',
      },
    ],
  },
  {
    id: 'moi', emoji: '🙋', en: 'Who I am', np: 'म को हुँ',
    topics: [
      {
        id: 'pronoms', emoji: '👥', fr: 'Je, tu, il, elle, on…', en: 'Subject pronouns', np: 'कर्ता सर्वनाम',
        what: t('Small words that say WHO does the action: I, you, he, she, we, they.', 'काम कसले गर्छ भन्ने साना शब्द: म, तिमी, ऊ, हामी, उनीहरू।'),
        formula: lines(`je#s + verb#v
Maya#n → elle#s
Maya et Sunil#n → ils#s`),
        how: texts(`Put the pronoun just before the verb. | सर्वनाम क्रियाको ठीक अगाडि राख्नुहोस्।
je becomes j' before a vowel or silent h: j'aime, j'habite. | स्वर वा नबोलिने h अगाडि je → j': j'aime, j'habite।
ils = all men, or men and women mixed. elles = only women. | ils = पुरुष मात्र वा मिसिएको समूह। elles = महिला मात्र।
on = we (in speech). Its verb is like il: on parle. | on = हामी (बोलीमा)। क्रिया il जस्तै: on parle।`),
        why: t('Nepali can drop "म" because the verb ending already tells who (जान्छु). In French parle, parles and parlent sound the same, so the pronoun must stay.', 'नेपालीमा "म" हटाउन मिल्छ किनकि क्रियाले नै बताउँछ (जान्छु)। फ्रेन्चमा parle, parles, parlent एउटै सुनिन्छ, त्यसैले सर्वनाम चाहिन्छ।'),
        table: rows(`je / j' | I | म
tu | you (friend) | तिमी
il | he, it | ऊ, उहाँ (पुरुष)
elle | she, it | ऊ, उहाँ (महिला)
on | we, people | हामी, मान्छेहरू
nous | we | हामी
vous | you (polite or many) | तपाईं, तिमीहरू
ils | they (men or mixed) | उनीहरू
elles | they (women only) | उनीहरू (महिला)`),
        ex: rows(`J'habite à Toronto. | I live in Toronto. | म टोरन्टोमा बस्छु।
Elle travaille à la banque. | She works at the bank. | उनी बैंकमा काम गर्छिन्।
On mange à midi. | We eat at noon. | हामी दिउँसो १२ बजे खान्छौं।
Ils parlent népalais. | They speak Nepali. | उनीहरू नेपाली बोल्छन्।`),
        pic: { k: 'icons', items: [['☝️', 'je', 'I', 'म'], ['👉', 'tu', 'you', 'तिमी'], ['👨', 'il', 'he', 'ऊ (पुरुष)'], ['👩', 'elle', 'she', 'ऊ (महिला)'], ['🧑‍🤝‍🧑', 'on / nous', 'we', 'हामी'], ['🫵', 'vous', 'you, polite or many', 'तपाईं'], ['👨‍👩‍👦', 'ils', 'they, mixed', 'उनीहरू'], ['👭', 'elles', 'they, women', 'उनीहरू (महिला)']] },
        memo: t('elle has "elle-gance", il is short. Add -s for more people: il → ils, elle → elles.', 'il छोटो, elle लामो। धेरै जना भए -s: il → ils, elle → elles।'),
        tips: texts(`Point with your finger while you say je, tu, il, elle, nous, vous, ils, elles. Your body remembers. | औंलाले देखाउँदै je, tu, il, elle… भन्नुहोस्। शरीरले सम्झन्छ।
Use "on" to speak faster and "nous" to write formally. | बोल्दा "on", औपचारिक लेखाइमा "nous"।`),
        wrong: wrong(`Je habite | J'habite | je + vowel sound = j'. | je + स्वर = j'।
Suis népalais. | Je suis népalais. | Never drop the subject. | कर्ता कहिल्यै नहटाउनुहोस्।
on parlons | on parle | on uses the il form. | on सँग il को रूप।`),
        quiz: quiz(`Maya et Sunil = | = | ils | elles | nous | Mixed group = ils. | मिसिएको समूह = ils।
___ aime le café. (I) | ___ aime le café. (म) | J' | Je | Tu | je loses its e before a vowel. | स्वरअघि je को e हट्छ।
"On parle" means… | "On parle" को अर्थ… | we speak | I speak | you speak | on = we in everyday French. | बोलीमा on = हामी।`),
        more: '/lesson/a1-pronoms-sujets',
      },
      {
        id: 'etre', emoji: '🪞', fr: 'Le verbe être', en: 'The verb "to be"', np: 'क्रिया être (हुनु)',
        what: t('être = am, is, are. Use it for name, nationality, job, feelings and where you are.', 'être = हुँ, हो, छ। नाम, राष्ट्रियता, पेशा, भावना र स्थानका लागि।'),
        formula: lines(`je#s + suis#v + népalais#a
il#s + est#v + à Toronto#o`),
        how: texts(`Choose the subject, then its form. There is no pattern, so learn all six together. | कर्ता छान्नुहोस्, अनि उसको रूप। ढाँचा छैन, छवटै सँगै कण्ठ गर्नुहोस्।
After être, put an adjective, a job or a place. | être पछि विशेषण, पेशा वा ठाउँ राख्नुहोस्।
The adjective matches the person: il est content, elle est contente. | विशेषण व्यक्तिसँग मिल्छ: il est content, elle est contente।`),
        why: t('être is irregular because it was built from more than one Latin verb. English is the same: be, am, was. The most used verbs keep the oddest shapes.', 'être एकभन्दा बढी ल्याटिन क्रिया मिलेर बनेको हो, त्यसैले अनियमित छ। अंग्रेजीमा पनि: be, am, was। धेरै प्रयोग हुने क्रिया नै सबैभन्दा अनियमित हुन्छन्।'),
        table: rows(`je suis | I am | म हुँ / छु
tu es | you are | तिमी हौ / छौ
il est / elle est | he is / she is | ऊ हो / छ
on est | we are | हामी हौं / छौं
nous sommes | we are | हामी हौं / छौं
vous êtes | you are | तपाईं हुनुहुन्छ
ils sont / elles sont | they are | उनीहरू हुन् / छन्`),
        ex: rows(`Je suis infirmière. | I am a nurse. | म नर्स हुँ।
Nous sommes à la clinique. | We are at the clinic. | हामी क्लिनिकमा छौं।
Tu es fatigué ? | Are you tired? | तिमी थकित छौ?
Ils sont en retard. | They are late. | उनीहरू ढिला भए।`),
        pic: { k: 'boot', forms: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'] },
        memo: t('es and est sound the same: "è". So by ear there are only five sounds: sui, è, som, èt, son.', 'es र est एउटै सुनिन्छ: "ए"। कानका लागि पाँचै आवाज: sui, è, som, èt, son।'),
        tips: texts(`Chant it with claps: suis-es-est / sommes-êtes-sont. Two groups of three. | ताली बजाउँदै: suis-es-est / sommes-êtes-sont। तीन-तीनका दुई समूह।
Say one true sentence about yourself with each form. | हरेक रूपमा आफ्नो बारेमा एउटा साँचो वाक्य भन्नुहोस्।`),
        wrong: wrong(`Je suis 30 ans | J'ai 30 ans | Age uses avoir, not être. | उमेरमा avoir, être होइन।
Je suis un infirmier | Je suis infirmier | No un / une before a job after être. | être पछि पेशाअघि un / une हुँदैन।`),
        quiz: quiz(`Nous ___ népalais. | = | sommes | êtes | sont | nous → sommes. | nous → sommes।
Vous ___ prêt ? | = | êtes | es | est | vous → êtes. | vous → êtes।
Ils ___ à la maison. | = | sont | ont | est | sont = are, ont = have. | sont = छन्, ont = सँग छ।`),
        more: '/lesson/a1-etre-avoir',
      },
      {
        id: 'nationalite', emoji: '🌏', fr: 'Les nationalités et les métiers', en: 'Nationalities and jobs', np: 'राष्ट्रियता र पेशा',
        what: t('Words for where you are from and what you do. They change for a man and a woman.', 'तपाईं कहाँको र के काम गर्ने भन्ने शब्द। पुरुष र महिलाका लागि फरक हुन्छन्।'),
        formula: lines(`il est#v + canadien#a
elle est#v + canadien#a + ne#x = canadienne#a`),
        how: texts(`Usual rule: add -e for a woman: népalais → népalaise. | सामान्य नियम: महिलाका लागि -e: népalais → népalaise।
-ien → -ienne: canadien → canadienne. | -ien → -ienne: canadien → canadienne।
-eur → -euse: vendeur → vendeuse. -er → -ère: infirmier → infirmière. | -eur → -euse: vendeur → vendeuse। -er → -ère: infirmier → infirmière।
Already ends in -e? No change: belge, dentiste, architecte. | पहिल्यै -e छ? परिवर्तन छैन: belge, dentiste, architecte।`),
        why: t('The extra -e is a signal: "pronounce the last consonant". So népalais (silent s) becomes népalaise (z sound), and the listener knows it is a woman. Nepali does it with vowels: नेपाली केटो राम्रो / केटी राम्री.', 'थपिएको -e ले "अन्तिम व्यञ्जन बोल" भन्छ। népalais (s मौन) → népalaise ("ज" (z))। नेपालीमा राम्रो / राम्री जस्तै।'),
        table: rows(`népalais / népalaise | Nepali | नेपाली
canadien / canadienne | Canadian | क्यानेडियन
indien / indienne | Indian | भारतीय
français / française | French | फ्रान्सेली
infirmier / infirmière | nurse | नर्स
cuisinier / cuisinière | cook | भान्से
vendeur / vendeuse | sales clerk | बिक्रेता
enseignant / enseignante | teacher | शिक्षक`),
        ex: rows(`Maya est népalaise. | Maya is Nepali. | माया नेपाली हुन्।
Je suis cuisinier dans un restaurant. | I am a cook in a restaurant. | म रेस्टुरेन्टमा भान्से हुँ।
Ma collègue est canadienne. | My colleague is Canadian. | मेरी सहकर्मी क्यानेडियन हुन्।
Qu'est-ce que vous faites dans la vie ? | What do you do for a living? | तपाईं के काम गर्नुहुन्छ?`),
        pic: { k: 'gender', m: ['népalais', 'canadien', 'infirmier', 'vendeur'], f: ['népalaise', 'canadienne', 'infirmière', 'vendeuse'] },
        memo: t('The feminine wears an extra "e", and that "e" switches the last consonant ON 🔊.', 'स्त्रीलिङ्गमा थप "e" हुन्छ, र त्यसले अन्तिम व्यञ्जनको आवाज खोल्छ 🔊।'),
        tips: texts(`Nationality as an adjective: small letter (je suis népalais). As a person: capital (un Népalais). | विशेषण भए सानो अक्षर (je suis népalais)। व्यक्ति भए ठूलो (un Népalais)।
Prepare your own job in both forms now. The examiner will ask. | आफ्नो पेशाको शब्द अहिले नै तयार गर्नुहोस्। परीक्षकले सोध्छन्।`),
        wrong: wrong(`Je suis Népalais (adjective) | Je suis népalais | Small letter for the adjective. | विशेषणमा सानो अक्षर।
Elle est canadien | Elle est canadienne | A woman takes the feminine form. | महिलाका लागि स्त्रीलिङ्ग रूप।`),
        quiz: quiz(`Elle est ___. (Nepali) | Elle est ___. (नेपाली) | népalaise | népalais | népal | Feminine adds -e. | स्त्रीलिङ्गमा -e।
Feminine of "canadien": | "canadien" को स्त्रीलिङ्ग: | canadienne | canadiene | canadiène | -ien → -ienne. | -ien → -ienne।
Feminine of "infirmier": | "infirmier" को स्त्रीलिङ्ग: | infirmière | infirmierre | infirmieuse | -er → -ère. | -er → -ère।`),
        more: '/lesson/u01',
      },
      {
        id: 'cest-ilest', emoji: '👉', fr: "C'est ou il est ?", en: 'c\'est or il est', np: "c'est कि il est?",
        what: t('Both can mean "he is / it is". The word that comes next decides which one you use.', 'दुवैको अर्थ "ऊ हो / यो हो" हुन सक्छ। पछाडि आउने शब्दले कुन भन्ने तय गर्छ।'),
        formula: lines(`c'est#v + un / le / mon#x + noun#n
il est#v + adjective / job#a`),
        how: texts(`If un, une, le, la, mon, ma or a name follows: c'est. C'est un ami. C'est Maya. | पछाडि un, une, le, la, mon, ma वा नाम आए: c'est। C'est un ami. C'est Maya.
If only an adjective or a job follows: il est / elle est. Il est gentil. Elle est médecin. | पछाडि विशेषण वा पेशा मात्र आए: il est / elle est। Il est gentil. Elle est médecin.
General comment about a situation: c'est + masculine adjective. C'est beau ! | सामान्य टिप्पणी: c'est + पुलिङ्ग विशेषण। C'est beau !
Plural: ce sont mes amis. | बहुवचन: ce sont mes amis।`),
        why: t('c\' means "this". You use it to point at and identify something. il / elle replaces a person you already know, and you describe them.', "c' को अर्थ \"यो\" हो। औंल्याएर चिनाउन प्रयोग हुन्छ। il / elle चिनिसकेको व्यक्तिको वर्णन गर्न।"),
        table: rows(`C'est un médecin. | He is a doctor. | उहाँ डाक्टर हुनुहुन्छ।
Il est médecin. | He is a doctor. | उहाँ डाक्टर हुनुहुन्छ।
C'est ma sœur. | This is my sister. | यो मेरी बहिनी हो।
Elle est gentille. | She is kind. | उनी दयालु छिन्।
C'est facile ! | It is easy! | यो सजिलो छ!`),
        ex: rows(`Qui est-ce ? C'est mon voisin. | Who is it? It is my neighbour. | को हो? मेरो छिमेकी हो।
Il est canadien et il est très gentil. | He is Canadian and very kind. | ऊ क्यानेडियन हो र धेरै दयालु छ।
C'est une bonne idée. | It is a good idea. | यो राम्रो विचार हो।
Ce sont mes enfants. | These are my children. | यी मेरा बच्चा हुन्।`),
        pic: { k: 'tree', q: t('What comes next?', 'पछाडि के आउँछ?'), branches: [{ on: t('un, le, mon… + noun, or a name', 'un, le, mon… + नाम'), fr: "c'est", ex: "C'est un ami." }, { on: t('adjective or job alone', 'विशेषण वा पेशा मात्र'), fr: 'il / elle est', ex: 'Il est grand.' }, { on: t('a comment on a situation', 'अवस्थामाथि टिप्पणी'), fr: "c'est", ex: "C'est bien !" }] },
        memo: t("c'est is a pointing finger 👉. il est is a paintbrush 🖌️ that adds details.", "c'est = औंल्याउने औंला 👉। il est = विवरण थप्ने ब्रस 🖌️।"),
        tips: texts(`Two-step introduction: point, then paint. "C'est Maya. Elle est infirmière." | दुई चरणको परिचय: पहिले औंल्याउने, अनि वर्णन। "C'est Maya. Elle est infirmière."`),
        wrong: wrong(`Il est un ami | C'est un ami | un follows, so use c'est. | पछाडि un छ, त्यसैले c'est।
C'est gentille (about Maya) | Elle est gentille | Describing a known person: elle est. | चिनेको व्यक्तिको वर्णन: elle est।`),
        quiz: quiz(`___ mon frère. | = | C'est | Il est | Elle est | "mon" follows. | पछाडि "mon" छ।
___ dentiste. (she) | ___ dentiste. (उनी) | Elle est | C'est | Elle a | A job alone: elle est. | पेशा मात्र: elle est।
The food is good! "___ bon !" | खाना मीठो छ! "___ bon !" | C'est | Il a | Ce sont | General comment: c'est. | सामान्य टिप्पणी: c'est।`),
      },
      {
        id: 'avoir', emoji: '🎒', fr: 'Le verbe avoir', en: 'The verb "to have"', np: 'क्रिया avoir (सँग हुनु)',
        what: t('avoir = to have. Use it for things, family, age, and later to build the past tense.', 'avoir = सँग हुनु। वस्तु, परिवार, उमेर, र पछि भूतकाल बनाउन।'),
        formula: lines(`j'#s + ai#v + un vélo#n
elle#s + a#v + 25 ans#n`),
        how: texts(`Learn the six forms: ai, as, a, avons, avez, ont. | छ रूप सिक्नुहोस्: ai, as, a, avons, avez, ont।
je + ai = j'ai (always). | je + ai = j'ai (सधैं)।
Link with z: nous‿avons, vous‿avez, ils‿ont. | "ज" (z) ले जोड्नुहोस्: nous‿avons, vous‿avez, ils‿ont।
Age: avoir + number + ans. | उमेर: avoir + अंक + ans।`),
        why: t('In Nepali "मसँग गाडी छ" makes the car the subject. In French, the owner is the subject and holds the thing: j\'ai une voiture, like English "I have".', 'नेपालीमा "मसँग गाडी छ" मा गाडी कर्ता हो। फ्रेन्चमा धनी कर्ता हो र उसले वस्तु समातेको हुन्छ: j\'ai une voiture।'),
        table: rows(`j'ai | I have | मसँग छ
tu as | you have | तिमीसँग छ
il a / elle a | he has / she has | ऊसँग छ
nous avons | we have | हामीसँग छ
vous avez | you have | तपाईंसँग छ
ils ont / elles ont | they have | उनीहरूसँग छ`),
        ex: rows(`J'ai deux enfants. | I have two children. | मेरा दुई बच्चा छन्।
J'ai trente ans. | I am thirty. | म तीस वर्षको हुँ।
Vous avez une pièce d'identité ? | Do you have an ID? | तपाईंसँग परिचयपत्र छ?
Ils ont un rendez-vous à dix heures. | They have an appointment at ten. | उनीहरूको दस बजे भेट छ।`),
        pic: { k: 'boot', forms: ['ai', 'as', 'a', 'avons', 'avez', 'ont'] },
        memo: t('être is a mirror 🪞 (what I am). avoir is a backpack 🎒 (what I carry): my things, my family, my years.', 'être = ऐना 🪞 (म के हुँ)। avoir = झोला 🎒 (म के बोक्छु): सामान, परिवार, उमेर।'),
        tips: texts(`Four verbs end in -ont with ils: ont, sont, vont, font. Learn them as a song. | ils सँग चार क्रिया -ont मा टुङ्गिन्छन्: ont, sont, vont, font। गीत जस्तै सिक्नुहोस्।
ils ont (z) = have. ils sont (s) = are. | ils ont (ज) = सँग छ। ils sont (स) = हुन्।`),
        wrong: wrong(`Je suis 25 ans | J'ai 25 ans | Your years go in the backpack. | वर्ष झोलामा हुन्छ: avoir।
J'ai 25 | J'ai 25 ans | Always add ans. | सधैं ans थप्नुहोस्।`),
        quiz: quiz(`J'___ trente ans. | = | ai | suis | a | Age takes avoir. | उमेरमा avoir।
Ils ___ une voiture. | = | ont | sont | a | ont = have. | ont = सँग छ।
Nous ___ un rendez-vous. | = | avons | avez | sommes | nous → avons. | nous → avons।`),
        more: '/lesson/a1-etre-avoir',
      },
      {
        id: 'avoir-expressions', emoji: '🥶', fr: 'Avoir faim, froid, besoin de…', en: 'Feelings with avoir', np: 'avoir सँग भावना: भोक, जाडो…',
        what: t('For hunger, thirst, cold, heat, sleep, fear, pain and need, French says "I HAVE", not "I am".', 'भोक, तिर्खा, जाडो, गर्मी, निद्रा, डर, दुखाइ र आवश्यकतामा फ्रेन्चले "सँग छ" भन्छ।'),
        formula: lines(`j'ai#v + faim#n
j'ai#v + mal à#x + la tête#n
j'ai#v + besoin de#x + travailler#v`),
        how: texts(`avoir + noun, with no article: j'ai faim. | avoir + नाम, article बिना: j'ai faim।
Pain: avoir mal à + body part. à + le = au: j'ai mal au dos. | दुखाइ: avoir mal à + अङ्ग। à + le = au: j'ai mal au dos।
Need and want: avoir besoin de / avoir envie de + noun or verb in -er, -ir, -re. | आवश्यकता र इच्छा: avoir besoin de / avoir envie de + नाम वा मूल क्रिया।`),
        why: t('faim is a noun: "hunger". You carry hunger for a while and then it goes. Nepali thinks the same way: मलाई भोक लागेको छ uses the noun भोक, not an adjective.', 'faim नाम हो: "भोक"। केही बेर भोक बोक्नुहुन्छ, अनि जान्छ। नेपालीमा पनि "भोक लाग्यो" मा भोक नाम नै हो।'),
        table: rows(`avoir faim | to be hungry | भोक लाग्नु
avoir soif | to be thirsty | तिर्खा लाग्नु
avoir froid | to be cold | जाडो लाग्नु
avoir chaud | to be hot | गर्मी लाग्नु
avoir sommeil | to be sleepy | निद्रा लाग्नु
avoir peur | to be afraid | डर लाग्नु
avoir mal à | to have pain in | दुख्नु
avoir besoin de | to need | चाहिनु
avoir envie de | to feel like | मन लाग्नु`),
        ex: rows(`J'ai froid, je mets mon manteau. | I am cold, I put on my coat. | मलाई जाडो भयो, म कोट लगाउँछु।
J'ai mal à la tête. | I have a headache. | मेरो टाउको दुख्छ।
J'ai besoin d'un rendez-vous. | I need an appointment. | मलाई भेट्ने समय चाहिन्छ।
Tu as envie de sortir ? | Do you feel like going out? | तिमीलाई बाहिर जान मन छ?`),
        pic: { k: 'icons', items: [['🍽️', "j'ai faim", 'hungry', 'भोक'], ['💧', "j'ai soif", 'thirsty', 'तिर्खा'], ['🥶', "j'ai froid", 'cold', 'जाडो'], ['🥵', "j'ai chaud", 'hot', 'गर्मी'], ['😴', "j'ai sommeil", 'sleepy', 'निद्रा'], ['😨', "j'ai peur", 'afraid', 'डर'], ['🤕', "j'ai mal", 'pain', 'दुखाइ'], ['🆘', "j'ai besoin de", 'need', 'चाहिन्छ']] },
        memo: t('If Nepali says "लाग्यो" (भोक, जाडो, निद्रा, डर), French says avoir.', 'नेपालीमा "लाग्यो" भए (भोक, जाडो, निद्रा, डर), फ्रेन्चमा avoir।'),
        tips: texts(`The "लाग्यो" test works for almost all of these expressions. But tired is an adjective: je suis fatigué. | "लाग्यो" जाँच प्रायः सबैमा काम गर्छ। तर थकित विशेषण हो: je suis fatigué।
Doctor sentence to learn whole: "J'ai mal au ventre depuis hier." | डाक्टरलाई पूरै वाक्य: "J'ai mal au ventre depuis hier." (हिजोदेखि पेट दुख्छ)`),
        wrong: wrong(`Je suis faim | J'ai faim | Hunger is something you have. | भोक "सँग हुने" कुरा हो।
J'ai mal à le dos | J'ai mal au dos | à + le = au. | à + le = au।`),
        quiz: quiz(`"I am cold": | "मलाई जाडो भयो": | J'ai froid | Je suis froid | Il fait froid | avoir froid for a person. | व्यक्तिका लागि avoir froid।
J'ai mal ___ tête. | = | à la | au | de la | tête is feminine: à la. | tête स्त्रीलिङ्ग: à la।
J'ai besoin ___ aide. | = | d' | de l' | à | besoin de, and de becomes d'. | besoin de, स्वरअघि d'।`),
        more: '/lesson/a1-etre-avoir',
      },
    ],
  },
]
