// Pro-level exam technique for each TEF / TCF skill: a step-by-step method, the traps examiners set,
// what markers look for, and quick score boosters. Shown in the Skills chapters and in "Pro tips & tricks".
import type { Text } from './syllabus'
import type { ExamPart } from './exam'

export interface SkillTips {
  method: { title: Text; steps: Text[] }[]
  /** Listening / reading: classic traps with their signal words */
  traps?: { name: Text; signal: string; t: Text }[]
  /** Writing / speaking: what the examiner marks */
  criteria?: { name: Text; t: Text }[]
  boosters: Text[]
}

const TRAPS_COMMON = [
  { name: { en: 'Negation', np: 'नकारात्मक' }, signal: 'ne… pas · ne… plus · ne… jamais · ne… que · aucun · sans', t: { en: 'The word you hear is cancelled. « Ce n’est plus lundi » → NOT Monday. « Je ne bois que de l’eau » = ONLY water.', np: 'सुनेको शब्द रद्द हुन्छ। « ne… que » = मात्र।' } },
  { name: { en: 'Change of mind', np: 'विचार परिवर्तन' }, signal: 'mais · finalement · en fait · plutôt · au contraire', t: { en: 'The first information is replaced. The answer is what comes AFTER the signal word.', np: 'पहिलो जानकारी बदलिन्छ। उत्तर संकेत शब्दपछि आउँछ।' } },
  { name: { en: 'Copied words', np: 'सारिएका शब्द' }, signal: '—', t: { en: 'An answer that repeats the exact words of the text is often wrong. The right one usually uses a synonym (annulé → n’aura pas lieu).', np: 'पाठकै शब्द दोहोर्याउने उत्तर प्रायः गलत। सही उत्तरमा समानार्थी हुन्छ।' } },
  { name: { en: 'Past vs now', np: 'पहिले बनाम अहिले' }, signal: 'avant · au début · autrefois · aujourd’hui · désormais · depuis', t: { en: 'Check WHEN. Imparfait / plus-que-parfait describe the old situation; the question often asks about now.', np: 'कहिले भनेर जाँच्नुहोस्। Imparfait ले पुरानो अवस्था बताउँछ; प्रश्न प्रायः अहिलेको हुन्छ।' } },
  { name: { en: 'Concession', np: 'स्वीकृति' }, signal: 'bien que · même si · avoir beau · loin de · malgré · si… (= although)', t: { en: 'The first half is admitted, the second half is the real message. « Loin d’être X » = not X at all.', np: 'पहिलो आधा स्वीकार, दोस्रो आधा मुख्य सन्देश। « Loin d’être X » = X पटक्कै होइन।' } },
  { name: { en: 'Not certain', np: 'निश्चित होइन' }, signal: 'conditionnel (serait, aurait) · selon · il semble · peut-être', t: { en: 'News in the conditional = unconfirmed. Answers with « certainement », « prouvé », « toujours » are then wrong.', np: 'Conditionnel मा समाचार = अपुष्ट। « prouvé », « toujours » भएका उत्तर गलत।' } },
  { name: { en: 'Extreme words', np: 'चरम शब्द' }, signal: 'tous · toujours · jamais · uniquement · complètement', t: { en: 'Real texts are nuanced. Options with absolute words are wrong far more often than right.', np: 'वास्तविक पाठ सूक्ष्म हुन्छ। निरपेक्ष शब्द भएका विकल्प प्रायः गलत।' } },
  { name: { en: 'Numbers & who', np: 'संख्या र को' }, signal: 'soixante-dix · quatre-vingt-dix · il / elle / ils', t: { en: 'Several numbers or people are mentioned on purpose. Know which number or person the question is about BEFORE listening.', np: 'जानीजानी धेरै संख्या वा मान्छे भनिन्छ। सुन्नुअघि कुन चाहिएको हो थाहा पाउनुहोस्।' } },
]

