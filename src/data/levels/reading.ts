// Easy reading, level by level. Every text is original. One line = French | English | Nepali; "> " = the second speaker.
// To add a text: copy a block, give it a new id and put the topic ids it practises in `rules`.
import type { QuizQuestion } from '../../types'
import { quiz, rows, t, type Row, type Text } from './types'

export interface ReadLine { row: Row; second: boolean }
export interface Reading {
  id: string
  level: string
  emoji: string
  /** sign, message, story … */
  kind: Text
  fr: string
  en: string
  np: string
  /** Two people are talking: shown as speech bubbles */
  talk: boolean
  lines: ReadLine[]
  quiz: QuizQuestion[]
  /** Level topics that this text practises */
  rules: string[]
  /** Write one like it: a task, and a model answer */
  task: Text
  model: Row[]
}

const KIND = {
  sign: t('Signs', 'सूचना'), talk: t('Conversation', 'कुराकानी'), price: t('Price list', 'मूल्य सूची'), note: t('Message', 'सन्देश'), story: t('Story', 'कथा'),
  about: t('About a person', 'व्यक्ति परिचय'), ad: t('Ad', 'विज्ञापन'), mail: t('Email', 'इमेल'), news: t('News', 'समाचार'), opinion: t('Opinion', 'राय'), review: t('Review', 'समीक्षा'),
}
const read = (level: string, id: string, emoji: string, kind: keyof typeof KIND, title: string, rules: string, lines: string, questions: string, task: Text, model: string): Reading => {
  const [fr, en, np] = rows(title)[0]
  const all = rows(lines).map(([f, e, n]): ReadLine => ({ row: [f.replace(/^> /, ''), e, n], second: f.startsWith('> ') }))
  return { id, level, emoji, kind: KIND[kind], fr, en, np, talk: all.some((l) => l.second), lines: all, quiz: quiz(questions), rules: rules.split(' '), task, model: rows(model) }
}

