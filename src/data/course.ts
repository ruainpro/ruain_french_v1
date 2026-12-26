// The course map: Level → Unit → Lesson.
// A lesson appears as "coming soon" until a lesson file with the same `id` is added to `lessons/index.ts`.
import { getLesson, lessons } from './lessons'
import type { Lesson } from '../types'

export interface LessonRef {
  id: string
  fr: string
  en: string
  np: string
}
export type Skill = 'CO' | 'CE' | 'EE' | 'EO'
export interface Unit {
  id: string
  /** 1–32 across the whole course */
  num: number
  fr: string
  en: string
  np: string
  /** Main TEF skill(s) trained: CO listening, CE reading, EE writing, EO speaking */
  skill: Skill[]
  grammar: { en: string; np: string }
  vocab: { en: string; np: string }
  /** Sub-topics n.1, n.2… covered by the unit lesson: [French, English, Nepali] */
  topics: [string, string, string][]
  /** First = the full unit lesson (10 steps); the rest = deeper lessons on one point */
  lessons: LessonRef[]
}
export interface Level {
  id: string
  code: string
  /** Approximate Canadian Language Benchmark equivalent */
  nclc: string
  en: string
  np: string
  /** Guided study hours for this level (and running total) */
  hours: string
  units: Unit[]
}

export const SKILLS: Record<Skill, { en: string; np: string; icon: string }> = {
  CO: { en: 'Listening', np: 'सुनाइ', icon: '🎧' },
  CE: { en: 'Reading', np: 'पढाइ', icon: '📖' },
  EE: { en: 'Writing', np: 'लेखाइ', icon: '✍️' },
  EO: { en: 'Speaking', np: 'बोलाइ', icon: '🗣️' },
}

type T3 = [string, string, string]
const u = (num: number, fr: string, en: string, np: string, skill: Skill[], grammar: [string, string], vocab: [string, string], topics: T3[], extra: LessonRef[] = []): Unit => {
  const id = `u${String(num).padStart(2, '0')}`
  return {
    id, num, fr, en, np, skill,
    grammar: { en: grammar[0], np: grammar[1] },
    vocab: { en: vocab[0], np: vocab[1] },
    topics,
    lessons: [{ id, fr, en: `Unit ${num} lesson: ${en}`, np: `एकाइ ${num} पाठ: ${np}` }, ...extra],
  }
}
const L = (id: string, fr: string, en: string, np: string): LessonRef => ({ id, fr, en, np })

