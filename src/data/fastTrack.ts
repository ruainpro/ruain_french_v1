// Fast track: what to learn first, and the tricks & patterns that make each level faster.
// Target 1 = NCLC 5 (CEC TEER 2–3), target 2 = NCLC 7 (CEC TEER 0–1, FSW, French bonus points, French draws).
// Score minimums follow IRCC's equivalency charts for TEF Canada / TCF Canada; always re-check on canada.ca before you book.
import type { Text } from './syllabus'

export interface Ex {
  fr: string
  en: string
  np: string
}

export interface Trick {
  icon: string
  title: Text
  how: Text
  ex?: Ex[]
  /** link to a lesson or page in this app */
  to?: string
}

export interface LevelPlan {
  id: string
  code: string
  nclc: string
  when: Text
  focus: Text
  tricks: Trick[]
}

/** Minimum score per skill: [listening, reading, writing, speaking] */
export const TARGETS = [
  {
    nclc: 'NCLC 5',
    tef: ['352', '352', '330', '387'],
    tcf: ['369', '375', '6', '6'],
    unlocks: {
      en: 'Minimum for CEC with a TEER 2 or 3 job. Your first milestone: you can live and work in French on familiar topics.',
      np: 'TEER 2 वा 3 कामसहित CEC का लागि न्यूनतम। पहिलो लक्ष्य: परिचित विषयमा फ्रेन्चमा बाँच्न र काम गर्न सक्नुहुन्छ।',
    },
  },
  {
    nclc: 'NCLC 7',
    tef: ['434', '434', '428', '456'],
    tcf: ['458', '453', '10', '10'],
    unlocks: {
      en: 'CEC with a TEER 0 or 1 job and FSW minimum. NCLC 7 in all 4 French skills also gives bonus CRS points (up to 50 with CLB 5+ in English) and makes you eligible for French-language Express Entry draws.',
      np: 'TEER 0 वा 1 कामसहित CEC र FSW को न्यूनतम। फ्रेन्चका चारै सीपमा NCLC 7 ले थप CRS अंक (अंग्रेजीमा CLB 5+ भए ५० सम्म) दिन्छ र फ्रेन्च भाषा Express Entry ड्रका लागि योग्य बनाउँछ।',
    },
  },
]

/** What to learn first: the 20% of French that gives 80% of NCLC 5. In this order. */
export const FIRST: (Text & { fr: string; to?: string })[] = [
  { en: 'Sounds and reading rules: the alphabet, silent letters, nasal sounds, linking. Then every new word is easy to read and say.', np: 'आवाज र पढ्ने नियम: वर्णमाला, नबोलिने अक्षर, नाके आवाज, जोड। त्यसपछि हरेक नयाँ शब्द पढ्न र भन्न सजिलो।', fr: 'les amis · un euro', to: '/lesson/a1-alphabet' },
  { en: 'Numbers, prices, dates and times: they appear in every listening test.', np: 'संख्या, मूल्य, मिति र समय: हरेक सुनाइ परीक्षामा आउँछन्।', fr: 'quatre-vingt-quinze dollars', to: '/lesson/a1-nombres-systeme' },
  { en: 'être and avoir: the two verbs inside almost every sentence (and inside the past tense).', np: 'être र avoir: लगभग हरेक वाक्य (र भूतकाल) भित्रका दुई क्रिया।', fr: "Je suis infirmier. J'ai deux enfants." },
  { en: 'The -er verb pattern: 9 out of 10 French verbs. je parle, tu parles, il parle, ils parlent all SOUND the same.', np: '-er क्रियाको ढाँचा: १० मध्ये ९ फ्रेन्च क्रिया। je parle, tu parles, il parle, ils parlent सबै उस्तै सुनिन्छन्।', fr: 'Je travaille à Toronto.' },
  { en: '10 power verbs: aller, faire, pouvoir, vouloir, devoir, savoir, prendre, venir, dire, voir.', np: '१० शक्तिशाली क्रिया: aller (जानु), faire (गर्नु), pouvoir (सक्नु), vouloir (चाहनु), devoir (पर्नु), savoir (जान्नु), prendre (लिनु), venir (आउनु), dire (भन्नु), voir (देख्नु)।', fr: 'Je peux venir demain.' },
  { en: 'Questions and negation: Est-ce que + sentence? and ne … pas around the verb.', np: 'प्रश्न र नकार: Est-ce que + वाक्य? र क्रियाको दुवैतिर ne … pas।', fr: "Est-ce que vous parlez anglais ? Je ne comprends pas." },
  { en: '3 time frames are enough for NCLC 5: present, past (passé composé) and near future (aller + verb).', np: 'NCLC 5 का लागि ३ काल पुग्छ: वर्तमान, भूत (passé composé) र नजिकको भविष्य (aller + क्रिया)।', fr: "J'ai travaillé hier. Je vais travailler demain." },
  { en: 'Linking words: et, mais, parce que, donc, d’abord, ensuite, enfin. They turn sentences into a story.', np: 'जोड्ने शब्द: et (र), mais (तर), parce que (किनभने), donc (त्यसैले), d’abord (पहिले), ensuite (त्यसपछि), enfin (अन्त्यमा)।', fr: "D'abord je travaille, ensuite je vais au cours." },
  { en: 'Opinion frames: À mon avis… / Je pense que… parce que… Every speaking and writing test asks for your opinion.', np: 'विचारका ढाँचा: À mon avis… / Je pense que… parce que…। हरेक बोलाइ र लेखाइ परीक्षाले तपाईंको विचार सोध्छ।', fr: "À mon avis, c'est une bonne idée parce que c'est pratique." },
  { en: '1 500 high-frequency words on real-life themes: work, housing, health, transport, shopping, family.', np: 'दैनिक जीवनका विषयमा धेरै प्रयोग हुने १ ५०० शब्द: काम, घर, स्वास्थ्य, यातायात, किनमेल, परिवार।', fr: 'le loyer · le rendez-vous · le travail', to: '/lists' },
]

