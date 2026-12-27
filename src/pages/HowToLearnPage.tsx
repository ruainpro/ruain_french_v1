// French Course › How to learn French fast and smart: the learning science in plain words, a 5-step pronunciation
// method, sentence frames (how words combine), free ways to practise online, mistakes to avoid and an 8-week A1 plan.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Bi, T } from '../lib/i18n'
import { BT, DocPage, DocTitle, Example, ExLine, H2, Note, P, PrevNext, UL, type Text } from '../components/Doc'

const RULES: { icon: string; title: Text; how: Text }[] = [
  { icon: '👂', title: { en: '1 · Lots of input you understand', np: '१ · बुझिने कुरा धेरै सुन्ने र पढ्ने' }, how: { en: 'Your brain learns a language from messages it understands. Listen and read things you get at about 80–90%: not too easy, not too hard. 15–20 minutes every day is enough to start.', np: 'दिमागले बुझेका सन्देशबाट भाषा सिक्छ। ८०–९०% बुझिने कुरा सुन्नुहोस् र पढ्नुहोस्: धेरै सजिलो होइन, धेरै गाह्रो होइन। सुरुमा दैनिक १५–२० मिनेट पर्याप्त।' } },
  { icon: '🧠', title: { en: '2 · Test yourself, don’t re-read', np: '२ · फेरि पढ्ने होइन, आफैंलाई जाँच्ने' }, how: { en: 'Hide the answer and try to remember it (active recall). Re-reading feels easy but is weak. Every quiz, flashcard and "Test me" game on this site is active recall.', np: 'उत्तर लुकाएर सम्झने प्रयास गर्नुहोस्। फेरि पढ्दा सजिलो लाग्छ तर कमजोर हुन्छ। यो साइटका हरेक क्विज, फ्ल्यासकार्ड र "Test me" खेल यही हो।' } },
  { icon: '📆', title: { en: '3 · Review just before you forget', np: '३ · बिर्सनुअघि दोहोर्याउने' }, how: { en: 'Spaced repetition: review a word after 1 day, 3 days, 1 week, 2 weeks, 1 month. 5 minutes of ⭐ My words every day does this for you.', np: '१ दिन, ३ दिन, १ हप्ता, २ हप्ता, १ महिनापछि दोहोर्याउनुहोस्। हरेक दिन ५ मिनेट ⭐ मेरा शब्दले यो गर्छ।' } },
  { icon: '🧱', title: { en: '4 · Learn chunks, not single words', np: '४ · एक्लो शब्द होइन, शब्द-समूह सिक्ने' }, how: { en: 'Learn « un café », « j’ai besoin de », « est-ce que je peux… ? » as one block. Chunks give you gender, grammar and pronunciation for free, and you speak faster.', np: '« un café », « j’ai besoin de », « est-ce que je peux… ? » लाई एउटै टुक्राझैं सिक्नुहोस्। यसले लिङ्ग, व्याकरण र उच्चारण सित्तैमा दिन्छ, र छिटो बोलिन्छ।' } },
  { icon: '🗣️', title: { en: '5 · Speak out loud from day 1', np: '५ · पहिलो दिनदेखि ठूलो स्वरमा बोल्ने' }, how: { en: 'Your mouth is a muscle. Read every example aloud, record yourself, and shadow audio. Silent study makes a good reader and a weak speaker.', np: 'मुख एउटा मांसपेशी हो। हरेक उदाहरण ठूलो स्वरमा पढ्नुहोस्, आफ्नो आवाज रेकर्ड गर्नुहोस्, र छाया अभ्यास गर्नुहोस्। चुपचाप पढ्दा राम्रो पाठक तर कमजोर वक्ता बनिन्छ।' } },
  { icon: '❤️', title: { en: '6 · Make it about YOUR life', np: '६ · आफ्नै जीवनबारे बनाउने' }, how: { en: 'After every lesson, write 3 sentences about you: your family, job, city, Canada plans. Personal sentences stick, and they become your exam answers.', np: 'हरेक पाठपछि आफ्नैबारे ३ वाक्य लेख्नुहोस्: परिवार, काम, सहर, क्यानडाको योजना। आफ्ना वाक्य सम्झिन्छन्, र परीक्षाका उत्तर बन्छन्।' } },
]

