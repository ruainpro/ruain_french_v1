// What each level is about: what you can do at the end, what to cover, what can wait, and short speaking tasks.
import { LEVELS, topicKey, topicsOf, type LevelInfo } from './index'
import { readingsOf, readKey } from './reading'
import { rows, t, type Row, type Text } from './types'

export type Skill = 'listen' | 'speak' | 'read' | 'write'
export const SKILLS: { id: Skill; icon: string; en: string; np: string; tone: string }[] = [
  { id: 'listen', icon: '👂', en: 'Listen', np: 'सुन्ने', tone: 'border-sky-600' },
  { id: 'speak', icon: '🗣️', en: 'Speak', np: 'बोल्ने', tone: 'border-amber-500' },
  { id: 'read', icon: '📖', en: 'Read', np: 'पढ्ने', tone: 'border-green-600' },
  { id: 'write', icon: '✍️', en: 'Write', np: 'लेख्ने', tone: 'border-violet-600' },
]

export interface SpeakTask { ask: Text; model: Row[] }
export interface Guide {
  /** The level in one short line */
  one: Text
  /** Usual study time for this level alone */
  hours: string
  /** "I can …" for each skill. Shown as the goal, and ticked at the end. */
  can: Record<Skill, Text>
  /** Word themes to learn here (ids of the Vocabulary tab) */
  words: string[]
  /** Themes that are not written yet */
  themes?: Text[]
  /** What the learner can safely leave for later */
  later: Text
  /** Unit ids of My learning with more practice */
  units: string[]
  speak: SpeakTask[]
}
const say = (en: string, np: string, model: string): SpeakTask => ({ ask: t(en, np), model: rows(model) })