export const course: Level[] = [
  {
    id: 'a1', code: 'A1', nclc: 'NCLC 1–3', en: 'Beginner', np: 'सुरुवाती', hours: '≈ 90 h',
    units: [
      u(1, 'Bonjour ! Je me présente', 'Hello! Introducing yourself', 'नमस्ते! आफ्नो परिचय', ['EO', 'CO'],
        ['Subject pronouns, tu / vous, être, s’appeler', 'कर्ता सर्वनाम, tu / vous, être, s’appeler'],
        ['Greetings, polite words, countries, nationalities', 'अभिवादन, शिष्ट शब्द, देश, राष्ट्रियता'],
        [['Les salutations', 'Greetings and polite words', 'अभिवादन र शिष्ट शब्द'], ['Tu ou vous ?', 'tu or vous? (तिमी / तपाईं)', 'tu कि vous? (तिमी / तपाईं)'], ['Les pronoms sujets', 'Subject pronouns: je, tu, il…', 'कर्ता सर्वनाम: je, tu, il…'], ['Le verbe être', 'The verb être (to be)', 'être क्रिया (हुनु)'], ['Se présenter', 'Name, country, job', 'नाम, देश, काम']],
        [
          L('a1-grammaire-carte', 'Les mots de la phrase', 'The 10 kinds of words', 'शब्दका १० प्रकार'),
          L('a1-alphabet', "L'alphabet et les sons", 'Alphabet and sounds', 'वर्णमाला र उच्चारण'),
          L('a1-sons-nepalais', 'Les sons difficiles', 'Pronunciation for Nepali speakers', 'नेपालीभाषीका लागि उच्चारण'),
          L('a1-pronoms-sujets', 'Les pronoms sujets', 'Subject pronouns in depth', 'कर्ता सर्वनाम (विस्तृत)'),
        ]),
      u(2, 'Les nombres et mon identité', 'Numbers, age and personal details', 'संख्या, उमेर र व्यक्तिगत विवरण', ['CO', 'EE'],
        ['avoir, numbers 0–100, quel / quelle', 'avoir, संख्या ०–१००, quel / quelle'],
        ['Numbers, age, phone, address, forms', 'संख्या, उमेर, फोन, ठेगाना, फारम'],
        [['Les nombres 0–69', 'Numbers 0–69', 'संख्या ०–६९'], ['Les nombres 70–100', 'Numbers 70–100 (soixante-dix…)', 'संख्या ७०–१००'], ['Le verbe avoir', 'avoir and age: j’ai 30 ans', 'avoir र उमेर'], ['Remplir un formulaire', 'Filling in a form', 'फारम भर्ने']],
        [
          L('a1-nombres-systeme', 'Le système des nombres', 'How French numbers work', 'फ्रेन्च संख्या कसरी बन्छन्'),
          L('01-nombres', 'Les nombres de 0 à 10', 'Numbers 0 to 10', 'संख्या ० देखि १०'),
          L('a1-nombres-11-20', 'Les nombres de 11 à 20', 'Numbers 11 to 20', 'संख्या ११ देखि २०'),
          L('a1-nombres-21-69', 'Les nombres de 21 à 69', 'Numbers 21 to 69', 'संख्या २१ देखि ६९'),
          L('a1-nombres-70-99', 'Les nombres de 70 à 99', 'Numbers 70 to 99', 'संख्या ७० देखि ९९'),
          L('a1-nombres-grands', 'De cent à un million', '100 to a million', 'सय देखि दस लाख'),
          L('a1-ordinaux', 'Les ordinaux', '1st, 2nd, 3rd', 'पहिलो, दोस्रो, तेस्रो'),
          L('a1-nombres-vie', 'Les nombres dans la vie', 'Numbers in real life', 'दैनिक जीवनमा संख्या'),
          L('a1-etre-avoir', 'Être et avoir', 'être and avoir in depth', 'être र avoir (विस्तृत)'),
        ]),
      u(3, 'Ma famille', 'My family and describing people', 'मेरो परिवार र मान्छेको वर्णन', ['EO', 'CE'],
        ['Possessives (mon, ma, mes), adjectives and agreement', 'सम्बन्धवाचक (mon, ma, mes), विशेषण र मिलान'],
        ['Family, physical description, character', 'परिवार, शारीरिक वर्णन, स्वभाव'],
        [['La famille', 'Family members', 'परिवारका सदस्य'], ['Mon, ma, mes', 'my, your, his/her', 'मेरो, तिम्रो, उसको'], ['Décrire une personne', 'Describing someone', 'कसैको वर्णन'], ['Masculin / féminin', 'Adjective agreement', 'विशेषणको मिलान']],
        [
          L('a1-possessifs', 'Possessifs et démonstratifs', 'my, your… this, these', 'मेरो, तिम्रो… यो, यी'),
          L('a1-adjectifs', 'Les adjectifs', 'Adjectives: agreement and position', 'विशेषण: मिलान र स्थान'),
        ]),
      u(4, 'Chez moi', 'My home and everyday objects', 'मेरो घर र दैनिक सामान', ['CE', 'EE'],
        ['Noun gender, articles (un, le, du), il y a, prepositions of place', 'नामको लिङ्ग, आर्टिकल, il y a, स्थानका नामयोगी'],
        ['Rooms, furniture, objects, colours', 'कोठा, फर्निचर, सामान, रङ'],
        [['Le genre des noms', 'Is it le or la?', 'le कि la?'], ['Les articles', 'un / une / des, le / la / les', 'आर्टिकल'], ['Il y a', 'There is / there are', 'त्यहाँ ... छ'], ['Où est… ?', 'Where things are: sur, sous, dans', 'सामान कहाँ छ']],
        [
          L('a1-noms-genre', 'Le nom : genre et pluriel', 'Nouns: gender and plural', 'नाम: लिङ्ग र बहुवचन'),
          L('a1-articles', 'Les articles', 'Articles: le, un, du', 'आर्टिकल: le, un, du'),
          L('a1-prepositions', 'Prépositions et il y a', 'Prepositions of place + il y a', 'स्थानका नामयोगी + il y a'),
        ]),
      u(5, 'Ma journée', 'My day: time, days and routine', 'मेरो दिन: समय, बार र दिनचर्या', ['CO', 'EO'],
        ['Regular -er verbs in the present, telling the time', '-er क्रिया (वर्तमान), समय भन्ने'],
        ['Days, months, dates, time, daily actions', 'बार, महिना, मिति, समय, दैनिक काम'],
        [['Les jours et les mois', 'Days, months, the date', 'बार, महिना, मिति'], ['Quelle heure est-il ?', 'Telling the time', 'समय भन्ने'], ['Les verbes en -er', 'Regular -er verbs', '-er क्रिया'], ['Ma routine', 'Talking about your day', 'आफ्नो दिनबारे']],
        [L('a1-verbes-er', 'Les verbes en -er', 'Regular -er verbs', '-er क्रियापद')]),
      u(6, 'En ville', 'Around town: places, directions, transport', 'सहरमा: ठाउँ, बाटो, यातायात', ['CO', 'EO'],
        ['aller, venir, faire; à + le = au; near future (aller + verb)', 'aller, venir, faire; au; नजिकको भविष्य'],
        ['Places in town, transport, directions', 'सहरका ठाउँ, यातायात, बाटो'],
        [['Les lieux en ville', 'Places in town', 'सहरका ठाउँ'], ['Aller, venir', 'Going and coming: au, à la', 'जाने र आउने'], ['Demander son chemin', 'Asking the way', 'बाटो सोध्ने'], ['Le futur proche', 'Near future: je vais + verb', 'नजिकको भविष्य']],
        [L('a1-aller-faire', 'Aller, faire, venir', 'aller, faire, venir + near future', 'aller, faire, venir + नजिकको भविष्य')]),
      u(7, 'Faire les courses', 'Shopping, food and the café', 'किनमेल, खाना र क्याफे', ['EO', 'CO'],
        ['Partitive articles (du, de la), quantities, je voudrais, questions', 'du / de la, मात्रा, je voudrais, प्रश्न'],
        ['Food, shops, prices, ordering', 'खाना, पसल, मूल्य, अर्डर'],
        [['La nourriture', 'Food and drink', 'खाना र पेय'], ['Du, de la, des', 'Some: partitive articles', 'केही: du, de la'], ['Combien ça coûte ?', 'Prices and paying', 'मूल्य र भुक्तानी'], ['Poser une question', 'Asking questions politely', 'शिष्ट प्रश्न']],
        [L('a1-questions', 'Poser des questions', 'Asking questions', 'प्रश्न सोध्ने')]),
      u(8, 'Mes loisirs', 'Free time, likes and the weather', 'फुर्सद, रुचि र मौसम', ['EE', 'EO'],
        ['Negation (ne … pas), aimer + infinitive, linking words, qui / que / où', 'नकारात्मक, aimer + क्रिया, जोड्ने शब्द, qui / que / où'],
        ['Hobbies, sports, weather, seasons, animals', 'रुचि, खेल, मौसम, ऋतु, जनावर'],
        [['J’aime / je n’aime pas', 'Likes and dislikes', 'मन पर्ने / नपर्ने'], ['La négation', 'Saying no: ne … pas', 'नकारात्मक'], ['La météo', 'Weather and seasons', 'मौसम र ऋतु'], ['Relier les idées', 'Linking ideas: et, mais, parce que', 'विचार जोड्ने']],
        [
          L('a1-negation', 'La négation', 'Saying no: ne … pas', 'नकारात्मक: ne … pas'),
          L('a1-petits-mots', 'Conjonctions et adverbes', 'Linking words and adverbs', 'जोड्ने शब्द र क्रियाविशेषण'),
          L('a1-relatifs', 'Qui, que, où', 'Relative pronouns: qui, que, où', 'सम्बन्धवाचक: qui, que, où'),
          L('a1-liaison', 'La liaison', 'Linking sounds (liaison)', 'आवाज जोड्ने (liaison)'),
          L('a1-francais-parle', 'Le français parlé', 'Spoken French', 'बोलिने फ्रेन्च'),
          L('a1-animaux-liste', 'Les animaux : la liste', 'Animals: essential words', 'जनावर: आवश्यक शब्द'),
          L('a1-animaux', 'Les animaux', 'Animals: pets, garden, farm', 'जनावरहरू: घरपालुवा, बगैंचा, फार्म'),
        ]),
    ],
  },
  {
    id: 'a2', code: 'A2', nclc: 'NCLC 4', en: 'Elementary', np: 'प्रारम्भिक', hours: '≈ 100 h (≈ 190 h total)',
    units: [
      u(9, 'Le week-end dernier', 'Last weekend: the past with avoir', 'गत सप्ताहन्त: avoir सँग भूतकाल', ['EO', 'EE'],
        ['Passé composé with avoir, past participles, time markers', 'avoir सँग passé composé, भूत कृदन्त'],
        ['Weekend activities, time expressions (hier, la semaine dernière)', 'सप्ताहन्तका काम, समय (hier…)'],
        [['Le passé composé', 'How the past tense is built', 'भूतकाल कसरी बन्छ'], ['Les participes', 'Past participles: parlé, fini, pris', 'भूत कृदन्त'], ['Hier, la semaine dernière', 'Time markers', 'समय सूचक'], ['Raconter son week-end', 'Telling your weekend', 'सप्ताहन्त सुनाउने']]),
      u(10, 'Ma routine', 'Daily routine and the past with être', 'दिनचर्या र être सँग भूतकाल', ['CO', 'EO'],
        ['Reflexive verbs (se lever), passé composé with être, agreement', 'se lever जस्ता क्रिया, être सँग भूतकाल'],
        ['Daily routine, body care, movement verbs', 'दिनचर्या, शरीर हेरचाह, गति क्रिया'],
        [['Les verbes pronominaux', 'Reflexive verbs: je me lève', 'आत्मवाचक क्रिया'], ['La maison d’être', 'Verbs that take être', 'être लिने क्रिया'], ['L’accord', 'Agreement: elle est partie', 'मिलान'], ['Ma journée d’hier', 'Yesterday’s routine', 'हिजोको दिनचर्या']]),
      u(11, 'Chercher un logement', 'Finding a place to live', 'बस्ने घर खोज्ने', ['CE', 'EE'],
        ['Comparatives and superlatives, pouvoir / vouloir', 'तुलना (plus… que), pouvoir / vouloir'],
        ['Housing ads, rent, neighbourhood, landlord', 'घरको विज्ञापन, भाडा, छिमेक, घरधनी'],
        [['Les petites annonces', 'Reading housing ads', 'घरको विज्ञापन पढ्ने'], ['Plus… que', 'Comparing: bigger, cheaper', 'तुलना'], ['Le meilleur', 'The best, the most', 'सबैभन्दा राम्रो'], ['Écrire au propriétaire', 'Writing to a landlord', 'घरधनीलाई लेख्ने']]),
      u(12, 'Le travail et les études', 'Work and studies', 'काम र पढाइ', ['EO', 'CE'],
        ['devoir, savoir, connaître; near future review; il faut', 'devoir, savoir, connaître; il faut'],
        ['Jobs, workplace, skills, studies, CV', 'पेशा, कार्यस्थल, सीप, पढाइ, CV'],
        [['Les métiers', 'Jobs and workplaces', 'पेशा र कार्यस्थल'], ['Savoir ou connaître ?', 'Two ways to “know”', '“थाहा हुनु” का दुई तरिका'], ['Devoir, il faut', 'Must, have to', 'पर्छ'], ['Parler de son parcours', 'Your studies and experience', 'आफ्नो अनुभव']]),
      u(13, 'La santé', 'Health and the doctor', 'स्वास्थ्य र डाक्टर', ['CO', 'EO'],
        ['Imperative, avoir mal à, depuis', 'आज्ञार्थ, avoir mal à, depuis'],
        ['Body, symptoms, pharmacy, appointments', 'शरीर, लक्षण, फार्मेसी, अपोइन्टमेन्ट'],
        [['Le corps', 'Parts of the body', 'शरीरका अंग'], ['J’ai mal à…', 'Saying what hurts', 'के दुख्छ भन्ने'], ['Chez le médecin', 'At the doctor’s', 'डाक्टरकहाँ'], ['L’impératif', 'Instructions: prenez, buvez', 'आज्ञार्थ']]),
      u(14, 'Les services', 'Bank, post office and phone calls', 'बैंक, हुलाक र फोन', ['CO', 'EO'],
        ['Direct and indirect object pronouns (le, la, lui, leur)', 'कर्म सर्वनाम (le, la, lui, leur)'],
        ['Bank, mail, phone, appointments, customer service', 'बैंक, हुलाक, फोन, ग्राहक सेवा'],
        [['À la banque', 'Opening an account', 'बैंक खाता खोल्ने'], ['Au téléphone', 'Phone calls', 'फोन कल'], ['Le, la, les', 'Object pronouns: je le prends', 'कर्म सर्वनाम'], ['Lui, leur', 'To him, to them', 'उसलाई, उनीहरूलाई']]),
      u(15, 'Voyages et projets', 'Travel, weather and plans', 'यात्रा, मौसम र योजना', ['CE', 'EE'],
        ['Simple future (je parlerai), si + present', 'साधारण भविष्य, si + वर्तमान'],
        ['Travel, hotel, booking, seasons in Canada', 'यात्रा, होटल, बुकिङ, क्यानडाका ऋतु'],
        [['Le futur simple', 'Future tense: je partirai', 'भविष्य काल'], ['Réserver', 'Booking a hotel or ticket', 'बुकिङ'], ['La météo au Canada', 'Canadian weather', 'क्यानडाको मौसम'], ['Si + présent', 'If it rains, I will…', 'यदि… भने']]),
      u(16, 'Invitations et messages', 'Invitations and short messages', 'निमन्त्रणा र छोटो सन्देश', ['EE', 'CO'],
        ['Imparfait (introduction), accepting / refusing politely', 'imparfait (परिचय), स्वीकार / अस्वीकार'],
        ['Invitations, events, excuses, emails', 'निमन्त्रणा, कार्यक्रम, बहाना, इमेल'],
        [['Inviter', 'Inviting someone', 'निम्त्याउने'], ['Accepter, refuser', 'Saying yes or no politely', 'हो / होइन शिष्टतापूर्वक'], ['Écrire un courriel', 'Writing a short email', 'छोटो इमेल'], ['Quand j’étais petit', 'The imparfait: describing the past', 'विगतको वर्णन']]),
    ],
  },
  {
    id: 'b1', code: 'B1', nclc: 'NCLC 5–6', en: 'Intermediate', np: 'मध्यम', hours: '≈ 200 h (≈ 390 h total)',
    units: [
      u(17, 'Raconter une histoire', 'Telling a story: imparfait vs passé composé', 'कथा भन्ने: imparfait र passé composé', ['EO', 'CO'],
        ['Imparfait vs passé composé, plus-que-parfait', 'imparfait र passé composé, plus-que-parfait'],
        ['Memories, events, news stories', 'सम्झना, घटना, समाचार'],
        [['Décor ou action ?', 'Background or event?', 'पृष्ठभूमि कि घटना?'], ['Le plus-que-parfait', 'Had done', 'पहिले नै गरिसकेको'], ['Les faits divers', 'Short news stories', 'छोटा समाचार'], ['Raconter un souvenir', 'Telling a memory', 'सम्झना सुनाउने']]),
      u(18, 'Donner son avis', 'Giving and defending your opinion', 'आफ्नो विचार दिने र बचाउने', ['EO', 'EE'],
        ['Opinion verbs + indicative, connectors of cause and consequence', 'विचारका क्रिया, कारण र परिणामका शब्द'],
        ['Opinion phrases, society topics', 'विचारका वाक्यांश, समाजका विषय'],
        [['À mon avis', 'Opinion phrases', 'विचारका वाक्यांश'], ['D’accord / pas d’accord', 'Agreeing and disagreeing', 'सहमति र असहमति'], ['Parce que, donc', 'Cause and consequence', 'कारण र परिणाम'], ['Défendre une idée', 'Defending an idea', 'विचार बचाउने']]),
      u(19, 'Les médias', 'Media, news and the pronouns y / en', 'सञ्चार माध्यम र y / en', ['CE', 'CO'],
        ['Pronouns y and en, relative pronouns dont and où', 'y र en, dont र où'],
        ['Newspapers, internet, social media', 'पत्रिका, इन्टरनेट, सामाजिक सञ्जाल'],
        [['Le pronom en', 'en: some, of it', 'en सर्वनाम'], ['Le pronom y', 'y: there, about it', 'y सर्वनाम'], ['Dont', 'dont: whose, of which', 'dont'], ['Comprendre un article', 'Reading a news article', 'समाचार लेख पढ्ने']]),
      u(20, 'Si j’étais…', 'Wishes, advice and hypotheses', 'इच्छा, सल्लाह र परिकल्पना', ['EO', 'EE'],
        ['Present conditional, si + imparfait', 'सशर्त वर्तमान, si + imparfait'],
        ['Dreams, advice, polite requests', 'सपना, सल्लाह, शिष्ट अनुरोध'],
        [['Le conditionnel', 'I would…', 'म … गर्थें'], ['Demander poliment', 'Polite requests: pourriez-vous', 'शिष्ट अनुरोध'], ['Donner un conseil', 'Advice: tu devrais', 'सल्लाह'], ['Si j’avais…', 'If I had…, I would…', 'यदि मसँग … भए']]),
      u(21, 'Les démarches', 'Immigration and paperwork', 'अध्यागमन र कागजपत्र', ['CE', 'EE'],
        ['Formal register, the passive voice, formal letters', 'औपचारिक भाषा, कर्मवाच्य, औपचारिक पत्र'],
        ['Immigration, documents, government services', 'अध्यागमन, कागजात, सरकारी सेवा'],
        [['Les documents', 'Documents and forms', 'कागजात र फारम'], ['La lettre formelle', 'Writing a formal letter', 'औपचारिक पत्र'], ['La voix passive', 'Passive: le dossier est traité', 'कर्मवाच्य'], ['Au guichet', 'At the service counter', 'काउन्टरमा']]),
      u(22, 'Le monde du travail', 'Job interviews and the workplace', 'जागिरको अन्तर्वार्ता र कार्यस्थल', ['EO', 'CE'],
        ['Reported speech, gerund (en travaillant)', 'अप्रत्यक्ष कथन, gérondif'],
        ['Job search, interview, skills, workplace rules', 'जागिर खोज, अन्तर्वार्ता, सीप, नियम'],
        [['L’offre d’emploi', 'Reading job offers', 'जागिरको विज्ञापन'], ['L’entretien', 'The interview', 'अन्तर्वार्ता'], ['Le discours rapporté', 'He said that…', 'उसले भन्यो कि…'], ['Le gérondif', 'en + -ant: while doing', 'गर्दै']]),
      u(23, 'L’environnement', 'Environment and society', 'वातावरण र समाज', ['CE', 'EE'],
        ['Present subjunctive after il faut que, vouloir que', 'il faut que पछि subjonctif'],
        ['Environment, recycling, city life, transport', 'वातावरण, पुनःप्रयोग, सहरी जीवन'],
        [['L’écologie', 'Environment words', 'वातावरणका शब्द'], ['Il faut que…', 'The subjunctive: it is necessary that', 'subjonctif'], ['Les solutions', 'Proposing solutions', 'समाधान दिने'], ['Un texte d’opinion', 'A short opinion text', 'छोटो विचार लेख']]),
      u(24, 'Le Canada et la francophonie', 'Canada, Québec and the French-speaking world', 'क्यानडा, क्युबेक र फ्रेन्चभाषी संसार', ['CO', 'CE'],
        ['Relative pronouns lequel / auquel, indefinite pronouns', 'lequel / auquel, अनिश्चित सर्वनाम'],
        ['Canadian culture, Québec French, history, values', 'क्यानडाली संस्कृति, क्युबेकको फ्रेन्च, इतिहास'],
        [['Le français au Québec', 'Québec French', 'क्युबेकको फ्रेन्च'], ['Les valeurs canadiennes', 'Canadian values', 'क्यानडाली मूल्य'], ['Lequel, auquel', 'Which one, to which', 'कुन, जसलाई'], ['Comprendre la radio', 'Understanding radio', 'रेडियो बुझ्ने']]),
    ],
  },
  {
    id: 'b2', code: 'B2', nclc: 'NCLC 7', en: 'Upper intermediate · TEF Canada', np: 'उच्च मध्यम · TEF Canada', hours: '≈ 220 h (≈ 610 h total)',
    units: [
      u(25, 'Argumenter', 'Building an argument', 'तर्क बनाउने', ['EE', 'EO'],
        ['Concession: bien que, même si, pourtant; subjunctive after bien que', 'bien que, même si, pourtant'],
        ['Debate words, pros and cons', 'बहसका शब्द, फाइदा र बेफाइदा'],
        [['Pour et contre', 'Pros and cons', 'पक्ष र विपक्ष'], ['Bien que, même si', 'Although, even if', 'यद्यपि, भए पनि'], ['Le plan d’un texte', 'Planning a text', 'लेखको योजना'], ['Convaincre', 'Convincing someone', 'मनाउने']]),
      u(26, 'La cohérence', 'Connectors and a clear text', 'जोड्ने शब्द र स्पष्ट लेख', ['EE', 'CE'],
        ['Logical connectors, pronouns to avoid repetition, nominalisation', 'तार्किक जोड्ने शब्द, दोहोरो हटाउने'],
        ['Connectors: cependant, en effet, par conséquent', 'cependant, en effet, par conséquent'],
        [['Les connecteurs', 'Logical connectors', 'तार्किक जोड्ने शब्द'], ['Éviter les répétitions', 'Avoiding repetition', 'दोहोरो हटाउने'], ['La nominalisation', 'Verb → noun: construire → la construction', 'क्रिया → नाम'], ['Relire son texte', 'Proofreading checklist', 'लेख जाँच्ने']]),
      u(27, 'Émotions et nuances', 'Feelings, doubt and the subjunctive', 'भावना, शंका र subjonctif', ['EO', 'CO'],
        ['Subjunctive after feelings and doubt; indicative vs subjunctive', 'भावना र शंकापछि subjonctif'],
        ['Emotions, reactions, nuance words', 'भावना, प्रतिक्रिया, सूक्ष्म शब्द'],
        [['Exprimer un sentiment', 'Expressing feelings', 'भावना व्यक्त गर्ने'], ['Le doute', 'Doubt: je doute que', 'शंका'], ['Indicatif ou subjonctif ?', 'Which mood?', 'कुन रूप?'], ['Nuancer', 'Softening: plutôt, assez', 'नरम पार्ने']]),
      u(28, 'Si j’avais su…', 'Regrets and past hypotheses', 'पछुतो र विगतको परिकल्पना', ['EO', 'EE'],
        ['Past conditional, si + plus-que-parfait, future perfect', 'विगत सशर्त, si + plus-que-parfait'],
        ['Regrets, reproaches, life choices', 'पछुतो, गुनासो, जीवनका छनोट'],
        [['Le conditionnel passé', 'I would have…', 'म … गर्ने थिएँ'], ['Si j’avais su', 'If I had known…', 'थाहा भएको भए'], ['Les regrets', 'Expressing regret', 'पछुतो'], ['Le futur antérieur', 'I will have done', 'गरिसकेको हुनेछु']]),
      u(29, 'Comprendre finement', 'TEF listening and reading strategies', 'TEF सुनाइ र पढाइ रणनीति', ['CO', 'CE'],
        ['Implicit meaning, tone, synonyms and paraphrase', 'लुकेको अर्थ, लय, पर्यायवाची'],
        ['Radio, interviews, articles, ads', 'रेडियो, अन्तर्वार्ता, लेख, विज्ञापन'],
        [['Le format CO / CE', 'TEF listening and reading format', 'TEF ढाँचा'], ['Repérer les pièges', 'Spotting traps', 'पासो चिन्ने'], ['Synonymes et reformulations', 'Paraphrase', 'पर्यायवाची'], ['Gérer le temps', 'Managing time', 'समय व्यवस्थापन']]),
      u(30, 'Écrire au TEF', 'TEF writing: section A and B', 'TEF लेखाइ: खण्ड A र B', ['EE'],
        ['Narrative past tenses (A), argument structure (B)', 'कथाका भूतकाल (A), तर्कको ढाँचा (B)'],
        ['News-story and opinion-letter phrase bank', 'समाचार र विचार पत्रका वाक्यांश'],
        [['Section A : le fait divers', 'Continue a news story (80 words)', 'समाचार कथा (८० शब्द)'], ['Section B : la lettre d’opinion', 'Opinion letter (200 words)', 'विचार पत्र (२०० शब्द)'], ['Les critères', 'How it is marked', 'अंक कसरी दिइन्छ'], ['Modèles', 'Model answers', 'नमुना उत्तर']]),
      u(31, 'Parler au TEF', 'TEF speaking: section A and B', 'TEF बोलाइ: खण्ड A र B', ['EO'],
        ['Question forms (A), persuasion and reformulation (B)', 'प्रश्नका रूप (A), मनाउने (B)'],
        ['Asking for information, convincing a friend', 'जानकारी सोध्ने, साथीलाई मनाउने'],
        [['Section A : obtenir des informations', 'Asking 10+ questions', '१०+ प्रश्न सोध्ने'], ['Section B : convaincre', 'Convincing a friend', 'साथीलाई मनाउने'], ['Gagner du temps', 'Fillers and strategies', 'समय जित्ने'], ['Modèles', 'Model answers', 'नमुना उत्तर']]),
      u(32, 'Examen blanc', 'Full TEF Canada mock exam', 'पूर्ण TEF Canada नमुना परीक्षा', ['CO', 'CE', 'EE', 'EO'],
        ['Review of all A1–B2 grammar', 'A1–B2 सबै व्याकरणको पुनरावलोकन'],
        ['Exam-day vocabulary and strategies', 'परीक्षाका शब्द र रणनीति'],
        [['Compréhension orale', 'Listening test', 'सुनाइ परीक्षा'], ['Compréhension écrite', 'Reading test', 'पढाइ परीक्षा'], ['Expression écrite', 'Writing test', 'लेखाइ परीक्षा'], ['Expression orale', 'Speaking test', 'बोलाइ परीक्षा']]),
    ],
  },
]