/** Free English → French: patterns that turn English words you know into French words. */
export const COGNATES: { pattern: string; rule: Text; ex: Ex[] }[] = [
  { pattern: '-tion → -tion', rule: { en: 'Same spelling, French sound ("syon"). Almost always feminine.', np: 'उही हिज्जे, फ्रेन्च आवाज ("स्योँ")। लगभग सधैं स्त्रीलिङ्ग।' }, ex: [{ fr: "la situation, l'information", en: 'situation, information', np: 'अवस्था, जानकारी' }] },
  { pattern: '-ity → -ité', rule: { en: 'Feminine. Thousands of words.', np: 'स्त्रीलिङ्ग। हजारौं शब्द।' }, ex: [{ fr: "l'université, la sécurité, la réalité", en: 'university, security, reality', np: 'विश्वविद्यालय, सुरक्षा, वास्तविकता' }] },
  { pattern: '-ly → -ment', rule: { en: 'Adverbs: add -ment to the adjective.', np: 'क्रियाविशेषण: विशेषणमा -ment थप्ने।' }, ex: [{ fr: 'rapidement, exactement, finalement', en: 'rapidly, exactly, finally', np: 'छिटो, ठ्याक्कै, अन्ततः' }] },
  { pattern: '-ous → -eux', rule: { en: 'Adjectives. Feminine: -euse.', np: 'विशेषण। स्त्रीलिङ्ग: -euse।' }, ex: [{ fr: 'dangereux, nerveux, sérieux', en: 'dangerous, nervous, serious', np: 'खतरनाक, आत्तिएको, गम्भीर' }] },
  { pattern: '-ic / -ical → -ique', rule: { en: 'Nouns and adjectives.', np: 'नाम र विशेषण।' }, ex: [{ fr: 'la musique, politique, électrique', en: 'music, political, electric', np: 'संगीत, राजनीतिक, बिजुलीको' }] },
  { pattern: '-ary → -aire', rule: { en: 'Very common in work vocabulary.', np: 'कामसम्बन्धी शब्दमा धेरै।' }, ex: [{ fr: 'le salaire, nécessaire, ordinaire', en: 'salary, necessary, ordinary', np: 'तलब, आवश्यक, साधारण' }] },
  { pattern: '-or / -er → -eur', rule: { en: 'People and qualities.', np: 'मानिस र गुण।' }, ex: [{ fr: "le docteur, l'acteur, la couleur", en: 'doctor, actor, colour', np: 'डाक्टर, अभिनेता, रङ' }] },
  { pattern: 'verb → verb + -er', rule: { en: 'Many English verbs + -er = a regular French verb.', np: 'धेरै अंग्रेजी क्रिया + -er = नियमित फ्रेन्च क्रिया।' }, ex: [{ fr: 'organiser, accepter, réserver, continuer', en: 'organise, accept, reserve, continue', np: 'आयोजना गर्नु, स्वीकार्नु, बुक गर्नु, जारी राख्नु' }] },
  { pattern: 'é- at the start → s-', rule: { en: 'Old French lost an s: put it back to find the English word.', np: 'पुरानो फ्रेन्चमा s हराएको: फेरि राखे अंग्रेजी शब्द भेटिन्छ।' }, ex: [{ fr: "l'école, l'étudiant, l'état", en: 'school, student, state', np: 'विद्यालय, विद्यार्थी, राज्य' }] },
  { pattern: 'ˆ (hat) → hidden s', rule: { en: 'The ^ often marks a lost s.', np: '^ ले प्रायः हराएको s देखाउँछ।' }, ex: [{ fr: "la forêt, l'hôpital, le coût", en: 'forest, hospital, cost', np: 'जंगल, अस्पताल, लागत' }] },
]