export const GUIDE: Record<string, Guide> = {
  a0: {
    one: t('Sounds and first words', 'आवाज र पहिला शब्द'), hours: '20',
    can: {
      listen: t('I can tell ou from u, and on from an.', 'म ou र u, on र an छुट्याउन सक्छु।'),
      speak: t('I can greet people, spell my name and ask for help.', 'म अभिवादन गर्न, नाम हिज्जे गर्न र मद्दत माग्न सक्छु।'),
      read: t('I can read a new French word aloud, and simple signs.', 'म नयाँ फ्रेन्च शब्द र सरल सूचना ठूलो स्वरमा पढ्न सक्छु।'),
      write: t('I can write my name, my numbers and a greeting.', 'म नाम, अङ्क र अभिवादन लेख्न सक्छु।'),
    },
    words: ['essentiels'], units: ['0.1', '0.2', '0.4'],
    later: t('Grammar rules and verbs. They start in A1.', 'व्याकरण र क्रिया। A1 मा सुरु हुन्छ।'),
    speak: [
      say('Say hello, say your name and spell it.', 'नमस्ते भन्नुहोस्, नाम भन्नुहोस् र हिज्जे गर्नुहोस्।', `
Bonjour ! Je m'appelle Maya. | Hello! My name is Maya. | नमस्ते! मेरो नाम माया हो।
Ça s'écrit M, A, Y, A. | It is spelled M, A, Y, A. | यो M, A, Y, A लेखिन्छ।`),
      say('You do not understand. Say it, and ask the person to speak slowly.', 'बुझ्नुभएन। त्यो भन्नुहोस्, र बिस्तारै बोल्न भन्नुहोस्।', `
Pardon, je ne comprends pas. | Sorry, I don't understand. | माफ गर्नुहोस्, मैले बुझिनँ।
Parlez lentement, s'il vous plaît. | Speak slowly, please. | कृपया बिस्तारै बोल्नुहोस्।`),
      say('Order a coffee, then say goodbye.', 'कफी माग्नुहोस्, अनि बिदा हुनुहोस्।', `
Un café, s'il vous plaît. | A coffee, please. | एउटा कफी दिनुहोस् न।
Merci, bonne journée ! | Thank you, have a good day! | धन्यवाद, दिन शुभ रहोस्!`),
    ],
  },
  a1: {
    one: t('Me, my day, simple questions', 'म, मेरो दिन, सरल प्रश्न'), hours: '70',
    can: {
      listen: t('I can catch names, prices, times and places when people speak slowly.', 'बिस्तारै बोल्दा नाम, मूल्य, समय र ठाउँ बुझ्छु।'),
      speak: t('I can introduce myself and ask and answer simple questions.', 'म परिचय दिन र सरल प्रश्नोत्तर गर्न सक्छु।'),
      read: t('I can understand a short message, an ad or a menu.', 'म छोटो सन्देश, विज्ञापन वा मेनु बुझ्छु।'),
      write: t('I can write 5 to 8 sentences about my life.', 'म आफ्नो जीवनबारे ५–८ वाक्य लेख्न सक्छु।'),
    },
    words: ['famille', 'temps', 'petits-mots', 'nourriture', 'vetements', 'objets', 'ville', 'meteo', 'verbes'], units: [],
    later: t('Long stories in the past, the future tense and "le, la, lui". They come in A2.', 'भूतकालका लामा कथा, भविष्यकाल र "le, la, lui"। A2 मा आउँछ।'),
    speak: [
      say('Introduce yourself: name, age, city, job, one thing you like.', 'परिचय दिनुहोस्: नाम, उमेर, सहर, काम, मन पर्ने कुरा।', `
Je m'appelle Kiran et j'ai trente ans. | My name is Kiran and I am thirty. | मेरो नाम किरण हो र म तीस वर्षको भएँ।
J'habite à Toronto et je suis chauffeur. | I live in Toronto and I am a driver. | म टोरन्टोमा बस्छु र चालक हुँ।
J'aime le football. | I like soccer. | मलाई फुटबल मन पर्छ।`),
      say('Describe your morning with three times.', 'तीन वटा समय भन्दै बिहानको वर्णन गर्नुहोस्।', `
Je me lève à six heures. | I get up at six. | म छ बजे उठ्छु।
Je prends le bus à sept heures et demie. | I take the bus at half past seven. | म साढे सात बजे बस चढ्छु।
Je commence à huit heures et quart. | I start at quarter past eight. | म सवा आठ बजे सुरु गर्छु।`),
      say('You are in a shop. Ask for two things and the price.', 'पसलमा दुई चीज र मूल्य सोध्नुहोस्।', `
Bonjour, je voudrais du pain et du lait. | Hello, I would like some bread and milk. | नमस्ते, मलाई रोटी र दूध चाहियो।
C'est combien, s'il vous plaît ? | How much is it, please? | कति भयो?`),
      say('Ask a new friend three questions.', 'नयाँ साथीलाई तीन प्रश्न सोध्नुहोस्।', `
Tu habites où ? | Where do you live? | तिमी कहाँ बस्छौ?
Qu'est-ce que tu fais dans la vie ? | What do you do for a living? | तिमी के काम गर्छौ?
Tu as des enfants ? | Do you have children? | तिम्रा बच्चा छन्?`),
    ],
  },
  a2: {
    one: t('Yesterday, tomorrow, everyday problems', 'हिजो, भोलि, दैनिक समस्या'), hours: '100',
    can: {
      listen: t('I can follow an announcement, a voicemail or a short talk about daily life.', 'म सूचना, भ्वाइसमेल वा दैनिक जीवनको छोटो कुरा बुझ्छु।'),
      speak: t('I can tell what happened, make plans and solve a small problem.', 'म के भयो भन्न, योजना बनाउन र सानो समस्या सुल्झाउन सक्छु।'),
      read: t('I can understand an email, a job ad and a simple news story.', 'म इमेल, जागिर विज्ञापन र सरल समाचार बुझ्छु।'),
      write: t('I can write an email of 60 to 80 words, and tell a small story.', 'म ६०–८० शब्दको इमेल र सानो कथा लेख्न सक्छु।'),
    },
    words: ['services', 'sante', 'loisirs', 'travail', 'canada', 'adjectifs', 'connecteurs'], units: [],
    later: t('The subjunctive, and long texts of opinion. They come in B1.', 'subjonctif र लामा राय पाठ। B1 मा आउँछ।'),
    speak: [
      say('Tell what you did last weekend.', 'गएको सप्ताहन्त के गर्नुभयो?', `
Samedi, je suis allé au marché avec ma femme. | On Saturday, I went to the market with my wife. | शनिबार म श्रीमतीसँग बजार गएँ।
Nous avons acheté des légumes. | We bought some vegetables. | हामीले तरकारी किन्यौँ।
Dimanche, j'ai dormi jusqu'à dix heures ! | On Sunday, I slept until ten! | आइतबार म दस बजेसम्म सुतेँ!`),
      say('Describe your home when you were a child.', 'सानो छँदाको घरको वर्णन गर्नुहोस्।', `
Nous habitions dans une petite maison. | We lived in a small house. | हामी सानो घरमा बस्थ्यौँ।
Il y avait un jardin. | There was a garden. | बगैँचा थियो।
Je jouais avec mes cousins tous les jours. | I played with my cousins every day. | म हरेक दिन दाजुभाइसँग खेल्थेँ।`),
      say('Call a clinic: ask politely for an appointment.', 'क्लिनिकमा फोन गरेर नम्र भई समय माग्नुहोस्।', `
Bonjour, je voudrais prendre un rendez-vous. | Hello, I would like to make an appointment. | नमस्ते, म समय लिन चाहन्छु।
Est-ce que vous auriez une place demain matin ? | Would you have a spot tomorrow morning? | भोलि बिहान समय मिल्छ?
Merci beaucoup, à demain. | Thank you very much, see you tomorrow. | धेरै धन्यवाद, भोलि भेटौँला।`),
      say('Say three things you will do next year.', 'अर्को वर्ष गर्ने तीन कुरा भन्नुहोस्।', `
L'année prochaine, je passerai le TEF. | Next year, I will take the TEF. | अर्को वर्ष म TEF दिनेछु।
Je chercherai un nouvel emploi. | I will look for a new job. | म नयाँ काम खोज्नेछु।
Nous irons au Népal en été. | We will go to Nepal in summer. | हामी गर्मीमा नेपाल जानेछौँ।`),
    ],
  },
  b1: {
    one: t('My opinion, and why', 'मेरो राय, र किन'), hours: '200',
    can: {
      listen: t('I can follow the main points of the news and of a normal conversation.', 'म समाचार र सामान्य कुराकानीका मुख्य बुँदा बुझ्छु।'),
      speak: t('I can give my opinion with two reasons, and deal with surprises.', 'म दुई कारणसहित राय दिन र अप्रत्याशित अवस्था सम्हाल्न सक्छु।'),
      read: t('I can find the writer’s opinion in an article.', 'म लेखमा लेखकको राय भेट्टाउन सक्छु।'),
      write: t('I can write a complaint, a story or an opinion of 120 words or more.', 'म १२०+ शब्दको उजुरी, कथा वा राय लेख्न सक्छु।'),
    },
    words: [], units: [],
    themes: [t('Housing', 'आवास'), t('Education', 'शिक्षा'), t('Environment', 'वातावरण'), t('Health system', 'स्वास्थ्य प्रणाली'), t('News and media', 'समाचार र मिडिया'), t('Feelings and opinions', 'भावना र राय')],
    later: t('Rare tenses and literary words.', 'दुर्लभ काल र साहित्यिक शब्द।'),
    speak: [
      say('Is it better to rent or to buy a home? Give your opinion and two reasons.', 'घर भाडामा लिनु कि किन्नु राम्रो? राय र दुई कारण दिनुहोस्।', `
À mon avis, il vaut mieux louer au début. | In my opinion, it is better to rent at first. | मेरो विचारमा, सुरुमा भाडामा बस्नु राम्रो।
D'abord, c'est moins cher. | First, it is less expensive. | पहिलो, सस्तो हुन्छ।
Ensuite, on peut déménager facilement. | Then, you can move easily. | दोस्रो, सजिलै सर्न सकिन्छ।`),
      say('Convince a friend to learn French with you.', 'साथीलाई सँगै फ्रेन्च सिक्न मनाउनुहोस्।', `
Tu devrais apprendre le français avec moi ! | You should learn French with me! | तिमीले मसँग फ्रेन्च सिक्नुपर्छ!
C'est plus facile à deux. | It is easier with two. | दुई जना भए सजिलो हुन्छ।
En plus, ça donne des points pour la résidence permanente. | Also, it gives points for permanent residence. | साथै, PR का लागि अङ्क पनि पाइन्छ।`),
    ],
  },
  b2: {
    one: t('Argue, and follow fast French', 'तर्क गर्ने, छिटो फ्रेन्च बुझ्ने'), hours: '220',
    can: {
      listen: t('I can follow radio news and a debate at normal speed.', 'म सामान्य गतिको रेडियो समाचार र बहस बुझ्छु।'),
      speak: t('I can defend a position and answer objections.', 'म आफ्नो अडान बचाउन र आपत्तिको जवाफ दिन सक्छु।'),
      read: t('I can understand long articles, with the tone and the hidden ideas.', 'म लामा लेख, भाव र लुकेका विचारसहित बुझ्छु।'),
      write: t('I can write a clear argument of 200 words or more.', 'म २००+ शब्दको स्पष्ट तर्क लेख्न सक्छु।'),
    },
    words: [], units: [],
    themes: [t('Politics and society', 'राजनीति र समाज'), t('Economy and work', 'अर्थतन्त्र र काम'), t('Technology', 'प्रविधि'), t('Immigration and identity', 'आप्रवासन र पहिचान')],
    later: t('Nothing: this is the NCLC 7 goal. Now train with timed tests.', 'केही बाँकी छैन: NCLC 7 लक्ष्य यही हो। अब समय राखेर परीक्षा अभ्यास गर्नुहोस्।'),
    speak: [
      say('Should phones be banned in schools? Defend your position for two minutes.', 'विद्यालयमा फोन रोक्नुपर्छ? दुई मिनेट आफ्नो अडान राख्नुहोस्।', `
Je suis plutôt favorable à cette interdiction. | I am rather in favour of this ban. | म यो रोकको पक्षमा छु।
En effet, les élèves se concentrent mieux sans téléphone. | Indeed, students concentrate better without a phone. | वास्तवमा, फोन नहुँदा विद्यार्थीको ध्यान राम्रो हुन्छ।
Certes, le téléphone est parfois utile, mais il y a des ordinateurs à l'école. | Admittedly, a phone is sometimes useful, but there are computers at school. | फोन कहिलेकाहीँ उपयोगी हुन्छ, तर विद्यालयमा कम्प्युटर छन्।`),
    ],
  },
}

