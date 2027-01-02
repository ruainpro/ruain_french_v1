// Syllabus: from zero to NCLC 7 (TEF / TCF Canada), in 4 stages aligned with CEFR A1 → B2.
// Hours are cumulative guided-study estimates commonly used by French schools; your own pace will vary.
// Each item can be ticked on the Syllabus page. `lesson` links to a lesson that already exists in the app.

export interface Text {
  en: string
  np: string
}

export interface SyllabusItem extends Text {
  id: string
  /** Short French example (always explained by en / np) */
  fr?: string
  /** Lesson id in this app, or a word-list path like "/vocabulary/animaux" */
  lesson?: string
  link?: string
}

export interface Stage {
  id: string
  code: string
  nclc: string
  /** Level id in course.ts, for "Open lessons" */
  levelId: string
  months: string
  hours: string
  title: Text
  goal: Text
  canDo: SyllabusItem[]
  grammar: SyllabusItem[]
  vocab: SyllabusItem[]
  skills: { listening: Text; reading: Text; writing: Text; speaking: Text }
  exam: SyllabusItem[]
  checkpoint: SyllabusItem[]
}

export const weeklyRhythm: (Text & { min: number; icon: string })[] = [
  { icon: '📘', min: 15, en: 'New input: one grammar point or one vocabulary theme (a lesson section).', np: 'नयाँ कुरा: एउटा व्याकरण वा एउटा शब्द-विषय (पाठको एउटा खण्ड)।' },
  { icon: '⭐', min: 10, en: 'Review saved words (spaced repetition in Words).', np: 'सेभ गरिएका शब्द दोहोर्याउनुहोस् (Words मा)।' },
  { icon: '🎧', min: 15, en: 'Listening: an app exercise or a short French video/podcast at your level.', np: 'सुनाइ: एपको अभ्यास वा आफ्नो स्तरको छोटो फ्रेन्च भिडियो/पोडकास्ट।' },
  { icon: '📖', min: 10, en: 'Reading: a short text, ad or email. Underline words you don’t know.', np: 'पढाइ: छोटो लेख, विज्ञापन वा इमेल। नआउने शब्दमा रेखा तान्नुहोस्।' },
  { icon: '🗣️', min: 10, en: 'Output: say or write 5–10 sentences using today’s topic.', np: 'प्रयोग: आजको विषय प्रयोग गरेर ५–१० वाक्य बोल्नुहोस् वा लेख्नुहोस्।' },
]

