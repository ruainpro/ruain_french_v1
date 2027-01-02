// Unit 1 · Bonjour ! Je me présente — the first full unit lesson, in the 10-step unit format:
// 1 Objective · 2 Warm-up · 3 Vocabulary · 4 Grammar · 5 Examples · 6 Dialogue · 7 Pronunciation · 8 Practice · 9 Mini-test · 10 Summary
import type { Lesson } from '../../types'

const lesson: Lesson = {
  id: 'u01',
  number: 1,
  title: 'Bonjour ! Je me présente',
  titleEn: 'Unit 1 · Hello! Introducing yourself',
  titleNp: 'एकाइ १ · नमस्ते! आफ्नो परिचय',
  level: 'A1',
  activity: 'conversation',
  cover: '👋🙂🍁',
  minutes: 60,
  goals: [
    'Saluer: greet people and say goodbye politely',
    'Tu ou vous: choose tu (तिमी) or vous (तपाईं)',
    'Être: say I am, you are, she is… (je suis, tu es…)',
    'Se présenter: give your name, nationality, city and job',
  ],
  goalsNp: [
    'शिष्ट तरिकाले अभिवादन गर्न र बिदा माग्न',
    'tu (तिमी) कि vous (तपाईं) छान्न',
    'म हुँ, तिमी हौ, उनी हुन्… भन्न (je suis, tu es…)',
    'आफ्नो नाम, राष्ट्रियता, सहर र काम बताउन',
  ],
  sections: [
    // ───────────── 1. Objective ─────────────
    {
      kind: 'explain',
      title: 'Objectif',
      titleEn: 'Objective: what you will be able to do',
      titleNp: 'उद्देश्य: तपाईं के गर्न सक्नुहुनेछ',
      blocks: [
        {
          p: { en: 'After this unit you can walk into a bank, a clinic or an immigration office in Canada and introduce yourself in French. You will be able to:', np: 'यो एकाइपछि तपाईं क्यानडाको बैंक, क्लिनिक वा अध्यागमन कार्यालयमा फ्रेन्चमा आफ्नो परिचय दिन सक्नुहुनेछ। तपाईं यी गर्न सक्नुहुनेछ:' },
          list: [
            { en: 'Say hello and goodbye at the right time of day (bonjour, bonsoir, au revoir).', np: 'दिनको समय अनुसार नमस्ते र बिदा भन्न (bonjour, bonsoir, au revoir)।' },
            { en: 'Be polite: merci, s’il vous plaît, excusez-moi, de rien.', np: 'शिष्ट हुन: merci, s’il vous plaît, excusez-moi, de rien।' },
            { en: 'Choose tu (तिमी) with friends and vous (तपाईं) with officials.', np: 'साथीसँग tu (तिमी) र अधिकारीसँग vous (तपाईं) प्रयोग गर्न।' },
            { en: 'Use the 9 subject pronouns and the verb être (to be).', np: '९ वटा कर्ता सर्वनाम र être (हुनु) क्रिया प्रयोग गर्न।' },
            { en: 'Give your name, nationality, city and job in 5 sentences.', np: '५ वाक्यमा आफ्नो नाम, राष्ट्रियता, सहर र काम बताउन।' },
          ],
        },
        { key: { en: 'TEF link: speaking section A starts with greetings and polite questions to a stranger. Everything in this unit is used on exam day.', np: 'TEF सम्बन्ध: बोलाइ खण्ड A अपरिचितसँग अभिवादन र शिष्ट प्रश्नबाट सुरु हुन्छ। यो एकाइका सबै कुरा परीक्षामा काम लाग्छ।' } },
      ],
    },

    // ───────────── 2. Warm-up ─────────────
    {
      kind: 'explain',
      title: 'Échauffement',
      titleEn: 'Warm-up: French for the very first time',
      titleNp: 'तयारी: पहिलो पटक फ्रेन्च',
      blocks: [
        { p: { en: 'Good news: as an English and Nepali speaker you already know a lot. French uses the same alphabet as English, and thousands of words look alike (le restaurant, la police, le docteur). And French has a polite “you” and a friendly “you”, exactly like Nepali.', np: 'राम्रो खबर: अंग्रेजी र नेपाली बोल्ने भएकाले तपाईंलाई धेरै कुरा थाहा छ। फ्रेन्चले अंग्रेजीकै वर्णमाला प्रयोग गर्छ, र हजारौं शब्द उस्तै देखिन्छन् (le restaurant, la police, le docteur)। अनि नेपालीमा जस्तै फ्रेन्चमा पनि शिष्ट “तपाईं” र साथीको “तिमी” छ।' } },
        {
          table: [
            ['French', 'English', 'Nepali', 'Note'],
            ['tu', 'you (friend)', 'तिमी', 'friends, family, children'],
            ['vous', 'you (polite)', 'तपाईं', 'officers, doctors, shops, strangers'],
            ['Je suis népalais.', 'I am Nepali.', 'म नेपाली हुँ।', 'verb 2nd in French and English'],
            ['Bonjour !', 'Hello! / Good morning!', 'नमस्ते!', 'until about 6 p.m.'],
            ['Merci !', 'Thank you!', 'धन्यवाद!', 'say it often'],
          ],
        },
        { p: { en: 'The big difference from Nepali is word order. Nepali puts the verb at the end: “म नेपाली हुँ”. French puts it straight after the subject, like English: “Je suis népalais” (I am Nepali).', np: 'नेपालीसँग ठूलो फरक भनेको शब्दक्रम हो। नेपालीमा क्रिया अन्त्यमा आउँछ: “म नेपाली हुँ”। फ्रेन्चमा अंग्रेजीझैं कर्तापछि तुरुन्तै आउँछ: “Je suis népalais”।' } },
        { key: { fr: 'Je + suis + népalais.', en: 'Subject → verb → the rest. Never put the verb last.', np: 'कर्ता → क्रिया → बाँकी। क्रिया कहिल्यै अन्त्यमा नराख्नुहोस्।' } },
      ],
    },

    // ───────────── 3. Vocabulary ─────────────
    {
      kind: 'table',
      title: 'Vocabulaire',
      titleEn: 'Vocabulary: 30 words for meeting people',
      titleNp: 'शब्दावली: भेटघाटका ३० शब्द',
      intro: 'Tap 🔊 to hear each word. The Nepali-script sound helps you read it, but always copy the audio. Nouns come with le / la / un / une: learn them together.',
      introNp: 'हरेक शब्द सुन्न 🔊 थिच्नुहोस्। देवनागरी उच्चारणले पढ्न मद्दत गर्छ, तर सधैं अडियोको नक्कल गर्नुहोस्। नाम le / la / un / une सँगै आउँछ: सँगै सिक्नुहोस्।',
      items: [
        { fr: 'bonjour', say: 'bon-zhoor', dev: 'बोँजुर', en: 'hello / good morning', np: 'नमस्ते / शुभ प्रभात', emoji: '👋' },
        { fr: 'bonsoir', say: 'bon-swar', dev: 'बोँस्वार', en: 'good evening', np: 'शुभ साँझ', emoji: '🌆' },
        { fr: 'salut', say: 'sa-lü', dev: 'सालु', en: 'hi / bye (friends only)', np: 'हाइ / बाइ (साथीसँग मात्र)', emoji: '🙋' },
        { fr: 'au revoir', say: 'oh ruh-vwar', dev: 'ओ र्‌वार', en: 'goodbye', np: 'बिदा / फेरि भेटौंला', emoji: '👋' },
        { fr: 'à bientôt', say: 'a byan-toh', dev: 'आ ब्येँतो', en: 'see you soon', np: 'छिट्टै भेटौंला', emoji: '🔜' },
        { fr: 'bonne journée', say: 'bonn zhoor-nay', dev: 'बोन् जुर्ने', en: 'have a nice day', np: 'शुभ दिन', emoji: '☀️' },
        { fr: 'merci', say: 'mehr-see', dev: 'मेर्सी', en: 'thank you', np: 'धन्यवाद', emoji: '🙏' },
        { fr: 'merci beaucoup', say: 'mehr-see boh-koo', dev: 'मेर्सी बोकु', en: 'thank you very much', np: 'धेरै धन्यवाद', emoji: '🙏' },
        { fr: 's’il vous plaît', say: 'seel voo pleh', dev: 'सिल् भु प्ले', en: 'please (polite)', np: 'कृपया (तपाईं)', emoji: '🤲' },
        { fr: 's’il te plaît', say: 'seel tuh pleh', dev: 'सिल् त प्ले', en: 'please (friend)', np: 'कृपया (तिमी)', emoji: '🤲' },
        { fr: 'de rien', say: 'duh ryan', dev: 'द र्‌येँ', en: 'you’re welcome', np: 'केही छैन / स्वागत छ', emoji: '😊' },
        { fr: 'excusez-moi', say: 'ex-kü-zay mwa', dev: 'एक्स्क्युजे म्वा', en: 'excuse me (polite)', np: 'माफ गर्नुहोस्', emoji: '✋' },
        { fr: 'pardon', say: 'par-don', dev: 'पार्दोँ', en: 'sorry / pardon', np: 'माफ गर्नुहोस् / के भन्नुभयो?', emoji: '😅' },
        { fr: 'oui', say: 'wee', dev: 'वी', en: 'yes', np: 'हो / हजुर', emoji: '✅' },
        { fr: 'non', say: 'non', dev: 'नोँ', en: 'no', np: 'होइन', emoji: '❌' },
        { fr: 'enchanté / enchantée', say: 'on-shon-tay', dev: 'आँशाँते', en: 'nice to meet you (man / woman)', np: 'भेटेर खुसी लाग्यो (पुरुष / महिला)', emoji: '🤝', memo: 'A woman writes -ée, but it sounds the same.', memoNp: 'महिलाले -ée लेख्छन्, तर उच्चारण उस्तै हो।' },
        { fr: 'Comment allez-vous ?', say: 'ko-mon ta-lay voo', dev: 'कोमाँ ताले भु', en: 'How are you? (polite)', np: 'तपाईंलाई कस्तो छ?', emoji: '🙂' },
        { fr: 'Ça va ?', say: 'sa va', dev: 'सा भा', en: 'How’s it going? (friend)', np: 'कस्तो छ? (साथीसँग)', emoji: '😀' },
        { fr: 'Ça va bien, merci.', say: 'sa va byan mehr-see', dev: 'सा भा ब्येँ, मेर्सी', en: 'I’m fine, thanks.', np: 'सन्चै छ, धन्यवाद।', emoji: '👍' },
        { fr: 'Je m’appelle…', say: 'zhuh ma-pel', dev: 'ज माप्पेल्', en: 'My name is…', np: 'मेरो नाम … हो', emoji: '📛' },
        { fr: 'le nom', say: 'luh non', dev: 'ल नोँ', en: 'the name / surname', np: 'नाम / थर', g: 'm', emoji: '🪪' },
        { fr: 'le prénom', say: 'luh pray-non', dev: 'ल प्रेनोँ', en: 'the first name', np: 'पहिलो नाम', g: 'm', emoji: '🪪' },
        { fr: 'le pays', say: 'luh pay-ee', dev: 'ल पेई', en: 'the country', np: 'देश', g: 'm', emoji: '🗺️' },
        { fr: 'la ville', say: 'la veel', dev: 'ला भिल्', en: 'the city / town', np: 'सहर', g: 'f', emoji: '🏙️' },
        { fr: 'la nationalité', say: 'la na-syo-na-lee-tay', dev: 'ला नास्योनालिते', en: 'the nationality', np: 'राष्ट्रियता', g: 'f', emoji: '🛂' },
        { fr: 'le Canada', say: 'luh ka-na-da', dev: 'ल कानाडा', en: 'Canada', np: 'क्यानडा', g: 'm', emoji: '🇨🇦' },
        { fr: 'le Népal', say: 'luh nay-pal', dev: 'ल नेपाल्', en: 'Nepal', np: 'नेपाल', g: 'm', emoji: '🇳🇵' },
        { fr: 'népalais / népalaise', say: 'nay-pa-leh / nay-pa-lez', dev: 'नेपाले / नेपालेज्', en: 'Nepali (man / woman)', np: 'नेपाली (पुरुष / महिला)', emoji: '🇳🇵' },
        { fr: 'canadien / canadienne', say: 'ka-na-dyan / ka-na-dyen', dev: 'कानाद्येँ / कानाद्येन्', en: 'Canadian (man / woman)', np: 'क्यानडाली (पुरुष / महिला)', emoji: '🇨🇦' },
        { fr: 'un étudiant / une étudiante', say: 'an nay-tü-dyon / ün ay-tü-dyont', dev: 'अँ नेत्युद्याँ / युन् एत्युद्याँत्', en: 'a student (man / woman)', np: 'विद्यार्थी (पुरुष / महिला)', emoji: '🎓' },
      ],
    },

    // ───────────── 4. Grammar ─────────────
    {
      kind: 'explain',
      title: 'Grammaire',
      titleEn: 'Grammar: pronouns, tu / vous, être',
      titleNp: 'व्याकरण: सर्वनाम, tu / vous, être',
      blocks: [
        { h: { en: '4.1 Subject pronouns: who does the action', np: '४.१ कर्ता सर्वनाम: काम कसले गर्छ' }, p: { en: 'A subject pronoun replaces a person’s name. French has 9. Learn them in this order; every verb table uses it.', np: 'कर्ता सर्वनामले व्यक्तिको नामको सट्टा काम गर्छ। फ्रेन्चमा ९ वटा छन्। यही क्रममा सिक्नुहोस्; हरेक क्रिया तालिकाले यही क्रम प्रयोग गर्छ।' } },
        {
          table: [
            ['French', 'Sound', 'English', 'Nepali'],
            ['je (j’)', 'ज (zhuh)', 'I', 'म'],
            ['tu', 'त्यु (tü)', 'you: one friend', 'तिमी'],
            ['il', 'इल् (eel)', 'he / it', 'ऊ (पुरुष)'],
            ['elle', 'एल् (el)', 'she / it', 'उनी (महिला)'],
            ['on', 'ओँ (on)', 'we (spoken) / people', 'हामी (बोलीमा)'],
            ['nous', 'नु (noo)', 'we', 'हामी'],
            ['vous', 'भु (voo)', 'you: polite, or many people', 'तपाईं / तिमीहरू'],
            ['ils', 'इल् (eel)', 'they: men or a mixed group', 'उनीहरू (पुरुष / मिश्रित)'],
            ['elles', 'एल् (el)', 'they: only women', 'उनीहरू (महिला मात्र)'],
          ],
        },
        {
          mistakes: [
            { wrong: 'je ai', right: 'j’ai', en: 'je becomes j’ before a vowel or silent h.', np: 'स्वर वा नबोलिने h अघि je → j’ हुन्छ।' },
            { wrong: 'Ram et Sita : elles', right: 'Ram et Sita : ils', en: 'One man in the group → ils.', np: 'समूहमा एक जना पुरुष भए पनि → ils।' },
          ],
        },

        { h: { en: '4.2 tu or vous? (तिमी or तपाईं?)', np: '४.२ tu कि vous? (तिमी कि तपाईं?)' }, p: { en: 'You already make this choice in Nepali every day. Use the same instinct. When in doubt in Canada, use vous: it is never rude.', np: 'नेपालीमा तपाईं यो छनोट हरेक दिन गर्नुहुन्छ। उही बानी प्रयोग गर्नुहोस्। क्यानडामा शंका लागे vous भन्नुहोस्: यो कहिल्यै अशिष्ट हुँदैन।' } },
        {
          table: [
            ['Person', 'tu / vous', 'Nepali'],
            ['a friend, a classmate', 'tu', 'तिमी'],
            ['a child, your brother', 'tu', 'तिमी / तँ'],
            ['a doctor, an officer, your boss', 'vous', 'तपाईं / हजुर'],
            ['a shop assistant, a stranger', 'vous', 'तपाईं'],
            ['two or more people (anyone)', 'vous', 'तपाईंहरू / तिमीहरू'],
          ],
        },
        { key: { fr: 'Officier, médecin, inconnu → vous.', en: 'Official, doctor, stranger, or more than one person → vous. In the TEF, always use vous with the examiner.', np: 'अधिकारी, डाक्टर, अपरिचित, वा एकभन्दा बढी व्यक्ति → vous। TEF मा परीक्षकसँग सधैं vous।' } },

        { h: { en: '4.3 The verb être (to be)', np: '४.३ être क्रिया (हुनु)' }, p: { en: 'être is the most important verb in French. It is irregular: every form must be learned by heart. Say the table aloud 5 times like a song.', np: 'être फ्रेन्चको सबैभन्दा महत्त्वपूर्ण क्रिया हो। यो अनियमित छ: हरेक रूप कण्ठ गर्नुपर्छ। तालिका गीतजस्तै ५ पटक ठूलो स्वरमा भन्नुहोस्।' } },
        {
          table: [
            ['French', 'Sound', 'English', 'Nepali'],
            ['je suis', 'ज स्वी', 'I am', 'म हुँ / छु'],
            ['tu es', 'त्यु ए', 'you are (friend)', 'तिमी हौ / छौ'],
            ['il est / elle est', 'इ ले / ए ले', 'he is / she is', 'ऊ हो / उनी हुन्'],
            ['on est', 'ओँ ने', 'we are (spoken)', 'हामी हौं'],
            ['nous sommes', 'नु सोम्', 'we are', 'हामी हौं / छौं'],
            ['vous êtes', 'भु जेत्', 'you are (polite / many)', 'तपाईं हुनुहुन्छ'],
            ['ils sont / elles sont', 'इल् सोँ / एल् सोँ', 'they are', 'उनीहरू हुन् / छन्'],
          ],
        },
        {
          ex: [
            { fr: 'Je suis népalais.', en: 'I am Nepali (man).', np: 'म नेपाली हुँ।' },
            { fr: 'Vous êtes canadienne ?', en: 'Are you Canadian (woman)?', np: 'तपाईं क्यानडाली हुनुहुन्छ?' },
            { fr: 'Nous sommes à Toronto.', en: 'We are in Toronto.', np: 'हामी टोरन्टोमा छौं।' },
          ],
        },
        {
          mistakes: [
            { wrong: 'Je suis 30 ans.', right: 'J’ai 30 ans.', en: 'Age uses avoir (to have) in French: “I have 30 years”.', np: 'फ्रेन्चमा उमेरका लागि avoir (छ) प्रयोग हुन्छ: “मसँग ३० वर्ष छ”।' },
            { wrong: 'Je suis un infirmier.', right: 'Je suis infirmier.', en: 'No un / une before a job after être.', np: 'être पछि पेशा भन्दा un / une राख्दैनौं।' },
            { wrong: 'Vous es…', right: 'Vous êtes…', en: 'Each pronoun has its own form. vous → êtes.', np: 'हरेक सर्वनामको आफ्नै रूप हुन्छ। vous → êtes।' },
          ],
        },
        { key: { fr: 'je suis · tu es · il est · nous sommes · vous êtes · ils sont', en: 'Learn être by heart. Age is the exception: j’ai 30 ans (avoir).', np: 'être कण्ठ गर्नुहोस्। उमेर अपवाद हो: j’ai 30 ans (avoir)।' } },

        { h: { en: '4.4 Introducing yourself: 5 ready-made sentences', np: '४.४ आफ्नो परिचय: ५ तयारी वाक्य' }, p: { en: 'Learn these as whole blocks. Change only the end. (Je m’appelle uses a reflexive verb; you will study why later. For now it is just “my name is”.)', np: 'यिनलाई पूरै वाक्यका रूपमा सिक्नुहोस्। अन्त्य मात्र बदल्नुहोस्। (Je m’appelle मा आत्मवाचक क्रिया छ; पछि बुझ्नुहुनेछ। अहिलेलाई यो “मेरो नाम … हो” मात्र हो।)' } },
        {
          table: [
            ['French', 'English', 'Nepali'],
            ['Je m’appelle Ram.', 'My name is Ram.', 'मेरो नाम राम हो।'],
            ['Je suis népalais / népalaise.', 'I am Nepali.', 'म नेपाली हुँ।'],
            ['Je viens du Népal.', 'I come from Nepal.', 'म नेपालबाट आएको हुँ।'],
            ['J’habite à Toronto.', 'I live in Toronto.', 'म टोरन्टोमा बस्छु।'],
            ['Je suis infirmier / infirmière.', 'I am a nurse.', 'म नर्स हुँ।'],
          ],
        },
        { p: { en: 'Nepali मा comes after the place (टोरन्टोमा). French à comes before it: à Toronto. For countries: du Népal, du Canada (masculine countries).', np: 'नेपालीमा “मा” ठाउँपछि आउँछ (टोरन्टोमा)। फ्रेन्चमा à ठाउँअघि आउँछ: à Toronto। देशका लागि: du Népal, du Canada (पुलिङ्ग देश)।' } },

        { h: { en: '4.5 Nationality: man or woman', np: '४.५ राष्ट्रियता: पुरुष कि महिला' }, p: { en: 'Nationality words change for a woman, usually by adding -e. Like राम्रो केटो / राम्री केटी in Nepali. Nationalities have no capital letter in French.', np: 'महिलाका लागि राष्ट्रियताको शब्द बदलिन्छ, प्रायः -e थपेर। नेपालीको राम्रो केटो / राम्री केटी जस्तै। फ्रेन्चमा राष्ट्रियता ठूलो अक्षरबाट लेखिँदैन।' } },
        {
          table: [
            ['Man (m.)', 'Woman (f.)', 'English', 'Nepali'],
            ['népalais', 'népalaise', 'Nepali', 'नेपाली'],
            ['canadien', 'canadienne', 'Canadian', 'क्यानडाली'],
            ['indien', 'indienne', 'Indian', 'भारतीय'],
            ['français', 'française', 'French', 'फ्रान्सेली'],
            ['étudiant', 'étudiante', 'student', 'विद्यार्थी'],
            ['infirmier', 'infirmière', 'nurse', 'नर्स'],
          ],
        },
        { key: { fr: 'Il est canadien. · Elle est canadienne.', en: 'Woman → add -e (and listen: the last consonant is now pronounced: népalai(s) → népalai-z).', np: 'महिला → -e थप्नुहोस् (र सुन्नुहोस्: अब अन्तिम व्यञ्जन बोलिन्छ: नेपाले → नेपालेज्)।' } },
      ],
    },

    // ───────────── 5. Examples ─────────────
    {
      kind: 'table',
      title: 'Exemples',
      titleEn: 'Examples: real life in Canada',
      titleNp: 'उदाहरण: क्यानडाको वास्तविक जीवन',
      intro: 'Each sentence: French → English → Nepali. Tap to listen, then repeat out loud.',
      introNp: 'हरेक वाक्य: फ्रेन्च → अंग्रेजी → नेपाली। सुन्न थिच्नुहोस्, अनि ठूलो स्वरमा दोहोर्याउनुहोस्।',
      items: [
        { fr: 'Bonjour madame, je m’appelle Sita Sharma.', say: 'bon-zhoor ma-dam, zhuh ma-pel see-ta shar-ma', en: '🏦 At the bank: Hello madam, my name is Sita Sharma.', np: 'बैंकमा: नमस्ते म्याडम, मेरो नाम सीता शर्मा हो।' },
        { fr: 'Excusez-moi, vous êtes madame Tremblay ?', say: 'ex-kü-zay mwa, voo zet ma-dam tron-blay', en: '🏢 At an office: Excuse me, are you Mrs Tremblay?', np: 'कार्यालयमा: माफ गर्नुहोस्, तपाईं श्रीमती त्राँब्ले हो?' },
        { fr: 'Vous êtes canadien ? — Non, je suis népalais.', say: 'voo zet ka-na-dyan? non, zhuh swee nay-pa-leh', en: '🛂 Immigration: Are you Canadian? — No, I’m Nepali.', np: 'अध्यागमन: तपाईं क्यानडाली हो? — होइन, म नेपाली हुँ।' },
        { fr: 'Bonjour docteur. — Bonjour, comment allez-vous ?', say: 'bon-zhoor dok-tur. bon-zhoor, ko-mon ta-lay voo', en: '🩺 At the clinic: Hello doctor. — Hello, how are you?', np: 'क्लिनिकमा: नमस्ते डाक्टर। — नमस्ते, तपाईंलाई कस्तो छ?' },
        { fr: 'Je m’appelle Hari : H-A-R-I.', say: 'zhuh ma-pel a-ree: ash, a, ehr, ee', en: '📞 On the phone: My name is Hari: H-A-R-I.', np: 'फोनमा: मेरो नाम हरि हो: H-A-R-I।' },
        { fr: 'Je suis infirmière et j’habite à Ottawa.', say: 'zhuh swee an-feer-myehr ay zha-beet a o-ta-wa', en: '💼 At work: I’m a nurse and I live in Ottawa.', np: 'काममा: म नर्स हुँ र ओटावामा बस्छु।' },
        { fr: 'Enchanté ! Je suis Ram, je suis étudiant.', say: 'on-shon-tay! zhuh swee ram, zhuh swee zay-tü-dyon', en: '🎓 At college: Nice to meet you! I’m Ram, I’m a student.', np: 'कलेजमा: भेटेर खुसी लाग्यो! म राम हुँ, विद्यार्थी हुँ।' },
        { fr: 'Salut Gita ! Ça va ? — Oui, ça va bien, merci.', say: 'sa-lü gee-ta! sa va? wee, sa va byan, mehr-see', en: '👭 With a friend: Hi Gita! How’s it going? — Yes, fine, thanks.', np: 'साथीसँग: हाइ गीता! कस्तो छ? — सन्चै छ, धन्यवाद।' },
        { fr: 'Nous sommes népalais, nous sommes à Montréal.', say: 'noo som nay-pa-leh, noo som a mon-ray-al', en: '👨‍👩‍👧 Family: We are Nepali, we are in Montréal.', np: 'परिवार: हामी नेपाली हौं, हामी मोन्ट्रियलमा छौं।' },
        { fr: 'Merci beaucoup, bonne journée ! — De rien, au revoir !', say: 'mehr-see boh-koo, bonn zhoor-nay! duh ryan, oh ruh-vwar', en: '🛒 At the shop: Thank you very much, have a nice day! — You’re welcome, goodbye!', np: 'पसलमा: धेरै धन्यवाद, शुभ दिन! — केही छैन, बिदा!' },
      ],
    },

    // ───────────── 6. Dialogue ─────────────
    {
      kind: 'dialogue',
      title: 'Dialogue',
      titleEn: 'Dialogue: at the newcomer centre',
      titleNp: 'संवाद: नयाँ आगन्तुक केन्द्रमा',
      intro: 'Sita registers for French classes at a newcomer centre in Ottawa. The agent uses vous because they are strangers. Listen, then play Sita’s part yourself.',
      introNp: 'सीता ओटावाको नयाँ आगन्तुक केन्द्रमा फ्रेन्च कक्षाका लागि दर्ता हुँदैछिन्। अपरिचित भएकाले कर्मचारीले vous प्रयोग गर्छन्। सुन्नुहोस्, अनि सीताको भूमिका आफैं गर्नुहोस्।',
      lines: [
        { who: 'Agent', fr: 'Bonjour madame !', en: 'Hello madam!', np: 'नमस्ते म्याडम!' },
        { who: 'Sita', fr: 'Bonjour monsieur.', en: 'Hello sir.', np: 'नमस्ते सर।', me: true },
        { who: 'Agent', fr: 'Comment vous appelez-vous ?', en: 'What is your name?', np: 'तपाईंको नाम के हो?' },
        { who: 'Sita', fr: 'Je m’appelle Sita Sharma.', en: 'My name is Sita Sharma.', np: 'मेरो नाम सीता शर्मा हो।', me: true },
        { who: 'Agent', fr: 'Vous êtes de quelle nationalité ?', en: 'What is your nationality?', np: 'तपाईंको राष्ट्रियता के हो?' },
        { who: 'Sita', fr: 'Je suis népalaise. Je viens du Népal.', en: 'I am Nepali. I come from Nepal.', np: 'म नेपाली हुँ। म नेपालबाट आएकी हुँ।', me: true },
        { who: 'Agent', fr: 'Vous habitez à Ottawa ?', en: 'Do you live in Ottawa?', np: 'तपाईं ओटावामा बस्नुहुन्छ?' },
        { who: 'Sita', fr: 'Oui, j’habite à Ottawa.', en: 'Yes, I live in Ottawa.', np: 'हो, म ओटावामा बस्छु।', me: true },
        { who: 'Agent', fr: 'Vous êtes étudiante ?', en: 'Are you a student?', np: 'तपाईं विद्यार्थी हो?' },
        { who: 'Sita', fr: 'Non, je suis infirmière.', en: 'No, I am a nurse.', np: 'होइन, म नर्स हुँ।', me: true },
        { who: 'Agent', fr: 'Très bien. Merci, madame Sharma.', en: 'Very good. Thank you, Mrs Sharma.', np: 'धेरै राम्रो। धन्यवाद, श्रीमती शर्मा।' },
        { who: 'Sita', fr: 'Merci à vous. Au revoir !', en: 'Thank you. Goodbye!', np: 'तपाईंलाई पनि धन्यवाद। बिदा!', me: true },
        { who: 'Agent', fr: 'Au revoir, bonne journée !', en: 'Goodbye, have a nice day!', np: 'बिदा, शुभ दिन!' },
      ],
    },

    // ───────────── 7. Pronunciation ─────────────
    {
      kind: 'explain',
      title: 'Prononciation',
      titleEn: 'Pronunciation: 6 sounds to get right',
      titleNp: 'उच्चारण: ठीक गर्नुपर्ने ६ आवाज',
      blocks: [
        { p: { en: 'These are the sounds Nepali and English speakers most often get wrong in this unit. Tap each example, copy it, and record yourself with 🎤 in the Practice section below.', np: 'यो एकाइमा नेपाली र अंग्रेजी भाषीले प्रायः गल्ती गर्ने आवाज यिनै हुन्। हरेक उदाहरण थिच्नुहोस्, नक्कल गर्नुहोस्, र तलको अभ्यासमा 🎤 ले आफूलाई जाँच्नुहोस्।' } },
        {
          table: [
            ['Example', 'Sound', 'How to make it', 'Nepali tip'],
            ['tu, salut', 'u', 'Say “ee”, then round your lips like a kiss', 'ई भन्दै ओठ गोलो पार्नुहोस्; “यु” होइन'],
            ['bonjour, non, enchanté', 'nasal on / an', 'Air through the nose; do not say the n', 'चन्द्रबिन्दु (ँ) जस्तै: बोँजुर, नोँ; “न” नबोल्नुहोस्'],
            ['merci, au revoir', 'r', 'From the back of the throat, a soft gargle', 'नेपाली “र” होइन; घाँटीबाट हल्का “ग़”'],
            ['vous, ça va', 'v', 'Top teeth on the lower lip', '“भ” वा “ब” होइन; दाँत ओठमा राखेर “v”'],
            ['salut, vous, s’il vous plaît', 'silent ending', 'Most final letters are not spoken', 'अन्तिम t, s, x प्रायः बोलिँदैन: सालु, भु'],
            ['vous‿êtes, comment‿allez-vous', 'liaison', 'The silent letter comes back before a vowel', 'स्वरअघि लुकेको अक्षर बोलिन्छ: भु जेत्, कोमाँ ताले भु'],
          ],
        },
        {
          mistakes: [
            { wrong: 'bon-JOUR (strong stress)', right: 'bon-jour (flat, a little longer at the end)', en: 'French has no strong stress. Keep syllables even and lengthen the last one.', np: 'फ्रेन्चमा कडा जोड हुँदैन। सबै अक्षर बराबर र अन्तिमलाई अलि लामो।' },
            { wrong: 'mer-si (Nepali र)', right: 'merci (throat r)', en: 'Practise the r slowly: “mè-r-ci”.', np: 'r बिस्तारै अभ्यास गर्नुहोस्: “मे-र्-सी”।' },
          ],
        },
        { key: { en: 'Train your ear first: go to Practice & Tools › Pronunciation Lab and do the “u / ou” and “nasals” sets for 5 minutes a day.', np: 'पहिले कान तयार पार्नुहोस्: Practice & Tools › Pronunciation Lab मा गएर दिनको ५ मिनेट “u / ou” र “nasals” अभ्यास गर्नुहोस्।' } },
      ],
    },

    // ───────────── 8. Practice ─────────────
    {
      kind: 'tasks',
      title: 'Pratique',
      titleEn: 'Practice: speak, write, fill in',
      titleNp: 'अभ्यास: बोल्ने, लेख्ने, भर्ने',
      intro: 'Speaking: press 🔊, repeat, then 🎤 to check (Chrome / Edge). Writing: open the Writing pad, which corrects your French. Fill in: type the missing word.',
      introNp: 'बोल्ने: 🔊 थिच्नुहोस्, दोहोर्याउनुहोस्, अनि जाँच्न 🎤 (Chrome / Edge)। लेख्ने: Writing pad खोल्नुहोस्, यसले फ्रेन्च सच्याउँछ। भर्ने: छुटेको शब्द टाइप गर्नुहोस्।',
      tasks: [
        { type: 'speak', fr: 'Bonjour, je m’appelle Ram.', en: 'Hello, my name is Ram. (Say your own name.)', np: 'नमस्ते, मेरो नाम राम हो। (आफ्नै नाम भन्नुहोस्।)' },
        { type: 'speak', fr: 'Je suis népalais et j’habite à Toronto.', en: 'I am Nepali and I live in Toronto.', np: 'म नेपाली हुँ र टोरन्टोमा बस्छु।' },
        { type: 'speak', fr: 'Enchantée ! Comment allez-vous ?', en: 'Nice to meet you! How are you?', np: 'भेटेर खुसी लाग्यो! तपाईंलाई कस्तो छ?' },
        { type: 'speak', fr: 'Vous êtes canadien ?', en: 'Are you Canadian?', np: 'तपाईं क्यानडाली हो?' },
        { type: 'speak', fr: 'Merci beaucoup, au revoir !', en: 'Thank you very much, goodbye!', np: 'धेरै धन्यवाद, बिदा!' },
        {
          type: 'write', words: '5 sentences', en: 'Introduce yourself in 5 sentences: greeting, name, nationality, city, job or studies.', np: '५ वाक्यमा आफ्नो परिचय: अभिवादन, नाम, राष्ट्रियता, सहर, काम वा पढाइ।',
          fr: 'Présentez-vous en 5 phrases.',
          model: 'Bonjour ! Je m’appelle Sita Sharma.\nJe suis népalaise. Je viens du Népal.\nJ’habite à Ottawa, au Canada.\nJe suis infirmière.\nEnchantée et merci !',
        },
        {
          type: 'write', words: '6–8 lines', en: 'Write a short dialogue with an officer at an office. Use vous.', np: 'कार्यालयमा अधिकारीसँग छोटो संवाद लेख्नुहोस्। vous प्रयोग गर्नुहोस्।',
          fr: 'Écrivez un dialogue avec un agent (vous).',
          model: '— Bonjour monsieur.\n— Bonjour madame. Comment vous appelez-vous ?\n— Je m’appelle Gita Rai.\n— Vous êtes de quelle nationalité ?\n— Je suis népalaise.\n— Vous habitez à Toronto ?\n— Oui, j’habite à Toronto.\n— Merci, au revoir !',
        },
        {
          type: 'write', words: '6 lines', en: 'Now write the same conversation with a new friend at college. Use tu.', np: 'अब कलेजको नयाँ साथीसँग उही कुराकानी लेख्नुहोस्। tu प्रयोग गर्नुहोस्।',
          fr: 'Écrivez le même dialogue avec un ami (tu).',
          model: '— Salut ! Ça va ?\n— Oui, ça va bien, merci. Tu t’appelles comment ?\n— Je m’appelle Ram. Et toi ?\n— Moi, c’est Lucas. Tu es étudiant ?\n— Oui, je suis étudiant. Et toi ?\n— Moi aussi ! À bientôt !',
        },
        { type: 'fill', fr: 'Je ___ étudiant.', answer: 'suis', en: 'I am a student.', np: 'म विद्यार्थी हुँ।' },
        { type: 'fill', fr: 'Tu ___ népalaise ?', answer: 'es', en: 'Are you Nepali?', np: 'तिमी नेपाली हौ?' },
        { type: 'fill', fr: 'Vous ___ canadien ?', answer: 'êtes', en: 'Are you Canadian? (polite)', np: 'तपाईं क्यानडाली हो?' },
        { type: 'fill', fr: 'Nous ___ à Toronto.', answer: 'sommes', en: 'We are in Toronto.', np: 'हामी टोरन्टोमा छौं।' },
        { type: 'fill', fr: 'Ils ___ infirmiers.', answer: 'sont', en: 'They are nurses.', np: 'उनीहरू नर्स हुन्।' },
        { type: 'fill', fr: 'Elle ___ canadienne.', answer: 'est', en: 'She is Canadian.', np: 'उनी क्यानडाली हुन्।' },
        { type: 'fill', fr: 'Je m’___ Hari.', answer: 'appelle', en: 'My name is Hari.', np: 'मेरो नाम हरि हो।' },
        { type: 'fill', fr: 'Gita est népal___ .', answer: 'aise', en: 'Gita is Nepali.', np: 'गीता नेपाली हुन्।', hint: 'woman → -e' },
        { type: 'fill', fr: '___ vous plaît.', answer: 'S’il', en: 'Please.', np: 'कृपया।' },
        { type: 'fill', fr: 'Merci ! — De ___ .', answer: 'rien', en: 'Thank you! — You’re welcome.', np: 'धन्यवाद! — केही छैन।' },
      ],
    },

    // ───────────── 9. Mini-test ─────────────
    {
      kind: 'quiz',
      title: 'Mini-test',
      titleEn: 'Mini-test: 10 questions',
      titleNp: 'सानो परीक्षा: १० प्रश्न',
      intro: 'Choose the right answer. After each one you will see why (the answer key). Aim for 8/10 before Unit 2.',
      introNp: 'सही उत्तर छान्नुहोस्। हरेकपछि किन भन्ने देखिन्छ (उत्तर कुञ्जी)। एकाइ २ अघि ८/१० ल्याउने लक्ष्य राख्नुहोस्।',
      questions: [
        { question: 'It is 9 a.m. How do you greet an immigration officer?', questionNp: 'बिहान ९ बजे। अध्यागमन अधिकारीलाई कसरी अभिवादन गर्ने?', answer: 'Bonjour monsieur.', options: ['Bonjour monsieur.', 'Salut !', 'Bonsoir monsieur.', 'Au revoir.'], why: 'Bonjour is the polite greeting during the day; salut is only for friends.', whyNp: 'दिनमा शिष्ट अभिवादन bonjour हो; salut साथीसँग मात्र।' },
        { question: 'Vous ___ canadienne ?', questionNp: 'Vous ___ canadienne ? (तपाईं क्यानडाली हो?)', answer: 'êtes', options: ['es', 'êtes', 'sont', 'suis'], why: 'être with vous → vous êtes.', whyNp: 'vous सँग être → vous êtes।' },
        { question: 'Which word do you use with your doctor?', questionNp: 'डाक्टरसँग कुन शब्द प्रयोग गर्ने?', answer: 'vous', options: ['tu', 'vous', 'il', 'on'], why: 'A doctor is a professional you don’t know well → vous (तपाईं).', whyNp: 'डाक्टर पेशेवर हुन् → vous (तपाईं)।' },
        { question: 'How do you say “I am 30 years old”?', questionNp: '“म ३० वर्षको हुँ” कसरी भन्ने?', answer: 'J’ai 30 ans.', options: ['Je suis 30 ans.', 'J’ai 30 ans.', 'Je ai 30 ans.', 'Je suis de 30 ans.'], why: 'Age uses avoir: j’ai (and je → j’ before a vowel).', whyNp: 'उमेरमा avoir: j’ai (स्वरअघि je → j’)।' },
        { question: 'A woman says “I am a nurse”:', questionNp: 'एक महिला भन्छिन् “म नर्स हुँ”:', answer: 'Je suis infirmière.', options: ['Je suis une infirmier.', 'Je suis infirmier.', 'Je suis infirmière.', 'J’ai infirmière.'], why: 'Feminine form (infirmière) and no “une” before a job.', whyNp: 'स्त्रीलिङ्ग रूप (infirmière) र पेशाअघि “une” छैन।' },
        { question: 'What does “De rien” mean?', questionNp: '“De rien” को अर्थ के हो?', answer: 'You’re welcome', options: ['Thank you', 'You’re welcome', 'Excuse me', 'See you soon'], why: 'It is the answer to merci.', whyNp: 'यो merci को जवाफ हो (केही छैन)।' },
        { question: 'Sita is a woman. “Sita est ___ .”', questionNp: 'सीता महिला हुन्। “Sita est ___ .”', answer: 'népalaise', options: ['népalais', 'népalaise', 'népalaises', 'Népalaise'], why: 'Woman → add -e; plural would be -es; no capital letter for nationalities.', whyNp: 'महिला → -e; बहुवचन -es हुन्थ्यो; राष्ट्रियतामा ठूलो अक्षर हुँदैन।' },
        { question: 'Sita and Gita (two women) are students:', questionNp: 'सीता र गीता (दुई महिला) विद्यार्थी हुन्:', answer: 'Elles sont étudiantes.', options: ['Ils sont étudiants.', 'Elles sont étudiantes.', 'Elle est étudiante.', 'Elles est étudiantes.'], why: 'Only women → elles; être with elles → sont.', whyNp: 'महिला मात्र → elles; elles सँग → sont।' },
        { question: 'Which is the correct French order for “म नेपाली हुँ”?', questionNp: '“म नेपाली हुँ” को सही फ्रेन्च क्रम कुन हो?', answer: 'Je suis népalais.', options: ['Je népalais suis.', 'Je suis népalais.', 'Népalais je suis.', 'Suis je népalais.'], why: 'The verb comes 2nd, after the subject, not last as in Nepali.', whyNp: 'क्रिया दोस्रो स्थानमा, कर्तापछि आउँछ; नेपालीझैं अन्त्यमा होइन।' },
        { question: 'Leaving a shop politely, you say:', questionNp: 'पसलबाट शिष्ट तरिकाले निस्कँदा भन्ने:', answer: 'Au revoir, bonne journée !', options: ['Bonjour !', 'Au revoir, bonne journée !', 'Enchanté !', 'Ça va ?'], why: 'Au revoir = goodbye; bonne journée = have a nice day.', whyNp: 'Au revoir = बिदा; bonne journée = शुभ दिन।' },
      ],
    },

    // ───────────── 10. Summary ─────────────
    {
      kind: 'summary',
      title: 'Résumé',
      titleEn: 'Summary: checklist',
      titleNp: 'सारांश: जाँचसूची',
      points: [
        '✅ I can greet and say goodbye: bonjour, bonsoir, salut, au revoir, bonne journée.',
        '✅ I can be polite: merci, s’il vous plaît, excusez-moi, de rien.',
        '✅ I know the 9 subject pronouns: je, tu, il, elle, on, nous, vous, ils, elles.',
        '✅ I choose tu (तिमी) with friends and vous (तपाईं) with officials and strangers.',
        '✅ I can conjugate être: je suis, tu es, il est, nous sommes, vous êtes, ils sont.',
        '✅ I say my age with avoir (j’ai 30 ans) and my job without “un” (je suis infirmier).',
        '✅ I can introduce myself in 5 sentences: name, nationality, origin, city, job.',
        '➡️ Next: Unit 2 (numbers, age, phone number and filling in a form).',
      ],
      pointsNp: [
        '✅ म अभिवादन र बिदा गर्न सक्छु: bonjour, bonsoir, salut, au revoir, bonne journée।',
        '✅ म शिष्ट हुन सक्छु: merci, s’il vous plaît, excusez-moi, de rien।',
        '✅ मलाई ९ कर्ता सर्वनाम थाहा छ: je, tu, il, elle, on, nous, vous, ils, elles।',
        '✅ म साथीसँग tu (तिमी) र अधिकारी तथा अपरिचितसँग vous (तपाईं) छान्छु।',
        '✅ म être चलाउन सक्छु: je suis, tu es, il est, nous sommes, vous êtes, ils sont।',
        '✅ म उमेर avoir सँग (j’ai 30 ans) र पेशा “un” बिना (je suis infirmier) भन्छु।',
        '✅ म ५ वाक्यमा परिचय दिन सक्छु: नाम, राष्ट्रियता, मूल देश, सहर, काम।',
        '➡️ अर्को: एकाइ २ (संख्या, उमेर, फोन नम्बर र फारम भर्ने)।',
      ],
    },
  ],
}

export default lesson
