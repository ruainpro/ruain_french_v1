// TEF Canada / TCF Canada exam centre content. English + Nepali; French only as examples.
// Official rules change: every page links to the official sites and says to check before booking.
import type { Text } from './syllabus'

export interface ExamPart {
  skill: 'listening' | 'reading' | 'writing' | 'speaking'
  fr: string
  time: string
  format: Text
  tasks?: (Text & { title: Text })[]
  score: string
}

export const SKILL_META = {
  listening: { icon: '🎧', en: 'Listening', np: 'सुनाइ', fr: 'Compréhension orale (CO)' },
  reading: { icon: '📖', en: 'Reading', np: 'पढाइ', fr: 'Compréhension écrite (CE)' },
  writing: { icon: '✍️', en: 'Writing', np: 'लेखाइ', fr: 'Expression écrite (EE)' },
  speaking: { icon: '🗣️', en: 'Speaking', np: 'बोलाइ', fr: 'Expression orale (EO)' },
} as const

export const TCF: { name: string; by: string; url: string; total: string; parts: ExamPart[] } = {
  name: 'TCF Canada',
  by: 'France Éducation international',
  url: 'https://www.france-education-international.fr/test/tcf-canada',
  total: '≈ 2 h 50',
  parts: [
    { skill: 'listening', fr: 'Compréhension orale', time: '35 min', score: '100–699', format: { en: '39 multiple-choice questions. Recordings get harder as you go (A1 → C2). Each recording is played once.', np: '३९ बहुविकल्पीय प्रश्न। रेकर्डिङ क्रमशः गाह्रो हुँदै जान्छ (A1 → C2)। हरेक रेकर्डिङ एक पटक मात्र बज्छ।' } },
    { skill: 'reading', fr: 'Compréhension écrite', time: '60 min', score: '100–699', format: { en: '39 multiple-choice questions on texts that get harder: notices, ads, emails, articles.', np: '३९ बहुविकल्पीय प्रश्न, क्रमशः गाह्रो हुने लेखमा: सूचना, विज्ञापन, इमेल, लेख।' } },
    {
      skill: 'writing', fr: 'Expression écrite', time: '60 min', score: '0–20',
      format: { en: '3 writing tasks, marked by examiners.', np: '३ लेखन कार्य, परीक्षकले अंक दिन्छन्।' },
      tasks: [
        { title: { en: 'Task 1 · Short message (60–120 words)', np: 'काम १ · छोटो सन्देश (६०–१२० शब्द)' }, en: 'Write to someone to describe, invite, thank or give information.', np: 'कसैलाई वर्णन, निम्तो, धन्यवाद वा जानकारी दिन लेख्ने।' },
        { title: { en: 'Task 2 · Article, blog or letter (120–150 words)', np: 'काम २ · लेख, ब्लग वा पत्र (१२०–१५० शब्द)' }, en: 'Tell an experience or event and give your impressions.', np: 'अनुभव वा घटना भन्ने र आफ्नो छाप दिने।' },
        { title: { en: 'Task 3 · Compare two points of view (120–180 words)', np: 'काम ३ · दुई दृष्टिकोण तुलना (१२०–१८० शब्द)' }, en: 'Read two short documents with different opinions, summarise them and give your own view.', np: 'फरक विचारका दुई छोटा कागजात पढ्ने, सारांश गर्ने र आफ्नो विचार दिने।' },
      ],
    },
    {
      skill: 'speaking', fr: 'Expression orale', time: '≈ 12 min', score: '0–20',
      format: { en: 'Face-to-face with an examiner, 3 tasks.', np: 'परीक्षकसँग आमने-सामने, ३ काम।' },
      tasks: [
        { title: { en: 'Task 1 · Guided interview (2 min, no preparation)', np: 'काम १ · निर्देशित अन्तर्वार्ता (२ मिनेट, तयारी बिना)' }, en: 'Talk about yourself: family, work, studies, hobbies, plans.', np: 'आफ्नो बारेमा: परिवार, काम, पढाइ, रुचि, योजना।' },
        { title: { en: 'Task 2 · Get information (≈ 5½ min incl. 2 min preparation)', np: 'काम २ · जानकारी लिने (≈ ५½ मिनेट, २ मिनेट तयारी सहित)' }, en: 'Role-play an everyday situation and ask the examiner questions.', np: 'दैनिक अवस्थाको भूमिका खेल्ने र परीक्षकलाई प्रश्न सोध्ने।' },
        { title: { en: 'Task 3 · Give your opinion (≈ 4½ min, no preparation)', np: 'काम ३ · आफ्नो विचार दिने (≈ ४½ मिनेट, तयारी बिना)' }, en: 'Answer a question on a topic and defend your point of view with examples.', np: 'विषयमा प्रश्नको जवाफ दिने र उदाहरणसहित आफ्नो दृष्टिकोण बचाउ गर्ने।' },
      ],
    },
  ],
}