const PRON_STEPS: { icon: string; t: Text; to?: string }[] = [
  { icon: '👂', t: { en: 'Hear it: tap 🔊 (turn on slow mode in ⚙ Settings). Listen 3 times before you speak.', np: 'सुन्नुहोस्: 🔊 थिच्नुहोस् (⚙ सेटिङमा ढिलो मोड)। बोल्नुअघि ३ पटक सुन्नुहोस्।' } },
  { icon: '👄', t: { en: 'See the mouth: lips round or smiling? Tongue up or down? Read the "In simple words" boxes.', np: 'मुख हेर्नुहोस्: ओठ गोलो कि मुस्कान? जिब्रो माथि कि तल? "सजिलो भाषामा" बक्स पढ्नुहोस्।' }, to: '/lesson/a1-sons-nepalais' },
  { icon: '⚖️', t: { en: 'Practise pairs: tu / tout, le / les, vin / vent. If you can hear the difference, you can make it. The Pronunciation Lab drills exactly this.', np: 'जोडी अभ्यास: tu / tout, le / les, vin / vent। फरक सुन्न सके, बोल्न पनि सक्नुहुन्छ। उच्चारण प्रयोगशालाले यही अभ्यास गराउँछ।' }, to: '/practice/sounds' },
  { icon: '🪞', t: { en: 'Shadow: play a sentence and speak WITH it, copying the melody, not just the words.', np: 'छाया अभ्यास: वाक्य बजाएर सँगसँगै बोल्नुहोस्, शब्द मात्र होइन लय पनि नक्कल गर्नुहोस्।' } },
  { icon: '🎤', t: { en: 'Record and compare: use 🎤 in the tables or Practice › Speak. Compare with the model, fix one thing, repeat.', np: 'रेकर्ड गरेर तुलना: तालिका वा Practice › Speak मा 🎤। नमुनासँग तुलना गर्नुहोस्, एउटा कुरा सुधार्नुहोस्, दोहोर्याउनुहोस्।' }, to: '/practice?mode=speak' },
]

/** Sentence frames: how French words combine into real sentences. Learn the frame, swap the ending. */
const FRAMES: { fr: string; en: string; np: string }[] = [
  { fr: 'Je voudrais un café, s’il vous plaît.', en: 'Je voudrais + noun / verb = I would like (polite request)', np: 'Je voudrais + नाम / क्रिया = म … चाहन्छु (नम्र अनुरोध)' },
  { fr: 'Est-ce que je peux payer par carte ?', en: 'Est-ce que je peux + verb ? = Can I …?', np: 'Est-ce que je peux + क्रिया ? = के म … सक्छु?' },
  { fr: 'J’ai besoin d’un médecin.', en: 'J’ai besoin de + noun / verb = I need', np: 'J’ai besoin de + नाम / क्रिया = मलाई … चाहिन्छ' },
  { fr: 'Je vais chercher un travail.', en: 'Je vais + verb = I am going to (near future)', np: 'Je vais + क्रिया = म … गर्नेछु (नजिकको भविष्य)' },
  { fr: 'Je viens de finir mon cours.', en: 'Je viens de + verb = I have just …', np: 'Je viens de + क्रिया = मैले भर्खरै …' },
  { fr: 'Il faut parler français au travail.', en: 'Il faut + verb = You have to / it is necessary', np: 'Il faut + क्रिया = … गर्नुपर्छ' },
  { fr: 'J’habite à Toronto depuis deux ans.', en: 'depuis + time = for / since (still true now)', np: 'depuis + समय = … देखि (अहिले पनि)' },
  { fr: 'Je pense que c’est une bonne idée.', en: 'Je pense que + sentence = I think that (opinion: exam gold)', np: 'Je pense que + वाक्य = मलाई लाग्छ कि (राय: परीक्षामा सुन)' },
  { fr: 'C’est difficile parce que je travaille beaucoup.', en: 'C’est + adjective + parce que … = It is … because …', np: 'C’est + विशेषण + parce que … = … छ किनभने …' },
  { fr: 'Qu’est-ce que vous faites dans la vie ?', en: 'Qu’est-ce que + subject + verb ? = What …?', np: 'Qu’est-ce que + कर्ता + क्रिया ? = के …?' },
]