/** False friends: look English, mean something else. */
export const FALSE_FRIENDS: Ex[] = [
  { fr: 'actuellement', en: 'currently (NOT actually)', np: 'हाल (actually होइन)' },
  { fr: 'la librairie', en: 'bookshop (NOT library = la bibliothèque)', np: 'किताब पसल (पुस्तकालय होइन)' },
  { fr: 'attendre', en: 'to wait (NOT to attend)', np: 'पर्खनु (attend होइन)' },
  { fr: 'rester', en: 'to stay (NOT to rest)', np: 'बस्नु/रहनु (आराम होइन)' },
  { fr: 'sensible', en: 'sensitive (NOT sensible)', np: 'संवेदनशील' },
  { fr: 'la journée', en: 'the day (NOT journey = le voyage)', np: 'दिन (यात्रा होइन)' },
]

export const LEVELS: LevelPlan[] = [
  {
    id: 'ft-a1', code: 'A1', nclc: 'NCLC 1–3',
    when: { en: 'Months 1–3', np: 'महिना १–३' },
    focus: { en: 'Sounds, survival phrases, present tense. Speak from day one.', np: 'आवाज, काम चलाउने वाक्य, वर्तमान काल। पहिलो दिनदेखि बोल्नुहोस्।' },
    tricks: [
      { icon: '🧩', title: { en: 'Learn chunks, not single words', np: 'एक्लो शब्द होइन, वाक्यांश सिक्नुहोस्' }, how: { en: 'Memorise 20 ready-made sentence starters. Add any word at the end and you have hundreds of correct sentences without thinking about grammar.', np: '२० तयारी वाक्य-सुरुवात कण्ठ गर्नुहोस्। अन्त्यमा जुनसुकै शब्द थप्नुहोस्, व्याकरण नसोची सयौं सही वाक्य बन्छन्।' }, ex: [
        { fr: 'Je voudrais un café, s’il vous plaît.', en: 'I would like a coffee, please.', np: 'मलाई एउटा कफी चाहियो।' },
        { fr: 'Il y a un problème.', en: 'There is a problem.', np: 'एउटा समस्या छ।' },
        { fr: 'Est-ce que je peux payer par carte ?', en: 'Can I pay by card?', np: 'के म कार्डबाट तिर्न सक्छु?' },
        { fr: "J'ai besoin d'un rendez-vous.", en: 'I need an appointment.', np: 'मलाई भेटघाटको समय चाहियो।' },
      ] },
      { icon: '👄', title: { en: 'Fix the sounds in week 1', np: 'पहिलो हप्तामै आवाज मिलाउनुहोस्' }, how: { en: 'Learn the 15 letter groups (ou, oi, an, on…), the CaReFuL rule and linking. Bad habits learned early cost months later.', np: '१५ अक्षर-समूह (ou, oi, an, on…), CaReFuL नियम र जोड सिक्नुहोस्। सुरुमा सिकेको गलत बानी पछि सुधार्न महिनौं लाग्छ।' }, to: '/lesson/a1-alphabet' },
      { icon: '♀️', title: { en: 'Guess the gender from the ending', np: 'अन्त्यबाट लिङ्ग अनुमान गर्नुहोस्' }, how: { en: 'Feminine: -tion, -té, -ure, -ence, -ette, -ie. Masculine: -ment, -age, -eau, -isme. Right about 80% of the time. Few exceptions: la plage, la page, l’image, l’eau.', np: 'स्त्रीलिङ्ग: -tion, -té, -ure, -ence, -ette, -ie। पुलिङ्ग: -ment, -age, -eau, -isme। करिब ८०% सही। थोरै अपवाद: la plage, la page, l’image, l’eau।' }, ex: [
        { fr: 'la nation, la liberté, la voiture', en: 'feminine endings', np: 'स्त्रीलिङ्ग अन्त्य' },
        { fr: 'le moment, le fromage, le bureau', en: 'masculine endings', np: 'पुलिङ्ग अन्त्य' },
      ] },
      { icon: '🔁', title: { en: 'One pattern = 90% of verbs', np: 'एउटा ढाँचा = ९०% क्रिया' }, how: { en: 'For -er verbs, je / tu / il / ils all sound the same: you only need 3 sounds (parl, parlons, parlez).', np: '-er क्रियामा je / tu / il / ils सबै उस्तै सुनिन्छन्: ३ आवाज मात्र चाहिन्छ (पार्ल, पार्लोँ, पार्ले)।' }, ex: [
        { fr: 'je parle · tu parles · il parle · ils parlent', en: 'all sound "parl"', np: 'सबै "पार्ल" सुनिन्छ' },
        { fr: 'nous parlons · vous parlez', en: 'only these two change', np: 'यी दुई मात्र फरक' },
      ] },
      { icon: '❓', title: { en: 'Questions with one key', np: 'एउटै चाबीले प्रश्न' }, how: { en: 'Put Est-ce que in front of any sentence. No word order changes.', np: 'जुनसुकै वाक्य अगाडि Est-ce que राख्नुहोस्। शब्दक्रम बदल्नु पर्दैन।' }, ex: [{ fr: 'Est-ce que tu habites à Calgary ?', en: 'Do you live in Calgary?', np: 'के तिमी क्यालगरीमा बस्छौ?' }] },
      { icon: '🥪', title: { en: 'Negation is a sandwich', np: 'नकार एउटा स्यान्डविच हो' }, how: { en: 'ne … pas goes around the verb. In speech, French people often drop ne: you will hear "Je sais pas".', np: 'ne … pas क्रियाको दुवैतिर। बोलीमा ne प्रायः हराउँछ: "Je sais pas" सुन्नुहुनेछ।' }, ex: [{ fr: 'Je ne parle pas bien français.', en: "I don't speak French well.", np: 'म राम्रो फ्रेन्च बोल्दिनँ।' }] },
    ],
  },
  {
    id: 'ft-a2', code: 'A2', nclc: 'NCLC 3–4',
    when: { en: 'Months 4–6', np: 'महिना ४–६' },
    focus: { en: 'Past and future, daily-life tasks (appointments, renting, work).', np: 'भूत र भविष्य, दैनिक काम (भेटघाट, घरभाडा, काम)।' },
    tricks: [
      { icon: '⏪', title: { en: 'The past = avoir + -é', np: 'भूतकाल = avoir + -é' }, how: { en: 'For -er verbs: j’ai + verb with -é. You already know avoir, so the past tense is almost free.', np: '-er क्रियामा: j’ai + -é भएको क्रिया। avoir जान्नुहुन्छ, त्यसैले भूतकाल लगभग सित्तैमा।' }, ex: [{ fr: "J'ai travaillé, j'ai mangé, j'ai acheté.", en: 'I worked, I ate, I bought.', np: 'मैले काम गरें, खाएँ, किनें।' }] },
      { icon: '🏠', title: { en: 'Movement verbs use être', np: 'चलायमान क्रियामा être' }, how: { en: 'About 15 verbs of coming, going, being born and dying use être: aller, venir, arriver, partir, entrer, sortir, monter, descendre, tomber, rester, naître, mourir (+ re- forms). Picture a house: you arrive, enter, go up, go down, leave.', np: 'आउने, जाने, जन्मने, मर्ने करिब १५ क्रियामा être: aller, venir, arriver, partir, entrer, sortir, monter, descendre, tomber, rester, naître, mourir। एउटा घर सम्झनुहोस्: आउनु, पस्नु, माथि जानु, तल झर्नु, निस्कनु।' }, ex: [{ fr: 'Je suis arrivé au Canada en 2023.', en: 'I arrived in Canada in 2023.', np: 'म २०२३ मा क्यानडा आइपुगें।' }] },
      { icon: '⏩', title: { en: 'The easy future: aller + verb', np: 'सजिलो भविष्य: aller + क्रिया' }, how: { en: 'Like English "going to". One verb to conjugate (aller), the second stays as it is. Enough for NCLC 5.', np: 'अंग्रेजी "going to" जस्तै। एउटा मात्र क्रिया (aller) बदलिन्छ, दोस्रो जस्ताको तस्तै। NCLC 5 का लागि पुग्छ।' }, ex: [{ fr: 'Je vais passer le TEF en mars.', en: 'I am going to take the TEF in March.', np: 'म मार्चमा TEF दिँदैछु।' }] },
      { icon: '🔗', title: { en: 'Verb + infinitive = endless sentences', np: 'क्रिया + infinitive = अनगिन्ती वाक्य' }, how: { en: 'pouvoir, vouloir, devoir, aimer, il faut + any verb in the -er/-ir/-re form. Learn one conjugation, use every verb.', np: 'pouvoir, vouloir, devoir, aimer, il faut + जुनसुकै क्रियाको मूल रूप। एउटा रूप सिक्नुहोस्, सबै क्रिया प्रयोग गर्नुहोस्।' }, ex: [{ fr: 'Je dois renouveler mon permis de travail.', en: 'I have to renew my work permit.', np: 'मैले वर्क परमिट नवीकरण गर्नुपर्छ।' }] },
      { icon: '🕰️', title: { en: 'Time words choose the tense for you', np: 'समयका शब्दले काल छान्छन्' }, how: { en: 'hier, la semaine dernière → past. demain, l’année prochaine → future. maintenant, tous les jours → present. In listening, catch the time word and you know the tense.', np: 'hier (हिजो), la semaine dernière → भूत। demain (भोलि), l’année prochaine → भविष्य। maintenant, tous les jours → वर्तमान। सुनाइमा समयको शब्द समात्नुहोस्, काल थाहा हुन्छ।' } },
      { icon: '📞', title: { en: 'Learn scripts for real tasks', np: 'वास्तविक कामका स्क्रिप्ट सिक्नुहोस्' }, how: { en: 'Booking, cancelling, complaining, renting: each is a fixed set of 6–8 sentences. TEF/TCF speaking task 2 is exactly this.', np: 'बुक गर्ने, रद्द गर्ने, गुनासो गर्ने, घर भाडा: हरेक ६–८ निश्चित वाक्यको समूह हो। TEF/TCF बोलाइ काम २ ठ्याक्कै यही हो।' }, ex: [{ fr: 'Je voudrais annuler mon rendez-vous de jeudi.', en: "I'd like to cancel my Thursday appointment.", np: 'म बिहीबारको भेटघाट रद्द गर्न चाहन्छु।' }] },
    ],
  },
  {
    id: 'ft-b1', code: 'B1', nclc: 'NCLC 5–6 · target 1',
    when: { en: 'Months 7–10', np: 'महिना ७–१०' },
    focus: { en: 'Opinions with reasons, stories in the past, clear connected texts. Start one mock exam a week.', np: 'कारणसहित विचार, भूतकालमा कथा, स्पष्ट जोडिएको लेख। हप्तामा एउटा नमुना परीक्षा सुरु।' },
    tricks: [
      { icon: '🧱', title: { en: 'The opinion formula: O-R-E-C', np: 'विचारको सूत्र: O-R-E-C' }, how: { en: 'Opinion → Reason → Example → Conclusion. Use it for every speaking and writing answer: it gives structure even with simple French.', np: 'विचार → कारण → उदाहरण → निष्कर्ष। हरेक बोलाइ र लेखाइमा प्रयोग गर्नुहोस्: सजिलो फ्रेन्चमा पनि संरचना दिन्छ।' }, ex: [
        { fr: "À mon avis, le télétravail est une bonne chose", en: 'Opinion: In my opinion, remote work is a good thing', np: 'विचार: मेरो विचारमा, घरबाट काम राम्रो कुरा हो' },
        { fr: 'parce que je gagne deux heures par jour.', en: 'Reason: because I save two hours a day.', np: 'कारण: किनभने दिनको दुई घण्टा बच्छ।' },
        { fr: 'Par exemple, je peux faire du sport le matin.', en: 'Example: For example, I can exercise in the morning.', np: 'उदाहरण: जस्तै, बिहान व्यायाम गर्न सक्छु।' },
        { fr: "Donc, je pense que c'est l'avenir.", en: 'Conclusion: So I think it is the future.', np: 'निष्कर्ष: त्यसैले मलाई लाग्छ यो भविष्य हो।' },
      ] },
      { icon: '🎬', title: { en: 'Past tenses: background vs event', np: 'भूतकाल: पृष्ठभूमि र घटना' }, how: { en: 'Imparfait (-ais sound) = the scene, the background, habits. Passé composé = the action that happened. Think of a film: the scene was (imparfait), then something happened (passé composé).', np: 'Imparfait (-ais आवाज) = दृश्य, पृष्ठभूमि, बानी। Passé composé = भएको घटना। फिल्म सम्झनुहोस्: दृश्य थियो (imparfait), अनि केही भयो (passé composé)।' }, ex: [{ fr: 'Il pleuvait quand je suis arrivé.', en: 'It was raining when I arrived.', np: 'म आइपुग्दा पानी परिरहेको थियो।' }] },
      { icon: '🪜', title: { en: 'Connector ladder', np: 'जोड्ने शब्दको भर्याङ' }, how: { en: 'Order: d’abord, ensuite, puis, enfin. Contrast: mais, pourtant. Cause: parce que, car. Result: donc, alors. Using 5–6 connectors per text is a quick way up the score scale.', np: 'क्रम: d’abord, ensuite, puis, enfin। विरोध: mais, pourtant। कारण: parce que, car। परिणाम: donc, alors। हरेक लेखमा ५–६ जोड्ने शब्दले अंक छिटो बढ्छ।' } },
      { icon: '📍', title: { en: 'y and en: two tiny words that sound fluent', np: 'y र en: धाराप्रवाह सुनिने दुई साना शब्द' }, how: { en: 'y = there (replaces à + place). en = some / of it (replaces de + thing). They avoid repeating words.', np: 'y = त्यहाँ (à + ठाउँ को सट्टा)। en = केही / त्यसको (de + कुरा को सट्टा)। शब्द दोहोर्याउनु पर्दैन।' }, ex: [
        { fr: "Tu vas à Montréal ? Oui, j'y vais demain.", en: 'Going to Montreal? Yes, I am going there tomorrow.', np: 'मोन्ट्रियल जाँदैछौ? हो, भोलि त्यहाँ जान्छु।' },
        { fr: "Tu as des enfants ? Oui, j'en ai deux.", en: 'Do you have children? Yes, I have two (of them).', np: 'तिम्रो बच्चा छन्? हो, दुई जना छन्।' },
      ] },
      { icon: '👂', title: { en: 'Listening: predict before you hear', np: 'सुनाइ: सुन्नुअघि अनुमान गर्नुहोस्' }, how: { en: 'Read the question and the 4 answers first, guess the topic, then listen for numbers, times, places and negation. Most wrong answers are words you DO hear in the audio.', np: 'पहिले प्रश्न र ४ उत्तर पढ्नुहोस्, विषय अनुमान गर्नुहोस्, अनि संख्या, समय, ठाउँ र नकार सुन्नुहोस्। धेरैजसो गलत उत्तर अडियोमा सुनिने शब्दै हुन्छन्।' } },
      { icon: '🗂️', title: { en: 'Your personal script bank', np: 'आफ्नो स्क्रिप्ट बैंक' }, how: { en: 'Prepare and memorise 1-minute answers about you: introduction, job, family, Nepal, why Canada, a typical day, a past trip. Speaking task 1 is predictable.', np: 'आफूबारे १ मिनेटका उत्तर तयार गरी कण्ठ गर्नुहोस्: परिचय, काम, परिवार, नेपाल, किन क्यानडा, सामान्य दिन, पुरानो यात्रा। बोलाइ काम १ अनुमान गर्न सकिन्छ।' }, to: '/exam/phrases' },
    ],
  },
  {
    id: 'ft-b2', code: 'B2', nclc: 'NCLC 7 · target 2',
    when: { en: 'Months 11–16', np: 'महिना ११–१६' },
    focus: { en: 'Argue and persuade, understand details at normal speed, formal writing. Two mock exams a week near the test.', np: 'तर्क र मनाउने, सामान्य गतिमा विवरण बुझ्ने, औपचारिक लेखाइ। परीक्षा नजिक हप्तामा दुई नमुना परीक्षा।' },
    tricks: [
      { icon: '⚖️', title: { en: 'The argument plan: concede, then win', np: 'तर्कको योजना: मान्नुहोस्, अनि जित्नुहोस्' }, how: { en: 'Thesis → argument 1 + example → argument 2 + example → concession (Certes…, mais…) → conclusion. The concession is what examiners look for at NCLC 7.', np: 'मुख्य विचार → तर्क १ + उदाहरण → तर्क २ + उदाहरण → स्वीकारोक्ति (Certes…, mais…) → निष्कर्ष। NCLC 7 मा परीक्षकले स्वीकारोक्ति खोज्छन्।' }, ex: [{ fr: "Certes, la ville est chère, mais on y trouve plus d'emplois.", en: 'Admittedly the city is expensive, but there are more jobs there.', np: 'सहर महँगो छ, मानियो, तर त्यहाँ धेरै रोजगारी छ।' }] },
      { icon: '⬆️', title: { en: 'Upgrade your words', np: 'आफ्ना शब्द माथि उठाउनुहोस्' }, how: { en: 'Replace basic words with precise ones: très bon → excellent, beaucoup de → de nombreux, une chose → un avantage / un problème, il y a → il existe, dire → affirmer.', np: 'साधारण शब्दको सट्टा ठ्याक्कै शब्द: très bon → excellent, beaucoup de → de nombreux, une chose → un avantage / un problème, il y a → il existe, dire → affirmer।' }, ex: [{ fr: 'De nombreux immigrants choisissent le Canada.', en: 'Many immigrants choose Canada.', np: 'धेरै आप्रवासी क्यानडा रोज्छन्।' }] },
      { icon: '🧪', title: { en: 'Subjunctive: learn the triggers, not the theory', np: 'Subjonctif: सिद्धान्त होइन, ट्रिगर सिक्नुहोस्' }, how: { en: 'It appears after a short list: il faut que, je veux que, bien que, pour que, avant que. Learn 6 forms by heart: que je sois, que j’aie, que je fasse, que je puisse, que j’aille, que je sache.', np: 'छोटो सूचीपछि आउँछ: il faut que, je veux que, bien que, pour que, avant que। ६ रूप कण्ठ गर्नुहोस्: que je sois, que j’aie, que je fasse, que je puisse, que j’aille, que je sache।' }, ex: [{ fr: "Il faut que je fasse mes devoirs avant que tu partes.", en: 'I must do my homework before you leave.', np: 'तिमी जानुअघि मैले गृहकार्य गर्नुपर्छ।' }] },
      { icon: '🔀', title: { en: 'Advanced connectors', np: 'उच्च तहका जोड्ने शब्द' }, how: { en: 'cependant (however), en revanche (on the other hand), par conséquent (therefore), de plus (moreover), en effet (indeed), bien que (although), alors que (whereas). Two or three per paragraph.', np: 'cependant (तैपनि), en revanche (अर्कोतर्फ), par conséquent (त्यसकारण), de plus (यसबाहेक), en effet (वास्तवमा), bien que (यद्यपि), alors que (जबकि)। हरेक अनुच्छेदमा दुई-तीन।' } },
      { icon: '🔁', title: { en: 'Reading: answers are paraphrased', np: 'पढाइ: उत्तर अर्को शब्दमा लेखिन्छ' }, how: { en: 'At NCLC 7 the right answer almost never copies the text: it says the same idea with synonyms. If an answer repeats the exact words of the text, be suspicious.', np: 'NCLC 7 मा सही उत्तरले लेखका शब्द नक्कल गर्दैन: उही विचार पर्यायवाचीमा भन्छ। उत्तरमा लेखकै ठ्याक्कै शब्द छ भने शंका गर्नुहोस्।' } },
      { icon: '🎙️', title: { en: 'Persuading: answer the objection first', np: 'मनाउने: पहिले आपत्तिको जवाफ दिनुहोस्' }, how: { en: 'TEF speaking B / TCF task 3: guess what the other person will say against you, and answer it before they say it. Use the conditional to sound polite and strong.', np: 'TEF बोलाइ B / TCF काम ३: अर्को व्यक्तिले के विरोध गर्ला अनुमान गर्नुहोस्, र उसले भन्नुअघि जवाफ दिनुहोस्। नम्र र बलियो सुनिन conditionnel प्रयोग गर्नुहोस्।' }, ex: [{ fr: "Tu pourrais penser que c'est cher, mais en réalité on économise.", en: 'You might think it is expensive, but in reality you save money.', np: 'तिमीलाई महँगो लाग्ला, तर वास्तवमा पैसा बच्छ।' }] },
    ],
  },
]