export const TEF: { name: string; by: string; url: string; total: string; parts: ExamPart[] } = {
  name: 'TEF Canada',
  by: 'Le français des affaires (CCI Paris Île-de-France)',
  url: 'https://www.lefrancaisdesaffaires.fr/',
  total: '≈ 2 h 55',
  parts: [
    { skill: 'listening', fr: 'Compréhension orale', time: '40 min', score: 'NCLC via IRCC chart', format: { en: 'Multiple-choice questions on announcements, conversations, radio and interviews.', np: 'सूचना, कुराकानी, रेडियो र अन्तर्वार्तामा बहुविकल्पीय प्रश्न।' } },
    { skill: 'reading', fr: 'Compréhension écrite', time: '60 min', score: 'NCLC via IRCC chart', format: { en: 'Multiple-choice questions on everyday documents, emails, articles and opinion texts.', np: 'दैनिक कागजात, इमेल, लेख र विचार लेखमा बहुविकल्पीय प्रश्न।' } },
    {
      skill: 'writing', fr: 'Expression écrite', time: '60 min', score: 'NCLC via IRCC chart',
      format: { en: '2 writing tasks, marked by examiners.', np: '२ लेखन कार्य, परीक्षकले अंक दिन्छन्।' },
      tasks: [
        { title: { en: 'Section A · Continue a news story (at least 80 words)', np: 'खण्ड A · समाचार कथा अघि बढाउने (कम्तीमा ८० शब्द)' }, en: 'You get the start of a short news item and write what happened next, in the past tense.', np: 'छोटो समाचारको सुरुवात दिइन्छ, त्यसपछि के भयो भूतकालमा लेख्ने।' },
        { title: { en: 'Section B · Give and defend an opinion (at least 200 words)', np: 'खण्ड B · विचार दिने र बचाउ गर्ने (कम्तीमा २०० शब्द)' }, en: 'React to a statement (for example in a letter to a newspaper) with clear arguments and examples.', np: 'कुनै भनाइमा (जस्तै पत्रिकालाई पत्र) स्पष्ट तर्क र उदाहरणसहित प्रतिक्रिया दिने।' },
      ],
    },
    {
      skill: 'speaking', fr: 'Expression orale', time: '15 min', score: 'NCLC via IRCC chart',
      format: { en: 'With an examiner who plays a role, 2 tasks.', np: 'भूमिका खेल्ने परीक्षकसँग, २ काम।' },
      tasks: [
        { title: { en: 'Section A · Get information (≈ 5 min)', np: 'खण्ड A · जानकारी लिने (≈ ५ मिनेट)' }, en: 'You see an advertisement and "call" to ask about 10 questions (price, dates, conditions…).', np: 'विज्ञापन हेरेर "फोन गरी" करिब १० प्रश्न सोध्ने (मूल्य, मिति, सर्त…)।' },
        { title: { en: 'Section B · Persuade a friend (≈ 10 min)', np: 'खण्ड B · साथीलाई मनाउने (≈ १० मिनेट)' }, en: 'Present an offer from an advertisement and convince the examiner (your "friend"), answering their objections.', np: 'विज्ञापनको प्रस्ताव प्रस्तुत गरी परीक्षक (तपाईंको "साथी") लाई मनाउने, उनका आपत्तिको जवाफ दिँदै।' },
      ],
    },
  ],
}

/** TCF Canada → NCLC (IRCC equivalency chart). Always confirm on canada.ca before relying on it. */
export const TCF_NCLC: { nclc: string; co: string; ce: string; ee: string; eo: string }[] = [
  { nclc: '10+', co: '549–699', ce: '549–699', ee: '16–20', eo: '16–20' },
  { nclc: '9', co: '523–548', ce: '524–548', ee: '14–15', eo: '14–15' },
  { nclc: '8', co: '503–522', ce: '499–523', ee: '12–13', eo: '12–13' },
  { nclc: '7', co: '458–502', ce: '453–498', ee: '10–11', eo: '10–11' },
  { nclc: '6', co: '398–457', ce: '406–452', ee: '7–9', eo: '7–9' },
  { nclc: '5', co: '369–397', ce: '375–405', ee: '6', eo: '6' },
  { nclc: '4', co: '331–368', ce: '342–374', ee: '4–5', eo: '4–5' },
]