export const SKILL_TIPS: Record<ExamPart['skill'], SkillTips> = {
  listening: {
    method: [
      {
        title: { en: 'For every question (the 4-step routine)', np: 'हरेक प्रश्नमा (४ चरण)' },
        steps: [
          { en: 'Before the audio: read the question and underline the key word (qui? quand? pourquoi? combien?).', np: 'अडियोअघि: प्रश्न पढी मुख्य शब्द (qui? quand? pourquoi? combien?) मा ध्यान।' },
          { en: 'Scan the 4 answers: what is different between them? That difference is what you listen for.', np: '४ उत्तर हेर्नुहोस्: तिनमा के फरक छ? त्यही सुन्ने हो।' },
          { en: 'During the audio: listen for signal words (mais, ne… pas, finalement). Don’t translate in your head.', np: 'अडियोमा: संकेत शब्द (mais, ne… pas, finalement) सुन्नुहोस्। मनमा अनुवाद नगर्नुहोस्।' },
          { en: 'Answer immediately and move on. Second-guessing loses the next question.', np: 'तुरुन्तै उत्तर दिएर अघि बढ्नुहोस्। शंका गर्दा अर्को प्रश्न छुट्छ।' },
        ],
      },
      {
        title: { en: 'Managing the section', np: 'खण्ड व्यवस्थापन' },
        steps: [
          { en: 'Questions 1–10 are easy (A1–A2): be fast and sure. Every point counts the same.', np: 'प्रश्न १–१० सजिला (A1–A2): छिटो र पक्का। हरेक अंक बराबर।' },
          { en: 'Questions 30+ are C1–C2: even good candidates guess. Guess smart and stay calm.', np: 'प्रश्न ३०+ C1–C2: राम्रा विद्यार्थीले पनि अनुमान गर्छन्। शान्त रहनुहोस्।' },
          { en: 'No answer = 0 % chance. A guess = 25 %. Never leave a blank.', np: 'खाली = ०%। अनुमान = २५%। कहिल्यै खाली नछोड्नुहोस्।' },
        ],
      },
    ],
    traps: TRAPS_COMMON,
    boosters: [
      { en: 'Learn numbers 70–99 until they are automatic: they appear in prices, times and phone numbers.', np: '७०–९९ स्वचालित नहुन्जेल सिक्नुहोस्: मूल्य, समय र फोन नम्बरमा आउँछन्।' },
      { en: 'Train with Canadian AND French accents (Radio-Canada + RFI).', np: 'क्यानडाली र फ्रान्सेली दुवै लवजमा अभ्यास (Radio-Canada + RFI)।' },
      { en: 'Shadow 2 minutes a day: your ear gets faster than reading subtitles.', np: 'दिनमा २ मिनेट shadowing: कान छिटो हुन्छ।' },
      { en: 'After each mock, replay every wrong item with the transcript and find the exact word you missed.', np: 'हरेक नमुनापछि गलत प्रश्न लिखित पाठसँग सुनेर छुटेको शब्द खोज्नुहोस्।' },
    ],
  },
  reading: {
    method: [
      {
        title: { en: 'For every document', np: 'हरेक कागजातमा' },
        steps: [
          { en: 'Look at the type first (ad, notice, email, article): it tells you the purpose before you read a word.', np: 'पहिले प्रकार हेर्नुहोस् (विज्ञापन, सूचना, इमेल, लेख): उद्देश्य थाहा हुन्छ।' },
          { en: 'Read the question, THEN scan the text for its key word or a synonym.', np: 'प्रश्न पढ्नुहोस्, अनि मुख्य शब्द वा समानार्थी खोज्नुहोस्।' },
          { en: 'Read the 2 sentences around it carefully: that is where the answer is.', np: 'वरिपरिका २ वाक्य ध्यानले पढ्नुहोस्: उत्तर त्यहीँ हुन्छ।' },
          { en: 'Eliminate: cross out 2 answers that are clearly wrong, then compare the last 2 word by word.', np: 'हटाउनुहोस्: स्पष्ट गलत २ काट्नुहोस्, अनि बाँकी २ शब्द-शब्द तुलना।' },
        ],
      },
      {
        title: { en: 'Time plan (60 min)', np: 'समय योजना (६० मिनेट)' },
        steps: [
          { en: 'Questions 1–15: under 1 minute each. Bank time here.', np: 'प्रश्न १–१५: हरेक १ मिनेटभन्दा कम। यहाँ समय बचाउनुहोस्।' },
          { en: 'Questions 16–30: about 1½ minutes each.', np: 'प्रश्न १६–३०: हरेक करिब १½ मिनेट।' },
          { en: 'Questions 31–39: 2–3 minutes each. If stuck after 3 minutes, guess and go.', np: 'प्रश्न ३१–३९: हरेक २–३ मिनेट। ३ मिनेटमा अड्किए अनुमान गरी अघि।' },
        ],
      },
    ],
    traps: TRAPS_COMMON,
    boosters: [
      { en: 'Purpose questions (Quel est le but… ?): ask "why did the author write this?" – inform, complain, persuade, invite?', np: 'उद्देश्य प्रश्न: "लेखकले किन लेख्यो?" – जानकारी, गुनासो, मनाउने, निम्तो?' },
      { en: 'Learn Québec words: courriel, dîner (lunch), souper, fin de semaine, magasiner, 4 ½.', np: 'क्युबेकका शब्द: courriel, dîner (दिउँसोको खाना), souper, fin de semaine, magasiner, 4 ½।' },
      { en: 'Read one short article a day (Radio-Canada, 20 minutes): your reading speed is a skill you can train.', np: 'दिनमा एउटा छोटो लेख पढ्नुहोस्: पढ्ने गति अभ्यासले बढ्छ।' },
      { en: 'Learn logic words as a set: cependant, pourtant, en revanche, or, donc, ainsi, d’ailleurs.', np: 'तर्कका शब्द समूहमा सिक्नुहोस्: cependant, pourtant, en revanche, donc…' },
    ],
  },
  writing: {
    method: [
      {
        title: { en: 'Every writing task in 4 phases', np: 'हरेक लेखन ४ चरणमा' },
        steps: [
          { en: 'Read (2 min): underline EVERY instruction. Each one missed = points lost on "task done".', np: 'पढ्नुहोस् (२ मिनेट): हरेक निर्देशन रेखाङ्कन। छुटे अंक कट्छ।' },
          { en: 'Plan (3–5 min): register (tu / vous), paragraphs, 1 idea + 1 example each, connectors.', np: 'योजना (३–५ मिनेट): tu / vous, अनुच्छेद, हरेकमा १ विचार + १ उदाहरण, जोड्ने शब्द।' },
          { en: 'Write (most of the time): short, correct sentences; one idea per paragraph.', np: 'लेख्नुहोस्: छोटा, सही वाक्य; हरेक अनुच्छेदमा एक विचार।' },
          { en: 'Check (5 min): verbs, agreements (e/s), accents, tu/vous consistency, word count.', np: 'जाँच्नुहोस् (५ मिनेट): क्रिया, लिङ्ग-वचन (e/s), एक्सेन्ट, tu/vous, शब्द संख्या।' },
        ],
      },
      {
        title: { en: 'The 60 minutes (TCF)', np: '६० मिनेट (TCF)' },
        steps: [
          { en: 'Task 1: 10 min · Task 2: 20 min · Task 3: 30 min. Task 3 is worth the most: protect its time.', np: 'काम १: १० मिनेट · काम २: २० · काम ३: ३०। काम ३ को समय जोगाउनुहोस्।' },
          { en: 'TEF: Section A ≈ 25 min, Section B ≈ 35 min.', np: 'TEF: खण्ड A ≈ २५ मिनेट, खण्ड B ≈ ३५ मिनेट।' },
        ],
      },
    ],
    criteria: [
      { name: { en: 'Task done', np: 'काम पूरा' }, t: { en: 'Every point of the instruction, right text type, right register, word count respected.', np: 'निर्देशनका सबै बुँदा, सही प्रकार, सही शैली, शब्द संख्या।' } },
      { name: { en: 'Coherence', np: 'सुसंगति' }, t: { en: 'Paragraphs, logical order, varied connectors (not only « et » and « mais »).', np: 'अनुच्छेद, तार्किक क्रम, विविध जोड्ने शब्द।' } },
      { name: { en: 'Vocabulary', np: 'शब्दभण्डार' }, t: { en: 'Precise words, no repetition, some topic vocabulary (logement, emploi, environnement…).', np: 'सटीक शब्द, दोहोरो नहुने, विषयगत शब्द।' } },
      { name: { en: 'Grammar', np: 'व्याकरण' }, t: { en: 'Correct tenses, agreements, and a few complex sentences (qui, que, où, si + imparfait → conditionnel).', np: 'सही काल, लिङ्ग-वचन, केही जटिल वाक्य (qui, que, où, si…)।' } },
      { name: { en: 'Spelling', np: 'हिज्जे' }, t: { en: 'Accents, punctuation, capital letters. A missing accent is a spelling mistake.', np: 'एक्सेन्ट, विराम, ठूलो अक्षर। एक्सेन्ट छुटे हिज्जे गल्ती।' } },
    ],
    boosters: [
      { en: 'Use 2–3 "B2 markers" in every long text: bien que + subjonctif, si j’avais… je pourrais…, le fait que, dont.', np: 'हरेक लामो लेखमा २–३ "B2 संकेत": bien que + subjonctif, si j’avais… je pourrais…, dont।' },
      { en: 'Personal examples are easy points: Par exemple, quand je suis arrivé au Canada, …', np: 'व्यक्तिगत उदाहरण सजिलो अंक: Par exemple, quand je suis arrivé au Canada…' },
      { en: 'Prepare 5 templates (friendly message, formal email, story, blog article, opinion) and adapt them.', np: '५ ढाँचा तयार राख्नुहोस् (साथीलाई सन्देश, औपचारिक इमेल, कथा, ब्लग, विचार)।' },
      { en: 'Keep your top 20 personal mistakes in an "Erreurs" note and check them in the last 5 minutes.', np: 'आफ्ना मुख्य २० गल्ती "Erreurs" नोटमा राखी अन्तिम ५ मिनेटमा जाँच्नुहोस्।' },
    ],
  },
  speaking: {
    method: [
      {
        title: { en: 'Any speaking task', np: 'जुनसुकै बोलाइ काम' },
        steps: [
          { en: 'Start with a frame sentence to gain 3 seconds: « C’est une question intéressante… »', np: '३ सेकेन्ड जित्न सुरुमा ढाँचा वाक्य: « C’est une question intéressante… »' },
          { en: 'Answer in a structure: idea → reason → example (parce que… par exemple…).', np: 'संरचनामा उत्तर: विचार → कारण → उदाहरण।' },
          { en: 'Use at least 2 tenses and 3 connectors per answer.', np: 'हरेक उत्तरमा कम्तीमा २ काल र ३ जोड्ने शब्द।' },
          { en: 'Lost a word? Explain around it: « c’est une chose qui sert à… ». Never switch to English.', np: 'शब्द बिर्सनुभयो? घुमाएर भन्नुहोस्: « c’est une chose qui sert à… »। अंग्रेजी नबोल्नुहोस्।' },
        ],
      },
      {
        title: { en: 'Interaction tasks (TCF 2 / TEF A)', np: 'अन्तर्क्रिया काम (TCF 2 / TEF A)' },
        steps: [
          { en: 'Prepare a list of categories, not sentences: prix, horaires, lieu, durée, conditions, inscription, paiement, annulation.', np: 'वाक्य होइन, वर्गको सूची: prix, horaires, lieu, durée, conditions…' },
          { en: 'Vary question forms: Est-ce que… ? / Inversion (Y a-t-il… ?) / Quel… ? / Pourriez-vous… ? / J’aimerais savoir si…', np: 'प्रश्नका रूप फेर्नुहोस्: Est-ce que… / Y a-t-il… / Quel… / Pourriez-vous…' },
          { en: 'React to each answer (Ah, d’accord. Et pour…?) – it shows you understand.', np: 'हरेक जवाफमा प्रतिक्रिया (Ah, d’accord. Et pour…?) – बुझेको देखिन्छ।' },
        ],
      },
    ],
    criteria: [
      { name: { en: 'Task done', np: 'काम पूरा' }, t: { en: 'You did what was asked: enough questions, a clear opinion, objections answered.', np: 'माग गरिएको गर्नुभयो: पर्याप्त प्रश्न, स्पष्ट विचार, आपत्तिको जवाफ।' } },
      { name: { en: 'Fluency', np: 'प्रवाह' }, t: { en: 'You keep talking with natural pauses; you can rephrase.', np: 'स्वाभाविक रोकावटसहित बोलिरहनुहुन्छ; अर्को तरिकाले भन्न सक्नुहुन्छ।' } },
      { name: { en: 'Vocabulary', np: 'शब्दभण्डार' }, t: { en: 'Range and precision; some idiomatic expressions.', np: 'विविधता र सटीकता; केही मुहावरा।' } },
      { name: { en: 'Grammar', np: 'व्याकरण' }, t: { en: 'Correct questions, tenses, agreements; some complex sentences.', np: 'सही प्रश्न, काल, लिङ्ग-वचन; केही जटिल वाक्य।' } },
      { name: { en: 'Pronunciation', np: 'उच्चारण' }, t: { en: 'Easy to understand: French r and u, nasal sounds, liaisons.', np: 'बुझ्न सजिलो: फ्रेन्च r र u, नाके आवाज, liaison।' } },
    ],
    boosters: [
      { en: 'TCF task 1 is 100 % predictable: record your self-introduction until it flows without notes.', np: 'TCF काम १ पूरै अनुमानयोग्य: नोट बिना बग्ने नहुन्जेल परिचय रेकर्ड गर्नुहोस्।' },
      { en: 'Learn 10 "filler" phrases to avoid silence: Voyons… / Comment dire… / C’est-à-dire que… / Si je ne me trompe pas…', np: 'मौन टार्ने १० वाक्यांश: Voyons… / Comment dire… / C’est-à-dire que…' },
      { en: 'TEF B: the examiner WILL say no. Have 3 arguments ready for price, time and "I don’t like it".', np: 'TEF B: परीक्षकले पक्कै होइन भन्छन्। मूल्य, समय र "मन पर्दैन" का ३ तर्क तयार।' },
      { en: 'Record yourself 3 times a week. Count long silences and « euh »: aim to halve them each month.', np: 'हप्तामा ३ पटक रेकर्ड। लामो मौन र « euh » गन्नुहोस्: हरेक महिना आधा।' },
    ],
  },
}