const ONLINE: { icon: string; title: Text; items: Text[] }[] = [
  {
    icon: '🤝', title: { en: 'With people (free)', np: 'मान्छेसँग (निःशुल्क)' },
    items: [
      { en: 'Language exchange apps (Tandem, HelloTalk): 30 min English for 30 min French. Send voice messages, not only text.', np: 'भाषा आदानप्रदान एप (Tandem, HelloTalk): ३० मिनेट अंग्रेजीको बदला ३० मिनेट फ्रेन्च। टेक्स्ट मात्र होइन, भ्वाइस म्यासेज पठाउनुहोस्।' },
      { en: 'Online conversation clubs: search "café conversation français en ligne" or your local Alliance française / francophone association.', np: 'अनलाइन कुराकानी क्लब: "café conversation français en ligne" खोज्नुहोस् वा नजिकको Alliance française।' },
    ],
  },
  {
    icon: '👩‍🏫', title: { en: 'With a tutor (paid, fastest)', np: 'शिक्षकसँग (सशुल्क, सबैभन्दा छिटो)' },
    items: [
      { en: 'One 30-minute lesson a week on italki or Preply is enough. Ask for TEF/TCF practice and "correct every mistake".', np: 'italki वा Preply मा हप्तामा एउटा ३० मिनेटको कक्षा पर्याप्त। TEF/TCF अभ्यास र "हरेक गल्ती सच्याउनुहोस्" भन्नुहोस्।' },
    ],
  },
  {
    icon: '🤖', title: { en: 'With an AI chat partner', np: 'AI च्याट साथीसँग' },
    items: [
      { en: 'Any AI assistant can be a patient partner at 2 a.m. Copy the prompt below, then answer in French (type or use voice).', np: 'कुनै पनि AI सहायक राति २ बजे पनि धैर्यवान साथी बन्न सक्छ। तलको निर्देशन कपी गर्नुहोस्, अनि फ्रेन्चमा जवाफ दिनुहोस्।' },
      { en: 'Always check important facts (exam rules, immigration) on official sites.', np: 'महत्त्वपूर्ण तथ्य (परीक्षा नियम, अध्यागमन) सधैं आधिकारिक साइटमा जाँच्नुहोस्।' },
    ],
  },
  {
    icon: '🎧', title: { en: 'Alone (every day)', np: 'एक्लै (हरेक दिन)' },
    items: [
      { en: 'YouTube with French subtitles (Language Reactor shows French + English together). Pause and repeat each sentence.', np: 'फ्रेन्च सबटाइटलसहित YouTube (Language Reactor ले फ्रेन्च + अंग्रेजी सँगै देखाउँछ)। हरेक वाक्य रोकेर दोहोर्याउनुहोस्।' },
      { en: 'Change your phone language to French for one week: free daily vocabulary.', np: 'एक हप्ता फोनको भाषा फ्रेन्चमा राख्नुहोस्: सित्तैको दैनिक शब्द।' },
      { en: 'Talk to yourself: describe what you do while cooking: « Je coupe les oignons… ».', np: 'आफैंसँग बोल्नुहोस्: खाना पकाउँदा के गर्दै हुनुहुन्छ भन्नुहोस्: « Je coupe les oignons… »।' },
    ],
  },
]

const AI_PROMPT = `Tu es mon professeur de français. Je suis débutant (niveau A1) et je prépare le TEF/TCF Canada.
Parle avec moi en français simple, avec des phrases courtes.
Pose-moi une question à la fois sur ma vie (famille, travail, ville, loisirs).
Après chaque réponse : 1) corrige mes erreurs, 2) explique la règle en anglais en une phrase, 3) donne la phrase correcte, 4) pose la question suivante.
Commence maintenant.`

const MISTAKES: Text[] = [
  { en: 'Translating word by word from Nepali or English. Learn French patterns (frames above) instead.', np: 'नेपाली वा अंग्रेजीबाट शब्द-शब्द अनुवाद गर्ने। बरु फ्रेन्च ढाँचा (माथिका फ्रेम) सिक्नुहोस्।' },
  { en: 'Learning words without le / la and without audio. You will have to re-learn them later.', np: 'le / la र अडियोबिना शब्द सिक्ने। पछि फेरि सिक्नुपर्छ।' },
  { en: 'Only using apps with games. Apps are a bonus, not a course: they rarely make you speak or write.', np: 'खेलवाला एप मात्र प्रयोग गर्ने। एप थप सहयोग हो, कोर्स होइन: बोल्न र लेख्न कमै लगाउँछ।' },
  { en: 'Waiting to be "ready" before speaking. Mistakes are how you learn: speak at A1 like an A1.', np: 'बोल्नुअघि "तयार" हुन पर्खने। गल्तीबाटै सिकिन्छ: A1 मा A1 जस्तै बोल्नुहोस्।' },
  { en: 'Studying 5 hours on Sunday and nothing on weekdays. Daily beats long.', np: 'आइतबार ५ घण्टा र अन्य दिन केही नपढ्ने। लामोभन्दा दैनिक राम्रो।' },
  { en: 'Never testing yourself. Take the A1 timed test every week to see real progress.', np: 'कहिल्यै आफूलाई नजाँच्ने। वास्तविक प्रगति हेर्न हरेक हप्ता A1 समयबद्ध परीक्षा दिनुहोस्।' },
]