export const STRATEGIES: Record<ExamPart['skill'], { tips: Text[]; mistakes: Text[]; practice: { label: Text; to: string } }> = {
  listening: {
    tips: [
      { en: 'Read the question and the 4 answers BEFORE the audio starts. Know what you are listening for.', np: 'अडियो सुरु हुनुअघि प्रश्न र ४ उत्तर पढ्नुहोस्। के सुन्ने हो थाहा पाउनुहोस्।' },
      { en: 'Listen for numbers, times, places and negation (ne … pas changes everything).', np: 'संख्या, समय, ठाउँ र नकारात्मक (ne … pas ले सबै बदल्छ) सुन्नुहोस्।' },
      { en: 'The right answer often uses different words (synonyms) than the audio.', np: 'सही उत्तरमा प्रायः अडियोभन्दा फरक शब्द (समानार्थी) हुन्छ।' },
      { en: 'An answer that repeats exact words from the audio is often a trap.', np: 'अडियोकै शब्द दोहोर्याउने उत्तर प्रायः जाल हुन्छ।' },
      { en: 'Missed it? Choose your best guess and move on. Never stay stuck.', np: 'छुट्यो? सबैभन्दा राम्रो अनुमान छान्नुहोस् र अघि बढ्नुहोस्। अड्किनु हुँदैन।' },
      { en: 'Train daily with real French: Radio-Canada, RFI Français facile, TV5MONDE.', np: 'दिनहुँ वास्तविक फ्रेन्चसँग अभ्यास: Radio-Canada, RFI Français facile, TV5MONDE।' },
    ],
    mistakes: [
      { en: 'Confusing 70s and 90s (soixante-dix… / quatre-vingt-dix…).', np: '७० र ९० का संख्या झुक्किनु।' },
      { en: 'Missing the plural: listen to le / les, not to the noun.', np: 'बहुवचन छुटाउनु: नाम होइन, le / les सुन्नुहोस्।' },
    ],
    practice: { label: { en: 'Practice › Listening (course words)', np: 'अभ्यास › सुनाइ' }, to: '/practice?scope=all&mode=listen' },
  },
  reading: {
    tips: [
      { en: 'Manage time: about 1½ minutes per question. Easy questions come first, so go fast there.', np: 'समय मिलाउनुहोस्: प्रति प्रश्न करिब १½ मिनेट। सजिला प्रश्न सुरुमा, त्यहाँ छिटो जानुहोस्।' },
      { en: 'Read the question first, then scan the text for the answer.', np: 'पहिले प्रश्न पढ्नुहोस्, अनि उत्तर खोज्न लेख हेर्नुहोस्।' },
      { en: 'Look at titles, dates, names and connectors (mais, donc, cependant).', np: 'शीर्षक, मिति, नाम र जोड्ने शब्द (mais, donc, cependant) हेर्नुहोस्।' },
      { en: 'Understand the purpose: inform, persuade, complain, advertise?', np: 'उद्देश्य बुझ्नुहोस्: जानकारी, मनाउने, गुनासो, विज्ञापन?' },
      { en: 'Don\'t translate every word. Guess meaning from context.', np: 'हरेक शब्द अनुवाद नगर्नुहोस्। सन्दर्भबाट अर्थ अनुमान गर्नुहोस्।' },
    ],
    mistakes: [
      { en: 'Spending 5 minutes on one hard question.', np: 'एउटा गाह्रो प्रश्नमा ५ मिनेट खर्च गर्नु।' },
      { en: 'Choosing an answer that is true in life but not said in the text.', np: 'जीवनमा सत्य तर लेखमा नभनिएको उत्तर छान्नु।' },
    ],
    practice: { label: { en: 'Practice › Mixed quiz', np: 'अभ्यास › मिश्रित क्विज' }, to: '/practice?scope=all&mode=quiz' },
  },
  writing: {
    tips: [
      { en: 'Plan 5 minutes, write, then keep 5 minutes to check accents, agreements and verb endings.', np: '५ मिनेट योजना, लेख्नुहोस्, अनि उच्चारण चिन्ह, लिङ्ग-वचन र क्रियाको अन्त्य जाँच्न ५ मिनेट राख्नुहोस्।' },
      { en: 'Respect the word count. Too short loses points; far too long wastes time.', np: 'शब्द संख्या पालना गर्नुहोस्। धेरै छोटोमा अंक काटिन्छ; धेरै लामोमा समय खेर जान्छ।' },
      { en: 'Use a clear structure: introduction → 2–3 ideas with examples → conclusion.', np: 'स्पष्ट संरचना: भूमिका → उदाहरणसहित २–३ विचार → निष्कर्ष।' },
      { en: 'Use connectors to show logic: d\'abord, ensuite, cependant, donc, enfin.', np: 'तर्क देखाउन जोड्ने शब्द: d\'abord, ensuite, cependant, donc, enfin।' },
      { en: 'Choose the right register: tu for a friend, vous for formal letters.', np: 'सही शैली: साथीलाई tu, औपचारिक पत्रमा vous।' },
      { en: 'Simple and correct beats complex and wrong.', np: 'जटिल र गलतभन्दा सजिलो र सही राम्रो।' },
    ],
    mistakes: [
      { en: 'Not answering every point of the instructions.', np: 'निर्देशनका सबै बुँदाको जवाफ नदिनु।' },
      { en: 'Mixing tu and vous in the same text.', np: 'एउटै लेखमा tu र vous मिसाउनु।' },
    ],
    practice: { label: { en: 'Practice › Spelling & sentence builder', np: 'अभ्यास › हिज्जे र वाक्य निर्माण' }, to: '/practice?scope=all&mode=spell' },
  },
  speaking: {
    tips: [
      { en: 'Prepare a 2-minute self-introduction by heart: you will use it.', np: '२ मिनेटको आफ्नो परिचय कण्ठ गर्नुहोस्: पक्कै काम लाग्छ।' },
      { en: 'Keep talking. Short pauses are fine; long silences lose points.', np: 'बोलिरहनुहोस्। छोटो रोकावट ठीक; लामो मौनले अंक घटाउँछ।' },
      { en: 'Ask questions in different ways: Est-ce que…? Quel est…? Combien…? Pourriez-vous…?', np: 'फरक तरिकाले प्रश्न सोध्नुहोस्: Est-ce que…? Quel est…? Combien…? Pourriez-vous…?' },
      { en: 'Give opinions with reasons and examples: À mon avis… parce que… Par exemple…', np: 'कारण र उदाहरणसहित विचार: À mon avis… parce que… Par exemple…' },
      { en: 'Didn\'t understand? Ask: Pouvez-vous répéter, s\'il vous plaît ? (It\'s allowed.)', np: 'बुझिएन? सोध्नुहोस्: Pouvez-vous répéter, s\'il vous plaît ? (अनुमति छ।)' },
      { en: 'Record yourself on your phone and listen back once a week.', np: 'हप्तामा एक पटक फोनमा आफ्नो आवाज रेकर्ड गरेर सुन्नुहोस्।' },
    ],
    mistakes: [
      { en: 'Answering with one word. Always add a reason or example.', np: 'एक शब्दमा जवाफ दिनु। सधैं कारण वा उदाहरण थप्नुहोस्।' },
      { en: 'Learning answers by heart word-for-word: examiners notice. Learn structures instead.', np: 'उत्तर शब्दशः कण्ठ गर्नु: परीक्षकले थाहा पाउँछन्। संरचना सिक्नुहोस्।' },
    ],
    practice: { label: { en: 'Practice › Speak (pronunciation score)', np: 'अभ्यास › बोल्ने (उच्चारण अंक)' }, to: '/practice?scope=all&mode=speak' },
  },
}