export const READINGS: Reading[] = [
  /* ---------- A0 ---------- */
  read('a0', 'panneaux', '🚪', 'sign', 'Dans la rue | In the street | सडकमा', 'les-e consonnes', `
Ouvert | Open | खुला
Fermé | Closed | बन्द
Entrée | Entrance | प्रवेश
Sortie | Exit | निकास
Poussez | Push | धकेल्नुहोस्
Tirez | Pull | तान्नुहोस्
Toilettes | Toilets | शौचालय
Arrêt d'autobus | Bus stop | बस बिसौनी`, `
You want to leave the building. Which sign do you follow? | भवनबाट बाहिर जान कुन सूचना हेर्ने? | Sortie | Entrée | Tirez | Sortie = exit. | Sortie = निकास।
The shop says "Fermé". What do you do? | पसलमा "Fermé" लेखेको छ। के गर्ने? | Come back later | Go in | Push the door | Fermé = closed. | Fermé = बन्द।
The door says "Tirez". What do you do? | ढोकामा "Tirez" लेखेको छ। के गर्ने? | Pull | Push | Knock | tirer = to pull, pousser = to push. | tirer = तान्नु, pousser = धकेल्नु।`,
    t('Write three signs for your own home or shop.', 'आफ्नो घर वा पसलका लागि तीन सूचना लेख्नुहोस्।'), `
Ouvert | Open | खुला
Entrée | Entrance | प्रवेश
Merci ! | Thank you! | धन्यवाद!`),
  read('a0', 'au-cafe', '☕', 'talk', 'Au café | At the café | क्याफेमा', 'saluer survie', `
Bonjour, madame ! | Good morning, madam! | नमस्ते, म्याडम!
> Bonjour, monsieur. Ça va ? | Good morning, sir. How are you? | नमस्ते, सर। सन्चै हुनुहुन्छ?
Ça va bien, merci. Et vous ? | I'm well, thank you. And you? | सन्चै छु, धन्यवाद। अनि तपाईं?
> Très bien, merci. | Very well, thank you. | एकदम सन्चै, धन्यवाद।
Un café, s'il vous plaît. | A coffee, please. | एउटा कफी दिनुहोस् न।
> Voilà, monsieur. | Here you are, sir. | लिनुहोस्, सर।
Merci. Bonne journée ! | Thank you. Have a good day! | धन्यवाद। दिन शुभ रहोस्!
> Au revoir ! | Goodbye! | फेरि भेटौँला!`, `
What does the man order? | मानिसले के माग्छ? | A coffee | A tea | A sandwich | "Un café, s'il vous plaît." | "Un café, s'il vous plaît."
How does he feel? | उसलाई कस्तो छ? | Well | Tired | Ill | "Ça va bien, merci." | "Ça va bien, merci."
Which words make the order polite? | माग्दा कुन शब्दले नम्र बनाउँछ? | s'il vous plaît | au revoir | très bien | s'il vous plaît = please. | s'il vous plaît = कृपया।`,
    t('Order a tea politely. Use 3 lines.', 'नम्र भएर चिया माग्नुहोस्। ३ लाइन लेख्नुहोस्।'), `
Bonjour, madame ! | Good morning, madam! | नमस्ते, म्याडम!
Un thé, s'il vous plaît. | A tea, please. | एउटा चिया दिनुहोस् न।
Merci, bonne journée ! | Thank you, have a good day! | धन्यवाद, दिन शुभ रहोस्!`),
  read('a0', 'mon-nom', '🪪', 'about', "Je m'appelle Asha | My name is Asha | मेरो नाम आशा हो", 'alphabet nombres', `
Bonjour ! Je m'appelle Asha. | Hello! My name is Asha. | नमस्ते! मेरो नाम आशा हो।
Ça s'écrit A, S, H, A. | It is spelled A, S, H, A. | यो A, S, H, A लेखिन्छ।
J'ai trente ans. | I am thirty years old. | म तीस वर्षकी भएँ।
J'habite à Toronto. | I live in Toronto. | म टोरन्टोमा बस्छु।
Je parle népalais et anglais. | I speak Nepali and English. | म नेपाली र अंग्रेजी बोल्छु।
Je parle un peu français. | I speak a little French. | म अलिअलि फ्रेन्च बोल्छु।`, `
How old is Asha? | आशा कति वर्षकी हुन्? | 30 | 13 | 40 | trente = 30. treize = 13. | trente = ३०। treize = १३।
Where does she live? | उनी कहाँ बस्छिन्? | In Toronto | In Montreal | In Kathmandu | "J'habite à Toronto." | "J'habite à Toronto."
How well does she speak French? | उनी कति फ्रेन्च बोल्छिन्? | A little | Very well | Not at all | un peu = a little. | un peu = अलिअलि।`,
    t('Write the same four facts about yourself: name, age, city, languages.', 'आफ्नै बारेमा त्यही चार कुरा लेख्नुहोस्: नाम, उमेर, सहर, भाषा।'), `
Je m'appelle Kiran. | My name is Kiran. | मेरो नाम किरण हो।
J'ai vingt-cinq ans. | I am twenty-five. | म पच्चीस वर्षको भएँ।
J'habite à Ottawa. | I live in Ottawa. | म ओटावामा बस्छु।
Je parle népalais et un peu français. | I speak Nepali and a little French. | म नेपाली र अलिअलि फ्रेन्च बोल्छु।`),
  read('a0', 'menu', '🥪', 'price', 'Le menu | The menu | मेनु', 'nombres nasales', `
Un café : deux dollars | A coffee: two dollars | एक कफी: दुई डलर
Un thé : deux dollars | A tea: two dollars | एक चिया: दुई डलर
Un croissant : trois dollars | A croissant: three dollars | एक क्रोइसाँ: तीन डलर
Une soupe : six dollars | A soup: six dollars | एक सुप: छ डलर
Un sandwich : huit dollars | A sandwich: eight dollars | एक स्यान्डविच: आठ डलर
Une salade : dix dollars | A salad: ten dollars | एक सलाद: दस डलर`, `
How much is the soup? | सुपको कति? | $6 | $8 | $10 | six = 6. | six = ६।
What costs ten dollars? | दस डलर पर्ने के हो? | The salad | The sandwich | The tea | dix = 10. | dix = १०।
You buy a coffee and a croissant. How much? | कफी र क्रोइसाँ किन्दा कति? | $5 | $4 | $6 | deux + trois = cinq. | deux + trois = cinq।`,
    t('Write a small menu with four things and their prices in words.', 'चार चीज र मूल्य शब्दमा लेखेर सानो मेनु बनाउनुहोस्।'), `
Un café : trois dollars | A coffee: three dollars | एक कफी: तीन डलर
Un thé : deux dollars | A tea: two dollars | एक चिया: दुई डलर
Une soupe : sept dollars | A soup: seven dollars | एक सुप: सात डलर
Un sandwich : neuf dollars | A sandwich: nine dollars | एक स्यान्डविच: नौ डलर`),
  read('a0', 'salut-lea', '👋', 'talk', 'Salut, Léa ! | Hi, Léa! | हाइ, लेया!', 'tu-vous saluer', `
Salut, Léa ! Tu vas bien ? | Hi, Léa! Are you well? | हाइ, लेया! तिमीलाई सन्चै छ?
> Oui, ça va. Et toi ? | Yes, I'm fine. And you? | सन्चै छु। अनि तिमी?
Pas mal, merci. | Not bad, thanks. | ठिकै छु, धन्यवाद।
> Bonjour, madame Roy ! Vous allez bien ? | Hello, Ms. Roy! Are you well? | नमस्ते, रोय म्याडम! तपाईंलाई सन्चै छ?
Madame Roy ? C'est la prof ! | Ms. Roy? That's the teacher! | रोय म्याडम? उहाँ त शिक्षक हो!
> Oui. À demain, Kiran ! | Yes. See you tomorrow, Kiran! | हो। भोलि भेटौँला, किरण!
À demain ! | See you tomorrow! | भोलि भेटौँला!`, `
Why does Léa say "vous" to Ms. Roy? | लेया रोय म्याडमलाई "vous" किन भन्छिन्? | She is the teacher: it is polite | They are two people | They are friends | vous = तपाईं for respect. | आदरका लागि vous = तपाईं।
What does Léa call Kiran? | लेयाले किरणलाई के भन्छिन्? | toi / tu | vous | monsieur | "Et toi ?" is for a friend. | "Et toi ?" साथीलाई भनिन्छ।
When do they meet again? | फेरि कहिले भेट्छन्? | Tomorrow | Tonight | Next week | À demain = see you tomorrow. | À demain = भोलि भेटौँला।`,
    t('Greet a friend, then greet your boss. Two lines each.', 'पहिले साथीलाई, अनि हाकिमलाई अभिवादन गर्नुहोस्। दुई-दुई लाइन।'), `
Salut ! Tu vas bien ? | Hi! Are you well? | हाइ! तिमीलाई सन्चै छ?
À demain ! | See you tomorrow! | भोलि भेटौँला!
Bonjour, monsieur. Vous allez bien ? | Hello, sir. Are you well? | नमस्ते, सर। तपाईंलाई सन्चै छ?
Bonne journée ! | Have a good day! | दिन शुभ रहोस्!`),
  read('a0', 'ou-est-le-metro', '🚇', 'talk', 'Où est le métro ? | Where is the metro? | मेट्रो कहाँ छ?', 'survie sons', `
Excusez-moi, monsieur. Où est le métro ? | Excuse me, sir. Where is the metro? | माफ गर्नुहोस्, सर। मेट्रो कहाँ छ?
> Le métro ? C'est tout droit, puis à gauche. | The metro? It's straight ahead, then left. | मेट्रो? सिधै, अनि बायाँ।
Pardon, je ne comprends pas. | Sorry, I don't understand. | माफ गर्नुहोस्, मैले बुझिनँ।
Parlez lentement, s'il vous plaît. | Speak slowly, please. | कृपया बिस्तारै बोल्नुहोस्।
> Tout droit, et à gauche. | Straight ahead, and left. | सिधै, अनि बायाँ।
Ah, d'accord ! Merci beaucoup ! | Ah, okay! Thank you very much! | ए, हुन्छ! धेरै धन्यवाद!
> De rien. Bonne soirée ! | You're welcome. Have a good evening! | केही छैन। साँझ शुभ रहोस्!`, `
Where is the metro? | मेट्रो कहाँ छ? | Straight ahead, then left | On the right | Behind the café | tout droit = straight, à gauche = left. | tout droit = सिधै, à gauche = बायाँ।
What is the problem? | समस्या के हो? | The answer is too fast | The metro is closed | The man is angry | "Parlez lentement" = speak slowly. | "Parlez lentement" = बिस्तारै बोल्नुहोस्।
What can you say to a "merci"? | "merci" को जवाफ के हो? | De rien | Pardon | D'accord | De rien = you're welcome. | De rien = केही छैन।`,
    t('You are lost. Ask where the toilets are, and say that you do not understand.', 'तपाईं हराउनुभयो। शौचालय कहाँ छ सोध्नुहोस्, र बुझिनँ भन्नुहोस्।'), `
Excusez-moi, où sont les toilettes ? | Excuse me, where are the toilets? | माफ गर्नुहोस्, शौचालय कहाँ छ?
Pardon, je ne comprends pas. | Sorry, I don't understand. | माफ गर्नुहोस्, मैले बुझिनँ।
Merci beaucoup ! | Thank you very much! | धेरै धन्यवाद!`),

  /* ---------- A1 ---------- */
  read('a1', 'je-me-presente', '🙋', 'about', 'Je me présente | Let me introduce myself | मेरो परिचय', 'etre nationalite avoir negation', `
Je m'appelle Bikash et j'ai vingt-huit ans. | My name is Bikash and I am twenty-eight. | मेरो नाम विकाश हो र म अट्ठाइस वर्षको भएँ।
Je suis népalais, mais j'habite à Ottawa. | I am Nepali, but I live in Ottawa. | म नेपाली हुँ, तर ओटावामा बस्छु।
Je suis cuisinier dans un petit restaurant. | I am a cook in a small restaurant. | म सानो रेस्टुरेन्टमा भान्से हुँ।
Je ne suis pas marié. | I am not married. | मेरो बिहे भएको छैन।
J'ai une sœur et deux frères. | I have a sister and two brothers. | मेरी एक बहिनी र दुई भाइ छन्।
J'aime le football et la musique. | I like soccer and music. | मलाई फुटबल र सङ्गीत मन पर्छ।
Je n'aime pas le froid ! | I don't like the cold! | मलाई जाडो मन पर्दैन!`, `
What is Bikash's job? | विकाशको काम के हो? | Cook | Driver | Nurse | cuisinier = cook. | cuisinier = भान्से।
How many brothers and sisters does he have? | उनका कति दाजुभाइ दिदीबहिनी छन्? | Three | Two | One | une sœur + deux frères = 3. | une sœur + deux frères = ३।
What does he not like? | उनलाई के मन पर्दैन? | The cold | Music | Football | "Je n'aime pas le froid !" | "Je n'aime pas le froid !"
Why "j'ai vingt-huit ans" and not "je suis"? | "je suis" होइन, "j'ai" किन? | French "has" an age | It is the past | It is more polite | Age uses avoir. | उमेरमा avoir लाग्छ।`,
    t('Introduce yourself in 5 sentences: name, age, country, job, one thing you like.', '५ वाक्यमा परिचय दिनुहोस्: नाम, उमेर, देश, काम, मन पर्ने एउटा कुरा।'), `
Je m'appelle Maya et j'ai trente ans. | My name is Maya and I am thirty. | मेरो नाम माया हो र म तीस वर्षकी भएँ।
Je suis népalaise. | I am Nepali. | म नेपाली हुँ।
J'habite à Toronto. | I live in Toronto. | म टोरन्टोमा बस्छु।
Je suis infirmière. | I am a nurse. | म नर्स हुँ।
J'aime la cuisine et le cinéma. | I like cooking and movies. | मलाई पकाउन र सिनेमा मन पर्छ।`),
  read('a1', 'ma-famille', '👨‍👩‍👧', 'about', 'Ma famille | My family | मेरो परिवार', 'possessifs genre adjectifs', `
Voici une photo de ma famille. | Here is a photo of my family. | यो मेरो परिवारको फोटो हो।
Mon père s'appelle Hari. Il est grand et calme. | My father's name is Hari. He is tall and calm. | मेरो बुबाको नाम हरि हो। उहाँ अग्लो र शान्त हुनुहुन्छ।
Ma mère s'appelle Gita. Elle est très gentille. | My mother's name is Gita. She is very kind. | मेरी आमाको नाम गीता हो। उहाँ धेरै दयालु हुनुहुन्छ।
Mes parents habitent à Pokhara. | My parents live in Pokhara. | मेरा बुबाआमा पोखरामा बस्नुहुन्छ।
Ma sœur a deux enfants : un garçon et une fille. | My sister has two children: a boy and a girl. | मेरी दिदीका दुई बच्चा छन्: एक छोरा र एक छोरी।
Son mari est médecin. | Her husband is a doctor. | उनका श्रीमान् डाक्टर हुन्।
Le dimanche, nous parlons sur Internet. | On Sundays, we talk online. | आइतबार हामी इन्टरनेटमा कुरा गर्छौँ।`, `
Where do the parents live? | बुबाआमा कहाँ बस्नुहुन्छ? | In Pokhara | In Canada | In Kathmandu | "Mes parents habitent à Pokhara." | "Mes parents habitent à Pokhara."
Who is a doctor? | डाक्टर को हो? | The sister's husband | The father | The sister | son mari = her husband. | son mari = उनका श्रीमान्।
Why "son mari" and not "sa mari"? | "sa mari" होइन, "son mari" किन? | mari is masculine | The sister is a woman | It starts with a vowel | The thing owned decides, like उसको. | जे छ त्यसैले तय गर्छ।
When do they talk? | उनीहरू कहिले कुरा गर्छन्? | On Sundays | Every day | On Saturdays | le dimanche = on Sundays. | le dimanche = हरेक आइतबार।`,
    t('Describe three people in your family: name, one adjective, where they live.', 'परिवारका तीन जनाको वर्णन गर्नुहोस्: नाम, एउटा विशेषण, कहाँ बस्छन्।'), `
Ma mère s'appelle Sita. Elle est gentille. | My mother's name is Sita. She is kind. | मेरी आमाको नाम सीता हो। उहाँ दयालु हुनुहुन्छ।
Mon frère est grand. Il habite à Montréal. | My brother is tall. He lives in Montreal. | मेरो दाइ अग्लो छन्। उनी मोन्ट्रियलमा बस्छन्।
Ma petite sœur est étudiante. | My little sister is a student. | मेरी बहिनी विद्यार्थी हुन्।`),
  read('a1', 'ma-journee', '⏰', 'story', 'Ma journée | My day | मेरो दिन', 'pronominaux heure verbes-er', `
Je me lève à six heures et demie. | I get up at half past six. | म साढे छ बजे उठ्छु।
Je me douche et je prends un café. | I shower and have a coffee. | म नुहाउँछु र कफी पिउँछु।
À sept heures et quart, je prends le bus. | At quarter past seven, I take the bus. | सवा सात बजे म बस चढ्छु।
Je commence le travail à huit heures. | I start work at eight. | म आठ बजे काम सुरु गर्छु।
À midi, je mange avec mes collègues. | At noon, I eat with my coworkers. | दिउँसो १२ बजे म सहकर्मीसँग खान्छु।
Je finis à quatre heures. | I finish at four. | म चार बजे सक्छु।
Le soir, j'étudie le français une heure. | In the evening, I study French for an hour. | साँझ म एक घण्टा फ्रेन्च पढ्छु।
Je me couche à dix heures. | I go to bed at ten. | म दस बजे सुत्छु।`, `
What time does the bus part happen? | बस कति बजे चढ्छ? | 7:15 | 7:45 | 6:30 | sept heures et quart = सवा सात. | sept heures et quart = सवा सात।
What happens at noon? | दिउँसो १२ बजे के हुन्छ? | Lunch with coworkers | French study | The work starts | midi = noon. | midi = दिउँसो १२।
How long is the French study? | फ्रेन्च कति बेर पढ्छ? | One hour | Two hours | Half an hour | une heure = one hour. | une heure = एक घण्टा।
"Je me couche" means… | "Je me couche" को अर्थ… | I go to bed | I get up | I shower | se coucher = to go to bed. | se coucher = सुत्न जानु।`,
    t('Write your own day in 5 sentences with times.', 'आफ्नो दिन समयसहित ५ वाक्यमा लेख्नुहोस्।'), `
Je me lève à sept heures. | I get up at seven. | म सात बजे उठ्छु।
Je prends le métro à huit heures. | I take the metro at eight. | म आठ बजे मेट्रो चढ्छु।
Je travaille de neuf heures à cinq heures. | I work from nine to five. | म नौदेखि पाँच बजेसम्म काम गर्छु।
Le soir, je prépare le dîner. | In the evening, I make dinner. | साँझ म खाना पकाउँछु।
Je me couche à onze heures. | I go to bed at eleven. | म एघार बजे सुत्छु।`),
  read('a1', 'au-supermarche', '🛒', 'talk', 'Au supermarché | At the supermarket | सुपरमार्केटमा', 'partitif articles', `
Bonjour ! Vous cherchez quelque chose ? | Hello! Are you looking for something? | नमस्ते! केही खोज्दै हुनुहुन्छ?
> Oui, je voudrais du riz et des œufs. | Yes, I would like some rice and some eggs. | हजुर, मलाई चामल र अण्डा चाहियो।
Le riz est au fond, à droite. | The rice is at the back, on the right. | चामल पछाडि दायाँतिर छ।
Les œufs sont à côté du lait. | The eggs are next to the milk. | अण्डा दूधको छेउमा छ।
> Merci. Vous avez de la coriandre ? | Thank you. Do you have cilantro? | धन्यवाद। धनियाँ छ?
Non, désolé, nous n'avons pas de coriandre aujourd'hui. | No, sorry, we have no cilantro today. | माफ गर्नुहोस्, आज धनियाँ छैन।
> D'accord. Et un kilo de tomates, c'est combien ? | Okay. And a kilo of tomatoes, how much is it? | हुन्छ। अनि एक किलो गोलभेँडा कति हो?
Quatre dollars, madame. | Four dollars, madam. | चार डलर, म्याडम।`, `
What does the shop not have today? | पसलमा आज के छैन? | Cilantro | Rice | Eggs | "pas de coriandre" | "pas de coriandre"
Where are the eggs? | अण्डा कहाँ छ? | Next to the milk | At the back | Near the door | à côté du lait = next to the milk. | à côté du lait = दूधको छेउमा।
How much are the tomatoes? | गोलभेँडा कति हो? | $4 a kilo | $14 a kilo | $40 a box | quatre dollars = $4. | quatre dollars = ४ डलर।
Why "pas de coriandre", not "pas de la"? | "pas de la" होइन, "pas de" किन? | After pas, du / de la / des become de | The word is plural | It is a question | pas + de. | pas पछि de मात्र।`,
    t('Write your shopping list as 4 sentences: je voudrais du / de la / des …', 'किनमेल सूची ४ वाक्यमा लेख्नुहोस्: je voudrais du / de la / des …'), `
Je voudrais du pain. | I would like some bread. | मलाई रोटी चाहियो।
Je voudrais de la viande. | I would like some meat. | मलाई मासु चाहियो।
Je voudrais des oranges. | I would like some oranges. | मलाई सुन्तला चाहियो।
Vous avez du lait ? | Do you have milk? | दूध छ?`),
  read('a1', 'appartement-a-louer', '🏢', 'ad', 'Appartement à louer | Apartment for rent | भाडामा अपार्टमेन्ट', 'ily-a-prepositions pluriel demonstratifs', `
Bel appartement à louer, près du métro. | Nice apartment for rent, near the metro. | मेट्रो नजिक राम्रो अपार्टमेन्ट भाडामा।
Il y a deux chambres, un salon et une cuisine. | There are two bedrooms, a living room and a kitchen. | दुई सुत्ने कोठा, बैठक र भान्छा छन्।
La cuisine est petite, mais très claire. | The kitchen is small, but very bright. | भान्छा सानो छ, तर धेरै उज्यालो।
Il y a une laveuse dans l'immeuble. | There is a washing machine in the building. | भवनमा लुगा धुने मेसिन छ।
Le chauffage est inclus. | Heating is included. | तताउने खर्च यसैमा पर्छ।
Il n'y a pas de stationnement. | There is no parking. | पार्किङ छैन।
Loyer : 1 400 dollars par mois. | Rent: 1,400 dollars a month. | भाडा: महिनाको १,४०० डलर।
Libre le premier juillet. | Available July 1st. | जुलाई १ देखि खाली।`, `
How many bedrooms are there? | सुत्ने कोठा कति छन्? | Two | One | Three | deux chambres. | deux chambres।
Which cost is in the rent? | भाडामा कुन खर्च पर्छ? | Heating | Parking | Internet | "Le chauffage est inclus." | "Le chauffage est inclus."
What is missing? | के छैन? | Parking | A kitchen | A washing machine | "Il n'y a pas de stationnement." | "Il n'y a pas de stationnement."
When can you move in? | कहिले सर्न सकिन्छ? | July 1 | June 1 | July 31 | le premier juillet = July 1st. | le premier juillet = जुलाई १।`,
    t('Describe your home in 4 sentences: il y a …, il n’y a pas de …', 'आफ्नो घर ४ वाक्यमा वर्णन गर्नुहोस्: il y a …, il n’y a pas de …'), `
J'habite dans un petit appartement. | I live in a small apartment. | म सानो अपार्टमेन्टमा बस्छु।
Il y a une chambre et un salon. | There is one bedroom and a living room. | एउटा सुत्ने कोठा र बैठक छ।
Il n'y a pas de balcon. | There is no balcony. | बार्दली छैन।
Le métro est à côté. | The metro is next door. | मेट्रो छेउमै छ।`),
  read('a1', 'meteo-montreal', '❄️', 'news', 'La météo à Montréal | The weather in Montreal | मोन्ट्रियलको मौसम', 'meteo date', `
Bonjour ! Voici la météo du mardi 12 janvier. | Hello! Here is the weather for Tuesday, January 12. | नमस्ते! मंगलबार, जनवरी १२ को मौसम।
Ce matin, il fait très froid : moins quinze degrés. | This morning it is very cold: minus fifteen. | आज बिहान धेरै जाडो छ: माइनस पन्ध्र डिग्री।
Il fait beau et il y a du soleil. | The weather is nice and it is sunny. | मौसम सफा छ र घाम लागेको छ।
Cet après-midi, il y a du vent. | This afternoon it is windy. | आज दिउँसो हावा चल्छ।
Ce soir, il neige : dix centimètres ! | This evening it snows: ten centimetres! | आज साँझ हिउँ पर्छ: दस सेन्टिमिटर!
Mettez un manteau, une tuque et des gants. | Put on a coat, a winter hat and gloves. | कोट, टोपी र पन्जा लगाउनुहोस्।`, `
How cold is it in the morning? | बिहान कति जाडो छ? | −15 °C | −5 °C | −50 °C | moins quinze = minus fifteen. | moins quinze = माइनस पन्ध्र।
When does it snow? | हिउँ कहिले पर्छ? | In the evening | In the morning | At noon | Ce soir, il neige. | Ce soir, il neige।
What is "une tuque"? | "une tuque" के हो? | A warm hat (Quebec word) | A boot | A scarf | Tuque is the Canadian word. | tuque क्यानडामा भनिने न्यानो टोपी।
Which is correct for the cold weather? | जाडो मौसमका लागि कुन सही? | Il fait froid | Il est froid | Il a froid | Weather uses il fait. | मौसममा il fait।`,
    t("Write today's weather where you live, in 3 sentences.", 'तपाईं बस्ने ठाउँको आजको मौसम ३ वाक्यमा लेख्नुहोस्।'), `
Aujourd'hui, il fait froid. | Today it is cold. | आज जाडो छ।
Il ne neige pas, mais il y a du vent. | It is not snowing, but it is windy. | हिउँ परेको छैन, तर हावा चलेको छ।
Je mets mon manteau. | I put on my coat. | म कोट लगाउँछु।`),
  read('a1', 'invitation', '🎉', 'note', 'Une invitation | An invitation | निमन्त्रणा', 'futur-proche vouloir-pouvoir-devoir questions', `
Salut Maya ! | Hi Maya! | हाइ माया!
Samedi, je vais fêter mon anniversaire. | On Saturday, I am going to celebrate my birthday. | शनिबार म जन्मदिन मनाउँदै छु।
On va manger chez moi à dix-huit heures. | We are going to eat at my place at 6 p.m. | साँझ ६ बजे मेरोमा खाना खान्छौँ।
Je vais préparer des momos ! | I am going to make momos! | म मम बनाउँदै छु!
Tu veux venir ? | Do you want to come? | तिमी आउन चाहन्छौ?
Tu peux apporter un dessert ? | Can you bring a dessert? | डेजर्ट ल्याउन सक्छौ?
J'habite au 25, rue Saint-Denis. | I live at 25 Saint-Denis Street. | म २५, Saint-Denis सडकमा बस्छु।
Bises, Léa | Kisses, Léa | माया, लेया`, `
Why is there a party? | पार्टी किन? | It is Léa's birthday | It is Maya's birthday | It is New Year | "mon anniversaire" | "mon anniversaire"
What time does it start? | कति बजे सुरु हुन्छ? | 6 p.m. | 8 p.m. | 10 a.m. | dix-huit heures = 18:00. | dix-huit heures = साँझ ६ बजे।
What should Maya bring? | मायाले के ल्याउने? | A dessert | Momos | Drinks | "apporter un dessert" | "apporter un dessert"
"Je vais préparer" talks about… | "Je vais préparer" ले जनाउँछ… | the future | the past | a habit | aller + infinitive = going to. | aller + क्रिया = हुनेवाला काम।`,
    t('Answer Léa: say yes, thank her, and say what you are going to bring.', 'लेयालाई जवाफ दिनुहोस्: हुन्छ भन्नुहोस्, धन्यवाद दिनुहोस्, के ल्याउने भन्नुहोस्।'), `
Salut Léa ! Merci pour l'invitation. | Hi Léa! Thanks for the invitation. | हाइ लेया! निमन्त्रणाको लागि धन्यवाद।
Oui, je peux venir samedi. | Yes, I can come on Saturday. | हुन्छ, म शनिबार आउन सक्छु।
Je vais apporter un gâteau. | I am going to bring a cake. | म केक ल्याउँछु।
À samedi ! | See you Saturday! | शनिबार भेटौँला!`),
  read('a1', 'bibliotheque', '📚', 'note', 'Pour aller à la bibliothèque | How to get to the library | पुस्तकालय जाने बाटो', 'imperatif contractions ily-a-prepositions', `
La bibliothèque est au centre-ville. | The library is downtown. | पुस्तकालय सहरको बीचमा छ।
Prenez le bus 24 devant l'école. | Take bus 24 in front of the school. | विद्यालय अगाडि बस २४ चढ्नुहोस्।
Descendez au cinquième arrêt. | Get off at the fifth stop. | पाँचौँ बिसौनीमा ओर्लनुहोस्।
Tournez à droite après la pharmacie. | Turn right after the pharmacy. | औषधि पसलपछि दायाँ मोडिनुहोस्।
Traversez le parc. | Cross the park. | पार्क पार गर्नुहोस्।
La bibliothèque est en face de la banque. | The library is opposite the bank. | पुस्तकालय बैंकको सामुन्ने छ।
La carte est gratuite. N'oubliez pas votre adresse ! | The card is free. Don't forget your address! | कार्ड निःशुल्क छ। आफ्नो ठेगाना नबिर्सनुहोस्!`, `
Where do you get off the bus? | बसबाट कहाँ ओर्लने? | At the fifth stop | At the second stop | At the park | cinquième = fifth. | cinquième = पाँचौँ।
What is opposite the library? | पुस्तकालयको सामुन्ने के छ? | The bank | The pharmacy | The school | en face de = opposite. | en face de = सामुन्ने।
How much is the card? | कार्डको कति? | It is free | $5 | $24 | gratuite = free. | gratuite = निःशुल्क।
"Prenez", "tournez", "traversez" are… | "Prenez", "tournez", "traversez" के हुन्? | instructions | questions | the past | The imperative: no subject. | आज्ञार्थक: कर्ता हुँदैन।`,
    t('Explain in 4 sentences how to go from the metro to your home.', 'मेट्रोबाट आफ्नो घरसम्म जाने बाटो ४ वाक्यमा बताउनुहोस्।'), `
Sortez du métro et tournez à gauche. | Leave the metro and turn left. | मेट्रोबाट निस्केर बायाँ मोडिनुहोस्।
Allez tout droit. | Go straight ahead. | सिधै जानुहोस्।
Traversez la rue après la banque. | Cross the street after the bank. | बैंकपछि सडक पार गर्नुहोस्।
Ma maison est à côté du parc. | My house is next to the park. | मेरो घर पार्कको छेउमा छ।`),
  read('a1', 'chez-le-medecin', '🩺', 'talk', 'Chez le médecin | At the doctor | डाक्टरकहाँ', 'avoir-expressions vouloir-pouvoir-devoir imperatif', `
Bonjour. Qu'est-ce qui ne va pas ? | Hello. What is wrong? | नमस्ते। के भयो?
> J'ai mal à la gorge et j'ai de la fièvre. | I have a sore throat and a fever. | मलाई घाँटी दुखेको छ र ज्वरो आएको छ।
Depuis quand ? | Since when? | कहिलेदेखि?
> Depuis deux jours. | For two days. | दुई दिनदेखि।
Vous avez froid ? | Do you feel cold? | जाडो लाग्छ?
> Oui, et je suis très fatigué. | Yes, and I am very tired. | हजुर, र धेरै थाकेको छु।
Ce n'est pas grave. Vous devez rester à la maison trois jours. | It is not serious. You must stay home for three days. | गम्भीर होइन। तीन दिन घरमै बस्नुपर्छ।
Prenez ce médicament le matin et le soir. | Take this medicine morning and evening. | यो औषधि बिहान र साँझ खानुहोस्।
> Merci, docteur. | Thank you, doctor. | धन्यवाद, डाक्टर।`, `
Where does it hurt? | कहाँ दुखेको छ? | The throat | The head | The stomach | la gorge = throat. | la gorge = घाँटी।
For how long? | कति दिनदेखि? | Two days | Three days | Two weeks | depuis deux jours. | depuis deux jours।
What must the patient do? | बिरामीले के गर्नुपर्छ? | Stay home | Go to the hospital | Go to work | "Vous devez rester à la maison." | "Vous devez rester à la maison."
How often is the medicine? | औषधि कति पटक? | Twice a day | Once a day | Three times a day | le matin et le soir. | le matin et le soir।`,
    t('Write a short message to your boss: you are ill and cannot come today.', 'हाकिमलाई छोटो सन्देश लेख्नुहोस्: बिरामी छु, आज आउन सक्दिनँ।'), `
Bonjour madame, | Hello madam, | नमस्ते म्याडम,
Je suis malade et j'ai de la fièvre. | I am ill and I have a fever. | म बिरामी छु र ज्वरो आएको छ।
Je ne peux pas venir aujourd'hui. | I cannot come today. | म आज आउन सक्दिनँ।
Merci et bonne journée. | Thank you and have a good day. | धन्यवाद, दिन शुभ रहोस्।`),
  read('a1', 'premier-jour', '🛬', 'story', 'Mon premier jour au Canada | My first day in Canada | क्यानडामा मेरो पहिलो दिन', 'passe-compose connecteurs pays', `
Je suis arrivé à Montréal en janvier. | I arrived in Montreal in January. | म जनवरीमा मोन्ट्रियल आइपुगेँ।
D'abord, j'ai cherché ma valise. | First, I looked for my suitcase. | पहिले मैले सुटकेस खोजेँ।
Ensuite, mon ami Kiran a téléphoné. | Then my friend Kiran called. | अनि साथी किरणले फोन गर्‍यो।
Nous avons pris un taxi. | We took a taxi. | हामीले ट्याक्सी लियौँ।
J'ai regardé la neige pour la première fois. | I looked at snow for the first time. | मैले पहिलो पटक हिउँ हेरेँ।
Le soir, nous avons mangé une soupe chaude. | In the evening, we ate a hot soup. | साँझ हामीले तातो सुप खायौँ।
J'ai téléphoné à ma mère. | I called my mother. | मैले आमालाई फोन गरेँ।
Je suis fatigué, mais je suis content ! | I am tired, but I am happy! | म थाकेको छु, तर खुसी छु!`, `
In which month did he arrive? | ऊ कुन महिनामा आइपुग्यो? | January | June | December | en janvier. | en janvier।
How did they leave the airport? | विमानस्थलबाट केमा गए? | By taxi | By bus | By metro | "Nous avons pris un taxi." | "Nous avons pris un taxi."
What did he see for the first time? | पहिलो पटक के देख्यो? | Snow | A metro | Soup | la neige = snow. | la neige = हिउँ।
How does he feel now? | अहिले उसलाई कस्तो छ? | Tired but happy | Sad and cold | Hungry | "fatigué, mais … content" | "fatigué, mais … content"`,
    t('Tell your own first day in 4 sentences: d’abord, ensuite, le soir …', 'आफ्नो पहिलो दिन ४ वाक्यमा भन्नुहोस्: d’abord, ensuite, le soir …'), `
D'abord, j'ai pris le métro. | First, I took the metro. | पहिले मैले मेट्रो लिएँ।
Ensuite, j'ai visité la ville. | Then I visited the city. | अनि मैले सहर घुमेँ।
J'ai acheté un manteau. | I bought a coat. | मैले कोट किनेँ।
Le soir, j'ai mangé avec mes amis. | In the evening, I ate with my friends. | साँझ मैले साथीहरूसँग खाएँ।`),

  /* ---------- A2 ---------- */
  read('a2', 'demenagement', '📦', 'story', 'Mon déménagement | My move | मेरो घरसराइ', 'pc-avoir pc-etre', `
Samedi dernier, nous avons déménagé. | Last Saturday, we moved house. | गएको शनिबार हामी घर सर्‍यौँ।
Mes amis sont arrivés à huit heures. | My friends arrived at eight. | मेरा साथीहरू आठ बजे आइपुगे।
Nous avons mis les boîtes dans le camion. | We put the boxes in the truck. | हामीले बाकसहरू ट्रकमा राख्यौँ।
Ma femme est restée avec les enfants. | My wife stayed with the children. | मेरी श्रीमती बच्चाहरूसँग बसिन्।
Une lampe est tombée dans l'escalier. | A lamp fell on the stairs. | एउटा बत्ती भर्‍याङमा खस्यो।
À midi, nous avons commandé une pizza. | At noon, we ordered a pizza. | दिउँसो हामीले पिज्जा मगायौँ।
Nous avons fini à dix-neuf heures. | We finished at 7 p.m. | हामीले साँझ ७ बजे सक्यौँ।
Le soir, tout le monde est parti et j'ai dormi sur le tapis ! | In the evening, everybody left and I slept on the carpet! | साँझ सबै गए र म गलैँचामै सुतेँ!`, `
Qui est resté avec les enfants ? | बच्चाहरूसँग को बस्यो? | La femme | Un ami | La mère | "Ma femme est restée…" | "Ma femme est restée…"
Qu'est-ce qui est tombé ? | के खस्यो? | Une lampe | Une boîte | Une pizza | "Une lampe est tombée." | "Une lampe est tombée।"
À quelle heure ont-ils fini ? | कति बजे सके? | À 19 h | À 9 h | À 17 h | dix-neuf heures = 7 p.m. | dix-neuf heures = साँझ ७।
Pourquoi « restée » avec -e ? | "restée" मा -e किन? | être + une femme | C'est le futur | Il y a deux personnes | With être, the past form agrees. | être सँग क्रिया कर्तासँग मिल्छ।`,
    t('Write 5 sentences about last weekend. Use avoir and être.', 'गएको सप्ताहन्तबारे ५ वाक्य लेख्नुहोस्। avoir र être दुवै चलाउनुहोस्।'), `
Samedi, je suis allé au marché. | On Saturday, I went to the market. | शनिबार म बजार गएँ।
J'ai acheté des légumes. | I bought some vegetables. | मैले तरकारी किनेँ।
Mes amis sont venus chez moi. | My friends came to my place. | मेरा साथीहरू मेरोमा आए।
Nous avons regardé un film. | We watched a movie. | हामीले सिनेमा हेर्‍यौँ।
Dimanche, je suis resté à la maison. | On Sunday, I stayed home. | आइतबार म घरमै बसेँ।`),
  read('a2', 'quand-jetais-petit', '🏔️', 'story', "Quand j'étais petit | When I was little | म सानो छँदा", 'imparfait y-en', `
Quand j'étais petit, j'habitais dans un village au Népal. | When I was little, I lived in a village in Nepal. | म सानो छँदा नेपालको एउटा गाउँमा बस्थेँ।
Notre maison était petite, mais il y avait un grand jardin. | Our house was small, but there was a big garden. | हाम्रो घर सानो थियो, तर ठूलो बगैँचा थियो।
Chaque matin, je marchais une heure pour aller à l'école. | Every morning, I walked an hour to go to school. | हरेक बिहान म स्कुल जान एक घण्टा हिँड्थेँ।
Ma grand-mère racontait des histoires le soir. | My grandmother told stories in the evening. | हजुरआमा साँझ कथा सुनाउनुहुन्थ्यो।
Nous n'avions pas de télévision. | We did not have a television. | हामीसँग टेलिभिजन थिएन।
Je jouais au football avec mes cousins. | I played soccer with my cousins. | म दाजुभाइसँग फुटबल खेल्थेँ।
La vie était simple, et j'y pense souvent. | Life was simple, and I often think about it. | जीवन सरल थियो, र म त्यसबारे प्रायः सोच्छु।`, `
Comment allait-il à l'école ? | ऊ स्कुल कसरी जान्थ्यो? | À pied | En bus | À vélo | "je marchais" = on foot. | "je marchais" = हिँडेर।
Qui racontait des histoires ? | कथा कसले सुनाउँथ्यो? | La grand-mère | Le père | Un cousin | "Ma grand-mère racontait…" | "Ma grand-mère racontait…"
Qu'est-ce qu'ils n'avaient pas ? | उनीहरूसँग के थिएन? | La télévision | Un jardin | Une école | "Nous n'avions pas de télévision." | "Nous n'avions pas de télévision।"
Pourquoi l'imparfait ici ? | यहाँ imparfait किन? | Des habitudes du passé | Une action finie une fois | Le futur | Habits and descriptions: imparfait. | बानी र वर्णन: imparfait।`,
    t('Describe your childhood in 5 sentences: j’habitais, il y avait, je jouais …', 'बाल्यकाल ५ वाक्यमा वर्णन गर्नुहोस्: j’habitais, il y avait, je jouais …'), `
Quand j'étais petite, j'habitais à Katmandou. | When I was little, I lived in Kathmandu. | म सानी छँदा काठमाडौँमा बस्थेँ।
Il y avait un parc près de chez nous. | There was a park near our place. | हाम्रो घर नजिक पार्क थियो।
Je jouais avec ma sœur. | I played with my sister. | म बहिनीसँग खेल्थेँ।
Mon père travaillait beaucoup. | My father worked a lot. | बुबा धेरै काम गर्नुहुन्थ्यो।
Nous étions heureux. | We were happy. | हामी खुसी थियौँ।`),
  read('a2', 'panne-metro', '🚇', 'news', 'Une panne dans le métro | A metro breakdown | मेट्रोमा गडबडी', 'pc-ou-imparfait durees', `
Hier matin, il pleuvait et le métro était plein. | Yesterday morning, it was raining and the metro was full. | हिजो बिहान पानी परिरहेको थियो र मेट्रो भरिएको थियो।
Je lisais un livre quand le train s'est arrêté. | I was reading a book when the train stopped. | म किताब पढ्दै थिएँ, त्यत्तिकैमा रेल रोकियो।
Il faisait noir et personne ne parlait. | It was dark and nobody was speaking. | अँध्यारो थियो र कोही बोलेको थिएन।
Après dix minutes, une employée a expliqué le problème. | After ten minutes, an employee explained the problem. | दस मिनेटपछि एक कर्मचारीले समस्या बताइन्।
Nous avons attendu pendant une demi-heure. | We waited for half an hour. | हामीले आधा घण्टा कुर्‍यौँ।
Une dame a partagé ses biscuits avec nous. | A lady shared her cookies with us. | एक महिलाले हामीलाई बिस्कुट बाँडिन्।
Finalement, le train est reparti. | Finally, the train left again. | अन्त्यमा रेल फेरि चल्यो।
Je suis arrivé en retard, mais mon patron était gentil. | I arrived late, but my boss was kind. | म ढिलो पुगेँ, तर हाकिम दयालु थिए।`, `
Que faisait-il quand le train s'est arrêté ? | रेल रोकिँदा ऊ के गर्दै थियो? | Il lisait | Il dormait | Il mangeait | "Je lisais un livre quand…" | "Je lisais un livre quand…"
Combien de temps ont-ils attendu ? | कति बेर कुरे? | 30 minutes | 10 minutes | 2 heures | une demi-heure = 30 min. | une demi-heure = ३० मिनेट।
Qu'est-ce que la dame a partagé ? | महिलाले के बाँडिन्? | Des biscuits | Un livre | Un parapluie | "ses biscuits" | "ses biscuits"
« Je lisais » / « s'est arrêté » : pourquoi deux temps ? | दुई फरक काल किन? | Une scène + un événement | Deux habitudes | Deux projets | Background = imparfait, event = passé composé. | पृष्ठभूमि = imparfait, घटना = passé composé।`,
    t('Tell a small problem you had on the way to work. Say what was happening, then what happened.', 'काममा जाँदा आएको सानो समस्या भन्नुहोस्। के हुँदै थियो, अनि के भयो।'), `
Hier, il neigeait et j'attendais le bus. | Yesterday it was snowing and I was waiting for the bus. | हिजो हिउँ परिरहेको थियो र म बस कुर्दै थिएँ।
Le bus n'est pas venu. | The bus did not come. | बस आएन।
J'ai téléphoné à mon collègue. | I called my coworker. | मैले सहकर्मीलाई फोन गरेँ।
Il est venu en voiture. | He came by car. | ऊ गाडीमा आयो।
Je suis arrivé à neuf heures. | I arrived at nine. | म नौ बजे पुगेँ।`),
  read('a2', 'courriel-proprietaire', '🔧', 'mail', 'Courriel au propriétaire | Email to the landlord | घरधनीलाई इमेल', 'conditionnel durees cod', `
Objet : problème de chauffage | Subject: heating problem | विषय: हिटरको समस्या
Bonjour monsieur Gagnon, | Hello Mr. Gagnon, | नमस्ते गान्यों सर,
Je suis votre locataire au 12, rue des Pins. | I am your tenant at 12 des Pins Street. | म १२, des Pins सडकको तपाईंको भाडावाल हुँ।
Le chauffage ne marche plus depuis lundi. | The heating has not worked since Monday. | सोमबारदेखि हिटर चल्दैन।
Il fait seulement quatorze degrés dans la chambre de mon bébé. | It is only fourteen degrees in my baby's room. | मेरो बच्चाको कोठामा चौध डिग्री मात्र छ।
Pourriez-vous envoyer quelqu'un aujourd'hui ou demain ? | Could you send someone today or tomorrow? | आज वा भोलि कसैलाई पठाइदिन सक्नुहुन्छ?
Je suis à la maison après seize heures. | I am home after 4 p.m. | म ४ बजेपछि घरमा हुन्छु।
Vous pouvez m'appeler au même numéro. | You can call me at the same number. | उही नम्बरमा फोन गर्न सक्नुहुन्छ।
Merci d'avance, | Thank you in advance, | अग्रिम धन्यवाद,
Maya Rai | Maya Rai | माया राई`, `
Quel est le problème ? | समस्या के हो? | Le chauffage | Le loyer | Le bruit | "Le chauffage ne marche plus." | "Le chauffage ne marche plus।"
Depuis quand ? | कहिलेदेखि? | Depuis lundi | Depuis hier | Depuis un mois | depuis lundi. | depuis lundi।
Quand est-elle à la maison ? | उनी घरमा कहिले हुन्छिन्? | Après 16 h | Le matin | À midi | après seize heures. | après seize heures।
Quelle phrase est la plus polie ? | सबैभन्दा नम्र वाक्य कुन? | Pourriez-vous envoyer quelqu'un ? | Envoyez quelqu'un ! | Vous envoyez quelqu'un. | The conditional is polite. | conditionnel नम्र हुन्छ।`,
    t('Write to your landlord: the sink leaks since yesterday. Ask politely for help. 40 to 60 words.', 'घरधनीलाई लेख्नुहोस्: हिजोदेखि भान्छाको धारा चुहिन्छ। नम्र भएर सहयोग माग्नुहोस्। ४०–६० शब्द।'), `
Bonjour madame, | Hello madam, | नमस्ते म्याडम,
Il y a un problème dans ma cuisine depuis hier. | There has been a problem in my kitchen since yesterday. | हिजोदेखि मेरो भान्छामा समस्या छ।
Il y a de l'eau sous l'évier. | There is water under the sink. | सिंकमुनि पानी छ।
Pourriez-vous envoyer un plombier cette semaine ? | Could you send a plumber this week? | यो हप्ता प्लम्बर पठाइदिन सक्नुहुन्छ?
Je suis libre le matin. | I am free in the morning. | म बिहान खाली हुन्छु।
Merci beaucoup. | Thank you very much. | धेरै धन्यवाद।`),
  read('a2', 'offre-emploi', '💼', 'ad', "Offre d'emploi | Job ad | जागिरको विज्ञापन", 'relatifs superlatif', `
Nous cherchons une personne qui aime travailler en équipe. | We are looking for a person who likes working in a team. | हामी समूहमा काम गर्न रुचाउने व्यक्ति खोज्दै छौँ।
Poste : préposé à l'entrepôt, à temps plein. | Position: warehouse worker, full time. | पद: गोदाम कर्मचारी, पूर्णकालीन।
Horaire : du lundi au vendredi, de 7 h à 15 h. | Hours: Monday to Friday, 7 a.m. to 3 p.m. | समय: सोमबारदेखि शुक्रबार, ७ देखि ३ बजे।
Salaire : 21 dollars de l'heure. | Pay: 21 dollars an hour. | तलब: घण्टाको २१ डलर।
Vous devez parler français ou anglais. | You must speak French or English. | फ्रेन्च वा अंग्रेजी बोल्नुपर्छ।
L'expérience est utile, mais elle n'est pas obligatoire. | Experience is useful, but it is not required. | अनुभव भए राम्रो, तर अनिवार्य छैन।
Nous offrons une formation qui dure deux semaines. | We offer a training that lasts two weeks. | हामी दुई हप्ताको तालिम दिन्छौँ।
Envoyez votre CV avant le 15 mars. | Send your résumé before March 15. | मार्च १५ अघि CV पठाउनुहोस्।`, `
Quel jour ne travaille-t-on pas ? | कुन दिन काम हुँदैन? | Le samedi | Le lundi | Le vendredi | du lundi au vendredi. | du lundi au vendredi।
L'expérience est… | अनुभव… | utile, mais pas nécessaire | obligatoire | inutile | "pas obligatoire" = not required. | "pas obligatoire" = अनिवार्य छैन।
Combien de temps dure la formation ? | तालिम कति लामो? | Deux semaines | Deux jours | Un mois | "qui dure deux semaines" | "qui dure deux semaines"
Que faut-il envoyer ? | के पठाउनुपर्छ? | Un CV | Une photo | De l'argent | "Envoyez votre CV." | "Envoyez votre CV।"`,
    t('Write a short email to apply: who you are, why you like this job, when you can start.', 'आवेदनको छोटो इमेल लेख्नुहोस्: को हुनुहुन्छ, काम किन मन पर्‍यो, कहिले सुरु गर्न सक्नुहुन्छ।'), `
Bonjour, je m'appelle Kiran Thapa. | Hello, my name is Kiran Gurung. | नमस्ते, मेरो नाम किरण थापा हो।
Votre offre m'intéresse beaucoup. | Your ad interests me a lot. | तपाईंको विज्ञापन मलाई धेरै मन पर्‍यो।
J'aime travailler en équipe. | I like working in a team. | मलाई समूहमा काम गर्न मन पर्छ।
Je peux commencer la semaine prochaine. | I can start next week. | म अर्को हप्ता सुरु गर्न सक्छु।
Merci de votre réponse. | Thank you for your answer. | जवाफको लागि धन्यवाद।`),
  read('a2', 'mes-projets', '🎯', 'about', "Mes projets pour l'année prochaine | My plans for next year | अर्को वर्षका योजना", 'futur-simple', `
L'année prochaine, je passerai le TEF Canada. | Next year, I will take the TEF Canada. | अर्को वर्ष म TEF Canada दिनेछु।
J'étudierai le français une heure par jour. | I will study French one hour a day. | म दिनको एक घण्टा फ्रेन्च पढ्नेछु।
En été, mes parents viendront au Canada. | In summer, my parents will come to Canada. | गर्मीमा मेरा बुबाआमा क्यानडा आउनुहुनेछ।
Nous visiterons Québec ensemble. | We will visit Quebec City together. | हामी सँगै क्युबेक घुम्नेछौँ।
Ma sœur commencera l'université en septembre. | My sister will start university in September. | मेरी बहिनी सेप्टेम्बरमा विश्वविद्यालय सुरु गर्नेछिन्।
Si j'ai assez d'argent, j'achèterai une petite voiture. | If I have enough money, I will buy a small car. | पैसा पुग्यो भने म सानो गाडी किन्नेछु।
Ce sera une belle année ! | It will be a good year! | राम्रो वर्ष हुनेछ!`, `
Que fera-t-il tous les jours ? | ऊ हरेक दिन के गर्नेछ? | Étudier le français | Visiter Québec | Passer le TEF | "une heure par jour" | "une heure par jour"
Quand les parents viendront-ils ? | बुबाआमा कहिले आउनुहुनेछ? | En été | En septembre | En hiver | "En été, mes parents viendront." | "En été, mes parents viendront।"
Il achètera une voiture… | ऊ गाडी किन्नेछ… | s'il a assez d'argent | en septembre | avec ses parents | Si + présent, futur. | Si + वर्तमान, भविष्य।
« viendront » vient du verbe… | "viendront" कुन क्रियाबाट? | venir | voir | vivre | venir → ils viendront. | venir → ils viendront।`,
    t('Write 5 plans for next year in the future tense.', 'अर्को वर्षका ५ योजना भविष्यकालमा लेख्नुहोस्।'), `
L'année prochaine, je changerai de travail. | Next year, I will change jobs. | अर्को वर्ष म काम फेर्नेछु।
Je parlerai français avec mes collègues. | I will speak French with my coworkers. | म सहकर्मीसँग फ्रेन्च बोल्नेछु।
Nous habiterons à Ottawa. | We will live in Ottawa. | हामी ओटावामा बस्नेछौँ।
Mon fils ira à l'école. | My son will go to school. | मेरो छोरा स्कुल जानेछ।
Je serai très occupé ! | I will be very busy! | म धेरै व्यस्त हुनेछु!`),
  read('a2', 'message-ecole', '🏫', 'note', "Un message de l'école | A message from the school | विद्यालयको सन्देश", 'coi cod conditionnel', `
Chers parents, | Dear parents, | प्रिय अभिभावक,
Vendredi, les élèves visiteront le musée des sciences. | On Friday, the students will visit the science museum. | शुक्रबार विद्यार्थीहरू विज्ञान संग्रहालय जानेछन्।
L'autobus partira à 8 h 30. Ne l'oubliez pas ! | The bus will leave at 8:30. Don't forget it! | बस ८:३० मा छुट्छ। नबिर्सनुहोस्!
Donnez un repas froid et de l'eau à votre enfant. | Give your child a cold meal and water. | बच्चालाई चिसो खाना र पानी दिनुहोस्।
Il y a un formulaire dans son sac. | There is a form in your child's bag. | बच्चाको झोलामा फारम छ।
Vous devez le signer avant jeudi. | You must sign it before Thursday. | बिहीबार अघि सही गर्नुपर्छ।
Nous cherchons aussi deux parents pour nous accompagner. | We are also looking for two parents to come with us. | हामीसँग जाने दुई अभिभावक पनि खोज्दै छौँ।
Si vous êtes libre, écrivez-moi. | If you are free, write to me. | फुर्सद भए मलाई लेख्नुहोस्।
Madame Tremblay | Ms. Tremblay | त्रम्ब्ले म्याडम`, `
Où vont les élèves ? | विद्यार्थी कहाँ जाँदै छन्? | Au musée | Au parc | À la piscine | "le musée des sciences" | "le musée des sciences"
Que doivent faire les parents avant jeudi ? | बिहीबार अघि अभिभावकले के गर्ने? | Signer le formulaire | Payer l'autobus | Acheter un sac | "Vous devez le signer." | "Vous devez le signer।"
« le » dans « le signer », c'est… | "le signer" को "le" भनेको… | le formulaire | l'enfant | l'autobus | le replaces un formulaire. | le ले formulaire लाई जनाउँछ।
Que cherche l'école ? | विद्यालय के खोज्दै छ? | Deux parents | Un autobus | Deux élèves | "deux parents pour nous accompagner" | "deux parents pour nous accompagner"`,
    t('Answer Ms. Tremblay: you signed the form and you can come on Friday.', 'त्रम्ब्ले म्याडमलाई जवाफ: फारममा सही गरेँ र शुक्रबार आउन सक्छु।'), `
Bonjour madame Tremblay, | Hello Ms. Tremblay, | नमस्ते त्रम्ब्ले म्याडम,
J'ai signé le formulaire hier soir. | I signed the form last night. | मैले हिजो साँझ फारममा सही गरेँ।
Il est dans le sac de ma fille. | It is in my daughter's bag. | त्यो मेरी छोरीको झोलामा छ।
Je suis libre vendredi et je peux venir avec vous. | I am free on Friday and I can come with you. | शुक्रबार म खाली छु र सँगै आउन सक्छु।
Bonne journée ! | Have a good day! | दिन शुभ रहोस्!`),
  read('a2', 'restaurant', '⭐', 'review', 'Un restaurant à découvrir | A restaurant to discover | चाख्नैपर्ने रेस्टुरेन्ट', 'superlatif adverbes comparer', `
Nous sommes allés au restaurant Himalaya samedi soir. | We went to the Himalaya restaurant on Saturday evening. | हामी शनिबार साँझ Himalaya रेस्टुरेन्ट गयौँ।
C'est le meilleur restaurant népalais du quartier ! | It is the best Nepali restaurant in the area! | यो टोलको सबैभन्दा राम्रो नेपाली रेस्टुरेन्ट हो!
Les momos étaient vraiment délicieux. | The momos were really delicious. | मम साँच्चै मीठा थिए।
Le service était un peu lent, mais très gentil. | The service was a bit slow, but very kind. | सेवा अलि ढिलो थियो, तर धेरै मिलनसार।
Les prix sont plus bas que dans les autres restaurants. | The prices are lower than in the other restaurants. | अरू रेस्टुरेन्टभन्दा मूल्य कम छ।
Attention : il y a seulement dix tables. | Careful: there are only ten tables. | ध्यान दिनुहोस्: दस वटा टेबल मात्र छन्।
Je vous conseille de réserver. | I advise you to book. | पहिल्यै बुक गर्न सल्लाह दिन्छु।
Nous y retournerons bientôt ! | We will go back there soon! | हामी चाँडै फेरि जानेछौँ!`, `
Quel est le petit problème ? | सानो समस्या के थियो? | Le service lent | Les prix | Les momos | "un peu lent" | "un peu lent"
Pourquoi faut-il réserver ? | किन बुक गर्नुपर्छ? | Il y a peu de tables | C'est cher | C'est loin | "seulement dix tables" | "seulement dix tables"
Les prix sont… | मूल्य… | plus bas qu'ailleurs | plus hauts qu'ailleurs | les mêmes qu'ailleurs | plus bas que = lower than. | plus bas que = भन्दा कम।
« y » dans « nous y retournerons », c'est… | "y" ले के जनाउँछ? | au restaurant | samedi | les momos | y replaces a place. | y ले ठाउँ जनाउँछ।`,
    t('Write a review of a place you like: what is the best thing, what is the small problem, your advice.', 'मन परेको ठाउँको समीक्षा लेख्नुहोस्: सबैभन्दा राम्रो कुरा, सानो समस्या, सल्लाह।'), `
Je suis allée au café du parc dimanche. | I went to the park café on Sunday. | म आइतबार पार्कको क्याफे गएँ।
Le café était excellent. | The coffee was excellent. | कफी उत्कृष्ट थियो।
C'est le café le plus calme de la ville. | It is the quietest café in the city. | यो सहरको सबैभन्दा शान्त क्याफे हो।
Mais il est fermé le soir. | But it is closed in the evening. | तर साँझ बन्द हुन्छ।
Je vous conseille le gâteau au chocolat. | I recommend the chocolate cake. | चकलेट केक चाख्नुहोस्।`),

  /* ---------- B1 ---------- */
  read('b1', 'travailler-maison', '🏠', 'opinion', 'Travailler à la maison : pour ou contre ? | Working from home: for or against? | घरबाट काम: पक्ष कि विपक्ष?', 'connecteurs comparer', `
Depuis quelques années, beaucoup d'employés travaillent à la maison. | For a few years, many employees have worked from home. | केही वर्षदेखि धेरै कर्मचारी घरबाट काम गर्छन्।
D'un côté, ils gagnent du temps, parce qu'ils ne prennent plus les transports. | On the one hand, they save time because they no longer commute. | एकातिर, यातायात नलिनुपर्ने हुँदा समय बच्छ।
Ils peuvent aussi mieux organiser leur journée. | They can also organize their day better. | दिन पनि राम्ररी मिलाउन सक्छन्।
D'un autre côté, certains se sentent seuls. | On the other hand, some feel lonely. | अर्कोतिर, कसैलाई एक्लो लाग्छ।
De plus, il est parfois difficile de séparer le travail et la famille. | Moreover, it is sometimes difficult to separate work and family. | साथै, काम र परिवार छुट्याउन कहिलेकाहीँ गाह्रो हुन्छ।
À mon avis, la meilleure solution est de travailler deux ou trois jours à la maison. | In my opinion, the best solution is to work from home two or three days. | मेरो विचारमा, दुई–तीन दिन घरबाट काम गर्नु सबैभन्दा राम्रो हो।
Ainsi, on garde le contact avec les collègues. | This way, people keep in touch with coworkers. | यसरी सहकर्मीसँग सम्पर्क रहिरहन्छ।`, `
Quel est un avantage, selon le texte ? | पाठअनुसार एउटा फाइदा? | On gagne du temps | On gagne plus d'argent | On voit plus de collègues | "ils gagnent du temps" | "ils gagnent du temps"
Quel est un inconvénient ? | एउटा बेफाइदा? | On peut se sentir seul | Les transports sont chers | Les journées sont courtes | "certains se sentent seuls" | "certains se sentent seuls"
Quelle est l'opinion de l'auteur ? | लेखकको राय के हो? | Deux ou trois jours à la maison | Toujours à la maison | Jamais à la maison | "À mon avis…" introduces the opinion. | "À mon avis…" ले राय जनाउँछ।
« D'un autre côté » sert à… | "D'un autre côté" केका लागि? | donner l'idée contraire | conclure | donner un exemple | It brings the opposite idea. | उल्टो विचार ल्याउँछ।`,
    t('Write 80 to 120 words: is it better to live in a big city or a small town? Two reasons, one "but", your opinion.', '८०–१२० शब्द: ठूलो सहर कि सानो सहर राम्रो? दुई कारण, एउटा "तर", आफ्नो राय।'), `
Beaucoup de nouveaux arrivants choisissent une grande ville. | Many newcomers choose a big city. | धेरै नयाँ आप्रवासी ठूलो सहर रोज्छन्।
D'un côté, il y a plus d'emplois et plus de transports. | On the one hand, there are more jobs and more transport. | एकातिर, काम र यातायात बढी हुन्छ।
D'un autre côté, les loyers sont très élevés. | On the other hand, rents are very high. | अर्कोतिर, भाडा धेरै महँगो छ।
À mon avis, une petite ville est plus agréable pour une famille. | In my opinion, a small town is nicer for a family. | मेरो विचारमा, परिवारका लागि सानो सहर राम्रो।
C'est pourquoi je voudrais déménager bientôt. | That is why I would like to move soon. | त्यसैले म चाँडै सर्न चाहन्छु।`),
  read('b1', 'plainte', '📮', 'mail', 'Une lettre de plainte | A letter of complaint | उजुरीको पत्र', 'pc-avoir conditionnel', `
Madame, Monsieur, | Dear Sir or Madam, | महोदय/महोदया,
Le 3 mai, j'ai commandé une cafetière sur votre site. | On May 3, I ordered a coffee maker on your website. | मे ३ मा मैले तपाईंको साइटबाट कफी मेसिन मगाएँ।
Vous aviez promis une livraison en cinq jours. | You had promised delivery within five days. | तपाईंले पाँच दिनमा पुर्‍याउने वाचा गर्नुभएको थियो।
Or, je l'ai reçue trois semaines plus tard, et elle était cassée. | However, I received it three weeks later, and it was broken. | तर तीन हप्तापछि मात्र पाएँ, र त्यो बिग्रिएको थियो।
J'ai téléphoné deux fois, mais personne ne m'a rappelé. | I called twice, but nobody called me back. | मैले दुई पटक फोन गरेँ, तर कसैले फर्काएर फोन गरेन।
Je suis donc très déçu de votre service. | I am therefore very disappointed with your service. | त्यसैले तपाईंको सेवाबाट म धेरै निराश छु।
Je vous demande de me rembourser la somme de 89 dollars. | I ask you to refund me the sum of 89 dollars. | म ८९ डलर फिर्ता माग्छु।
Je joins une photo et la facture. | I attach a photo and the invoice. | फोटो र बिल संलग्न गरेको छु।
Dans l'attente de votre réponse, je vous prie d'agréer mes salutations distinguées. | Awaiting your reply, yours faithfully. | जवाफको प्रतीक्षामा, सादर।`, `
Pourquoi écrit-il ? | ऊ किन लेख्दै छ? | Le produit est arrivé en retard et cassé | Il veut acheter une cafetière | Il a perdu la facture | Late and broken. | ढिलो र बिग्रिएको।
Que demande-t-il ? | ऊ के माग्छ? | Un remboursement | Une nouvelle cafetière | Des excuses | "me rembourser" = to refund me. | "me rembourser" = पैसा फिर्ता।
Qu'a fait l'entreprise après ses appels ? | फोनपछि कम्पनीले के गर्‍यो? | Rien | Elle a rappelé | Elle a envoyé une photo | "personne ne m'a rappelé" | "personne ne m'a rappelé"
« Or » ici veut dire… | यहाँ "Or" को अर्थ… | mais | de l'or | ou | or = but, however. | or = तर।`,
    t('Write a complaint of 80 to 120 words: your internet has not worked for a week. Say what happened, what you did, what you want.', '८०–१२० शब्दको उजुरी: एक हप्तादेखि इन्टरनेट चल्दैन। के भयो, के गर्नुभयो, के चाहनुहुन्छ।'), `
Madame, Monsieur, | Dear Sir or Madam, | महोदय/महोदया,
Mon Internet ne marche plus depuis une semaine. | My internet has not worked for a week. | एक हप्तादेखि मेरो इन्टरनेट चल्दैन।
J'ai appelé trois fois, mais le problème continue. | I have called three times, but the problem continues. | तीन पटक फोन गरेँ, तर समस्या उस्तै छ।
Je travaille à la maison, donc c'est très difficile. | I work from home, so it is very difficult. | म घरबाट काम गर्छु, त्यसैले धेरै गाह्रो भएको छ।
Je voudrais un technicien cette semaine et une réduction sur ma facture. | I would like a technician this week and a discount on my bill. | यो हप्ता प्राविधिक र बिलमा छुट चाहन्छु।
Merci de votre réponse rapide. | Thank you for your quick reply. | छिटो जवाफको लागि धन्यवाद।`),
  read('b1', 'sauvetage', '🐕', 'news', 'Sauvé par son chien | Saved by his dog | कुकुरले बचायो', 'pc-ou-imparfait relatifs', `
Un homme de 72 ans a été sauvé par son chien dimanche, près de Gatineau. | A 72-year-old man was saved by his dog on Sunday, near Gatineau. | गातिनो नजिक आइतबार ७२ वर्षका एक व्यक्तिलाई उनको कुकुरले बचायो।
Il se promenait dans la forêt quand il est tombé. | He was walking in the forest when he fell. | उनी जङ्गलमा घुम्दै थिए, त्यत्तिकैमा लडे।
Il ne pouvait plus marcher, et son téléphone ne fonctionnait pas. | He could no longer walk, and his phone was not working. | उनी हिँड्न सकेनन्, र फोन चलेन।
Son chien Filou est parti seul vers la route. | His dog Filou went off alone towards the road. | उनको कुकुर फिलु एक्लै सडकतिर गयो।
Il a aboyé devant la voiture d'une jeune femme qui passait. | It barked in front of the car of a young woman who was passing. | त्यो बाटो जाँदै गरेकी एक युवतीको गाडीअगाडि भुक्यो।
Elle l'a suivi et a trouvé le blessé. | She followed it and found the injured man. | उनी त्यसको पछि लागिन् र घाइतेलाई भेटिन्।
Les secours sont arrivés vingt minutes plus tard. | The rescuers arrived twenty minutes later. | बीस मिनेटपछि उद्धारकर्मी आइपुगे।
L'homme va bien, et Filou a reçu un gros os ! | The man is fine, and Filou got a big bone! | ती व्यक्ति ठिक छन्, र फिलुले ठूलो हड्डी पायो!`, `
Pourquoi l'homme n'a-t-il pas appelé ? | उनले किन फोन गरेनन्? | Son téléphone ne fonctionnait pas | Il dormait | Il n'avait pas de chien | "son téléphone ne fonctionnait pas" | "son téléphone ne fonctionnait pas"
Comment le chien a-t-il aidé ? | कुकुरले कसरी मद्दत गर्‍यो? | Il a trouvé quelqu'un sur la route | Il a porté l'homme | Il a appelé les secours | It barked at a passing car. | बाटोमा गाडी रोक्यो।
Qui a trouvé l'homme ? | उनलाई कसले भेट्यो? | Une jeune femme | La police | Un médecin | "Elle l'a suivi…" | "Elle l'a suivi…"
« a été sauvé par » est une phrase… | "a été sauvé par" कस्तो वाक्य हो? | passive | négative | au futur | être + past participle + par = passive. | être + past participle + par = कर्मवाच्य।`,
    t('Tell a true or invented news story in 80 to 120 words: who, where, when, what happened, how it ended.', '८०–१२० शब्दमा साँचो वा काल्पनिक समाचार: को, कहाँ, कहिले, के भयो, अन्त्य कस्तो।'), `
Samedi soir, une femme a trouvé un portefeuille dans le métro. | On Saturday evening, a woman found a wallet in the metro. | शनिबार साँझ एक महिलाले मेट्रोमा पर्स भेट्टाइन्।
Il y avait 800 dollars et une carte à l'intérieur. | There were 800 dollars and a card inside. | भित्र ८०० डलर र एउटा कार्ड थियो।
Elle a cherché le propriétaire sur Internet. | She looked for the owner online. | उनले इन्टरनेटमा धनी खोजिन्।
C'était un étudiant qui venait d'arriver au Canada. | It was a student who had just arrived in Canada. | भर्खर क्यानडा आएका एक विद्यार्थी रहेछन्।
Il l'a invitée au restaurant pour la remercier. | He invited her to a restaurant to thank her. | धन्यवाद दिन उनले महिलालाई रेस्टुरेन्टमा बोलाए।`),
  read('b1', 'apprendre-adulte', '🧠', 'opinion', "Apprendre une langue à l'âge adulte | Learning a language as an adult | वयस्क उमेरमा भाषा सिक्नु", 'connecteurs adverbes', `
On dit souvent que les enfants apprennent plus vite que les adultes. | People often say that children learn faster than adults. | बच्चाहरू वयस्कभन्दा छिटो सिक्छन् भनिन्छ।
Pourtant, les adultes ont des avantages. | However, adults have advantages. | तर वयस्कका पनि फाइदा छन्।
Ils savent pourquoi ils étudient et ils comprennent mieux les règles. | They know why they study, and they understand rules better. | किन पढ्ने थाहा हुन्छ, र नियम राम्ररी बुझ्छन्।
Le plus important, c'est d'étudier un peu chaque jour. | The most important thing is to study a little every day. | सबैभन्दा महत्त्वपूर्ण, हरेक दिन अलिअलि पढ्नु।
Il faut que vous parliez dès le début, même avec des fautes. | You need to speak from the start, even with mistakes. | गल्ती भए पनि सुरुदेखि बोल्नुपर्छ।
Il est aussi utile que vous écoutiez des choses faciles. | It is also useful that you listen to easy things. | सजिलो कुरा सुन्नु पनि उपयोगी हुन्छ।
Enfin, ne vous comparez pas aux autres : avancez à votre rythme. | Finally, don't compare yourself to others: move at your own pace. | अन्त्यमा, अरूसँग तुलना नगर्नुहोस्: आफ्नै गतिमा अघि बढ्नुहोस्।`, `
Quel avantage ont les adultes ? | वयस्कको फाइदा के हो? | Ils comprennent mieux les règles | Ils ont plus de temps | Ils parlent sans fautes | "ils comprennent mieux les règles" | "ils comprennent mieux les règles"
Quel est le conseil le plus important ? | सबैभन्दा महत्त्वपूर्ण सल्लाह? | Étudier un peu chaque jour | Attendre d'être parfait | Étudier seulement le dimanche | "un peu chaque jour" | "un peu chaque jour"
Quand faut-il commencer à parler ? | बोल्न कहिले सुरु गर्ने? | Dès le début | Après un an | Sans fautes seulement | dès le début = from the start. | dès le début = सुरुदेखि।
Après « il faut que », on écrit… | "il faut que" पछि… | vous parliez | vous parlez | vous parler | il faut que + subjonctif. | il faut que + subjonctif।`,
    t('Write advice to a friend who starts French: three tips, with one reason each. 80 to 120 words.', 'फ्रेन्च सुरु गर्ने साथीलाई तीन सल्लाह, एक-एक कारणसहित। ८०–१२० शब्द।'), `
Salut ! Voici mes trois conseils. | Hi! Here are my three tips. | हाइ! मेरा तीन सल्लाह यी हुन्।
D'abord, écoute du français chaque matin, parce que l'oreille apprend lentement. | First, listen to French every morning, because the ear learns slowly. | पहिले, हरेक बिहान फ्रेन्च सुन, किनकि कानले बिस्तारै सिक्छ।
Ensuite, parle avec des gens, même si tu fais des fautes. | Then speak with people, even if you make mistakes. | अनि गल्ती भए पनि मानिससँग बोल।
Enfin, écris trois phrases par jour. | Finally, write three sentences a day. | अन्त्यमा, दिनको तीन वाक्य लेख।
Bon courage ! | Good luck! | शुभकामना!`),

  /* ---------- B2 ---------- */
  read('b2', 'transports-gratuits', '🚌', 'opinion', 'Faut-il rendre les transports gratuits ? | Should public transport be free? | सार्वजनिक यातायात निःशुल्क हुनुपर्छ?', 'connecteurs', `
Plusieurs villes ont choisi de rendre leurs autobus gratuits. | Several cities have chosen to make their buses free. | धेरै सहरले बस निःशुल्क गर्ने रोजेका छन्।
Les partisans de cette mesure soutiennent qu'elle réduit la pollution et aide les plus pauvres. | Supporters of this measure argue that it reduces pollution and helps the poorest. | समर्थकहरू यसले प्रदूषण घटाउँछ र गरिबलाई मद्दत गर्छ भन्छन्।
Il est vrai que le prix des billets pèse lourd dans certains budgets. | It is true that the price of tickets weighs heavily on some budgets. | टिकटको मूल्य कतिपयको बजेटमा भारी पर्छ, यो साँचो हो।
Cependant, la gratuité a un coût : ce sont les contribuables qui paient. | However, free travel has a cost: it is the taxpayers who pay. | तर निःशुल्कको पनि मूल्य छ: करदाताले नै तिर्छन्।
Bien que l'idée soit séduisante, elle ne suffit pas à faire changer les habitudes. | Although the idea is attractive, it is not enough to change habits. | विचार आकर्षक भए पनि बानी फेर्न यति मात्र पुग्दैन।
Les automobilistes réclament surtout des autobus plus fréquents et plus fiables. | Drivers mainly want more frequent and more reliable buses. | गाडी चलाउनेहरू मुख्यतः बढी र भरपर्दो बस चाहन्छन्।
Il vaudrait donc mieux investir d'abord dans la qualité du service. | It would therefore be better to invest first in the quality of the service. | त्यसैले पहिले सेवाको गुणस्तरमा लगानी गर्नु राम्रो।`, `
Quelle est la position de l'auteur ? | लेखकको अडान के हो? | Améliorer d'abord le service | Rendre tout gratuit maintenant | Supprimer les autobus | The last sentence gives the position. | अन्तिम वाक्यले अडान दिन्छ।
Qui paie la gratuité ? | निःशुल्कको खर्च कसले तिर्छ? | Les contribuables | Les touristes | Personne | "ce sont les contribuables qui paient" | "ce sont les contribuables qui paient"
Que demandent les automobilistes ? | गाडी चलाउनेहरू के चाहन्छन्? | Des autobus plus fréquents | Des billets moins chers | Des routes plus larges | "plus fréquents et plus fiables" | "plus fréquents et plus fiables"
Après « bien que », le verbe est… | "bien que" पछि क्रिया… | au subjonctif | au futur | à l'infinitif | bien que l'idée soit… | bien que l'idée soit…`,
    t('Write 200 words or more: should cars be banned from city centres? Give two arguments, answer one objection, conclude.', '२००+ शब्द: सहरको केन्द्रमा गाडी रोक्नुपर्छ? दुई तर्क, एउटा आपत्तिको जवाफ, निष्कर्ष।'), `
À mon avis, il faudrait limiter les voitures au centre-ville. | In my opinion, cars should be limited downtown. | मेरो विचारमा, सहरको केन्द्रमा गाडी सीमित गर्नुपर्छ।
Tout d'abord, l'air serait plus propre. | First of all, the air would be cleaner. | सबैभन्दा पहिले, हावा सफा हुन्थ्यो।
De plus, les piétons seraient plus en sécurité. | Moreover, pedestrians would be safer. | साथै, पैदल यात्री बढी सुरक्षित हुन्थे।
Certains commerçants craignent de perdre des clients. | Some shopkeepers fear losing customers. | केही पसले ग्राहक गुम्ने डर मान्छन्।
Pourtant, les gens achètent davantage quand ils marchent. | Yet people buy more when they walk. | तर मानिस हिँड्दा बढी किन्छन्।
En conclusion, cette mesure profiterait à tout le monde. | In conclusion, this measure would benefit everyone. | निष्कर्षमा, यसले सबैलाई फाइदा गर्थ्यो।`),
  read('b2', 'penurie-logements', '🏗️', 'news', 'La pénurie de logements | The housing shortage | आवासको अभाव', 'connecteurs', `
Dans la plupart des grandes villes canadiennes, trouver un logement abordable est devenu un défi. | In most large Canadian cities, finding affordable housing has become a challenge. | क्यानडाका धेरैजसो ठूला सहरमा सस्तो घर पाउनु चुनौती भएको छ।
La population augmente plus vite que le nombre de logements. | The population is growing faster than the number of homes. | घरको सङ्ख्याभन्दा जनसङ्ख्या छिटो बढ्दै छ।
Par conséquent, les loyers grimpent et les familles s'éloignent du centre. | As a result, rents climb and families move away from the centre. | फलस्वरूप भाडा बढ्छ र परिवारहरू केन्द्रबाट टाढा सर्छन्।
Les nouveaux arrivants, qui n'ont pas encore d'historique de crédit, sont particulièrement touchés. | Newcomers, who do not yet have a credit history, are particularly affected. | क्रेडिट इतिहास नभएका नयाँ आप्रवासी विशेष प्रभावित छन्।
Certains experts proposent de construire des immeubles plus hauts près des stations de métro. | Some experts propose building taller buildings near metro stations. | केही विज्ञ मेट्रो स्टेसन नजिक अग्ला भवन बनाउन सुझाउँछन्।
D'autres estiment que le gouvernement devrait mieux protéger les locataires. | Others believe the government should protect tenants better. | अरूका विचारमा सरकारले भाडावाललाई बढी सुरक्षा दिनुपर्छ।
Quoi qu'il en soit, aucune solution ne donnera de résultats avant plusieurs années. | Whatever the case, no solution will give results for several years. | जे भए पनि, कुनै उपायले धेरै वर्षसम्म नतिजा दिँदैन।`, `
Quelle est la cause principale du problème ? | समस्याको मुख्य कारण? | Il y a plus d'habitants que de nouveaux logements | Les immeubles sont trop hauts | Les locataires partent | "plus vite que le nombre de logements" | "plus vite que le nombre de logements"
Pourquoi les nouveaux arrivants ont-ils plus de mal ? | नयाँ आप्रवासीलाई किन बढी गाह्रो? | Ils n'ont pas d'historique de crédit | Ils ne parlent pas français | Ils préfèrent le centre | "pas encore d'historique de crédit" | "pas encore d'historique de crédit"
Les experts sont-ils d'accord ? | विज्ञहरू सहमत छन्? | Non, ils proposent des solutions différentes | Oui, complètement | Le texte ne le dit pas | "Certains… D'autres…" | "Certains… D'autres…"
« Par conséquent » introduit… | "Par conséquent" ले के ल्याउँछ? | une conséquence | une cause | un exemple | It gives the result. | नतिजा दिन्छ।`,
    t('Explain in 200 words or more a problem in your city: cause, effect, two solutions, and the one you prefer.', '२००+ शब्द: आफ्नो सहरको एउटा समस्या, कारण, असर, दुई उपाय र रोजाइ।'), `
Dans ma ville, les embouteillages sont de plus en plus longs. | In my city, traffic jams are longer and longer. | मेरो सहरमा ट्राफिक जाम झन् लामो हुँदै छ।
Cette situation s'explique par le manque de transports en commun. | This is explained by the lack of public transport. | यसको कारण सार्वजनिक यातायातको कमी हो।
Par conséquent, les gens perdent beaucoup de temps. | As a result, people lose a lot of time. | फलस्वरूप मानिसको धेरै समय खेर जान्छ।
On pourrait ajouter des trains ou encourager le télétravail. | Trains could be added, or remote work encouraged. | रेल थप्न वा घरबाट काम गर्न प्रोत्साहन दिन सकिन्छ।
Pour ma part, je préfère la première solution. | For my part, I prefer the first solution. | मलाई चाहिँ पहिलो उपाय मन पर्छ।`),
]

export const readingsOf = (level: string) => READINGS.filter((r) => r.level === level)
export const getReading = (level: string, id: string | null) => READINGS.find((r) => r.level === level && r.id === id)
/** Key for saved progress: a text counts as read when its questions are passed */
export const readKey = (r: Reading) => `rd-${r.level}-${r.id}`