export const TIME_BUDGET: { skill: ExamPart['skill']; tcf: string; tef: string; rule: Text }[] = [
  { skill: 'listening', tcf: '35 min · 39 Q', tef: '40 min', rule: { en: 'No time control: the audio sets the pace. Answer before the next recording.', np: 'अडियोले गति तय गर्छ। अर्को रेकर्डिङअघि उत्तर दिनुहोस्।' } },
  { skill: 'reading', tcf: '60 min · 39 Q', tef: '60 min', rule: { en: '≈ 1½ min per question on average: fast at the start, slower at the end.', np: 'औसत प्रति प्रश्न ≈ १½ मिनेट: सुरुमा छिटो, अन्त्यमा ढिलो।' } },
  { skill: 'writing', tcf: '60 min · 3 tasks', tef: '60 min · 2 sections', rule: { en: 'TCF 10 / 20 / 30 min · TEF 25 / 35 min. Always keep 5 min to check.', np: 'TCF १० / २० / ३० मिनेट · TEF २५ / ३५। जाँच्न सधैं ५ मिनेट।' } },
  { skill: 'speaking', tcf: '≈ 12 min · 3 tasks', tef: '15 min · 2 sections', rule: { en: 'The examiner keeps time. Your job: never stop talking first.', np: 'समय परीक्षकले हेर्छन्। तपाईंको काम: पहिले बोल्न नरोक्नु।' } },
]