export interface Phrase extends Text {
  fr: string
}

export const PHRASES: { id: string; icon: string; title: Text; use: Text; items: Phrase[] }[] = [
  {
    id: 'opinion', icon: '💬', title: { en: 'Giving your opinion', np: 'आफ्नो विचार दिने' }, use: { en: 'Speaking task 3 / TEF B, writing task 3 / TEF B', np: 'बोलाइ काम ३ / TEF B, लेखाइ काम ३ / TEF B' },
    items: [
      { fr: 'À mon avis, …', en: 'In my opinion, …', np: 'मेरो विचारमा, …' },
      { fr: 'Je pense que…', en: 'I think that…', np: 'मलाई लाग्छ कि…' },
      { fr: 'Je suis tout à fait d’accord avec cette idée.', en: 'I completely agree with this idea.', np: 'म यो विचारसँग पूर्ण सहमत छु।' },
      { fr: 'Je ne suis pas d’accord, parce que…', en: 'I don’t agree, because…', np: 'म सहमत छैन, किनभने…' },
      { fr: 'D’un côté…, de l’autre côté…', en: 'On one hand…, on the other hand…', np: 'एकातिर…, अर्कोतिर…' },
    ],
  },
  {
    id: 'structure', icon: '🧱', title: { en: 'Organising your ideas', np: 'विचार मिलाउने' }, use: { en: 'All writing tasks and long answers', np: 'सबै लेखन कार्य र लामा उत्तर' },
    items: [
      { fr: 'Tout d’abord, …', en: 'First of all, …', np: 'सबैभन्दा पहिले, …' },
      { fr: 'Ensuite, …', en: 'Then / next, …', np: 'त्यसपछि, …' },
      { fr: 'Par exemple, …', en: 'For example, …', np: 'उदाहरणका लागि, …' },
      { fr: 'Cependant, …', en: 'However, …', np: 'तर / तैपनि, …' },
      { fr: 'Par conséquent, …', en: 'As a result, …', np: 'फलस्वरूप, …' },
      { fr: 'En conclusion, …', en: 'In conclusion, …', np: 'निष्कर्षमा, …' },
    ],
  },
  {
    id: 'questions', icon: '❓', title: { en: 'Asking for information', np: 'जानकारी सोध्ने' }, use: { en: 'TCF speaking task 2 / TEF section A', np: 'TCF बोलाइ काम २ / TEF खण्ड A' },
    items: [
      { fr: 'Bonjour, j’appelle au sujet de votre annonce.', en: 'Hello, I’m calling about your advertisement.', np: 'नमस्ते, म तपाईंको विज्ञापनबारे फोन गर्दैछु।' },
      { fr: 'Est-ce que vous pourriez me donner plus d’informations ?', en: 'Could you give me more information?', np: 'मलाई थप जानकारी दिन सक्नुहुन्छ?' },
      { fr: 'Combien ça coûte ?', en: 'How much does it cost?', np: 'कति पर्छ?' },
      { fr: 'Quels sont les horaires ?', en: 'What are the hours?', np: 'समय तालिका के हो?' },
      { fr: 'Est-ce qu’il faut réserver à l’avance ?', en: 'Do I need to book in advance?', np: 'अग्रिम बुक गर्नुपर्छ?' },
      { fr: 'Pouvez-vous répéter, s’il vous plaît ?', en: 'Can you repeat, please?', np: 'कृपया फेरि भन्नुहुन्छ?' },
    ],
  },
  {
    id: 'persuade', icon: '🤝', title: { en: 'Persuading someone', np: 'कसैलाई मनाउने' }, use: { en: 'TEF speaking section B', np: 'TEF बोलाइ खण्ड B' },
    items: [
      { fr: 'Tu devrais essayer, ça vaut vraiment la peine !', en: 'You should try, it’s really worth it!', np: 'तिमीले प्रयास गर्नुपर्छ, साँच्चै फाइदा छ!' },
      { fr: 'Imagine : …', en: 'Imagine: …', np: 'सोच त: …' },
      { fr: 'Je te comprends, mais…', en: 'I understand you, but…', np: 'म तिमीलाई बुझ्छु, तर…' },
      { fr: 'Ne t’inquiète pas pour le prix, …', en: 'Don’t worry about the price, …', np: 'मूल्यको चिन्ता नगर, …' },
      { fr: 'En plus, c’est bon pour ta santé.', en: 'Plus, it’s good for your health.', np: 'त्यसमाथि, यो तिम्रो स्वास्थ्यका लागि राम्रो छ।' },
    ],
  },
  {
    id: 'letters', icon: '✉️', title: { en: 'Letters and emails', np: 'पत्र र इमेल' }, use: { en: 'Writing task 1 and formal letters', np: 'लेखाइ काम १ र औपचारिक पत्र' },
    items: [
      { fr: 'Madame, Monsieur,', en: 'Dear Sir or Madam, (formal)', np: 'आदरणीय महोदय / महोदया, (औपचारिक)' },
      { fr: 'Je vous écris pour…', en: 'I am writing to you to…', np: 'म तपाईंलाई … का लागि लेख्दैछु।' },
      { fr: 'Je vous remercie par avance de votre réponse.', en: 'Thank you in advance for your reply.', np: 'तपाईंको जवाफका लागि अग्रिम धन्यवाद।' },
      { fr: 'Cordialement,', en: 'Kind regards, (formal)', np: 'शुभकामनासहित, (औपचारिक)' },
      { fr: 'Salut ! Ça va ?', en: 'Hi! How are you? (friend)', np: 'नमस्ते! के छ? (साथी)' },
      { fr: 'À bientôt ! Bises,', en: 'See you soon! Love, (friend)', np: 'छिट्टै भेटौंला! माया, (साथी)' },
    ],
  },
  {
    id: 'yourself', icon: '🙋', title: { en: 'Talking about yourself', np: 'आफ्नो बारेमा भन्ने' }, use: { en: 'TCF speaking task 1', np: 'TCF बोलाइ काम १' },
    items: [
      { fr: 'Je m’appelle … et je viens du Népal.', en: 'My name is … and I come from Nepal.', np: 'मेरो नाम … हो र म नेपालबाट आएको हुँ।' },
      { fr: 'J’habite au Canada depuis deux ans.', en: 'I have lived in Canada for two years.', np: 'म दुई वर्षदेखि क्यानडामा बस्छु।' },
      { fr: 'Je travaille comme …', en: 'I work as a …', np: 'म … को रूपमा काम गर्छु।' },
      { fr: 'Pendant mon temps libre, j’aime…', en: 'In my free time, I like…', np: 'फुर्सदको समयमा, मलाई … मन पर्छ।' },
      { fr: 'J’apprends le français pour obtenir la résidence permanente.', en: 'I am learning French to get permanent residence.', np: 'म स्थायी बसोबास (PR) पाउन फ्रेन्च सिक्दैछु।' },
    ],
  },
]

