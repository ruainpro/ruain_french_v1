import type { Lesson } from '../../types'

const lesson: Lesson = {
  id: 'a1-nombres-21-69',
  number: 3,
  title: 'Les nombres de 21 à 69',
  titleEn: 'Numbers 21 to 69',
  titleNp: 'संख्या २१ देखि ६९ सम्म',
  level: 'A1',
  activity: 'numbers',
  cover: '🧮🏠',
  minutes: 20,
  goals: [
    'Les dizaines: learn the tens (20, 30, 40, 50, 60)',
    'Construire 21 à 69 avec une seule règle: build every number from 21 to 69 with one rule',
  ],
  sections: [
    {
      kind: 'cards',
      title: 'Les dizaines',
      intro: 'Learn these five words and you can say 45 numbers.',
      simple: {
        emoji: '🧮',
        en: 'Learn 5 "tens" words: vingt, trente, quarante, cinquante, soixante. Every number up to 69 is just a tens word + a small number you already know.',
        np: '५ वटा "दहाइ" शब्द सिक्नुहोस्: vingt, trente, quarante, cinquante, soixante। ६९ सम्मका सबै संख्या = दहाइ शब्द + तपाईंलाई आउने सानो संख्या।',
      },
      items: [
        { num: 20, fr: 'vingt', say: 'van', dev: 'वाँ', en: 'twenty', np: 'बीस', memo: 'vingt = "van".', memoNp: "'वाँ'।" },
        { num: 30, fr: 'trente', say: 'tront', dev: 'त्राँत', en: 'thirty', np: 'तीस', memo: 'Starts like trois (3): 3 tens.', memoNp: 'trois (३) जस्तै सुरु: ३ दहाइ।' },
        { num: 40, fr: 'quarante', say: 'ka-ront', dev: 'काराँत', en: 'forty', np: 'चालीस', memo: 'Quarantine was 40 days (quarante jours).', memoNp: 'quarantine = ४० दिन (quarante jours)।' },
        { num: 50, fr: 'cinquante', say: 'san-kont', dev: 'सँकाँत', en: 'fifty', np: 'पचास', memo: 'cinq (5) + -ante.', memoNp: 'cinq (५) + -ante।' },
        { num: 60, fr: 'soixante', say: 'swa-sont', dev: 'स्वासाँत', en: 'sixty', np: 'साठी', memo: 'x sounds like s: swa-SONT.', memoNp: "x को आवाज s: 'स्वासाँत'।" },
      ],
    },
    {
      kind: 'table',
      title: 'La règle : dizaine + unité',
      intro: 'One rule for 21–69 · २१–६९ का लागि एउटै नियम',
      simple: {
        emoji: '🧱',
        en: 'Tens word + hyphen + number: trente-quatre (34). Only the number 1 is different: you say "et un" (and one): trente et un (31).',
        np: 'दहाइ शब्द + हाइफन + संख्या: trente-quatre (३४)। केवल १ फरक छ: "et un" (र एक) भनिन्छ: trente et un (३१)।',
      },
      formula: ['[vingt / trente …] + et un', '[vingt / trente …] + - + [deux … neuf]'],
      rule: 'Use et with 1 only (21, 31, 41, 51, 61). Every other number takes a hyphen: vingt-deux, quarante-huit.',
      items: [
        { fr: 'vingt et un', num: 21, say: 'van-tay-uhn', en: 'twenty-one', np: 'एक्काइस (२१)' },
        { fr: 'vingt-deux', num: 22, say: 'vant-duh', en: 'twenty-two', np: 'बाइस (२२)' },
        { fr: 'vingt-cinq', num: 25, say: 'vant-sank', en: 'twenty-five', np: 'पच्चीस (२५)' },
        { fr: 'trente et un', num: 31, say: 'tron-tay-uhn', en: 'thirty-one', np: 'एकतीस (३१)' },
        { fr: 'trente-quatre', num: 34, say: 'tront-katr', en: 'thirty-four', np: '३४' },
        { fr: 'quarante-huit', num: 48, say: 'ka-ron-tweet', en: 'forty-eight', np: '४८' },
        { fr: 'cinquante-trois', num: 53, say: 'san-kont-trwah', en: 'fifty-three', np: '५३' },
        { fr: 'soixante et un', num: 61, say: 'swa-son-tay-uhn', en: 'sixty-one', np: '६१' },
        { fr: 'soixante-neuf', num: 69, say: 'swa-sont-nuhf', en: 'sixty-nine', np: '६९' },
      ],
    },
    {
      kind: 'tips',
      title: 'Tips to remember',
      items: [
        { title: '"et" = and', text: 'Only with 1: vingt et un, trente et un… soixante et un. Never "vingt-un" in standard French.' },
        { title: 'The t of vingt', text: 'In 21–29 you hear the t: vingt-deux = "vant-duh". Alone, vingt = "van".' },
        { title: 'Pattern = power', text: 'Once you know trente, all of 30–39 is free: trente-deux, trente-trois…' },
        { title: 'Read the picture', text: 'In the pictures, each blue bar is ten and each red dot is one. 34 = 3 bars + 4 dots.' },
        { title: 'Count with Nepali', text: 'Nepali has a unique word for each number (एक्काइस, बाइस…). French is easier: tens + units.' },
        { title: 'Exam tip', text: 'For phone numbers and prices, French groups digits in pairs: 45 = quarante-cinq. Learn 20–69 very well.' },
      ],
    },
    {
      kind: 'explorer',
      title: 'Number lab · 20–69',
      intro: 'Try numbers with 1 (21, 31…) to see where "et" appears.',
      min: 20,
      max: 69,
    },
    {
      kind: 'dialogue',
      title: 'Mini dialogue',
      intro: 'Giving your address. Listen, then say your own address number.',
      lines: [
        { who: 'Employée', fr: 'Quelle est votre adresse ?', en: 'What is your address?', np: 'तपाईंको ठेगाना के हो?' },
        { who: 'Rupesh', fr: "J'habite au quarante-deux, rue Saint-Denis.", en: 'I live at 42 Saint-Denis Street.', np: 'म बयालीस नम्बर, Saint-Denis सडकमा बस्छु।', me: true },
        { who: 'Employée', fr: "Et le numéro d'appartement ?", en: 'And the apartment number?', np: 'अनि अपार्टमेन्ट नम्बर?' },
        { who: 'Rupesh', fr: 'Trente et un.', en: 'Thirty-one.', np: 'एकतीस।', me: true },
        { who: 'Employée', fr: 'Merci. Le quarante-deux, appartement trente et un.', en: 'Thank you. Number 42, apartment 31.', np: 'धन्यवाद। बयालीस नम्बर, अपार्टमेन्ट एकतीस।' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Quiz',
      intro: '10 questions on 20–69.',
      questions: [
        { question: 'Listen. Which number do you hear?', listen: 'quarante-sept', answer: '47', options: ['47', '57', '74', '44'] },
        { question: 'Listen. Which number do you hear?', listen: 'cinquante-deux', answer: '52', options: ['52', '62', '25', '42'] },
        { question: 'Listen. Which number do you hear?', listen: 'trente-six', answer: '36', options: ['36', '26', '63', '46'] },
        { question: 'Listen. Which number do you hear?', listen: 'soixante-quatre', answer: '64', options: ['64', '54', '46', '74'] },
        { question: 'How do you write 21 in French?', answer: 'vingt et un', options: ['vingt et un', 'vingt-un', 'vingt-et-un-e', 'deux-un'] },
        { question: 'How do you write 38 in French?', answer: 'trente-huit', options: ['trente-huit', 'trente et huit', 'trois-huit', 'treize-huit'] },
        { question: 'Which word is 40?', answer: 'quarante', options: ['quarante', 'quatorze', 'quatre', 'quatre-vingts'] },
        { question: 'Which word is 60?', answer: 'soixante', options: ['soixante', 'seize', 'six', 'septante'] },
        { question: 'When do you use "et"?', answer: 'Only with 1: 21, 31, 41, 51, 61', options: ['Only with 1: 21, 31, 41, 51, 61', 'With every number', 'Never', 'Only with 5'] },
        { question: '"cinquante et un" is…', answer: '51', options: ['51', '15', '55', '41'] },
      ],
    },
    {
      kind: 'summary',
      title: 'Résumé · Summary',
      points: [
        'Tens: vingt (20), trente (30), quarante (40), cinquante (50), soixante (60)',
        'Rule: tens + hyphen + number: trente-quatre, quarante-huit',
        'With 1 use "et": vingt et un, trente et un … soixante et un',
        'vingt alone = "van", but vingt-deux = "vant-duh"',
      ],
    },
  ],
}

export default lesson