export interface LessonPath {
  level: Level
  unit: Unit
  ref: LessonRef
  /** 1-based position in the whole course */
  number: number
  lesson?: Lesson
}

/** Every lesson in course order, with its level and unit. */
export const allLessons: LessonPath[] = (() => {
  let n = 0
  return course.flatMap((level) =>
    level.units.flatMap((unit) => unit.lessons.map((ref) => ({ level, unit, ref, number: ++n, lesson: getLesson(ref.id) }))),
  )
})()

// Lessons that exist as files but aren't placed in the map still show up, at the end of A1.
for (const l of lessons) {
  if (!allLessons.some((p) => p.ref.id === l.id)) {
    const level = course[0]
    const unit = level.units[level.units.length - 1]
    const ref = { id: l.id, fr: l.title, en: l.titleEn, np: l.titleNp }
    unit.lessons.push(ref)
    allLessons.push({ level, unit, ref, number: allLessons.length + 1, lesson: l })
  }
}

export const findPath = (id: string) => allLessons.find((p) => p.ref.id === id)

/** Next / previous lesson that actually has content */
export function neighbours(id: string) {
  const ready = allLessons.filter((p) => p.lesson)
  const i = ready.findIndex((p) => p.ref.id === id)
  return { prev: i > 0 ? ready[i - 1] : undefined, next: i >= 0 ? ready[i + 1] : undefined }
}