export const CHECKLIST: { title: Text; items: Text[] }[] = [
  {
    title: { en: 'Before you book', np: 'बुक गर्नुअघि' },
    items: [
      { en: 'Choose TEF Canada OR TCF Canada. Make sure it is the "Canada" version: other versions are not accepted for PR.', np: 'TEF Canada वा TCF Canada छान्नुहोस्। "Canada" संस्करण नै हुनुपर्छ: अरू संस्करण PR का लागि मान्य हुँदैनन्।' },
      { en: 'Find an approved test centre on the official website and compare dates and fees.', np: 'आधिकारिक वेबसाइटमा मान्यताप्राप्त परीक्षा केन्द्र खोज्नुहोस् र मिति तथा शुल्क तुलना गर्नुहोस्।' },
      { en: 'Book 6–8 weeks ahead. Popular centres fill up fast.', np: '६–८ हप्ता अघि बुक गर्नुहोस्। लोकप्रिय केन्द्र छिट्टै भरिन्छन्।' },
      { en: 'Your name must match your passport exactly.', np: 'तपाईंको नाम राहदानीसँग ठ्याक्कै मिल्नुपर्छ।' },
    ],
  },
  {
    title: { en: 'Last 2 weeks', np: 'अन्तिम २ हप्ता' },
    items: [
      { en: 'Do at least 2 full mock exams in real time.', np: 'वास्तविक समयमा कम्तीमा २ पूर्ण नमुना परीक्षा दिनुहोस्।' },
      { en: 'Review your phrase bank and self-introduction every day.', np: 'हरेक दिन वाक्यांश संग्रह र आफ्नो परिचय दोहोर्याउनुहोस्।' },
      { en: 'Sleep well. Don\'t start new grammar now; review what you know.', np: 'राम्रोसँग सुत्नुहोस्। अब नयाँ व्याकरण सुरु नगर्नुहोस्; जानेको दोहोर्याउनुहोस्।' },
    ],
  },
  {
    title: { en: 'On test day', np: 'परीक्षाको दिन' },
    items: [
      { en: 'Bring the ID required by your centre (usually your passport).', np: 'केन्द्रले मागेको परिचयपत्र ल्याउनुहोस् (प्रायः राहदानी)।' },
      { en: 'Arrive early. Phones and notes are not allowed in the room.', np: 'चाँडै पुग्नुहोस्। कोठामा फोन र नोट लैजान पाइँदैन।' },
      { en: 'Watch the clock in every part and never leave a question blank.', np: 'हरेक भागमा घडी हेर्नुहोस् र कुनै प्रश्न खाली नछोड्नुहोस्।' },
    ],
  },
  {
    title: { en: 'After the test', np: 'परीक्षापछि' },
    items: [
      { en: 'Results usually arrive within a few weeks. Keep the official result document.', np: 'नतिजा प्रायः केही हप्तामा आउँछ। आधिकारिक नतिजा कागजात सुरक्षित राख्नुहोस्।' },
      { en: 'Results are valid for 2 years for IRCC. Enter them in your Express Entry profile.', np: 'IRCC का लागि नतिजा २ वर्ष मान्य हुन्छ। Express Entry प्रोफाइलमा भर्नुहोस्।' },
    ],
  },
]