const WEEKS: { w: string; t: Text; to: string }[] = [
  { w: '1', t: { en: 'Sounds & first words: alphabet, Nepali-speaker sounds, greetings, numbers 0–20', np: 'आवाज र पहिला शब्द: वर्णमाला, नेपालीभाषीका आवाज, अभिवादन, संख्या ०–२०' }, to: '/lesson/a1-sons-nepalais' },
  { w: '2', t: { en: 'The 10 kinds of words, subject pronouns, être & avoir, introducing yourself', np: 'शब्दका १० प्रकार, कर्ता सर्वनाम, être र avoir, आफ्नो परिचय' }, to: '/lesson/a1-grammaire-carte' },
  { w: '3', t: { en: 'Nouns & gender, articles, liaison, numbers to 69', np: 'नाम र लिङ्ग, आर्टिकल, liaison, संख्या ६९ सम्म' }, to: '/lesson/a1-noms-genre' },
  { w: '4', t: { en: '-er verbs, negation, numbers 70–99 (prices, phone)', np: '-er क्रियापद, नकारात्मक, संख्या ७०–९९ (मूल्य, फोन)' }, to: '/lesson/a1-verbes-er' },
  { w: '5', t: { en: 'aller, faire, venir + near future, asking questions', np: 'aller, faire, venir + नजिकको भविष्य, प्रश्न सोध्ने' }, to: '/lesson/a1-aller-faire' },
  { w: '6', t: { en: 'Adjectives, possessives, prepositions & il y a', np: 'विशेषण, स्वामित्वसूचक (mon, ma), नामयोगी र il y a' }, to: '/lesson/a1-adjectifs' },
  { w: '7', t: { en: 'Linking words, qui / que / où, spoken French', np: 'जोड्ने शब्द, qui / que / où, बोलिने फ्रेन्च' }, to: '/lesson/a1-francais-parle' },
  { w: '8', t: { en: 'Review week: fix my mistakes, A1 timed test, 1 conversation with a real person', np: 'दोहोर्याउने हप्ता: गल्ती सुधार, A1 समयबद्ध परीक्षा, वास्तविक मान्छेसँग १ कुराकानी' }, to: '/practice?scope=mistakes&mode=quiz' },
]

function CopyPrompt() {
  const [done, setDone] = useState(false)
  const copy = () => {
    navigator.clipboard?.writeText(AI_PROMPT).then(() => {
      setDone(true)
      setTimeout(() => setDone(false), 2000)
    }, () => {})
  }
  return (
    <div className="my-3 rounded-lg border border-fr-line bg-surface">
      <div className="flex items-center justify-between border-b border-fr-line px-3 py-2">
        <span className="eyebrow"><Bi en="AI tutor prompt (French)" np="AI शिक्षक निर्देशन (फ्रेन्च)" /></span>
        <button onClick={copy} className="btn bg-fr-soft py-1 text-sm hover:bg-fr-blue hover:text-white">{done ? '✓ Copied' : <Bi en="Copy" np="कपी" />}</button>
      </div>
      <pre className="overflow-x-auto whitespace-pre-wrap p-3 text-sm leading-6">{AI_PROMPT}</pre>
    </div>
  )
}

