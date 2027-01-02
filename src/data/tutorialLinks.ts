// French Course › Tutorial links, grouped by skill. Each topic has trusted free websites, ready-made YouTube
// searches (always current, never a dead link), and the lessons on this site that teach it.
// Learners can save any link, or their own, into a topic: it is stored as a Resource tagged "topic:<id>".
import type { ResourceKind } from '../lib/store'

export interface TopicLink {
  title: string
  url: string
  kind: ResourceKind
  en: string
  np: string
}
export interface TopicSearch {
  q: string
  en: string
  np: string
}
export interface LinkTopic {
  id: string
  icon: string
  en: string
  np: string
  why: { en: string; np: string }
  lessons: { path: string; en: string; np: string }[]
  links: TopicLink[]
  searches: TopicSearch[]
}

export const topicTag = (id: string) => `topic:${id}`
export const youtubeSearch = (q: string) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`

export const LINK_TOPICS: LinkTopic[] = [
  {
    id: 'pronunciation',
    icon: '👄',
    en: 'Pronunciation & sounds',
    np: 'उच्चारण र आवाज',
    why: { en: 'Fix sounds early: bad habits get harder to change every month.', np: 'आवाज छिट्टै सुधार्नुहोस्: नराम्रो बानी हरेक महिना बदल्न गाह्रो हुन्छ।' },
    lessons: [
      { path: '/lesson/a1-alphabet', en: 'Alphabet and sounds', np: 'वर्णमाला र उच्चारण' },
      { path: '/lesson/a1-sons-nepalais', en: 'Pronunciation for Nepali speakers', np: 'नेपालीभाषीका लागि उच्चारण' },
      { path: '/my/unit/0.2', en: 'Reading rules: silent letters, contractions, linking', np: 'पढ्ने नियम: मौन अक्षर, छोट्याउने, जोड्ने' },
      { path: '/my/unit/0.4', en: 'Nose vowels: on, an, in, un, ien, oin', np: 'नाके स्वर: on, an, in, un, ien, oin' },
      { path: '/lesson/a1-liaison', en: 'Linking sounds (liaison)', np: 'आवाज जोड्ने (liaison)' },
      { path: '/practice/sounds', en: 'Pronunciation Lab (drills)', np: 'उच्चारण प्रयोगशाला (अभ्यास)' },
    ],
    links: [
      { title: 'Forvo', url: 'https://forvo.com/languages/fr/', kind: 'audio', en: 'Any word, said by real native speakers (France, Québec…).', np: 'कुनै पनि शब्द, वास्तविक मातृभाषीको आवाजमा।' },
      { title: 'YouGlish · French', url: 'https://youglish.com/french', kind: 'video', en: 'Type a word or phrase: hear it in hundreds of real YouTube clips.', np: 'शब्द टाइप गर्नुहोस्: सयौं वास्तविक YouTube क्लिपमा सुन्नुहोस्।' },
      { title: 'Le Point du FLE · Phonétique', url: 'https://www.lepointdufle.net/', kind: 'exercise', en: 'Huge free index of French exercises, with a big pronunciation section.', np: 'फ्रेन्च अभ्यासको ठूलो निःशुल्क सूची, उच्चारण खण्डसहित।' },
    ],
    searches: [
      { q: 'French u vs ou pronunciation', en: 'u vs ou (tu / tout)', np: 'u र ou (tu / tout)' },
      { q: 'how to pronounce the French R', en: 'The French R', np: 'फ्रेन्च R' },
      { q: 'French nasal vowels an on in', en: 'Nasal vowels', np: 'नाके स्वर' },
      { q: 'French e é è pronunciation difference', en: 'e, é, è', np: 'e, é, è' },
      { q: 'French liaison and enchaînement explained', en: 'Liaison & enchaînement', np: 'liaison र enchaînement' },
    ],
  },
  {
    id: 'spoken',
    icon: '🗣️',
    en: 'Spoken French & listening',
    np: 'बोलिने फ्रेन्च र सुनाइ',
    why: { en: 'The exam listening uses natural speed. Train your ear 15 minutes every day.', np: 'परीक्षाको सुनाइ स्वाभाविक गतिमा हुन्छ। हरेक दिन १५ मिनेट कान तालिम दिनुहोस्।' },
    lessons: [
      { path: '/lesson/a1-francais-parle', en: 'Spoken French: words that stick together', np: 'बोलिने फ्रेन्च: टाँसिने शब्द' },
      { path: '/exam/listening', en: 'Exam listening strategy', np: 'परीक्षा सुनाइ रणनीति' },
    ],
    links: [
      { title: 'TV5MONDE · Apprendre le français', url: 'https://apprendre.tv5monde.com/', kind: 'video', en: 'Short videos with exercises, sorted A1 → C1. Start here.', np: 'A1 → C1 स्तर अनुसार छोटा भिडियो र अभ्यास। यहाँबाट सुरु गर्नुहोस्।' },
      { title: 'RFI · Français facile', url: 'https://francaisfacile.rfi.fr/', kind: 'audio', en: 'News in easy French with transcripts (A2+).', np: 'लिखित पाठसहित सजिलो फ्रेन्चमा समाचार (A2+)।' },
      { title: 'Podcast Français Facile', url: 'https://www.podcastfrancaisfacile.com/', kind: 'audio', en: 'Everyday dialogues and DELF/TCF-style listening tests.', np: 'दैनिक संवाद र DELF/TCF शैलीका सुनाइ परीक्षा।' },
      { title: 'Coffee Break French', url: 'https://coffeebreaklanguages.com/coffeebreakfrench/', kind: 'audio', en: 'Step-by-step podcast for total beginners, explained in English.', np: 'सुरुवातीका लागि क्रमिक पोडकास्ट, अंग्रेजीमा व्याख्या।' },
      { title: 'InnerFrench', url: 'https://innerfrench.com/', kind: 'audio', en: 'Slow, clear podcast in French only (from late A2).', np: 'फ्रेन्चमा मात्र, बिस्तारै र स्पष्ट पोडकास्ट (A2 पछि)।' },
      { title: 'ICI OHdio (Radio-Canada)', url: 'https://ici.radio-canada.ca/ohdio', kind: 'audio', en: 'Canadian radio and podcasts: get used to the Québec accent.', np: 'क्यानडाली रेडियो र पोडकास्ट: क्युबेकको लवजमा बानी पार्नुहोस्।' },
      { title: 'Language Reactor', url: 'https://www.languagereactor.com/', kind: 'other', en: 'Browser add-on: French + English subtitles together on YouTube and Netflix.', np: 'ब्राउजर एड-अन: YouTube र Netflix मा फ्रेन्च + अंग्रेजी सबटाइटल सँगै।' },
    ],
    searches: [
      { q: 'slow French conversation for beginners A1', en: 'Slow conversations (A1)', np: 'बिस्तारै कुराकानी (A1)' },
      { q: 'Easy French street interviews', en: 'Street interviews with subtitles', np: 'सबटाइटलसहित सडक अन्तर्वार्ता' },
      { q: 'French shadowing practice beginner', en: 'Shadowing practice', np: 'छाया अभ्यास' },
      { q: 'Québec French accent explained', en: 'Understanding Québec French', np: 'क्युबेकको फ्रेन्च बुझ्ने' },
    ],
  },
  {
    id: 'grammar',
    icon: '🧩',
    en: 'Grammar',
    np: 'व्याकरण',
    why: { en: 'Learn one pattern, make 3 sentences about your life, then test yourself.', np: 'एउटा ढाँचा सिक्नुहोस्, आफ्नै जीवनबारे ३ वाक्य बनाउनुहोस्, अनि आफूलाई जाँच्नुहोस्।' },
    lessons: [
      { path: '/lesson/a1-grammaire-carte', en: 'Start here: the 10 kinds of words', np: 'यहाँबाट सुरु: शब्दका १० प्रकार' },
      { path: '/lesson/a1-etre-avoir', en: 'être and avoir', np: 'être र avoir' },
      { path: '/lesson/a1-articles', en: 'Articles: le, un, du', np: 'आर्टिकल: le, un, du' },
      { path: '/lesson/a1-negation', en: 'Saying no: ne … pas', np: 'नकारात्मक: ne … pas' },
    ],
    links: [
      { title: 'Lawless French', url: 'https://www.lawlessfrench.com/', kind: 'article', en: 'Clear grammar explanations in English, with free quizzes.', np: 'अंग्रेजीमा स्पष्ट व्याकरण व्याख्या र निःशुल्क क्विज।' },
      { title: 'Kwiziq French', url: 'https://french.kwiziq.com/', kind: 'exercise', en: 'Grammar lessons by CEFR level, with quizzes that find your weak points.', np: 'CEFR स्तर अनुसार व्याकरण र कमजोरी पत्ता लगाउने क्विज।' },
      { title: 'Bonjour de France', url: 'https://www.bonjourdefrance.com/', kind: 'exercise', en: 'Free grammar and vocabulary exercises by level.', np: 'स्तर अनुसार निःशुल्क व्याकरण र शब्द अभ्यास।' },
      { title: 'Le Conjugueur', url: 'https://leconjugueur.lefigaro.fr/', kind: 'exercise', en: 'Every verb in every tense.', np: 'हरेक क्रियापद, हरेक कालमा।' },
    ],
    searches: [
      { q: 'French subject pronouns être avoir beginner', en: 'Pronouns, être, avoir', np: 'सर्वनाम, être, avoir' },
      { q: 'French articles le la un une du de la explained', en: 'Articles', np: 'आर्टिकल' },
      { q: 'French adjective agreement and position', en: 'Adjectives', np: 'विशेषण' },
      { q: 'French relative pronouns qui que où', en: 'qui, que, où', np: 'qui, que, où' },
      { q: 'passé composé avoir être explained', en: 'Next step: the past tense', np: 'अर्को चरण: भूतकाल' },
    ],
  },
  {
    id: 'vocabulary',
    icon: '🗂️',
    en: 'Vocabulary & dictionaries',
    np: 'शब्द र शब्दकोश',
    why: { en: 'Learn 10 words a day, always with le / la and one example sentence.', np: 'हरेक दिन १० शब्द, सधैं le / la र एउटा उदाहरण वाक्यसहित।' },
    lessons: [
      { path: '/vocabulary', en: 'Vocabulary', np: 'शब्द भण्डार' },
      { path: '/words', en: 'My words (spaced review)', np: 'मेरा शब्द (दोहोर्याउने)' },
    ],
    links: [
      { title: 'WordReference', url: 'https://www.wordreference.com/enfr/', kind: 'book', en: 'Reliable dictionary with examples and a forum.', np: 'उदाहरणसहितको भरपर्दो शब्दकोश।' },
      { title: 'Reverso Context', url: 'https://context.reverso.net/translation/french-english/', kind: 'book', en: 'See a word inside hundreds of real sentences.', np: 'शब्दलाई सयौं वास्तविक वाक्यभित्र हेर्नुहोस्।' },
      { title: 'Larousse FR–EN', url: 'https://www.larousse.fr/dictionnaires/francais-anglais', kind: 'book', en: 'Classic French dictionary, with audio.', np: 'अडियोसहितको परम्परागत फ्रेन्च शब्दकोश।' },
      { title: 'Anki', url: 'https://apps.ankiweb.net/', kind: 'exercise', en: 'Free flashcard app with spaced repetition (PC and Android are free).', np: 'दोहोर्याउने प्रणालीसहितको निःशुल्क फ्ल्यासकार्ड एप।' },
    ],
    searches: [
      { q: '500 most common French words with pronunciation', en: 'Most common words', np: 'सबैभन्दा प्रचलित शब्द' },
      { q: 'French vocabulary daily life A1', en: 'Daily-life vocabulary', np: 'दैनिक जीवनका शब्द' },
    ],
  },
  {
    id: 'reading',
    icon: '📖',
    en: 'Reading',
    np: 'पढाइ',
    why: { en: 'Read easy texts you understand at 90%. Reading builds vocabulary fastest.', np: '९०% बुझिने सजिलो पाठ पढ्नुहोस्। पढाइले शब्द सबैभन्दा छिटो बढाउँछ।' },
    lessons: [{ path: '/exam/reading', en: 'Exam reading strategy', np: 'परीक्षा पढाइ रणनीति' }],
    links: [
      { title: '1jour1actu', url: 'https://www.1jour1actu.com/', kind: 'article', en: 'News written for children: short, simple, illustrated.', np: 'बालबालिकाका लागि लेखिएका समाचार: छोटा, सरल, चित्रसहित।' },
      { title: 'Vikidia', url: 'https://fr.vikidia.org/', kind: 'article', en: 'Encyclopedia in simple French (for young readers).', np: 'सरल फ्रेन्चमा विश्वकोश।' },
      { title: 'RFI · Journal en français facile', url: 'https://francaisfacile.rfi.fr/', kind: 'article', en: 'Read the transcript while you listen.', np: 'सुन्दै लिखित पाठ पढ्नुहोस्।' },
    ],
    searches: [{ q: 'French short stories for beginners with text', en: 'Short stories with text', np: 'पाठसहित छोटा कथा' }],
  },
  {
    id: 'writing',
    icon: '✍️',
    en: 'Writing',
    np: 'लेखाइ',
    why: { en: 'Write 5 sentences a day, check them, and copy the corrections by hand.', np: 'हरेक दिन ५ वाक्य लेख्नुहोस्, जाँच्नुहोस्, र सुधारिएको रूप हातले सार्नुहोस्।' },
    lessons: [
      { path: '/exam/writing', en: 'Exam writing strategy', np: 'परीक्षा लेखाइ रणनीति' },
      { path: '/practice/exam', en: 'Writing simulator with checker', np: 'जाँचसहितको लेखाइ सिमुलेटर' },
    ],
    links: [
      { title: 'LanguageTool', url: 'https://languagetool.org/', kind: 'exercise', en: 'Free grammar and spelling checker for French.', np: 'फ्रेन्चका लागि निःशुल्क व्याकरण र हिज्जे जाँच।' },
      { title: 'BonPatron', url: 'https://bonpatron.com/', kind: 'exercise', en: 'Checker made for learners: explains each mistake.', np: 'सिक्नेहरूका लागि बनेको जाँच: हरेक गल्ती बुझाउँछ।' },
    ],
    searches: [
      { q: 'TCF Canada expression écrite tâche 1 exemple', en: 'TCF writing task 1 examples', np: 'TCF लेखाइ कार्य १ नमुना' },
      { q: 'TEF Canada expression écrite section A exemple', en: 'TEF writing section A examples', np: 'TEF लेखाइ खण्ड A नमुना' },
    ],
  },
  {
    id: 'speaking',
    icon: '🎤',
    en: 'Speaking practice (online)',
    np: 'बोलाइ अभ्यास (अनलाइन)',
    why: { en: 'Speak with a real person at least once a week from month 2. Free options exist.', np: 'दोस्रो महिनादेखि हप्तामा कम्तीमा एक पटक वास्तविक मान्छेसँग बोल्नुहोस्। निःशुल्क विकल्प छन्।' },
    lessons: [
      { path: '/exam/speaking', en: 'Exam speaking strategy', np: 'परीक्षा बोलाइ रणनीति' },
      { path: '/practice?mode=speak', en: 'Practice › Speak', np: 'अभ्यास › बोल्ने' },
    ],
    links: [
      { title: 'Tandem', url: 'https://www.tandem.net/', kind: 'other', en: 'Free language exchange: you help with English, they help with French.', np: 'निःशुल्क भाषा आदानप्रदान: तपाईं अंग्रेजीमा, उनीहरू फ्रेन्चमा सहयोग।' },
      { title: 'HelloTalk', url: 'https://www.hellotalk.com/', kind: 'other', en: 'Chat and voice messages with French speakers; they correct you.', np: 'फ्रेन्चभाषीसँग च्याट र भ्वाइस म्यासेज; उनीहरूले सच्याउँछन्।' },
      { title: 'italki', url: 'https://www.italki.com/', kind: 'other', en: 'Paid 1-to-1 tutors; "community tutors" are cheaper. Search for TEF/TCF.', np: 'सशुल्क १-१ शिक्षक; "community tutor" सस्ता। TEF/TCF खोज्नुहोस्।' },
      { title: 'Preply', url: 'https://preply.com/', kind: 'other', en: 'Another tutor marketplace; many teachers specialise in TEF/TCF Canada.', np: 'अर्को शिक्षक बजार; धेरैले TEF/TCF Canada मा विशेषज्ञता राख्छन्।' },
    ],
    searches: [
      { q: 'TCF Canada expression orale tâche 2 exemple', en: 'TCF speaking task 2 examples', np: 'TCF बोलाइ कार्य २ नमुना' },
      { q: 'TEF Canada expression orale section A exemple', en: 'TEF speaking section A examples', np: 'TEF बोलाइ खण्ड A नमुना' },
      { q: 'se présenter en français A1', en: 'Introducing yourself', np: 'आफ्नो परिचय' },
    ],
  },
  {
    id: 'exam',
    icon: '🍁',
    en: 'TEF / TCF Canada',
    np: 'TEF / TCF Canada',
    why: { en: 'Know the format by heart before the test day: no surprises = more points.', np: 'परीक्षाअघि ढाँचा कण्ठ गर्नुहोस्: अचम्म नहुँदा = बढी अंक।' },
    lessons: [
      { path: '/exam', en: 'TEF / TCF Home', np: 'TEF / TCF गृहपृष्ठ' },
      { path: '/exam/tips', en: 'Pro tips & tricks', np: 'प्रो सुझाव र तरिका' },
    ],
    links: [
      { title: 'TCF Canada (official)', url: 'https://www.france-education-international.fr/test/tcf-canada', kind: 'article', en: 'Official format and sample questions.', np: 'आधिकारिक ढाँचा र नमुना प्रश्न।' },
      { title: 'TEF Canada (official)', url: 'https://www.lefrancaisdesaffaires.fr/', kind: 'article', en: 'Official publisher: format and practice material.', np: 'आधिकारिक प्रकाशक: ढाँचा र अभ्यास सामग्री।' },
      { title: 'CLB / NCLC levels', url: 'https://www.language.ca/', kind: 'article', en: 'What each NCLC level means.', np: 'हरेक NCLC स्तरको अर्थ।' },
    ],
    searches: [
      { q: 'TCF Canada compréhension orale entraînement', en: 'TCF listening practice', np: 'TCF सुनाइ अभ्यास' },
      { q: 'TEF Canada compréhension écrite entraînement', en: 'TEF reading practice', np: 'TEF पढाइ अभ्यास' },
    ],
  },
  {
    id: 'canada',
    icon: '🇨🇦',
    en: 'French in Canada & Québec',
    np: 'क्यानडा र क्युबेकमा फ्रेन्च',
    why: { en: 'Your future daily life: news, words and expressions used in Canada.', np: 'तपाईंको भविष्यको दैनिक जीवन: क्यानडामा प्रयोग हुने समाचार, शब्द र अभिव्यक्ति।' },
    lessons: [{ path: '/lesson/a1-francais-parle', en: 'Québec words you will hear', np: 'सुनिने क्युबेकका शब्द' }],
    links: [
      { title: 'ICI Radio-Canada', url: 'https://ici.radio-canada.ca/', kind: 'video', en: 'Canadian news in French: video, radio and articles.', np: 'फ्रेन्चमा क्यानडाली समाचार: भिडियो, रेडियो र लेख।' },
      { title: 'Vitrine linguistique (OQLF)', url: 'https://vitrinelinguistique.oqlf.gouv.qc.ca/', kind: 'book', en: 'Québec’s official language office: answers to grammar and word questions.', np: 'क्युबेकको आधिकारिक भाषा कार्यालय: व्याकरण र शब्दका प्रश्नको उत्तर।' },
    ],
    searches: [
      { q: 'Québec French expressions for beginners', en: 'Québec expressions', np: 'क्युबेकका अभिव्यक्ति' },
      { q: 'life in Montréal in French with subtitles', en: 'Daily life in Québec', np: 'क्युबेकमा दैनिक जीवन' },
    ],
  },
]