/** What examiners expect at each target, per skill. */
export const SKILL_GAP: { icon: string; skill: Text; n5: Text; n7: Text }[] = [
  { icon: '🎧', skill: { en: 'Listening', np: 'सुनाइ' }, n5: { en: 'Main idea and key facts (numbers, times, places) in clear speech on familiar topics.', np: 'परिचित विषयको स्पष्ट बोलीमा मुख्य कुरा र मुख्य तथ्य (संख्या, समय, ठाउँ)।' }, n7: { en: 'Details, opinions and implied meaning at normal speed: interviews, radio, announcements.', np: 'सामान्य गतिमा विवरण, विचार र लुकेको अर्थ: अन्तर्वार्ता, रेडियो, सूचना।' } },
  { icon: '📖', skill: { en: 'Reading', np: 'पढाइ' }, n5: { en: 'Find information in short everyday texts: ads, emails, notices, schedules.', np: 'छोटा दैनिक लेखमा जानकारी खोज्ने: विज्ञापन, इमेल, सूचना, तालिका।' }, n7: { en: 'Longer articles: the author’s opinion, arguments and paraphrased ideas.', np: 'लामा लेख: लेखकको विचार, तर्क र अर्को शब्दमा भनिएका कुरा।' } },
  { icon: '✍️', skill: { en: 'Writing', np: 'लेखाइ' }, n5: { en: 'Clear messages and simple connected paragraphs. Mistakes are OK if the meaning is clear. Respect the word count.', np: 'स्पष्ट सन्देश र सजिला जोडिएका अनुच्छेद। अर्थ स्पष्ट भए गल्ती ठीक। शब्द संख्या पालना।' }, n7: { en: 'A structured argument: paragraphs, varied tenses, advanced connectors, formal register, few errors.', np: 'संरचित तर्क: अनुच्छेद, विभिन्न काल, उच्च जोड्ने शब्द, औपचारिक भाषा, थोरै गल्ती।' } },
  { icon: '🗣️', skill: { en: 'Speaking', np: 'बोलाइ' }, n5: { en: 'Describe, ask questions, give an opinion with 1–2 reasons. Pauses are fine.', np: 'वर्णन गर्ने, प्रश्न सोध्ने, १–२ कारणसहित विचार दिने। रोकिनु ठीक छ।' }, n7: { en: 'Argue and persuade fluently, react to unexpected questions, self-correct.', np: 'धाराप्रवाह तर्क र मनाउने, अनपेक्षित प्रश्नमा प्रतिक्रिया, आफैं सुधार्ने।' } },
]

