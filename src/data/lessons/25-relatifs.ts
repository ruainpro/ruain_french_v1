// Essential grammar › Relative pronouns qui, que, où (A1 → A2 bridge): join two sentences.
// Nepali does this with a participle BEFORE the noun (यहाँ काम गर्ने मानिस); French puts it AFTER (l’homme qui travaille ici).
import type { Lesson } from '../../types'

const lesson: Lesson = {
  id: 'a1-relatifs',
  number: 25,
  title: 'Qui, que, où : les pronoms relatifs',
  titleEn: 'who, which, where: joining sentences (qui, que, où)',
  titleNp: 'जो, जुन, जहाँ: वाक्य जोड्ने (qui, que, où)',
  level: 'A1',
  activity: 'grammar',
  cover: '🪢👤🏠',
  minutes: 25,
  goals: [
    'Qui: join with qui when a verb follows (l’homme qui travaille)',
    'Que: join with que when a subject follows (le livre que je lis)',
    'Où: join a place or a time (la ville où j’habite)',
    'Comparer: see why Nepali puts this part before the noun',
  ],
  goalsNp: [
    'पछि क्रिया आए qui ले जोड्न (l’homme qui travaille)',
    'पछि कर्ता आए que ले जोड्न (le livre que je lis)',
    'ठाउँ वा समय जोड्न: où (la ville où j’habite)',
    'नेपालीमा यो भाग नामअघि किन आउँछ बुझ्न',
  ],
  sections: [
    {
      kind: 'compare',
      title: 'Deux phrases → une phrase',
      titleEn: 'Two sentences → one sentence',
      titleNp: 'दुई वाक्य → एउटा वाक्य',
      intro: 'A relative pronoun avoids repeating a noun. It is a bridge to A2, and it instantly makes your writing sound more natural.',
      introNp: 'सम्बन्धवाचक सर्वनामले नाम दोहोर्याउनबाट जोगाउँछ। यो A2 तर्फको पुल हो, र तपाईंको लेखलाई तुरुन्तै स्वाभाविक बनाउँछ।',
      rows: [
        { fr: "J'ai un ami. Il habite à Québec. → J'ai un ami qui habite à Québec.", en: 'I have a friend who lives in Quebec City.', np: 'मेरो क्युबेकमा बस्ने एउटा साथी छ।', note: 'Nepali: क्युबेकमा बस्ने साथी, the description comes BEFORE the noun. French: un ami qui habite à Québec, the description comes AFTER, joined by qui.', noteNp: 'नेपाली: क्युबेकमा बस्ने साथी, वर्णन नामअघि। फ्रेन्च: un ami qui habite à Québec, वर्णन पछि, qui ले जोडिएको।' },
        { fr: "C'est le livre. Je lis ce livre. → C'est le livre que je lis.", en: 'It is the book (that) I am reading.', np: 'यो मैले पढिरहेको किताब हो।', note: 'English can drop "that"; French can NEVER drop que.', noteNp: 'अंग्रेजीमा "that" छुट्न सक्छ; फ्रेन्चमा que कहिल्यै छुट्दैन।' },
        { fr: "C'est la ville. J'habite dans cette ville. → C'est la ville où j'habite.", en: 'It is the city where I live.', np: 'यो म बस्ने सहर हो।' },
      ],
    },
    {
      kind: 'table',
      title: 'Qui, que, où',
      titleEn: 'The 3-second test: qui or que?',
      titleNp: '३ सेकेन्डको जाँच: qui कि que?',
      intro: 'Look at the word right AFTER the gap. Verb → qui. Subject (je, tu, il, Marie…) → que.',
      introNp: 'खाली ठाउँपछिको शब्द हेर्नुहोस्। क्रिया → qui। कर्ता (je, tu, il, Marie…) → que।',
      simple: {
        emoji: '🔍',
        en: 'qui is the subject of the next verb: l’homme QUI parle (the man is the one who speaks). que is the object: l’homme QUE je connais (I know him). que → qu’ before a vowel; qui never changes.',
        np: 'qui अर्को क्रियाको कर्ता हो: l’homme QUI parle (बोल्ने मानिस नै)। que कर्म हो: l’homme QUE je connais (मैले चिनेको मानिस)। स्वरअघि que → qu’; qui कहिल्यै बदलिँदैन।',
      },
      formula: ['noun + qui + verb', 'noun + que + subject + verb'],
      items: [
        { fr: "la femme qui travaille ici", say: 'la fam kee tra-vy ee-see', en: 'the woman who works here (qui + verb)', np: 'यहाँ काम गर्ने महिला (qui + क्रिया)' },
        { fr: 'le bus qui va au centre', say: 'luh büs kee va o sontr', en: 'the bus that goes downtown', np: 'सहरको केन्द्र जाने बस' },
        { fr: "le film que je regarde", say: 'luh feelm kuh zhuh ruh-gard', en: 'the film (that) I am watching (que + subject)', np: 'मैले हेरिरहेको फिल्म (que + कर्ता)' },
        { fr: "la langue qu'elle parle", say: 'la long kel parl', en: "the language (that) she speaks (qu' before a vowel)", np: 'उनले बोल्ने भाषा (स्वरअघि qu’)' },
        { fr: "le pays où je suis né", say: 'luh pay-ee oo zhuh swee nay', en: 'the country where I was born (où = place)', np: 'म जन्मेको देश (où = ठाउँ)' },
        { fr: "le jour où je suis arrivé", say: 'luh zhoor oo zhuh swee za-ree-vay', en: 'the day (when) I arrived (où = time too!)', np: 'म आइपुगेको दिन (où = समय पनि!)' },
      ],
      rule: 'Do not confuse: « Qui parle ? » (question: who is speaking?) and « l’homme qui parle » (relative: the man who is speaking).',
      ruleNp: 'नझुक्किनुहोस्: « Qui parle ? » (प्रश्न: को बोल्दैछ?) र « l’homme qui parle » (सम्बन्धवाचक: बोलिरहेको मानिस)।',
    },
    {
      kind: 'parse',
      title: 'Trouvez le relatif',
      titleEn: 'Spot the relative pronoun',
      titleNp: 'सम्बन्धवाचक सर्वनाम पत्ता लगाउनुहोस्',
      intro: 'Indigo = relative pronoun. Look at what follows it: a verb (qui) or a subject (que).',
      introNp: 'नीलो-बैजनी = सम्बन्धवाचक सर्वनाम। त्यसपछि के आउँछ हेर्नुहोस्: क्रिया (qui) वा कर्ता (que)।',
      sentences: [
        { words: [["J'", 'pronoun'], ['ai', 'verb'], ['une', 'article'], ['amie', 'noun'], ['qui', 'rel'], ['parle', 'verb'], ['népali.', 'noun']], en: 'I have a friend who speaks Nepali.', np: 'मेरी नेपाली बोल्ने एउटी साथी छिन्।' },
        { words: [['C’', 'pronoun'], ['est', 'verb'], ['le', 'article'], ['gâteau', 'noun'], ['que', 'rel'], ['ma', 'det'], ['mère', 'noun'], ['prépare.', 'verb']], en: 'It is the cake (that) my mother makes.', np: 'यो मेरी आमाले बनाउने केक हो।' },
        { words: [['Montréal', 'noun'], ['est', 'verb'], ['la', 'article'], ['ville', 'noun'], ['où', 'rel'], ['je', 'pronoun'], ['travaille.', 'verb']], en: 'Montreal is the city where I work.', np: 'मोन्ट्रियल म काम गर्ने सहर हो।' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Quiz',
      titleEn: 'qui, que or où?',
      titleNp: 'qui, que कि où?',
      questions: [
        { question: "C'est le professeur ___ enseigne le français.", answer: 'qui', options: ['qui', 'que', 'où', "qu'"], why: 'A verb follows (enseigne) → qui.', whyNp: 'पछि क्रिया (enseigne) → qui।' },
        { question: "C'est la voiture ___ j'achète.", answer: 'que', options: ['que', 'qui', 'où', 'quoi'], why: 'A subject follows (j’) → que.', whyNp: 'पछि कर्ता (j’) → que।' },
        { question: "C'est le restaurant ___ nous mangeons le samedi.", answer: 'où', options: ['où', 'que', 'qui', 'ou'], why: 'A place (we eat THERE) → où.', whyNp: 'ठाउँ (त्यहाँ खान्छौं) → où।' },
        { question: "Le livre ___ il lit est intéressant.", answer: "qu'", options: ["qu'", 'que', 'qui', 'où'], why: 'que → qu’ before a vowel (il).', whyNp: 'स्वरअघि que → qu’ (il)।' },
        { question: "Les gens ___ habitent ici sont gentils.", answer: 'qui', options: ['qui', 'que', "qu'", 'où'], why: 'A verb follows (habitent) → qui.', whyNp: 'पछि क्रिया (habitent) → qui।' },
        { question: '"नेपाली बोल्ने मानिस" in French:', questionNp: '"नेपाली बोल्ने मानिस" फ्रेन्चमा:', answer: "l'homme qui parle népali", options: ["l'homme qui parle népali", 'le népali parle homme', "l'homme que parle népali", 'qui parle népali homme'], why: 'French: noun first, then qui + verb. Nepali puts the description first.', whyNp: 'फ्रेन्च: पहिले नाम, अनि qui + क्रिया। नेपालीमा वर्णन पहिले।' },
        { question: 'In English you can drop "that". In French, que is…', questionNp: 'अंग्रेजीमा "that" छुट्न सक्छ। फ्रेन्चमा que…', answer: 'never dropped', options: ['never dropped', 'often dropped', 'only written', 'optional in speech'], why: 'le film que je regarde (never « le film je regarde »).', whyNp: 'le film que je regarde (« le film je regarde » कहिल्यै होइन)।' },
      ],
    },
    {
      kind: 'summary',
      title: 'Résumé · Summary',
      points: [
        'qui + verb: la femme qui travaille ici.',
        'que (qu’) + subject + verb: le film que je regarde.',
        'où = where AND when: la ville où j’habite, le jour où je suis arrivé.',
        'French: noun + qui / que + description. Nepali: description + noun (यहाँ काम गर्ने महिला).',
        'Never drop que, even when English drops "that".',
      ],
      pointsNp: [
        'qui + क्रिया: la femme qui travaille ici।',
        'que (qu’) + कर्ता + क्रिया: le film que je regarde।',
        'où = जहाँ र जब: la ville où j’habite, le jour où je suis arrivé।',
        'फ्रेन्च: नाम + qui / que + वर्णन। नेपाली: वर्णन + नाम (यहाँ काम गर्ने महिला)।',
        'अंग्रेजीमा "that" छुटे पनि que कहिल्यै नछोड्नुहोस्।',
      ],
    },
  ],
}

export default lesson