export const GOLDEN_RULES: Text[] = [
  { en: 'Never leave a multiple-choice question blank: there is no penalty for a wrong answer.', np: 'बहुविकल्पीय प्रश्न कहिल्यै खाली नछोड्नुहोस्: गलत उत्तरमा अंक कट्दैन।' },
  { en: 'Read the question before the text or audio, every single time.', np: 'हरेक पटक पाठ वा अडियोअघि प्रश्न पढ्नुहोस्।' },
  { en: 'The answer that copies the text word for word is suspicious; look for the synonym.', np: 'पाठ शब्दशः सार्ने उत्तर शंकास्पद; समानार्थी खोज्नुहोस्।' },
  { en: 'After « mais », « cependant », « finalement » comes the information that counts.', np: '« mais », « cependant », « finalement » पछि महत्त्वपूर्ण जानकारी आउँछ।' },
  { en: 'In writing, simple and correct beats complex and wrong, but add 2–3 B2 structures you master.', np: 'लेखाइमा जटिल र गलतभन्दा सरल र सही राम्रो, तर जानेका २–३ B2 संरचना थप्नुहोस्।' },
  { en: 'Choose tu or vous in the first line and never switch.', np: 'पहिलो लाइनमै tu वा vous छान्नुहोस् र कहिल्यै नबदल्नुहोस्।' },
  { en: 'Every opinion needs a reason AND an example.', np: 'हरेक विचारमा कारण र उदाहरण चाहिन्छ।' },
  { en: 'In speaking, silence is the only real failure. Keep going, rephrase, ask to repeat.', np: 'बोलाइमा मौन नै एकमात्र असफलता। बोलिरहनुहोस्, फेरि भन्नुहोस्, दोहोर्याउन सोध्नुहोस्।' },
  { en: 'Your weakest skill decides your bonus: train it most.', np: 'सबैभन्दा कमजोर सीपले बोनस तय गर्छ: त्यसैलाई धेरै अभ्यास।' },
  { en: 'Do at least 3 full mocks under exam conditions before test day.', np: 'परीक्षाअघि परीक्षाकै अवस्थामा कम्तीमा ३ पूर्ण नमुना दिनुहोस्।' },
]