/* ---------- Ready for the next level? ---------- */
/** Questions in the final test: 30 for a big level, 20 for a small one */
export const testSize = (l: LevelInfo) => (topicsOf(l).length >= 30 ? 30 : 20)
export const passMark = (l: LevelInfo) => Math.ceil(testSize(l) * 0.85)
/** Days on which the final test was passed are saved under this key (day numbers) */
export const passKey = (l: LevelInfo) => `${topicKey(l.id, 'test')}-pass`
export const dayNumber = (now = new Date()) => Math.floor((now.getTime() - now.getTimezoneOffset() * 60_000) / 86_400_000)
export const canId = (level: string, skill: Skill) => `can-${level}-${skill}`
/** Part of a level's words to know before the next level */
export const WORD_GOAL = 0.7

interface Saved { done: Record<string, number[]>; best: Record<string, number>; syllabus: string[] }
export interface Gate { id: 'topics' | 'read' | 'words' | 'can' | 'test'; have: number; need: number }
/** The five things that show a level is really finished */
export function gatesOf(l: LevelInfo, p: Saved, wordsLearned: number, wordsTotal: number): Gate[] {
  const topics = topicsOf(l)
  const texts = readingsOf(l.id)
  const gates: Gate[] = [
    { id: 'topics', have: topics.filter((x) => p.done[topicKey(l.id, x.id)]?.length).length, need: topics.length },
    { id: 'read', have: texts.filter((r) => p.done[readKey(r)]?.length).length, need: texts.length },
    { id: 'words', have: wordsLearned, need: Math.ceil(wordsTotal * WORD_GOAL) },
    { id: 'can', have: SKILLS.filter((s) => p.syllabus.includes(canId(l.id, s.id))).length, need: SKILLS.length },
    // A test passed before the days were saved still counts once
    { id: 'test', have: Math.min(2, Math.max(p.done[passKey(l)]?.length ?? 0, (p.best[topicKey(l.id, 'test')] ?? 0) >= passMark(l) ? 1 : 0)), need: topics.length ? 2 : 0 },
  ]
  return gates.filter((g) => g.need > 0)
}
/** 0 to 100 */
export const percentOf = (gates: Gate[]) => Math.round((gates.reduce((n, g) => n + Math.min(1, g.have / g.need), 0) / Math.max(1, gates.length)) * 100)
export const afterLevel = (l: LevelInfo) => LEVELS[LEVELS.indexOf(l) + 1]
