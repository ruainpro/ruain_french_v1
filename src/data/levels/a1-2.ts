// A1, part 2: nouns and the words around them, everyday verbs and sentences
import { lines, quiz, rows, t, texts, wrong, type TopicGroup } from './types'

export const a1Part2: TopicGroup[] = [
  {
    id: 'noms', emoji: '📦', en: 'Things: nouns and their helpers', np: 'वस्तु: नाम र त्यसका साथी शब्द',
    topics: [
      {
        id: 'genre', emoji: '🚻', fr: 'Masculin ou féminin ?', en: 'Gender of nouns', np: 'नामको लिङ्ग',
        what: t('Every French noun is masculine or feminine, even a table or a phone.', 'हरेक फ्रेन्च नाम पुलिङ्ग वा स्त्रीलिङ्ग हुन्छ, टेबल वा फोन पनि।'),
        formula: lines(`un / le#x + téléphone#n
une / la#x + table#n`),
        how: texts(`People follow real life: un homme, une femme. | मान्छेमा वास्तविक लिङ्ग: un homme, une femme।
For things, look at the ending. Usually masculine: -age, -ment, -eau, -isme, -oir. | वस्तुमा अन्त्य हेर्नुहोस्। प्रायः पुलिङ्ग: -age, -ment, -eau, -isme, -oir।
Usually feminine: -tion, -sion, -té, -ette, -ure, -ence, -ie. | प्रायः स्त्रीलिङ्ग: -tion, -sion, -té, -ette, -ure, -ence, -ie।
Learn exceptions as you meet them: une image, une plage, le musée. | अपवाद भेट्दै सिक्नुहोस्: une image, une plage, le musée।`),
        why: t('Latin had three genders. French dropped the neuter, so things had to join "un" or "une". It is about the word, not the object: there is nothing female about a table.', 'ल्याटिनमा तीन लिङ्ग थिए। फ्रेन्चले नपुंसक हटायो, त्यसैले वस्तु "un" वा "une" मा गए। यो शब्दको कुरा हो, वस्तुको होइन।'),
        table: rows(`un travail | a job | काम
un appartement | an apartment | अपार्टमेन्ट
un bureau | an office, a desk | कार्यालय, डेस्क
un voyage | a trip | यात्रा
une maison | a house | घर
une voiture | a car | गाडी
une adresse | an address | ठेगाना
une information | a piece of information | जानकारी
une université | a university | विश्वविद्यालय`),
        ex: rows(`Je cherche un appartement. | I am looking for an apartment. | म अपार्टमेन्ट खोज्दैछु।
La voiture est neuve. | The car is new. | गाडी नयाँ छ।
C'est une bonne université. | It is a good university. | यो राम्रो विश्वविद्यालय हो।
Le bureau est fermé. | The office is closed. | कार्यालय बन्द छ।`),
        pic: { k: 'gender', m: ['-age: le voyage', '-ment: le document', '-eau: le bureau', '-oir: le miroir'], f: ['-tion: la question', '-té: la santé', '-ure: la voiture', '-ette: la baguette'] },
        memo: t('Picture trick: paint every masculine thing BLUE and every feminine thing RED in your mind. See a blue phone and a red table.', 'चित्र तरिका: मनमा पुलिङ्ग वस्तु निलो र स्त्रीलिङ्ग वस्तु रातो रङ्गाउनुहोस्। निलो फोन, रातो टेबल।'),
        tips: texts(`Never learn "table". Learn "une table". The article is part of the word. | "table" मात्र नसिक्नुहोस्। "une table" सिक्नुहोस्।
-tion words are feminine and look like English: information, station, situation. | -tion का शब्द स्त्रीलिङ्ग र अंग्रेजी जस्तै: information, station, situation।
Put blue and red stickers on things at home. | घरका सामानमा निलो र रातो स्टिकर टाँस्नुहोस्।`),
        wrong: wrong(`un voiture | une voiture | -ure is usually feminine. | -ure प्रायः स्त्रीलिङ्ग।
la problème | le problème | Many -ème words are masculine. | -ème का धेरै शब्द पुलिङ्ग।`),
        quiz: quiz(`___ station (a) | = | une | un | le | -tion is feminine. | -tion स्त्रीलिङ्ग।
___ document (a) | = | un | une | la | -ment is masculine. | -ment पुलिङ्ग।
___ santé (the) | = | la | le | un | -té is usually feminine. | -té प्रायः स्त्रीलिङ्ग।`),
        more: '/lesson/a1-noms-genre',
      },
      {
        id: 'articles', emoji: '🔎', fr: 'Un, une, des / le, la, les', en: 'a, some and the', np: 'un/une/des र le/la/les',
        what: t('A French noun almost always wears an article. "un" = one of many. "le" = the one we know, or the whole category.', 'फ्रेन्च नामसँग प्रायः सधैं article हुन्छ। "un" = धेरैमध्ये एउटा। "le" = चिनेको त्यही, वा पूरै जाति।'),
        formula: lines(`un / une / des#x + noun#n
le / la / l' / les#x + noun#n
l'#x + école#n`),
        how: texts(`First mention, not known: un, une, des. | पहिलो पटक, नचिनेको: un, une, des।
Known, unique, or already mentioned: le, la, les. | चिनेको, एक मात्र, वा भनिसकेको: le, la, les।
le and la become l' before a vowel or silent h: l'école, l'hôtel. | स्वर वा नबोलिने h अघि l': l'école, l'hôtel।
Likes and general ideas use le, la, les: j'aime le thé. | मनपर्ने र सामान्य कुरामा le, la, les: j'aime le thé।`),
        why: t('Final -s is silent, so "table" and "tables" sound the same. The article carries the message: la = one, les = many. Nepali has no article, so this is the habit to build.', 'अन्तिम -s बोलिँदैन, त्यसैले "table" र "tables" एउटै सुनिन्छ। article ले नै एक वा धेरै बताउँछ। नेपालीमा article छैन, त्यसैले यो बानी बसाल्नुपर्छ।'),
        table: rows(`un livre | a book | एउटा किताब
une clé | a key | एउटा साँचो
des livres | books, some books | किताबहरू
le livre | the book | त्यो किताब
la clé | the key | त्यो साँचो
l'école | the school | विद्यालय
les clés | the keys | ती साँचोहरू`),
        ex: rows(`J'ai une question. | I have a question. | मेरो एउटा प्रश्न छ।
Où est la clé de la maison ? | Where is the house key? | घरको साँचो कहाँ छ?
J'aime le café. | I like coffee. | मलाई कफी मन पर्छ।
Il y a des chaises dans la salle. | There are chairs in the room. | कोठामा कुर्सीहरू छन्।`),
        pic: { k: 'tree', q: t('Do we both know which one?', 'कुन हो, दुवैलाई थाहा छ?'), branches: [{ on: t('No, just one of many', 'छैन, धेरैमध्ये एउटा'), fr: 'un / une / des', ex: 'Je cherche un stylo.' }, { on: t('Yes, that one', 'छ, त्यही'), fr: 'le / la / les', ex: 'Le stylo est rouge.' }, { on: t('I mean all of it, in general', 'सबै, सामान्य रूपमा'), fr: 'le / la / les', ex: "J'aime les fruits." }] },
        memo: t('un = a torch searching in the dark 🔦. le = a spotlight on one thing 🎯.', 'un = अँध्यारोमा खोज्ने टर्च 🔦। le = एउटै कुरामा स्पटलाइट 🎯।'),
        tips: texts(`Two-sentence drill: "J'ai un chat. Le chat est noir." First un, then le. | दुई वाक्यको अभ्यास: "J'ai un chat. Le chat est noir." पहिले un, अनि le।
After aimer, adorer, préférer, détester use le, la, les. | aimer, adorer, préférer, détester पछि le, la, les।`),
        wrong: wrong(`J'aime café | J'aime le café | French needs the article. | article चाहिन्छ।
la école | l'école | Two vowels do not meet. | दुई स्वर सँगै बस्दैनन्।`),
        quiz: quiz(`J'aime ___ musique. | = | la | une | de | General likes use the definite article. | मनपर्ने कुरामा la।
___ hôpital est grand. | = | L' | Le | La | Silent h: l'. | नबोलिने h: l'।
J'ai un chien. ___ chien est petit. | = | Le | Un | Des | Second mention: now we know it. | दोस्रो पटक: अब चिनेको।`),
        more: '/lesson/a1-articles',
      },
      {
        id: 'pluriel', emoji: '➕', fr: 'Le pluriel', en: 'Making plurals', np: 'बहुवचन बनाउने',
        what: t('To talk about two or more things, change the article and add a silent -s.', 'दुई वा बढी वस्तुका लागि article बदल्नुहोस् र नबोलिने -s थप्नुहोस्।'),
        formula: lines(`les#x + ami#n + s#o = les amis#n
un journ-al#n → des journ-aux#n`),
        how: texts(`Usual: add -s: un livre, des livres. | सामान्य: -s थप्नुहोस्: un livre, des livres।
Ends in -s, -x, -z: no change: un prix, des prix. | -s, -x, -z मा अन्त्य: परिवर्तन छैन: un prix, des prix।
-eau, -eu: add -x: un bureau, des bureaux. | -eau, -eu: -x: un bureau, des bureaux।
-al becomes -aux: un hôpital, des hôpitaux. | -al → -aux: un hôpital, des hôpitaux।`),
        why: t('The -s was once spoken. Today only the article sounds different (le → les). Nepali "हरू" is heard. French plural is mostly seen, and heard only in the article.', '-s पहिले बोलिन्थ्यो। अहिले article को आवाज मात्र फरक (le → les)। नेपाली "हरू" सुनिन्छ, फ्रेन्च बहुवचन प्रायः देखिन्छ मात्र।'),
        table: rows(`le livre → les livres | book → books | किताब → किताबहरू
le prix → les prix | price → prices | मूल्य → मूल्यहरू
le bureau → les bureaux | office → offices | कार्यालय → कार्यालयहरू
le journal → les journaux | newspaper → newspapers | पत्रिका → पत्रिकाहरू
l'œil → les yeux | eye → eyes | आँखा → आँखाहरू`),
        ex: rows(`Les magasins sont ouverts. | The shops are open. | पसलहरू खुला छन्।
Je lis les journaux. | I read the newspapers. | म पत्रिकाहरू पढ्छु।
Il a les yeux bruns. | He has brown eyes. | उसका आँखा खैरा छन्।
Les bureaux ferment à cinq heures. | The offices close at five. | कार्यालयहरू पाँच बजे बन्द हुन्छन्।`),
        pic: { k: 'machine', rows: [['livre', 's', 'livres (s 🔇)'], ['bureau', 'x', 'bureaux (x 🔇)'], ['journal', 'al → aux', 'journaux'], ['prix', '—', 'prix']] },
        memo: t('Listen to the little word in FRONT, not the end of the noun. le = one, lé = many.', 'नामको अन्त्य होइन, अगाडिको सानो शब्द सुन्नुहोस्। लु = एउटा, ले = धेरै।'),
        tips: texts(`In writing, use the "s-chain": les petits enfants sont contents. Every word agrees. | लेख्दा "s को साङ्लो": les petits enfants sont contents। सबै मिल्नुपर्छ।`),
        wrong: wrong(`les hôpitals | les hôpitaux | -al → -aux. | -al → -aux।
deux enfant | deux enfants | A number above one needs the plural. | एकभन्दा बढी भए बहुवचन।`),
        quiz: quiz(`un journal → des ___ | = | journaux | journals | journales | -al → -aux. | -al → -aux।
How do you HEAR the plural of "le livre"? | "le livre" को बहुवचन कसरी सुनिन्छ? | le becomes les | the final s | a longer e | The s is silent. | s बोलिँदैन।
un prix → des ___ | = | prix | prixs | prixes | Words in -x do not change. | -x भएका शब्द बदलिँदैनन्।`),
        more: '/lesson/a1-noms-genre',
      },
      {
        id: 'adjectifs', emoji: '🎨', fr: "L'accord et la place de l'adjectif", en: 'Adjectives: agreement and place', np: 'विशेषण: मिलान र स्थान',
        what: t('An adjective copies the gender and number of its noun, and usually stands AFTER it.', 'विशेषणले नामको लिङ्ग र वचन नक्कल गर्छ, र प्रायः नामको पछाडि बस्छ।'),
        formula: lines(`une voiture#n + rouge#a
une#x + petite#a + voiture#n`),
        how: texts(`Feminine: add -e. Plural: add -s. Feminine plural: -es. grand, grande, grands, grandes. | स्त्रीलिङ्ग: -e। बहुवचन: -s। दुवै: -es। grand, grande, grands, grandes।
Colour, nationality, shape: after the noun: un manteau noir. | रङ, राष्ट्रियता, आकार: नामपछि: un manteau noir।
A few common ones go before: beauty, age, goodness, size (BAGS): beau, jeune, vieux, nouveau, bon, mauvais, petit, grand. | केही अगाडि: सुन्दरता, उमेर, राम्रो-नराम्रो, आकार (BAGS): beau, jeune, vieux, nouveau, bon, mauvais, petit, grand।
Special pairs: beau / belle, nouveau / nouvelle, vieux / vieille, blanc / blanche, bon / bonne. | विशेष जोडी: beau / belle, nouveau / nouvelle, vieux / vieille, blanc / blanche, bon / bonne।`),
        why: t('French names the thing first, then sorts it ("a car, red"). The short, very common adjectives kept an older place in front. Agreement is राम्रो केटो / राम्री केटी, but for objects too.', 'फ्रेन्चले पहिले वस्तु भन्छ, अनि छुट्याउँछ ("गाडी, रातो")। छोटा र धेरै चल्ने विशेषणले पुरानो अगाडिको ठाउँ राखे। मिलान राम्रो केटो / राम्री केटी जस्तै, तर वस्तुमा पनि।'),
        table: rows(`un manteau noir | a black coat | कालो कोट
une robe noire | a black dress | कालो जामा
des chaussures blanches | white shoes | सेता जुत्ता
un bon café | a good coffee | मीठो कफी
une belle ville | a beautiful city | सुन्दर सहर
une nouvelle adresse | a new address | नयाँ ठेगाना`),
        ex: rows(`J'ai une petite voiture grise. | I have a small grey car. | मसँग सानो खैरो गाडी छ।
Mes voisins sont gentils. | My neighbours are kind. | मेरा छिमेकी दयालु छन्।
C'est un vieil immeuble. | It is an old building. | यो पुरानो भवन हो।
Je cherche un travail intéressant. | I am looking for an interesting job. | म रोचक काम खोज्दैछु।`),
        pic: { k: 'icons', items: [['💄', 'B · beau, joli', 'Beauty', 'सुन्दरता'], ['👶', 'A · jeune, vieux', 'Age', 'उमेर'], ['👍', 'G · bon, mauvais', 'Goodness', 'राम्रो / नराम्रो'], ['📏', 'S · petit, grand', 'Size', 'आकार']] },
        memo: t('BAGS go in front, like bags you carry before you. Everything else walks behind the noun.', 'BAGS अगाडि बोकिन्छ, झोला जस्तै। अरू सबै नामको पछि हिँड्छन्।'),
        tips: texts(`Before a vowel: un bel homme, un nouvel ami, un vieil homme (easier to say). | स्वरअघि: un bel homme, un nouvel ami, un vieil homme (भन्न सजिलो)।
marron and orange never change: des chaussures marron. | marron र orange कहिल्यै बदलिँदैनन्: des chaussures marron।`),
        wrong: wrong(`une rouge voiture | une voiture rouge | Colours go after. | रङ पछाडि।
une ville beau | une belle ville | beau goes before and agrees. | beau अगाडि र मिल्नुपर्छ।`),
        quiz: quiz(`"a black car": | "कालो गाडी": | une voiture noire | une noire voiture | une voiture noir | Colour after, with feminine -e. | रङ पछाडि, स्त्रीलिङ्ग -e।
Which goes BEFORE the noun? | कुन नामको अगाडि बस्छ? | petit | rouge | canadien | Size is in BAGS. | आकार BAGS मा छ।
une ___ adresse (new) | une ___ adresse (नयाँ) | nouvelle | nouveau | nouvel | adresse is feminine. | adresse स्त्रीलिङ्ग हो।`),
        more: '/lesson/a1-adjectifs',
      },
      {
        id: 'possessifs', emoji: '🔑', fr: 'Mon, ma, mes…', en: 'my, your, his, her', np: 'मेरो, तिम्रो, उसको…',
        what: t('Small words that say who owns something.', 'कसको हो भन्ने साना शब्द।'),
        formula: lines(`mon#x + père (m)#n
ma#x + mère (f)#n
mes#x + parents (pl)#n`),
        how: texts(`Look at the THING, not the owner: masculine → mon, ton, son. Feminine → ma, ta, sa. Plural → mes, tes, ses. | धनी होइन, वस्तु हेर्नुहोस्: पुलिङ्ग → mon, ton, son। स्त्रीलिङ्ग → ma, ta, sa। बहुवचन → mes, tes, ses।
notre, votre, leur for one thing. nos, vos, leurs for several. | एउटाका लागि notre, votre, leur। धेरैका लागि nos, vos, leurs।
Feminine word starting with a vowel: use mon, ton, son: mon amie, son adresse. | स्वरबाट सुरु हुने स्त्रीलिङ्ग: mon, ton, son: mon amie, son adresse।`),
        why: t('"ma amie" has two "a" sounds that crash. French borrows mon to put an n between them. And "son" means his OR her because it follows the thing, like Nepali "उसको".', '"ma amie" मा दुई "आ" ठोक्किन्छन्। त्यसैले बीचमा n राख्न mon सापटी लिइन्छ। "son" = उसको (पुरुष वा महिला), नेपालीको "उसको" जस्तै।'),
        table: rows(`mon / ma / mes | my | मेरो / मेरी / मेरा
ton / ta / tes | your (tu) | तिम्रो
son / sa / ses | his, her | उसको
notre / nos | our | हाम्रो
votre / vos | your (vous) | तपाईंको
leur / leurs | their | उनीहरूको`),
        ex: rows(`Voici mon mari et mes filles. | Here are my husband and my daughters. | यी मेरा श्रीमान् र छोरीहरू हुन्।
Quelle est votre adresse ? | What is your address? | तपाईंको ठेगाना के हो?
Maya cherche son téléphone. | Maya is looking for her phone. | माया आफ्नो फोन खोज्दैछिन्।
Leurs enfants vont à l'école. | Their children go to school. | उनीहरूका बच्चा विद्यालय जान्छन्।`),
        pic: { k: 'gender', m: ['mon père', 'ton travail', 'son frère'], f: ['ma mère', 'ta voiture', 'sa sœur'] },
        memo: t('M-T-S: Me, Tu, Someone else. Add -on (m), -a (f), -es (many).', 'M-T-S: म, Tu (तिमी), Someone (ऊ)। -on (पु), -a (स्त्री), -es (धेरै) थप्नुहोस्।'),
        tips: texts(`Build a grid with fingers: m/t/s across, on/a/es down. Nine words from two small lists. | औंलामा तालिका बनाउनुहोस्: m/t/s र on/a/es। दुई साना सूचीबाट नौ शब्द।
Describe your family photo aloud: this is a common speaking topic. | परिवारको फोटो वर्णन गर्नुहोस्: बोल्ने परीक्षाको सामान्य विषय।`),
        wrong: wrong(`ma amie | mon amie | Vowel after: mon. | पछाडि स्वर: mon।
sa père (her father) | son père | père is masculine, so son. | père पुलिङ्ग, त्यसैले son।`),
        quiz: quiz(`Maya et ___ frère (her) | Maya et ___ frère (उनको) | son | sa | ses | frère is masculine. | frère पुलिङ्ग।
C'est ___ adresse. (my) | C'est ___ adresse. (मेरो) | mon | ma | mes | adresse starts with a vowel. | adresse स्वरबाट सुरु हुन्छ।
___ enfants (their, several) | ___ enfants (उनीहरूका) | leurs | leur | ses | Several things: leurs. | धेरै: leurs।`),
        more: '/lesson/a1-possessifs',
      },
      {
        id: 'demonstratifs', emoji: '👆', fr: 'Ce, cet, cette, ces', en: 'this, that, these', np: 'यो, त्यो, यी',
        what: t('Words to point at something: this, that, these, those.', 'औंल्याउने शब्द: यो, त्यो, यी, ती।'),
        formula: lines(`ce#x + bus#n
cet#x + hôtel#n
cette#x + rue#n
ces#x + maisons#n`),
        how: texts(`Masculine: ce. Feminine: cette. Plural: ces. | पुलिङ्ग: ce। स्त्रीलिङ्ग: cette। बहुवचन: ces।
Masculine before a vowel or silent h: cet: cet homme, cet appartement. | स्वर वा नबोलिने h अघि पुलिङ्ग: cet: cet homme, cet appartement।
To insist: add -ci (here) or -là (there): ce livre-ci, ce livre-là. | जोड दिन: -ci (यहाँ), -là (त्यहाँ): ce livre-ci, ce livre-là।`),
        why: t('ce means both "this" and "that": French lets the situation decide. The t in cet is there only so two vowels do not touch. cet and cette sound exactly the same.', 'ce को अर्थ "यो" र "त्यो" दुवै। cet को t दुई स्वर नठोक्किऊन् भनेर मात्र हो। cet र cette उस्तै सुनिन्छ।'),
        table: rows(`ce matin | this morning | आज बिहान
cet après-midi | this afternoon | आज दिउँसो
cette semaine | this week | यो हप्ता
ces jours-ci | these days | आजकल`),
        ex: rows(`Ce bus va au centre-ville. | This bus goes downtown. | यो बस सहरको केन्द्र जान्छ।
Cette place est libre ? | Is this seat free? | यो सिट खाली छ?
Je travaille cet après-midi. | I work this afternoon. | म आज दिउँसो काम गर्छु।
Ces chaussures sont trop chères. | These shoes are too expensive. | यी जुत्ता धेरै महँगा छन्।`),
        pic: { k: 'gender', m: ['ce bus', 'ce matin', 'cet hôtel (+ vowel)'], f: ['cette rue', 'cette semaine', 'cette heure'] },
        memo: t('Time words are the easiest way in: ce matin, cet après-midi, ce soir, cette nuit, cette semaine.', 'समयका शब्दबाट सजिलै सम्झिन्छ: ce matin, cet après-midi, ce soir, cette nuit, cette semaine।'),
        tips: texts(`Shopping shortcut: point and say "Je voudrais ce modèle, s'il vous plaît." | किनमेलमा: औंल्याएर "Je voudrais ce modèle, s'il vous plaît."
ces (these) and ses (his/her) sound the same. Ask: can I point at it? Then ces. | ces (यी) र ses (उसका) उस्तै सुनिन्छ। औंल्याउन मिल्छ? त्यसो भए ces।`),
        wrong: wrong(`ce homme | cet homme | Vowel sound after: cet. | पछाडि स्वर: cet।
cettes maisons | ces maisons | One plural for all: ces. | सबैको बहुवचन एउटै: ces।`),
        quiz: quiz(`___ appartement est grand. | = | Cet | Ce | Cette | Masculine + vowel. | पुलिङ्ग + स्वर।
___ semaine | = | cette | ce | cet | semaine is feminine. | semaine स्त्रीलिङ्ग।
___ enfants | = | ces | cet | cettes | Plural is always ces. | बहुवचन सधैं ces।`),
        more: '/lesson/a1-possessifs',
      },
    ],
  },
  {
    id: 'verbes', emoji: '⚙️', en: 'Verbs and sentences', np: 'क्रिया र वाक्य',
    topics: [
      {
        id: 'verbes-er', emoji: '🏭', fr: 'Les verbes en -er', en: '-er verbs in the present', np: '-er क्रिया, वर्तमान काल',
        what: t('About nine French verbs in ten end in -er and follow one pattern. Learn it once and you can use thousands of verbs.', 'दसमध्ये झन्डै नौ क्रिया -er मा टुङ्गिन्छन् र एउटै ढाँचा मान्छन्। एक पटक सिके हजारौं क्रिया चल्छन्।'),
        formula: lines(`parl-er#v → parl#v
je#s + parl#v + e#o
nous#s + parl#v + ons#o`),
        how: texts(`Cut off -er to get the stem: parler → parl-. | -er काट्नुहोस्: parler → parl-।
Add the ending for the subject: -e, -es, -e, -ons, -ez, -ent. | कर्ताअनुसार अन्त्य थप्नुहोस्: -e, -es, -e, -ons, -ez, -ent।
-e, -es and -ent are all silent: parle, parles, parlent sound the same. | -e, -es, -ent बोलिँदैनन्: parle, parles, parlent उस्तै सुनिन्छ।
One French present = two English ones: je parle = I speak / I am speaking. | एउटै वर्तमान = अंग्रेजीका दुई: je parle = म बोल्छु / म बोल्दैछु।`),
        why: t('The endings are old Latin signs for each person, like Nepali -छु, -छौ, -छ. Speech dropped most of them, so the subject word now does that work.', 'अन्त्यहरू हरेक व्यक्तिका पुराना ल्याटिन चिन्ह हुन्, नेपालीको -छु, -छौ, -छ जस्तै। बोलीमा धेरै हराए, त्यसैले कर्ता शब्द चाहिन्छ।'),
        table: rows(`je parle | I speak | म बोल्छु
tu parles | you speak | तिमी बोल्छौ
il parle / on parle | he speaks / we speak | ऊ बोल्छ / हामी बोल्छौं
nous parlons | we speak | हामी बोल्छौं
vous parlez | you speak | तपाईं बोल्नुहुन्छ
ils parlent | they speak | उनीहरू बोल्छन्`),
        ex: rows(`Je travaille à l'hôpital. | I work at the hospital. | म अस्पतालमा काम गर्छु।
Nous cherchons un appartement. | We are looking for an apartment. | हामी अपार्टमेन्ट खोज्दैछौं।
Vous parlez anglais ? | Do you speak English? | तपाईं अंग्रेजी बोल्नुहुन्छ?
Ils regardent la télé. | They are watching TV. | उनीहरू टिभी हेर्दैछन्।`),
        pic: { k: 'boot', forms: ['parle', 'parles', 'parle', 'parlons', 'parlez', 'parlent'], boot: true },
        memo: t('The boot 🥾: the four coloured forms sound the same. Only nous and vous stand outside, and you can hear their endings.', 'बुट 🥾: रङ्गिएका चार रूप उस्तै सुनिन्छन्। nous र vous मात्र बाहिर छन्, र तिनको अन्त्य सुनिन्छ।'),
        tips: texts(`Start with ten verbs you need: travailler, habiter, parler, aimer, chercher, regarder, écouter, manger, payer, étudier. | दस क्रियाबाट सुरु: travailler, habiter, parler, aimer, chercher, regarder, écouter, manger, payer, étudier।
Verb + verb: only the first one changes. J'aime cuisiner. | क्रिया + क्रिया: पहिलो मात्र बदलिन्छ। J'aime cuisiner।
chercher, regarder and écouter need no small word: j'écoute la radio. | chercher, regarder, écouter पछि अरू शब्द चाहिँदैन: j'écoute la radio।`),
        wrong: wrong(`je suis parler | je parle | No "am" in the French present. | वर्तमानमा "am" हुँदैन।
ils parle | ils parlent | Silent, but you must write -ent. | नबोलिए पनि -ent लेख्नुपर्छ।`),
        quiz: quiz(`Nous ___ (travailler) | = | travaillons | travaillez | travaillent | nous → -ons. | nous → -ons।
Which one sounds different? | कुन फरक सुनिन्छ? | parlez | parles | parlent | -ez is spoken. | -ez बोलिन्छ।
"I am speaking": | "म बोल्दैछु": | je parle | je suis parle | je suis parler | One present for both meanings. | दुवैका लागि एउटै वर्तमान।`),
        more: '/lesson/a1-verbes-er',
      },
      {
        id: 'boot-verbes', emoji: '🥾', fr: 'Manger, acheter, appeler…', en: '-er verbs with small spelling changes', np: 'हिज्जे अलि बदलिने -er क्रिया',
        what: t('A few common -er verbs change one letter so the sound stays right.', 'केही -er क्रियाले आवाज ठीक राख्न एउटा अक्षर बदल्छन्।'),
        formula: lines(`nous#s + mang#v + e#x + ons#o
j'#s + ach-è-t#v + e#o`),
        how: texts(`-ger: keep an e before -ons: nous mangeons. -cer: ç before -ons: nous commençons. | -ger: -ons अघि e: nous mangeons। -cer: -ons अघि ç: nous commençons।
acheter: e → è inside the boot: j'achète, nous achetons. | acheter: बुटभित्र e → è: j'achète, nous achetons।
préférer: é → è inside the boot: je préfère, nous préférons. | préférer: बुटभित्र é → è: je préfère, nous préférons।
appeler: double l inside the boot: je m'appelle, nous appelons. payer: y → i: je paie. | appeler: बुटभित्र ll: je m'appelle, nous appelons। payer: y → i: je paie।`),
        why: t('g and c are soft before e but hard before o, so an extra letter protects the soft sound. In the boot the ending is silent, so the voice lands on the vowel before it and that vowel opens to è.', 'g र c, e अघि नरम तर o अघि कडा हुन्छन्, त्यसैले थप अक्षरले नरम आवाज जोगाउँछ। बुटमा अन्त्य मौन हुन्छ, जोड अगाडिको स्वरमा पर्छ र त्यो è हुन्छ।'),
        table: rows(`nous mangeons | we eat | हामी खान्छौं
nous commençons | we begin | हामी सुरु गर्छौं
j'achète / nous achetons | I buy / we buy | म किन्छु / हामी किन्छौं
je préfère / nous préférons | I prefer / we prefer | मलाई बढी मन पर्छ / हामीलाई
je m'appelle | my name is | मेरो नाम … हो
je paie / vous payez | I pay / you pay | म तिर्छु / तपाईं तिर्नुहुन्छ`),
        ex: rows(`J'achète du pain. | I buy bread. | म पाउरोटी किन्छु।
Nous mangeons à dix-neuf heures. | We eat at 7 pm. | हामी साँझ ७ बजे खान्छौं।
Je préfère le train. | I prefer the train. | मलाई रेल बढी मन पर्छ।
Vous payez par carte ? | Are you paying by card? | तपाईं कार्डले तिर्नुहुन्छ?`),
        pic: { k: 'boot', forms: ['achète', 'achètes', 'achète', 'achetons', 'achetez', 'achètent'], boot: true },
        memo: t('Inside the boot it is warm, so the accent comes in: è. Outside (nous, vous) the verb looks like the infinitive.', 'बुटभित्र न्यानो छ, त्यसैले accent भित्र पस्छ: è। बाहिर (nous, vous) मूल क्रिया जस्तै।'),
        tips: texts(`Write the six forms in two columns and draw a line around je, tu, il, ils. You will see the boot. | छ रूप दुई स्तम्भमा लेखेर je, tu, il, ils वरिपरि रेखा कोर्नुहोस्। बुट देखिन्छ।`),
        wrong: wrong(`nous mangons | nous mangeons | Without e, g sounds hard, like "go". | e बिना g को आवाज "ग"।
j'achete | j'achète | The boot needs è. | बुटमा è चाहिन्छ।`),
        quiz: quiz(`Nous ___ (manger) | = | mangeons | mangons | mangez | e keeps g soft. | e ले g नरम राख्छ।
J'___ un manteau. (acheter) | = | achète | achete | achetons | è inside the boot. | बुटभित्र è।
Vous ___ (préférer) | = | préférez | préfèrez | préfère | vous is outside the boot. | vous बुटबाहिर।`),
        more: '/lesson/a1-verbes-er',
      },
      {
        id: 'negation', emoji: '🥪', fr: 'Ne … pas', en: 'Saying no', np: 'नकारात्मक वाक्य',
        what: t('To say "not", put two small words around the verb: ne and pas.', '"होइन / छैन" भन्न क्रियाको दुवैतिर दुई शब्द राख्नुहोस्: ne र pas।'),
        formula: lines(`je#s + ne#x + parle#v + pas#x
je#s + n'#x + ai#v + pas de#x + voiture#n`),
        how: texts(`Find the verb. Put ne before it and pas after it. | क्रिया खोज्नुहोस्। अगाडि ne, पछाडि pas।
ne becomes n' before a vowel: je n'aime pas. | स्वरअघि ne → n': je n'aime pas।
un, une, des become de (d') after pas: j'ai un chat → je n'ai pas de chat. | pas पछि un, une, des → de (d'): je n'ai pas de chat।
But not with être, and not with le, la, les: ce n'est pas un chat; je n'aime pas le thé. | तर être सँग र le, la, les सँग होइन: ce n'est pas un chat; je n'aime pas le thé।`),
        why: t('First there was only ne. People added pas ("a step") for force: "I do not walk a step". Pas became part of the grammar. Today, in fast speech, many people drop ne and keep only pas.', 'पहिले ne मात्र थियो। जोड दिन pas ("एक पाइला") थपियो: "म एक पाइला पनि हिँड्दिनँ"। पछि pas नियम बन्यो। अहिले छिटो बोल्दा ne हराउँछ, pas रहन्छ।'),
        table: rows(`ne … pas | not | न … (होइन, छैन)
ne … jamais | never | कहिल्यै … न
ne … plus | no longer | अब … न
ne … rien | nothing | केही … न
ne … personne | nobody | कोही … न`),
        ex: rows(`Je ne comprends pas. | I do not understand. | म बुझ्दिनँ।
Je n'ai pas de voiture. | I do not have a car. | मसँग गाडी छैन।
Il ne travaille jamais le dimanche. | He never works on Sunday. | ऊ आइतबार कहिल्यै काम गर्दैन।
Ce n'est pas grave. | It does not matter. | केही फरक पर्दैन।`),
        pic: { k: 'sandwich', top: 'ne', mid: 'VERBE', bottom: 'pas' },
        memo: t('A sandwich 🥪: ne and pas are the bread, the verb is the filling. No sandwich with one slice (when you write).', 'स्यान्डविच 🥪: ne र pas पाउरोटी, क्रिया बीचको खाना। लेख्दा एउटा मात्र पाउरोटी चल्दैन।'),
        tips: texts(`Two verbs? Wrap the first one: je ne veux pas partir. | दुई क्रिया? पहिलोलाई बेर्नुहोस्: je ne veux pas partir।
"Yes" to a negative question is si: Tu n'as pas faim ? Si ! | नकारात्मक प्रश्नको "हो" = si: Tu n'as pas faim ? Si !
Exam writing: always write ne. | परीक्षाको लेखाइमा ne सधैं लेख्नुहोस्।`),
        wrong: wrong(`Je n'ai pas une voiture | Je n'ai pas de voiture | un / une → de after pas. | pas पछि un / une → de।
Je pas comprends | Je ne comprends pas | pas goes after the verb. | pas क्रियापछि।`),
        quiz: quiz(`Je n'ai pas ___ enfants. | = | d' | des | les | des → de → d' before a vowel. | des → de → स्वरअघि d'।
"He never works": | "ऊ कहिल्यै काम गर्दैन": | Il ne travaille jamais | Il travaille ne jamais | Il jamais travaille | The sandwich holds the verb. | स्यान्डविचले क्रिया समात्छ।
Tu n'aimes pas le thé ? — ___, j'aime le thé ! | = | Si | Oui | Non | si answers a negative question. | नकारात्मक प्रश्नको जवाफ si।`),
        more: '/lesson/a1-negation',
      },
      {
        id: 'questions', emoji: '❓', fr: 'Poser une question', en: 'Three ways to ask yes/no', np: 'हो/होइन प्रश्नका तीन तरिका',
        what: t('One question, three styles: relaxed, neutral and formal.', 'एउटै प्रश्न, तीन शैली: अनौपचारिक, सामान्य, औपचारिक।'),
        formula: lines(`tu#s + parles#v + français ? ↗#o
est-ce que#x + tu#s + parles#v + français ?#o
parles#v + -tu#s + français ?#o`),
        how: texts(`Relaxed: keep the sentence and raise your voice at the end. | अनौपचारिक: वाक्य उही, अन्त्यमा स्वर माथि।
Neutral: add est-ce que in front. Nothing else changes. | सामान्य: अगाडि est-ce que थप्नुहोस्। अरू केही बदलिँदैन।
Formal: swap verb and subject with a hyphen: parlez-vous ? | औपचारिक: क्रिया र कर्ता साट्नुहोस्, बीचमा hyphen: parlez-vous ?
Add -t- between two vowels: parle-t-il ? a-t-elle ? | दुई स्वरबीच -t-: parle-t-il ? a-t-elle ?`),
        why: t('est-ce que means "is it that…". It works exactly like Nepali "के" at the start: के तपाईं… ? It warns the listener that a question is coming. Swapping is the oldest way, as in English "are you?".', 'est-ce que = "के यो हो कि…"। नेपालीको "के" जस्तै: के तपाईं…? सुन्नेलाई प्रश्न आउँदैछ भन्छ। साट्ने तरिका सबैभन्दा पुरानो, अंग्रेजीको "are you?" जस्तै।'),
        table: rows(`Vous habitez ici ? | Do you live here? (relaxed) | तपाईं यहाँ बस्नुहुन्छ? (अनौपचारिक)
Est-ce que vous habitez ici ? | Do you live here? (neutral) | के तपाईं यहाँ बस्नुहुन्छ?
Habitez-vous ici ? | Do you live here? (formal) | के तपाईं यहाँ बस्नुहुन्छ? (औपचारिक)`),
        ex: rows(`Est-ce que vous avez un rendez-vous ? | Do you have an appointment? | के तपाईंको भेट्ने समय छ?
Est-ce que je peux payer par carte ? | Can I pay by card? | के म कार्डले तिर्न सक्छु?
Tu viens demain ? | Are you coming tomorrow? | तिमी भोलि आउँछौ?
Parle-t-elle anglais ? | Does she speak English? | के उनी अंग्रेजी बोल्छिन्?`),
        pic: { k: 'icons', items: [['👕', 'Tu viens ? ↗', 'T-shirt: friends', 'टि-सर्ट: साथी'], ['👔', 'Est-ce que tu viens ?', 'shirt: everywhere', 'कमिज: सबै ठाउँ'], ['🤵', 'Viens-tu ?', 'suit: formal, writing', 'सुट: औपचारिक, लेखाइ']] },
        memo: t('Three outfits for one question: T-shirt 👕, shirt 👔, suit 🤵.', 'एउटै प्रश्नका तीन पोसाक: टि-सर्ट 👕, कमिज 👔, सुट 🤵।'),
        tips: texts(`est-ce que = के. If you can start with "के" in Nepali, start with est-ce que. | est-ce que = के। नेपालीमा "के" बाट सुरु हुन्छ भने est-ce que।
Say it as one word: "ess-kuh". | एउटै शब्द जस्तै: "एस्कु"।
In the speaking exam you must ask questions. Prepare ten with est-ce que. | बोल्ने परीक्षामा प्रश्न सोध्नुपर्छ। est-ce que का दस प्रश्न तयार गर्नुहोस्।`),
        wrong: wrong(`Est-ce que parlez-vous français ? | Est-ce que vous parlez français ? | Do not mix two styles. | दुई शैली नमिसाउनुहोस्।
Parle-il ? | Parle-t-il ? | Two vowels need -t-. | दुई स्वरबीच -t-।`),
        quiz: quiz(`Nepali "के" at the start is like… | सुरुको "के" जस्तै… | est-ce que | qu'est-ce que | n'est-ce pas | Both announce a yes/no question. | दुवैले हो/होइन प्रश्न जनाउँछन्।
A-___-elle un enfant ? | = | t | s | z | -t- separates two vowels. | -t- ले दुई स्वर छुट्याउँछ।
Which is correct? | कुन सही हो? | Est-ce que tu as faim ? | Est-ce que as-tu faim ? | Est-ce tu as faim ? | Normal order after est-ce que. | est-ce que पछि सामान्य क्रम।`),
        more: '/lesson/a1-questions',
      },
      {
        id: 'mots-questions', emoji: '🕵️', fr: 'Où, quand, comment…', en: 'Question words', np: 'प्रश्न शब्द',
        what: t('Words that ask for information: who, what, where, when, why, how, how much.', 'जानकारी सोध्ने शब्द: को, के, कहाँ, कहिले, किन, कसरी, कति।'),
        formula: lines(`où#x + est-ce que#x + vous habitez ?#v
vous habitez#v + où ?#x`),
        how: texts(`Neutral: question word + est-ce que + normal sentence. | सामान्य: प्रश्न शब्द + est-ce que + सामान्य वाक्य।
Relaxed: put the question word at the end: tu habites où ? | अनौपचारिक: प्रश्न शब्द अन्त्यमा: tu habites où ?
quel agrees with its noun: quel jour, quelle heure, quels papiers, quelles clés. | quel नामसँग मिल्छ: quel jour, quelle heure, quels papiers, quelles clés।
what + verb = qu'est-ce que: qu'est-ce que vous faites ? | के + क्रिया = qu'est-ce que: qu'est-ce que vous faites ?`),
        why: t('Many begin with "qu" just as English ones begin with "wh" and Nepali ones with "क" (को, के, कहाँ, कहिले, किन). They are old cousins in the same language family.', 'धेरै "qu" बाट सुरु हुन्छन्, अंग्रेजीमा "wh" र नेपालीमा "क" (को, के, कहाँ, कहिले, किन) जस्तै। यी एउटै भाषा परिवारका पुराना नातेदार हुन्।'),
        table: rows(`qui | who | को
que / qu'est-ce que | what | के
où | where | कहाँ
quand | when | कहिले
pourquoi | why | किन
comment | how | कसरी
combien (de) | how much, how many | कति
quel / quelle | which, what | कुन`),
        ex: rows(`Où est-ce que vous travaillez ? | Where do you work? | तपाईं कहाँ काम गर्नुहुन्छ?
Pourquoi est-ce que tu apprends le français ? | Why are you learning French? | तिमी किन फ्रेन्च सिक्दैछौ?
C'est combien ? | How much is it? | कति हो?
Quelle est votre date de naissance ? | What is your date of birth? | तपाईंको जन्म मिति के हो?`),
        pic: { k: 'icons', items: [['🧍', 'qui', 'who', 'को'], ['📦', 'que', 'what', 'के'], ['📍', 'où', 'where', 'कहाँ'], ['📅', 'quand', 'when', 'कहिले'], ['🤔', 'pourquoi', 'why', 'किन'], ['🔧', 'comment', 'how', 'कसरी'], ['💰', 'combien', 'how much', 'कति'], ['🎯', 'quel', 'which', 'कुन']] },
        memo: t('क-words in Nepali, wh-words in English, qu-words in French: qui = को, que = के, quand = कहिले.', 'नेपालीमा क, अंग्रेजीमा wh, फ्रेन्चमा qu: qui = को, que = के, quand = कहिले।'),
        tips: texts(`Answer pourquoi with parce que (because). | pourquoi को जवाफ parce que (किनभने)।
Listening test: catch the first word. où means wait for a place, quand for a time. | सुन्ने परीक्षा: पहिलो शब्द समात्नुहोस्। où = ठाउँ, quand = समय।`),
        wrong: wrong(`Combien enfants avez-vous ? | Combien d'enfants avez-vous ? | combien + de + noun. | combien + de + नाम।
Quel heure est-il ? | Quelle heure est-il ? | heure is feminine. | heure स्त्रीलिङ्ग।`),
        quiz: quiz(`"___ habitez-vous ?" "À Laval." | = | Où | Quand | Qui | The answer is a place. | जवाफ ठाउँ हो।
___ est votre adresse ? | = | Quelle | Quel | Que | adresse is feminine. | adresse स्त्रीलिङ्ग।
Pourquoi… ? You answer with… | Pourquoi…? को जवाफ… | parce que | pour qui | combien | parce que = because. | parce que = किनभने।`),
        more: '/lesson/a1-questions',
      },
      {
        id: 'pronominaux', emoji: '🚿', fr: 'Se lever, se laver…', en: 'Reflexive verbs', np: 'आफैंमाथि गरिने क्रिया',
        what: t('Verbs for things you do to yourself: get up, wash, get dressed, go to bed.', 'आफैंमाथि गर्ने काम: उठ्ने, नुहाउने, लुगा लगाउने, सुत्ने।'),
        formula: lines(`je#s + me#x + lève#v
nous#s + nous#x + levons#v
je#s + ne#x + me lève#v + pas#x`),
        how: texts(`Add the mirror word before the verb: me, te, se, nous, vous, se. | क्रियाअघि ऐना शब्द: me, te, se, nous, vous, se।
Before a vowel: m', t', s': je m'habille. | स्वरअघि: m', t', s': je m'habille।
Negative: ne + me + verb + pas: je ne me lève pas tôt. | नकारात्मक: ne + me + क्रिया + pas: je ne me lève pas tôt।
After another verb, the mirror word still matches the subject: je vais me coucher. | अर्को क्रियापछि पनि कर्तासँग मिल्छ: je vais me coucher।`),
        why: t('laver needs an object: wash what? The car, the baby or yourself. Me says the action comes back to me, like Nepali "आफू". English leaves it out ("I wash"), French does not.', 'laver लाई कर्म चाहिन्छ: के धुने? गाडी, बच्चा वा आफू? me ले काम आफैंमा फर्कियो भन्छ, "आफू" जस्तै। अंग्रेजीले छोड्छ, फ्रेन्चले छोड्दैन।'),
        table: rows(`je me lève | I get up | म उठ्छु
tu te laves | you wash | तिमी नुहाउँछौ
il s'habille | he gets dressed | ऊ लुगा लगाउँछ
nous nous reposons | we rest | हामी आराम गर्छौं
vous vous dépêchez | you hurry | तपाईं हतार गर्नुहुन्छ
ils se couchent | they go to bed | उनीहरू सुत्न जान्छन्`),
        ex: rows(`Je me lève à six heures. | I get up at six. | म छ बजे उठ्छु।
Elle se prépare pour le travail. | She gets ready for work. | उनी कामका लागि तयार हुन्छिन्।
Nous nous couchons tard. | We go to bed late. | हामी ढिला सुत्छौं।
Tu ne te reposes jamais ! | You never rest! | तिमी कहिल्यै आराम गर्दैनौ!`),
        pic: { k: 'icons', items: [['⏰', 'je me réveille', 'wake up', 'ब्युँझिन्छु'], ['🛏️', 'je me lève', 'get up', 'उठ्छु'], ['🚿', 'je me lave', 'wash', 'नुहाउँछु'], ['👕', "je m'habille", 'get dressed', 'लुगा लगाउँछु'], ['🛋️', 'je me repose', 'rest', 'आराम गर्छु'], ['😴', 'je me couche', 'go to bed', 'सुत्न जान्छु']] },
        memo: t('Look in the mirror 🪞: je sees me, tu sees te, il sees se.', 'ऐना हेर्नुहोस् 🪞: je ले me देख्छ, tu ले te, il ले se।'),
        tips: texts(`Say your routine while doing it each morning. In one week the six verbs are automatic. | हरेक बिहान काम गर्दै दिनचर्या भन्नुहोस्। एक हप्तामा छ क्रिया आफैं आउँछन्।
"My daily routine" is a common A1 writing and speaking topic. | "मेरो दिनचर्या" A1 को सामान्य विषय हो।`),
        wrong: wrong(`Je lève à six heures | Je me lève à six heures | Without me, "lève" means lift something. | me बिना "lève" = केही उचाल्नु।
Je me lave mes mains | Je me lave les mains | me already says whose hands. | me ले नै कसको हात बताउँछ।`),
        quiz: quiz(`Nous ___ couchons à 22 h. | = | nous | se | vous | nous + nous. | nous + nous।
"I don't get up early": | "म चाँडो उठ्दिनँ": | Je ne me lève pas tôt | Je me ne lève pas tôt | Je ne lève me pas tôt | ne comes before me. | ne, me भन्दा अघि।
Elle ___ habille. | = | s' | se | m' | se → s' before a silent h. | नबोलिने h अघि s'।`),
      },
    ],
  },
]