export const stages: Stage[] = [
  {
    id: 'a1', code: 'A1', nclc: 'NCLC 1–2', levelId: 'a1', months: 'Months 1–3', hours: '≈ 80–100 h',
    title: { en: 'Foundations: survive in simple situations', np: 'आधार: सजिला अवस्थामा काम चलाउने' },
    goal: { en: 'Understand and use everyday expressions, introduce yourself, and handle numbers, dates and prices.', np: 'दैनिक अभिव्यक्ति बुझ्ने र प्रयोग गर्ने, आफ्नो परिचय दिने, र संख्या, मिति र मूल्य सम्हाल्ने।' },
    canDo: [
      { id: 'a1-c1', en: 'Introduce yourself: name, age, country, job, family.', np: 'आफ्नो परिचय: नाम, उमेर, देश, काम, परिवार।', fr: "Je m'appelle Rupesh. J'ai 30 ans. Je viens du Népal." },
      { id: 'a1-c2', en: 'Understand and say numbers, prices, dates, times and phone numbers.', np: 'संख्या, मूल्य, मिति, समय र फोन नम्बर बुझ्ने र भन्ने।', lesson: 'a1-nombres-systeme' },
      { id: 'a1-c3', en: 'Ask and answer simple questions about daily life.', np: 'दैनिक जीवनबारे सजिला प्रश्न सोध्ने र जवाफ दिने।' },
      { id: 'a1-c4', en: 'Read short notices, signs and ads.', np: 'छोटा सूचना, चिन्ह र विज्ञापन पढ्ने।' },
      { id: 'a1-c5', en: 'Write a short message of 30–50 words.', np: '३०–५० शब्दको छोटो सन्देश लेख्ने।' },
    ],
    grammar: [
      { id: 'a1-g1', en: 'Subject pronouns: je, tu, il, elle, nous, vous, ils, elles', np: 'कर्ता सर्वनाम: म, तिमी, ऊ, हामी, तपाईं, उनीहरू', fr: 'je · tu · il · elle · nous · vous · ils · elles', lesson: 'a1-pronoms-sujets' },
      { id: 'a1-g2', en: 'être (to be) and avoir (to have) in the present', np: 'être (हुनु) र avoir (छ/हुनु) वर्तमान कालमा', fr: "Je suis étudiant. J'ai un chat.", lesson: 'a1-etre-avoir' },
      { id: 'a1-g3', en: 'Articles and gender: le, la, les, un, une, des', np: 'आर्टिकल र लिङ्ग: le, la, les, un, une, des', fr: 'le chien, la vache, des animaux', lesson: 'a1-articles' },
      { id: 'a1-g4', en: 'Regular -er verbs in the present (parler, habiter, travailler)', np: '-er क्रियापद वर्तमानमा (parler, habiter, travailler)', fr: "J'habite à Toronto. Je travaille ici.", lesson: 'a1-verbes-er' },
      { id: 'a1-g5', en: 'Negation: ne … pas', np: 'नकारात्मक: ne … pas', fr: "Je ne parle pas bien français.", lesson: 'a1-negation' },
      { id: 'a1-g6', en: 'Questions: est-ce que, qui, où, quand, comment, combien, pourquoi', np: 'प्रश्न: est-ce que, को, कहाँ, कहिले, कसरी, कति, किन', fr: 'Où habitez-vous ? Combien ça coûte ?', lesson: 'a1-questions' },
      { id: 'a1-g7', en: 'Adjectives: agreement (grand / grande) and position', np: 'विशेषण: लिङ्ग-वचन मिलान (grand / grande) र स्थान', fr: 'un grand appartement, une petite maison', lesson: 'a1-adjectifs' },
      { id: 'a1-g8', en: 'Possessives: mon / ma / mes, ton, son, notre, votre, leur', np: 'स्वामित्व: मेरो, तिम्रो, उसको, हाम्रो, तपाईंको', fr: 'mon frère, ma sœur, mes parents', lesson: 'a1-possessifs' },
      { id: 'a1-g9', en: 'aller, faire, venir + near future: aller + verb', np: 'aller, faire, venir र नजिकको भविष्य: aller + क्रिया', fr: 'Je vais travailler demain.', lesson: 'a1-aller-faire' },
      { id: 'a1-g10', en: 'il y a (there is / are) and prepositions of place', np: 'il y a (छ/छन्) र स्थान बताउने शब्द', fr: 'Il y a un parc à côté de la gare.', lesson: 'a1-prepositions' },
    ],
    vocab: [
      { id: 'a1-v1', en: 'Greetings and politeness', np: 'अभिवादन र शिष्टता', fr: "Bonjour, merci, s'il vous plaît" },
      { id: 'a1-v2', en: 'Numbers 0 to 1 000 000, prices, phone numbers', np: 'संख्या ० देखि १० लाख, मूल्य, फोन नम्बर', lesson: 'a1-nombres-systeme' },
      { id: 'a1-v3', en: 'Days, months, dates and time', np: 'बार, महिना, मिति र समय' },
      { id: 'a1-v4', en: 'Personal information: name, address, nationality, job', np: 'व्यक्तिगत विवरण: नाम, ठेगाना, राष्ट्रियता, काम' },
      { id: 'a1-v5', en: 'Family and people', np: 'परिवार र मानिस' },
      { id: 'a1-v6', en: 'Food, shopping and the café', np: 'खाना, किनमेल र क्याफे' },
      { id: 'a1-v7', en: 'Home, rooms and furniture', np: 'घर, कोठा र फर्निचर' },
      { id: 'a1-v8', en: 'City, directions and transport', np: 'सहर, बाटो र यातायात' },
      { id: 'a1-v9', en: 'Animals, colours, clothes, weather', np: 'जनावर, रङ, लुगा, मौसम', link: '/vocabulary/animaux' },
    ],
    skills: {
      listening: { en: 'Short, slow dialogues and announcements. Focus on numbers, times and prices.', np: 'छोटा, बिस्तारै बोलिएका संवाद र सूचना। संख्या, समय र मूल्यमा ध्यान।' },
      reading: { en: 'Signs, menus, short ads and simple emails.', np: 'चिन्ह, मेनु, छोटा विज्ञापन र सजिला इमेल।' },
      writing: { en: 'Forms and short messages (30–50 words): invite, thank, inform.', np: 'फारम र छोटा सन्देश (३०–५० शब्द): निम्तो, धन्यवाद, जानकारी।' },
      speaking: { en: 'Present yourself for 1 minute. Ask simple questions.', np: '१ मिनेट आफ्नो परिचय। सजिला प्रश्न सोध्ने।' },
    },
    exam: [
      { id: 'a1-e1', en: 'Listening: catch numbers, dates and prices in announcements.', np: 'सुनाइ: सूचनामा संख्या, मिति र मूल्य बुझ्ने।', lesson: 'a1-nombres-vie' },
      { id: 'a1-e2', en: 'Speaking (TCF task 1): a 2-minute self-introduction, ready by heart.', np: 'बोलाइ (TCF काम १): २ मिनेटको आफ्नो परिचय, कण्ठ गरेर तयार।' },
    ],
    checkpoint: [
      { id: 'a1-k1', en: 'Introduce yourself for 1 minute without notes.', np: 'टिपोट बिना १ मिनेट आफ्नो परिचय दिनुहोस्।' },
      { id: 'a1-k2', en: 'Write a 50-word message about your weekend.', np: 'आफ्नो सप्ताहान्तबारे ५० शब्दको सन्देश लेख्नुहोस्।' },
      { id: 'a1-k3', en: 'Score 70% or more on the A1 level test.', np: 'A1 स्तर परीक्षामा ७०% वा बढी ल्याउनुहोस्।', link: '/practice?scope=level&id=a1&mode=mock' },
    ],
  },
  {
    id: 'a2', code: 'A2', nclc: 'NCLC 3–4', levelId: 'a2', months: 'Months 4–6', hours: '≈ 180–200 h total',
    title: { en: 'Everyday life: past, plans and routines', np: 'दैनिक जीवन: विगत, योजना र दिनचर्या' },
    goal: { en: 'Talk about the past and the future, describe people and places, and manage routine tasks like appointments and renting.', np: 'विगत र भविष्यबारे कुरा गर्ने, मानिस र ठाउँको वर्णन गर्ने, र भेटघाट, घरभाडा जस्ता काम सम्हाल्ने।' },
    canDo: [
      { id: 'a2-c1', en: 'Tell what you did last weekend or on a trip.', np: 'गएको सप्ताहान्त वा यात्रामा के गर्नुभयो भन्ने।' },
      { id: 'a2-c2', en: 'Describe your home, your city and the people you know.', np: 'आफ्नो घर, सहर र चिनेका मानिसको वर्णन गर्ने।' },
      { id: 'a2-c3', en: 'Make an appointment, ask for information, buy a ticket.', np: 'भेट मिलाउने, जानकारी सोध्ने, टिकट किन्ने।' },
      { id: 'a2-c4', en: 'Understand the main point of short, clear announcements.', np: 'छोटा, स्पष्ट सूचनाको मुख्य कुरा बुझ्ने।' },
      { id: 'a2-c5', en: 'Write an email of 80–120 words to a friend or landlord.', np: 'साथी वा घरबेटीलाई ८०–१२० शब्दको इमेल लेख्ने।' },
    ],
    grammar: [
      { id: 'a2-g1', en: 'Past tense (passé composé) with avoir and être', np: 'भूतकाल (passé composé): avoir र être सँग', fr: "J'ai travaillé. Je suis allé au Canada." },
      { id: 'a2-g2', en: 'Imperfect (imparfait) for descriptions and habits in the past', np: 'अपूर्ण भूतकाल (imparfait): विगतको वर्णन र बानी', fr: "Quand j'étais petit, j'habitais à Pokhara." },
      { id: 'a2-g3', en: 'Reflexive verbs: daily routine', np: 'आफैंतिर फर्किने क्रिया: दैनिक दिनचर्या', fr: 'Je me lève à 6 heures.' },
      { id: 'a2-g4', en: 'Future tense (futur simple)', np: 'भविष्य काल (futur simple)', fr: "L'année prochaine, j'habiterai à Montréal." },
      { id: 'a2-g5', en: 'Comparisons: plus … que, moins … que, aussi … que, le plus', np: 'तुलना: भन्दा बढी, भन्दा कम, जत्तिकै, सबैभन्दा', fr: 'Montréal est plus grand que Québec.' },
      { id: 'a2-g6', en: 'Object pronouns: le, la, les, lui, leur', np: 'कर्म सर्वनाम: le, la, les, lui, leur', fr: 'Je le vois. Je lui parle.' },
      { id: 'a2-g7', en: 'pouvoir, vouloir, devoir + il faut', np: 'सक्नु, चाहनु, पर्नु + il faut (पर्छ)', fr: 'Il faut réserver. Je peux venir ?' },
      { id: 'a2-g8', en: 'Relative pronouns qui and que', np: 'सम्बन्धवाचक qui र que', fr: "C'est l'homme qui travaille avec moi.", lesson: 'a1-relatifs' },
      { id: 'a2-g9', en: 'Time words: depuis, il y a, pendant, déjà, jamais', np: 'समय बताउने शब्द: देखि, अघि, भरि, पहिल्यै, कहिल्यै', fr: "J'apprends le français depuis 3 mois." },
    ],
    vocab: [
      { id: 'a2-v1', en: 'Daily routine and free time', np: 'दैनिक दिनचर्या र फुर्सद' },
      { id: 'a2-v2', en: 'Work, jobs and the workplace', np: 'काम, पेशा र कार्यस्थल' },
      { id: 'a2-v3', en: 'Housing: renting, ads, problems', np: 'घर: भाडा, विज्ञापन, समस्या' },
      { id: 'a2-v4', en: 'Health, body and the doctor', np: 'स्वास्थ्य, शरीर र डाक्टर' },
      { id: 'a2-v5', en: 'Travel, holidays and weather', np: 'यात्रा, बिदा र मौसम' },
      { id: 'a2-v6', en: 'Services: bank, post office, phone plans', np: 'सेवा: बैंक, हुलाक, फोन प्लान' },
      { id: 'a2-v7', en: 'Life in Canada: transport, shopping, public services', np: 'क्यानडामा जीवन: यातायात, किनमेल, सरकारी सेवा' },
    ],
    skills: {
      listening: { en: 'Short conversations, voicemail messages, station announcements.', np: 'छोटा कुराकानी, भ्वाइसमेल, स्टेसनका सूचना।' },
      reading: { en: 'Emails, short articles, ads for flats and jobs.', np: 'इमेल, छोटा लेख, घर र जागिरका विज्ञापन।' },
      writing: { en: 'Emails and messages of 60–120 words (TCF task 1 style).', np: '६०–१२० शब्दका इमेल र सन्देश (TCF काम १ शैली)।' },
      speaking: { en: 'Ask questions to get information; tell a past event for 2 minutes.', np: 'जानकारी लिन प्रश्न सोध्ने; विगतको घटना २ मिनेट भन्ने।' },
    },
    exam: [
      { id: 'a2-e1', en: 'Writing (TCF task 1): a 60–120-word message: invite, describe, inform.', np: 'लेखाइ (TCF काम १): ६०–१२० शब्दको सन्देश: निम्तो, वर्णन, जानकारी।' },
      { id: 'a2-e2', en: 'Speaking (TCF task 2 / TEF section A): ask 8–10 questions to get information.', np: 'बोलाइ (TCF काम २ / TEF खण्ड A): जानकारी लिन ८–१० प्रश्न सोध्ने।' },
    ],
    checkpoint: [
      { id: 'a2-k1', en: 'Talk for 2 minutes about your last holiday (past tense).', np: 'आफ्नो पछिल्लो बिदाबारे २ मिनेट बोल्नुहोस् (भूतकाल)।' },
      { id: 'a2-k2', en: 'Write a 100-word email to a landlord about a problem.', np: 'घरबेटीलाई समस्याबारे १०० शब्दको इमेल लेख्नुहोस्।' },
      { id: 'a2-k3', en: 'Score 70% or more on the A2 level test.', np: 'A2 स्तर परीक्षामा ७०% वा बढी।', link: '/practice?scope=level&id=a2&mode=mock' },
    ],
  },
  {
    id: 'b1', code: 'B1', nclc: 'NCLC 5–6', levelId: 'b1', months: 'Months 7–11', hours: '≈ 350–400 h total',
    title: { en: 'TARGET 1 · NCLC 5: opinions, stories and work', np: 'लक्ष्य १ · NCLC 5: विचार, कथा र काम' },
    goal: { en: 'Give and explain your opinion, tell stories, and handle most situations at work and in daily life. This is the level for most CEC TEER 2–3 needs (NCLC 5).', np: 'आफ्नो विचार दिने र कारण बुझाउने, कथा भन्ने, र काम तथा दैनिक जीवनका धेरै अवस्था सम्हाल्ने। CEC TEER 2–3 का लागि (NCLC 5) यही स्तर।' },
    canDo: [
      { id: 'b1-c1', en: 'Give your opinion and support it with 2–3 reasons.', np: 'आफ्नो विचार दिनुहोस् र २–३ कारणले पुष्टि गर्नुहोस्।' },
      { id: 'b1-c2', en: 'Tell a story or experience with a clear beginning, middle and end.', np: 'सुरु, बीच र अन्त्य स्पष्ट भएको कथा वा अनुभव भन्नुहोस्।' },
      { id: 'b1-c3', en: 'Understand the main points of radio or TV on familiar topics.', np: 'परिचित विषयमा रेडियो वा टिभीका मुख्य कुरा बुझ्नुहोस्।' },
      { id: 'b1-c4', en: 'Write a structured text of 150–200 words with connectors.', np: 'जोड्ने शब्द सहित १५०–२०० शब्दको व्यवस्थित लेख लेख्नुहोस्।' },
      { id: 'b1-c5', en: 'Handle a job interview and workplace conversations.', np: 'जागिरको अन्तर्वार्ता र कार्यस्थलको कुराकानी सम्हाल्नुहोस्।' },
    ],
    grammar: [
      { id: 'b1-g1', en: 'Past tense vs imperfect: which one, and why', np: 'passé composé कि imparfait: कुन र किन', fr: 'Je dormais quand le téléphone a sonné.' },
      { id: 'b1-g2', en: 'Pluperfect (plus-que-parfait)', np: 'पूर्ण भूतकाल (plus-que-parfait)', fr: "J'avais déjà mangé quand il est arrivé." },
      { id: 'b1-g3', en: 'Conditional: politeness and wishes', np: 'सशर्त: शिष्टता र इच्छा', fr: 'Je voudrais un rendez-vous. Ce serait bien.' },
      { id: 'b1-g4', en: 'If-sentences: si + present / si + imparfait → conditional', np: 'यदि वाक्य: si + वर्तमान / si + imparfait → सशर्त', fr: "Si j'avais le temps, je voyagerais." },
      { id: 'b1-g5', en: 'Subjunctive (intro): il faut que, je veux que', np: 'subjonctif (सुरुवात): il faut que, je veux que', fr: 'Il faut que tu viennes.' },
      { id: 'b1-g6', en: 'Pronouns y and en; two pronouns together', np: 'y र en सर्वनाम; दुई सर्वनाम सँगै', fr: "J'y vais. J'en ai deux. Je le lui donne." },
      { id: 'b1-g7', en: 'Relative pronouns dont and où', np: 'सम्बन्धवाचक dont र où', fr: "La ville où j'habite. Le livre dont je parle." },
      { id: 'b1-g8', en: 'Reported speech (present)', np: 'अप्रत्यक्ष कथन (वर्तमान)', fr: 'Il dit qu\'il est fatigué.' },
      { id: 'b1-g9', en: 'Connectors: parce que, donc, cependant, pourtant, grâce à, à cause de', np: 'जोड्ने शब्द: किनभने, त्यसैले, तर, तैपनि, को कारणले', fr: 'Il pleut, donc je reste. Cependant…' },
    ],
    vocab: [
      { id: 'b1-v1', en: 'Work and careers: CV, interview, colleagues', np: 'काम र करियर: CV, अन्तर्वार्ता, सहकर्मी' },
      { id: 'b1-v2', en: 'Education and training', np: 'शिक्षा र तालिम' },
      { id: 'b1-v3', en: 'News and media', np: 'समाचार र सञ्चार माध्यम' },
      { id: 'b1-v4', en: 'Environment and city life', np: 'वातावरण र सहरी जीवन' },
      { id: 'b1-v5', en: 'Technology and the internet', np: 'प्रविधि र इन्टरनेट' },
      { id: 'b1-v6', en: 'Immigration and paperwork: permits, documents, forms', np: 'अध्यागमन र कागजपत्र: अनुमति, कागजात, फारम' },
      { id: 'b1-v7', en: 'Feelings, opinions and agreement / disagreement', np: 'भावना, विचार र सहमति / असहमति' },
    ],
    skills: {
      listening: { en: 'Radio interviews, news summaries, voicemails at normal speed.', np: 'रेडियो अन्तर्वार्ता, समाचार सारांश, सामान्य गतिका भ्वाइसमेल।' },
      reading: { en: 'Newspaper articles, opinion pieces, official letters.', np: 'पत्रिकाका लेख, विचार लेख, आधिकारिक पत्र।' },
      writing: { en: 'Blog posts and letters of 120–200 words that tell and judge an experience.', np: 'अनुभव भन्ने र मूल्याङ्कन गर्ने १२०–२०० शब्दका ब्लग र पत्र।' },
      speaking: { en: 'Give your point of view for 3–4 minutes and answer follow-up questions.', np: '३–४ मिनेट आफ्नो दृष्टिकोण दिने र थप प्रश्नको जवाफ दिने।' },
    },
    exam: [
      { id: 'b1-e1', en: 'Writing (TCF task 2): an article or blog post of 120–150 words.', np: 'लेखाइ (TCF काम २): १२०–१५० शब्दको लेख वा ब्लग।' },
      { id: 'b1-e2', en: 'Writing (TEF section A): continue a news story (at least 80 words).', np: 'लेखाइ (TEF खण्ड A): समाचार कथा अघि बढाउने (कम्तीमा ८० शब्द)।' },
      { id: 'b1-e3', en: 'Speaking (TCF task 3): give and defend your opinion on a topic.', np: 'बोलाइ (TCF काम ३): विषयमा आफ्नो विचार दिने र बचाउ गर्ने।' },
    ],
    checkpoint: [
      { id: 'b1-k1', en: 'Speak for 3 minutes: "Is it better to live in a big city or a small town?"', np: '३ मिनेट बोल्नुहोस्: "ठूलो सहर कि सानो सहरमा बस्नु राम्रो?"' },
      { id: 'b1-k2', en: 'Write a 180-word opinion text with at least 5 connectors.', np: 'कम्तीमा ५ जोड्ने शब्द सहित १८० शब्दको विचार लेख लेख्नुहोस्।' },
      { id: 'b1-k3', en: 'Score 65% or more on a timed mock of the B1 lessons.', np: 'B1 पाठहरूको समय सहितको नमुना परीक्षामा ६५% वा बढी।', link: '/practice?scope=level&id=b1&mode=mock' },
    ],
  },
  {
    id: 'b2', code: 'B2', nclc: 'NCLC 7+', levelId: 'b2', months: 'Months 12–16', hours: '≈ 550–650 h total',
    title: { en: 'TARGET 2 · NCLC 7: argue, persuade, exam ready', np: 'लक्ष्य २ · NCLC 7: तर्क, मनाउने, परीक्षाका लागि तयार' },
    goal: { en: 'Argue clearly, understand complex speech and texts, and pass every part of TEF / TCF Canada at NCLC 7 or higher.', np: 'स्पष्ट तर्क गर्ने, जटिल बोली र लेख बुझ्ने, र TEF / TCF Canada का सबै भागमा NCLC 7 वा माथि ल्याउने।' },
    canDo: [
      { id: 'b2-c1', en: 'Argue for and against, and persuade someone to change their mind.', np: 'पक्ष र विपक्षमा तर्क गर्ने, र कसैलाई मन बदल्न मनाउने।' },
      { id: 'b2-c2', en: 'Understand long talks and debates at natural speed.', np: 'प्राकृतिक गतिका लामा भाषण र बहस बुझ्ने।' },
      { id: 'b2-c3', en: 'Write a clear argumentative text of 200–250 words.', np: '२००–२५० शब्दको स्पष्ट तर्कपूर्ण लेख लेख्ने।' },
      { id: 'b2-c4', en: 'Speak fluently for 5+ minutes without long pauses.', np: 'लामो रोकावट बिना ५+ मिनेट धाराप्रवाह बोल्ने।' },
    ],
    grammar: [
      { id: 'b2-g1', en: 'Subjunctive in full: doubt, wishes, bien que, pour que, avant que', np: 'subjonctif पूर्ण: शंका, इच्छा, bien que, pour que, avant que', fr: 'Bien qu\'il soit tard, je continue.' },
      { id: 'b2-g2', en: 'Past conditional and si + plus-que-parfait', np: 'भूत सशर्त र si + plus-que-parfait', fr: "Si j'avais su, je serais venu." },
      { id: 'b2-g3', en: 'Reported speech in the past (sequence of tenses)', np: 'भूतकालमा अप्रत्यक्ष कथन (कालको मिलान)', fr: 'Il a dit qu\'il viendrait.' },
      { id: 'b2-g4', en: 'Advanced connectors: en revanche, néanmoins, par conséquent, d\'une part… d\'autre part', np: 'उच्च जोड्ने शब्द: अर्कोतर्फ, तैपनि, फलस्वरूप, एकातिर… अर्कोतिर', fr: "D'une part…, d'autre part… Par conséquent…" },
      { id: 'b2-g5', en: 'Relative pronouns lequel, auquel, duquel', np: 'सम्बन्धवाचक lequel, auquel, duquel', fr: 'Le projet auquel je participe…' },
      { id: 'b2-g6', en: 'Gerund and present participle', np: 'gérondif र वर्तमान कृदन्त', fr: 'En travaillant, il a appris le français.' },
      { id: 'b2-g7', en: 'Emphasis and nuance: c\'est … qui / que, nominalisation', np: 'जोड र सूक्ष्मता: c\'est … qui / que, नामीकरण', fr: "C'est la santé qui compte le plus." },
      { id: 'b2-g8', en: 'Formal vs informal register (tu / vous, letter style)', np: 'औपचारिक र अनौपचारिक शैली (tu / vous, पत्रको शैली)', fr: 'Madame, Monsieur, … Cordialement' },
    ],
    vocab: [
      { id: 'b2-v1', en: 'Society debates: work–life balance, remote work, technology', np: 'सामाजिक बहस: काम–जीवन सन्तुलन, घरबाट काम, प्रविधि' },
      { id: 'b2-v2', en: 'Environment, health and education policies', np: 'वातावरण, स्वास्थ्य र शिक्षा नीति' },
      { id: 'b2-v3', en: 'Immigration, integration and multicultural life', np: 'अध्यागमन, घुलमिल र बहुसांस्कृतिक जीवन' },
      { id: 'b2-v4', en: 'Argument vocabulary: advantages, drawbacks, consequences', np: 'तर्कका शब्द: फाइदा, बेफाइदा, परिणाम' },
      { id: 'b2-v5', en: 'Canadian French you will hear: courriel, fin de semaine, magasiner, dépanneur', np: 'सुनिने क्यानडाली फ्रेन्च: courriel (इमेल), fin de semaine (सप्ताहान्त), magasiner (किनमेल), dépanneur (सानो पसल)' },
    ],
    skills: {
      listening: { en: 'Debates, documentaries, Radio-Canada news at natural speed.', np: 'बहस, वृत्तचित्र, प्राकृतिक गतिमा Radio-Canada समाचार।' },
      reading: { en: 'Long articles with opinions, reports, formal letters.', np: 'विचार सहितका लामा लेख, प्रतिवेदन, औपचारिक पत्र।' },
      writing: { en: 'Argumentative texts of 200–250 words; compare two points of view.', np: '२००–२५० शब्दका तर्कपूर्ण लेख; दुई दृष्टिकोणको तुलना।' },
      speaking: { en: 'Persuade and argue for 5–10 minutes; react to objections.', np: '५–१० मिनेट मनाउने र तर्क गर्ने; विरोधको जवाफ दिने।' },
    },
    exam: [
      { id: 'b2-e1', en: 'Writing (TCF task 3): compare two opinions and give yours (120–180 words).', np: 'लेखाइ (TCF काम ३): दुई विचार तुलना गरी आफ्नो दिने (१२०–१८० शब्द)।' },
      { id: 'b2-e2', en: 'Writing (TEF section B): argue in a letter or text (at least 200 words).', np: 'लेखाइ (TEF खण्ड B): पत्र वा लेखमा तर्क गर्ने (कम्तीमा २०० शब्द)।' },
      { id: 'b2-e3', en: 'Speaking (TEF section B): persuade a friend in 10 minutes.', np: 'बोलाइ (TEF खण्ड B): १० मिनेटमा साथीलाई मनाउने।' },
      { id: 'b2-e4', en: 'One full timed mock exam every week for the last 6–8 weeks.', np: 'अन्तिम ६–८ हप्ता हरेक हप्ता एउटा पूर्ण समय सहितको नमुना परीक्षा।' },
    ],
    checkpoint: [
      { id: 'b2-k1', en: 'Pass a full mock test in real time at NCLC 7 level in all four parts.', np: 'वास्तविक समयमा पूर्ण नमुना परीक्षा चारै भागमा NCLC 7 स्तरमा पास गर्नुहोस्।' },
      { id: 'b2-k2', en: 'Book your TEF / TCF Canada date (6–8 weeks ahead).', np: 'TEF / TCF Canada को मिति बुक गर्नुहोस् (६–८ हप्ता अघि)।', link: '/exam/test-day' },
    ],
  },
]

export const allSyllabusIds = stages.flatMap((s) => [...s.canDo, ...s.grammar, ...s.vocab, ...s.exam, ...s.checkpoint].map((i) => i.id))
