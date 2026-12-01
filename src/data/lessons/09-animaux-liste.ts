import type { Lesson } from '../../types'
import { animalList } from '../vocab/animals'

// The word tables come from the shared animal list, so this lesson and the Word lists page always match.
const must = animalList.words.filter((w) => w.p === 1)
const useful = animalList.words.filter((w) => w.p === 2 && w.cat !== 'canada')
const canada = animalList.words.filter((w) => w.cat === 'canada')

const lesson: Lesson = {
  id: 'a1-animaux-liste',
  number: 9,
  title: 'Les animaux : la liste essentielle',
  titleEn: 'Essential animal words + how to study them',
  titleNp: 'जनावरका आवश्यक शब्द + कसरी पढ्ने',
  level: 'A1',
  minutes: 15,
  activity: 'vocabulary',
  cover: '🐶🐱🐴🐄🐭🦁🐯🐘🐒🐻🐍🦫',
  goals: [
    'Savoir comment étudier le vocabulaire: know HOW to learn vocabulary so it stays',
    'Connaître les 20 animaux essentiels: know the 20 must-know animals for A1',
    'Découvrir les animaux du Canada: discover the animals of Canada',
  ],
  goalsNp: [
    'शब्द कसरी सिक्ने र सम्झिराख्ने थाहा पाउनुहोस्',
    'A1 का २० अनिवार्य जनावर चिन्नुहोस्',
    'क्यानडाका जनावर चिन्नुहोस्',
  ],
  sections: [
    {
      kind: 'plan',
      title: 'Comment étudier · How to study',
      titleEn: 'How to study',
      titleNp: 'कसरी पढ्ने',
      intro: 'A 5-day plan, 10–15 minutes a day. Follow it in order.',
      simple: {
        emoji: '🗺️',
        en: 'Your brain keeps a word when it meets it many times, in different ways: seeing, hearing, saying, writing, using. This plan gives you all five, little by little.',
        np: 'एउटै शब्द धेरै पटक, फरक-फरक तरिकाले भेटिँदा दिमागले सम्झिराख्छ: हेर्ने, सुन्ने, बोल्ने, लेख्ने, प्रयोग गर्ने। यो योजनाले पाँचै तरिका बिस्तारै दिन्छ।',
      },
      steps: [
        {
          icon: '👀', when: 'Day 1', minutes: 10, title: 'Look, listen, repeat',
          en: 'Read the ⭐ must-know list below. For each animal: look at the picture, tap ▶, and say it out loud 3 times WITH le or la. Don\'t write yet.',
          np: 'तलको ⭐ अनिवार्य सूची पढ्नुहोस्। हरेक जनावरको चित्र हेर्नुहोस्, ▶ थिच्नुहोस्, र le वा la सहित ३ पटक ठूलो स्वरमा भन्नुहोस्। अहिले नलेख्नुहोस्।',
          to: '/lesson/a1-animaux-liste#s-1',
        },
        {
          icon: '🧺', when: 'Day 1', minutes: 5, title: 'Put them in boxes',
          en: 'Play the sorting game (home, garden, farm). Your brain remembers words better when they live in a group.',
          np: 'वर्गीकरण खेल खेल्नुहोस् (घर, बगैंचा, फार्म)। शब्द समूहमा हुँदा दिमागले राम्रोसँग सम्झन्छ।',
          to: '/lesson/a1-animaux#s-6',
        },
        {
          icon: '🃏', when: 'Day 2', minutes: 10, title: 'Flashcards',
          en: 'Say the French BEFORE you flip the card. If you are not sure, press "Not yet": the card comes back. Mistakes are part of learning.',
          np: 'कार्ड पल्टाउनुअघि फ्रेन्च भन्नुहोस्। पक्का नभए "अझै आउँदैन" थिच्नुहोस्: कार्ड फेरि आउँछ। गल्ती सिकाइकै भाग हो।',
          to: '/practice?scope=lesson&id=a1-animaux-liste&mode=flash',
        },
        {
          icon: '🎧', when: 'Day 3', minutes: 10, title: 'Train your ears',
          en: 'Listening mode: hear the word, pick the animal. Listen for the little word: le / la / les.',
          np: 'सुनाइ मोड: शब्द सुनेर जनावर छान्नुहोस्। सानो शब्द सुन्नुहोस्: le / la / les।',
          to: '/practice?scope=lesson&id=a1-animaux-liste&mode=listen',
        },
        {
          icon: '⌨️', when: 'Day 4', minutes: 10, title: 'Write from memory',
          en: 'Spelling mode: see the picture, type the French. Writing makes the word "yours".',
          np: 'हिज्जे मोड: चित्र हेरेर फ्रेन्च टाइप गर्नुहोस्। लेख्दा शब्द "आफ्नो" हुन्छ।',
          to: '/practice?scope=lesson&id=a1-animaux-liste&mode=spell',
        },
        {
          icon: '🗣️', when: 'Day 5', minutes: 10, title: 'Use it in real sentences',
          en: 'Say and write 5 true sentences about you: "J\'ai un chat." "Au Canada, il y a des orignaux." "Je n\'aime pas les serpents." Save them in Notes.',
          np: 'आफ्नो बारेमा ५ वटा साँचो वाक्य भन्नुहोस् र लेख्नुहोस्: "J\'ai un chat." "Au Canada, il y a des orignaux." Notes मा सेभ गर्नुहोस्।',
          to: '/notes',
        },
        {
          icon: '⭐', when: 'Every day', minutes: 5, title: 'Review with My words',
          en: 'Tap ☆ on every word you find hard. "My words" shows you exactly which words to review today (spaced repetition).',
          np: 'गाह्रो लागेका शब्दमा ☆ थिच्नुहोस्। "मेरा शब्द" ले आज कुन शब्द दोहोर्याउने ठ्याक्कै देखाउँछ।',
          to: '/words',
        },
      ],
      rules: [
        { en: 'Always learn the noun WITH le / la (or un / une).', np: 'नाम सधैं le / la (वा un / une) सहित सिक्नुहोस्।' },
        { en: 'Picture first, translation second: link the French to the animal, not to the English word.', np: 'पहिले चित्र, पछि अनुवाद: फ्रेन्चलाई अंग्रेजी शब्दसँग होइन, जनावरसँग जोड्नुहोस्।' },
        { en: 'Say it out loud. Silent reading is the slowest way to learn.', np: 'ठूलो स्वरमा भन्नुहोस्। मनमनै पढ्नु सबैभन्दा ढिलो तरिका हो।' },
        { en: '15 minutes every day beats 2 hours on Sunday.', np: 'आइतबार २ घण्टाभन्दा हरेक दिन १५ मिनेट राम्रो।' },
        { en: 'Learn 5–7 new words a day, not 30.', np: 'दिनमा ३० होइन, ५–७ नयाँ शब्द सिक्नुहोस्।' },
      ],
    },
    {
      kind: 'table',
      title: `⭐ Les ${must.length} animaux à connaître`,
      titleEn: `⭐ ${must.length} must-know animals`,
      titleNp: `⭐ ${must.length} अनिवार्य जनावर`,
      intro: 'Must know for A1 and TEF/TCF. Learn these first. Full list with filters: Word lists › Animals.',
      items: must,
    },
    {
      kind: 'table',
      title: `⭐⭐ ${useful.length} animaux utiles`,
      titleEn: `⭐⭐ ${useful.length} useful animals`,
      titleNp: `⭐⭐ ${useful.length} उपयोगी जनावर`,
      intro: 'Useful next: wild animals, sea animals and small creatures.',
      items: useful,
    },
    {
      kind: 'table',
      title: '🇨🇦 Les animaux du Canada',
      titleEn: '🇨🇦 Animals of Canada',
      titleNp: '🇨🇦 क्यानडाका जनावर',
      intro: 'Animals you will hear about in Canada, even on the coins! · क्यानडाका जनावर',
      simple: {
        emoji: '🍁',
        en: 'Canadian French has its own words: a moose is "un orignal" in Canada (in France: un élan). The 1-dollar coin is called "un huard" because of the loon on it.',
        np: 'क्यानडाको फ्रेन्चमा आफ्नै शब्द छन्: moose लाई क्यानडामा "un orignal" भनिन्छ। १ डलरको सिक्कामा लुन चरा भएकोले त्यसलाई "un huard" भनिन्छ।',
      },
      items: canada,
    },
    {
      kind: 'quiz',
      title: 'Quiz',
      intro: '8 questions on the essential list.',
      questions: [
        { question: 'Listen. Which animal?', listen: "l'ours", answer: '🐻 bear', options: ['🐻 bear', '🐭 mouse', '🦊 fox', '🐺 wolf'] },
        { question: 'Listen. Which animal?', listen: 'le singe', answer: '🐒 monkey', options: ['🐒 monkey', '🐍 snake', '🦁 lion', '🐯 tiger'] },
        { question: 'Listen. Which animal?', listen: 'la souris', answer: '🐭 mouse', options: ['🐭 mouse', '🐱 cat', '🐰 rabbit', '🦋 butterfly'] },
        { question: '"elephant" in French is…', answer: "l'éléphant", options: ["l'éléphant", 'le éléphant', "l'éléfant", 'la éléphant'] },
        { question: 'Plural of "la souris"?', answer: 'les souris', options: ['les souris', 'les sourix', 'les sourises', 'la souris'] },
        { question: 'In Canada, a moose is…', answer: "l'orignal", options: ["l'orignal", 'le castor', 'le huard', 'la bernache'] },
        { question: 'The Canadian $1 coin is called…', answer: 'un huard', options: ['un huard', 'un castor', 'un caribou', 'un loup'] },
        { question: 'Best way to study new words?', answer: 'A little every day, out loud, with le / la', options: ['A little every day, out loud, with le / la', '2 hours once a week, silently', 'Only write translations', 'Learn 50 words a day'] },
      ],
    },
    {
      kind: 'summary',
      title: 'Résumé · Summary',
      points: [
        'Method: look & listen → sort → flashcards → listen → write → use → review every day',
        '20 must-know animals first (chien, chat, oiseau, poisson, cheval, vache…)',
        'Then 16 useful ones (loup, renard, baleine, moustique…)',
        "Canada: l'orignal (moose), le castor (beaver), le huard (loon & $1 coin), le caribou (25¢ coin)",
        'Surprises: les souris and les ours do not change in the plural; l\'ours says its s',
      ],
    },
  ],
}

export default lesson