export const FAQ: { q: Text; a: Text }[] = [
  {
    q: { en: 'TEF or TCF: which one is easier?', np: 'TEF कि TCF: कुन सजिलो?' },
    a: { en: 'Neither is "easier". IRCC accepts both equally. Look at both formats (see "TEF vs TCF"), try a sample, and choose the one whose tasks and dates suit you.', np: 'कुनै पनि "सजिलो" होइन। IRCC ले दुवैलाई बराबर मान्छ। दुवैको ढाँचा हेर्नुहोस्, नमुना प्रयास गर्नुहोस्, र तपाईंलाई मिल्ने काम र मिति भएको छान्नुहोस्।' },
  },
  {
    q: { en: 'How long does it take to reach NCLC 7 from zero?', np: 'शून्यबाट NCLC 7 पुग्न कति समय लाग्छ?' },
    a: { en: 'Usually around 550–650 hours of study (B2). With 1–1½ hours every day, that is about 12–16 months. Regular daily study matters more than long weekend sessions.', np: 'प्रायः करिब ५५०–६५० घण्टा अध्ययन (B2)। दिनहुँ १–१½ घण्टा पढे करिब १२–१६ महिना। सप्ताहान्तका लामा सत्रभन्दा दैनिक नियमित अध्ययन महत्त्वपूर्ण।' },
  },
  {
    q: { en: 'Do I need NCLC 7 in all four skills?', np: 'चारै सीपमा NCLC 7 चाहिन्छ?' },
    a: { en: 'For the French bonus CRS points and French-language draws, yes: each of the four skills must be NCLC 7 or higher. One weak skill can block the bonus.', np: 'फ्रेन्च बोनस CRS अंक र फ्रेन्च भाषा ड्रका लागि, हो: चारै सीप छुट्टाछुट्टै NCLC 7 वा माथि हुनुपर्छ। एउटा कमजोर सीपले बोनस रोक्न सक्छ।' },
  },
  {
    q: { en: 'Can I use French and English together?', np: 'फ्रेन्च र अंग्रेजी सँगै प्रयोग गर्न मिल्छ?' },
    a: { en: 'Yes. One language is your first official language and the other your second, and both can earn CRS points.', np: 'मिल्छ। एउटा भाषा पहिलो आधिकारिक र अर्को दोस्रो हुन्छ, र दुवैले CRS अंक दिन सक्छन्।' },
  },
  {
    q: { en: 'Will I hear Canadian (Québec) French?', np: 'के क्यानडाली (Québec) फ्रेन्च सुनिन्छ?' },
    a: { en: 'The tests use standard French, but you may hear different accents. Listen to both French and Canadian media (Radio-Canada, TV5) so no accent surprises you.', np: 'परीक्षामा मानक फ्रेन्च हुन्छ, तर फरक लवज सुनिन सक्छ। फ्रान्स र क्यानडा दुवैका सञ्चार (Radio-Canada, TV5) सुन्नुहोस्, कुनै लवजले अचम्मित नबनाओस्।' },
  },
  {
    q: { en: 'Where can I take the test?', np: 'परीक्षा कहाँ दिन सकिन्छ?' },
    a: { en: 'At approved centres in Canada and in many other countries. Centre lists and dates change, so check the official TEF / TCF websites.', np: 'क्यानडा र धेरै अरू देशका मान्यताप्राप्त केन्द्रमा। केन्द्र र मिति बदलिन्छन्, त्यसैले TEF / TCF को आधिकारिक वेबसाइट हेर्नुहोस्।' },
  },
]