/** How to eliminate wrong answers, shown as a worked example. */
export const ELIMINATION = {
  text: 'La médiathèque prolonge ses horaires : dès le 1er septembre, elle restera ouverte jusqu’à 21 h du mardi au jeudi, au lieu de 19 h actuellement. Le lundi, elle demeure fermée.',
  question: 'Que change la médiathèque ?',
  options: [
    { o: 'Elle ouvre le lundi.', why: { en: '✗ « Le lundi, elle demeure fermée » (stays closed).', np: '✗ सोमबार बन्द नै रहन्छ।' } },
    { o: 'Elle ferme à 19 h tous les jours.', why: { en: '✗ 19 h is the OLD time (« actuellement »), and « tous les jours » is an extreme word.', np: '✗ १९ बजे पुरानो समय हो, र « tous les jours » चरम शब्द।' } },
    { o: 'Elle ferme plus tard certains soirs.', why: { en: '✓ jusqu’à 21 h du mardi au jeudi = later on some evenings (synonym of the text).', np: '✓ मंगल–बिही २१ बजेसम्म = केही साँझ ढिलो।' }, ok: true },
    { o: 'Elle ferme le 1er septembre.', why: { en: '✗ Copies « 1er septembre » but changes the meaning: that is when the new hours START.', np: '✗ « 1er septembre » सार्छ तर अर्थ बदल्छ: नयाँ समय सुरु हुने दिन हो।' } },
  ],
}