/** Habits that roughly double your speed. */
export const HABITS: Text[] = [
  { en: '1 hour every day beats 5 hours on Sunday. Your brain needs sleep between sessions to store words.', np: 'आइतबारको ५ घण्टाभन्दा हरेक दिन १ घण्टा राम्रो। शब्द सम्झिन दिमागलाई बीचमा निद्रा चाहिन्छ।' },
  { en: 'Speak out loud every session: use 🎤 in word tables and Practice › Speak.', np: 'हरेक पटक ठूलो स्वरमा बोल्नुहोस्: शब्द तालिका र Practice › Speak मा 🎤 प्रयोग गर्नुहोस्।' },
  { en: 'Shadowing: play a short audio and repeat it 1 second behind, copying the melody. Best trick for accent and listening at the same time.', np: 'छाया अभ्यास: छोटो अडियो बजाएर १ सेकेन्ड पछाडि लय नक्कल गर्दै दोहोर्याउनुहोस्। उच्चारण र सुनाइ दुवैका लागि उत्तम जुक्ति।' },
  { en: 'Review before you forget: 5 minutes of ⭐ My words every day (spaced repetition).', np: 'बिर्सनुअघि दोहोर्याउनुहोस्: हरेक दिन ⭐ मेरा शब्द ५ मिनेट।' },
  { en: 'Keep a mistakes notebook: every wrong answer goes to "My mistakes". Fix them every week.', np: 'गल्तीको कापी राख्नुहोस्: हरेक गलत उत्तर "मेरा गल्ती" मा जान्छ। हरेक हप्ता सुधार्नुहोस्।' },
  { en: 'Write 5 sentences a day about YOUR life. Personal sentences are remembered 3× better.', np: 'हरेक दिन आफ्नै जीवनबारे ५ वाक्य लेख्नुहोस्। आफ्ना वाक्य ३ गुणा राम्रो सम्झिन्छन्।' },
  { en: 'Listen 15 minutes daily at your level: TV5MONDE "Apprendre le français" and RFI "Journal en français facile".', np: 'आफ्नो स्तरमा हरेक दिन १५ मिनेट सुन्नुहोस्: TV5MONDE "Apprendre le français" र RFI "Journal en français facile"।' },
  { en: 'From month 7: one timed mock exam every week. Track your 4 scores against the NCLC 5 / 7 table.', np: 'महिना ७ देखि: हरेक हप्ता एउटा समयबद्ध नमुना परीक्षा। आफ्ना ४ अंक NCLC 5 / 7 तालिकासँग तुलना गर्नुहोस्।' },
]