export default function HowToLearnPage() {
  return (
    <DocPage>
      <DocTitle
        eyebrow="Method · A1 → NCLC 7"
        title={{ en: 'How to learn French fast and smart', np: 'फ्रेन्च छिटो र स्मार्ट तरिकाले कसरी सिक्ने' }}
        lead={{
          en: 'What actually works, in plain words: 6 rules from learning science, a 5-step pronunciation method, sentence frames that show how words combine, free ways to practise online, and an 8-week plan to finish A1.',
          np: 'वास्तवमा काम गर्ने कुरा, सजिलो भाषामा: सिकाइ विज्ञानका ६ नियम, ५ चरणको उच्चारण विधि, शब्द कसरी जोडिन्छन् देखाउने वाक्य-फ्रेम, अनलाइन अभ्यासका निःशुल्क उपाय, र A1 सक्ने ८ हप्ताको योजना।',
        }}
      />
      <PrevNext />

      <nav aria-label="On this page" className="my-4 rounded-lg border border-fr-line px-4 py-3">
        <div className="eyebrow mb-1.5"><T k="onThisPage" /></div>
        <ol className="grid gap-x-6 gap-y-1 text-[15px] sm:grid-cols-2">
          {[
            ['rules', 'The 6 rules of fast learning', 'छिटो सिक्ने ६ नियम'],
            ['pron', 'Pronunciation in 5 steps', '५ चरणमा उच्चारण'],
            ['frames', 'How words combine: 10 frames', 'शब्द कसरी जोडिन्छन्: १० फ्रेम'],
            ['online', 'Practise online for free', 'अनलाइन निःशुल्क अभ्यास'],
            ['mistakes', 'Mistakes that slow you down', 'ढिलो बनाउने गल्ती'],
            ['plan', 'A1 in 8 weeks', '८ हप्तामा A1'],
          ].map(([id, en, np], i) => (
            <li key={id}><a href={`#${id}`} className="text-fr-link hover:underline">{i + 1}. <Bi en={en} np={np} /></a></li>
          ))}
        </ol>
      </nav>

      <H2 id="rules" t={{ en: 'The 6 rules of fast learning', np: 'छिटो सिक्ने ६ नियम' }} />
      <div className="grid gap-3 sm:grid-cols-2">
        {RULES.map((r) => (
          <div key={r.title.en} className="rounded-lg border border-fr-line p-4">
            <h3 className="font-display text-[17px] font-semibold">{r.icon} <Bi en={r.title.en} np={r.title.np} /></h3>
            <p className="mt-1 text-[15px] leading-7"><BT t={r.how} /></p>
          </div>
        ))}
      </div>

      <H2 id="pron" t={{ en: 'Pronunciation in 5 steps', np: '५ चरणमा उच्चारण' }} />
      <P t={{ en: 'Do this for every new word or sentence. It takes 1 minute and fixes your accent and your listening at the same time.', np: 'हरेक नयाँ शब्द वा वाक्यमा यसो गर्नुहोस्। १ मिनेट लाग्छ र उच्चारण र सुनाइ दुवै सुधार्छ।' }} />
      <ol className="my-3 space-y-2">
        {PRON_STEPS.map((s, i) => (
          <li key={i} className="flex gap-3 rounded-lg bg-fr-soft p-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-fr-blue font-bold text-white">{i + 1}</span>
            <div className="text-[15px] leading-7">
              {s.icon} <BT t={s.t} />
              {s.to && <Link to={s.to} className="mt-1 block text-sm font-semibold text-fr-link hover:underline"><Bi en="Practise this ›" np="यो अभ्यास गर्नुहोस् ›" /></Link>}
            </div>
          </li>
        ))}
      </ol>
      <Note tone="tip">
        <BT t={{ en: 'Nepali speakers: your t, d, p and nasal ◌ँ are already French. Spend your time on u / ou, le / les, v, z, j and the R.', np: 'नेपालीभाषी: तपाईंको त, द, प र ◌ँ पहिल्यै फ्रेन्च हुन्। समय u / ou, le / les, v, z, j र R मा लगाउनुहोस्।' }} />{' '}
        <Link to="/lesson/a1-sons-nepalais" className="font-semibold text-fr-link hover:underline"><Bi en="Open the lesson ›" np="पाठ खोल्नुहोस् ›" /></Link>
      </Note>

      <H2 id="frames" t={{ en: 'How words combine: 10 sentence frames', np: 'शब्द कसरी जोडिन्छन्: १० वाक्य-फ्रेम' }} />
      <P t={{ en: 'Native speakers do not build sentences word by word: they reuse frames and change the end. Learn these 10 by heart and you can say hundreds of sentences. Tap 🔊 and repeat each one.', np: 'मातृभाषीले शब्द-शब्द जोडेर वाक्य बनाउँदैनन्: फ्रेम दोहोर्याएर अन्त्य मात्र बदल्छन्। यी १० कण्ठ गर्नुहोस्, सयौं वाक्य भन्न सक्नुहुन्छ। 🔊 थिचेर हरेक दोहोर्याउनुहोस्।' }} />
      <Example title={<Bi en="Frame → your sentence" np="फ्रेम → तपाईंको वाक्य" />}>
        {FRAMES.map((f) => <ExLine key={f.fr} fr={f.fr} t={{ en: f.en, np: f.np }} />)}
      </Example>
      <Note>
        <BT t={{ en: 'In real speech these frames also melt together: « Est-ce que je peux » sounds like « ès-kuh-zhuh-puh ». See how in the Spoken French lesson.', np: 'वास्तविक बोलीमा यी फ्रेम पनि टाँसिन्छन्: « Est-ce que je peux » लाई « एस्कझ्पु » जस्तो सुनिन्छ। बोलिने फ्रेन्च पाठमा हेर्नुहोस्।' }} />{' '}
        <Link to="/lesson/a1-francais-parle" className="font-semibold text-fr-link hover:underline"><Bi en="Spoken French ›" np="बोलिने फ्रेन्च ›" /></Link>
      </Note>

      <H2 id="online" t={{ en: 'Practise online for free', np: 'अनलाइन निःशुल्क अभ्यास' }} />
      <div className="grid gap-3 sm:grid-cols-2">
        {ONLINE.map((o) => (
          <div key={o.title.en} className="rounded-lg border border-fr-line p-4">
            <h3 className="font-display text-[17px] font-semibold">{o.icon} <Bi en={o.title.en} np={o.title.np} /></h3>
            <UL items={o.items} />
          </div>
        ))}
      </div>
      <CopyPrompt />
      <Link to="/my" className="btn btn-primary my-2">🔗 <Bi en="My learning: links and videos by section »" np="मेरो सिकाइ: खण्ड अनुसार लिङ्क र भिडियो »" /></Link>

      <H2 id="mistakes" t={{ en: 'Mistakes that slow you down', np: 'ढिलो बनाउने गल्ती' }} />
      <UL items={MISTAKES} />

      <H2 id="plan" t={{ en: 'A1 in 8 weeks (1 hour a day)', np: '८ हप्तामा A1 (दिनको १ घण्टा)' }} />
      <P t={{ en: 'Every day: 10 min review (⭐ My words) · 20 min lesson · 15 min listening + shadowing · 10 min speaking out loud · 5 min writing 3 sentences about you.', np: 'हरेक दिन: १० मिनेट दोहोर्याउने (⭐ मेरा शब्द) · २० मिनेट पाठ · १५ मिनेट सुनाइ + छाया अभ्यास · १० मिनेट ठूलो स्वरमा बोल्ने · ५ मिनेट आफ्नैबारे ३ वाक्य लेख्ने।' }} />
      <ol className="my-3 divide-y divide-fr-line rounded-lg border border-fr-line">
        {WEEKS.map((w) => (
          <li key={w.w} className="flex items-center gap-3 p-3">
            <span className="shrink-0 rounded-md bg-fr-blue px-2 py-1 text-xs font-bold text-white"><Bi en={`Week ${w.w}`} np={`हप्ता ${w.w}`} /></span>
            <span className="min-w-0 flex-1 text-[15px]"><BT t={w.t} /></span>
            <Link to={w.to} className="shrink-0 text-sm font-semibold text-fr-link hover:underline"><Bi en="Start ›" np="सुरु ›" /></Link>
          </li>
        ))}
      </ol>
      <Note tone="done" label={<Bi en="You have finished A1 when…" np="A1 सकियो भन्ने कहिले…" />}>
        <BT t={{ en: 'you can introduce yourself for 1 minute without notes, ask and answer simple questions, understand prices and times, and score 80%+ on the A1 timed test.', np: 'नोटबिना १ मिनेट आफ्नो परिचय दिन, सजिला प्रश्न सोध्न र जवाफ दिन, मूल्य र समय बुझ्न, र A1 समयबद्ध परीक्षामा ८०%+ ल्याउन सक्दा।' }} />
      </Note>

      <PrevNext />
    </DocPage>
  )
}
