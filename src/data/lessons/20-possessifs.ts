// Essential grammar › Possessives (mon, ma, mes, ton, son, notre, votre, leur)
// and demonstratives (ce, cet, cette, ces): words that agree with the THING, not the owner.
import type { Lesson } from '../../types'

const lesson: Lesson = {
  id: 'a1-possessifs',
  number: 20,
  title: 'Mon, ma, mes · ce, cette, ces',
  titleEn: 'my, your, his… and this, these',
  titleNp: 'मेरो, तिम्रो, उसको… र यो, यी',
  level: 'A1',
  activity: 'grammar',
  cover: '👨‍👩‍👧☝️🏠',
  minutes: 25,
  goals: [
    'Les possessifs: say my, your, his, our, their (mon, ton, son, notre, leur)',
    'L’accord: agree with the thing owned, not with the owner',
    'Mon amie: use mon before a feminine word starting with a vowel',
    'Les démonstratifs: say this / these (ce, cet, cette, ces)',
  ],
  goalsNp: [
    'मेरो, तिम्रो, उसको, हाम्रो, उनीहरूको भन्न',
    'मालिकसँग होइन, वस्तुसँग मिलाउन',
    'स्वरबाट सुरु हुने स्त्रीलिङ्ग शब्दअघि mon प्रयोग गर्न',
    'यो / यी भन्न (ce, cet, cette, ces)',
  ],
  sections: [
    {
      kind: 'table',
      title: 'Les possessifs',
      titleEn: 'my, your, his / her, our, your, their',
      titleNp: 'मेरो, तिम्रो, उसको, हाम्रो, तपाईंको, उनीहरूको',
      intro: 'Read across: masculine · feminine · plural. Example: mon frère, ma sœur, mes parents.',
      introNp: 'तेर्सो पढ्नुहोस्: पुलिङ्ग · स्त्रीलिङ्ग · बहुवचन। उदाहरण: mon frère, ma sœur, mes parents।',
      items: [
        { fr: 'mon · ma · mes', say: 'mohn · ma · may', en: 'my', np: 'मेरो · मेरी · मेरा' },
        { fr: 'ton · ta · tes', say: 'tohn · ta · tay', en: 'your (tu)', np: 'तिम्रो (tu)' },
        { fr: 'son · sa · ses', say: 'sohn · sa · say', en: 'his OR her', np: 'उसको / उनको' },
        { fr: 'notre · nos', say: 'notr · no', en: 'our', np: 'हाम्रो' },
        { fr: 'votre · vos', say: 'votr · vo', en: 'your (vous)', np: 'तपाईंको / तिमीहरूको' },
        { fr: 'leur · leurs', say: 'luhr · luhr', en: 'their', np: 'उनीहरूको' },
        { fr: 'mon frère, ma sœur, mes parents', say: 'mohn frair · ma suhr · may pa-ron', en: 'my brother, my sister, my parents', np: 'मेरो दाजुभाइ, मेरी दिदीबहिनी, मेरा आमाबुबा' },
      ],
    },
    {
      kind: 'compare',
      title: 'Son ou sa ?',
      titleEn: 'son / sa: agree with the THING, not the owner',
      titleNp: 'son / sa: मालिकसँग होइन, वस्तुसँग मिलाउनुहोस्',
      intro: 'English chooses his / her by the OWNER. French chooses son / sa by the THING. Nepali « उसको » does not show the owner’s gender either, so you already think like this!',
      introNp: 'अंग्रेजीमा his / her मालिकअनुसार। फ्रेन्चमा son / sa वस्तुअनुसार। नेपाली « उसको » ले पनि मालिकको लिङ्ग देखाउँदैन, त्यसैले तपाईं पहिल्यै यसरी सोच्नुहुन्छ!',
      rows: [
        { fr: 'Paul aime sa voiture.', en: 'Paul loves his car.', np: 'पल आफ्नो कार मन पराउँछन्।', note: 'sa because voiture is feminine (not because of Paul).', noteNp: 'sa किनभने voiture स्त्रीलिङ्ग (पलको कारणले होइन)।' },
        { fr: 'Marie aime son vélo.', en: 'Marie loves her bike.', np: 'मारी आफ्नो साइकल मन पराउँछिन्।', note: 'son because vélo is masculine (not because of Marie).', noteNp: 'son किनभने vélo पुलिङ्ग (मारीको कारणले होइन)।' },
        { fr: 'mon amie Sita', en: 'my friend Sita', np: 'मेरी साथी सीता', note: 'Before a vowel, ma → mon even for feminine words: mon amie, mon école (it sounds better).', noteNp: 'स्वरअघि स्त्रीलिङ्गमा पनि ma → mon: mon amie, mon école।' },
        { fr: 'leur maison · leurs enfants', en: 'their house · their children', np: 'उनीहरूको घर · उनीहरूका बच्चा', note: 'leur (one thing), leurs (several things).', noteNp: 'leur (एउटा वस्तु), leurs (धेरै वस्तु)।' },
      ],
    },
    {
      kind: 'table',
      title: 'Les démonstratifs',
      titleEn: 'this / that / these: ce, cet, cette, ces',
      titleNp: 'यो / त्यो / यी: ce, cet, cette, ces',
      intro: 'ce, cet, cette, ces mean both "this" and "that" (यो / त्यो). Add -ci (here) or -là (there) only if you must compare.',
      introNp: 'ce, cet, cette, ces को अर्थ "यो" र "त्यो" दुवै। तुलना गर्नुपरे मात्र -ci (यहाँ) वा -là (त्यहाँ) थप्नुहोस्।',
      items: [
        { fr: 'ce livre', say: 'suh leevr', en: 'this book (m.)', np: 'यो किताब (पुं.)', emoji: '📕' },
        { fr: 'cet homme · cet appartement', say: 'se tom · se ta-par-tuh-mon', en: 'this man (m. before a vowel / h)', np: 'यो मानिस (स्वर / h अघि पुं.)' },
        { fr: 'cette femme', say: 'set fam', en: 'this woman (f.)', np: 'यी महिला (स्त्री.)' },
        { fr: 'ces enfants', say: 'say zon-fon', en: 'these children (plural)', np: 'यी बच्चाहरू (बहु.)' },
        { fr: 'ce matin · cette semaine', say: 'suh ma-tan · set suh-men', en: 'this morning · this week', np: 'आज बिहान · यो हप्ता' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Quiz',
      titleEn: 'Choose the right word',
      titleNp: 'सही शब्द छान्नुहोस्',
      questions: [
        { question: '___ mère s’appelle Gita. (my)', questionNp: '___ mère s’appelle Gita। (मेरी)', answer: 'Ma', options: ['Ma', 'Mon', 'Mes', 'Ta'], why: 'mère is feminine: ma.', whyNp: 'mère स्त्रीलिङ्ग: ma।' },
        { question: '___ amie est infirmière. (my)', questionNp: '___ amie est infirmière। (मेरी)', answer: 'Mon', options: ['Mon', 'Ma', 'Mes', 'M’'], why: 'amie starts with a vowel: mon amie.', whyNp: 'amie स्वरबाट सुरु: mon amie।' },
        { question: 'Ravi aime ___ maison. (his)', questionNp: 'रवि ___ maison मन पराउँछन्। (उसको)', answer: 'sa', options: ['sa', 'son', 'ses', 'leur'], why: 'maison is feminine → sa, even though Ravi is a man.', whyNp: 'maison स्त्रीलिङ्ग → sa, रवि पुरुष भए पनि।' },
        { question: 'Vous avez ___ passeport ? (your)', questionNp: 'Vous avez ___ passeport ? (तपाईंको)', answer: 'votre', options: ['votre', 'ton', 'vos', 'notre'], why: 'vous → votre (one thing).', whyNp: 'vous → votre (एउटा वस्तु)।' },
        { question: '___ enfants sont à l’école. (their)', questionNp: '___ enfants sont à l’école। (उनीहरूका)', answer: 'Leurs', options: ['Leurs', 'Leur', 'Ses', 'Ces'], why: 'Several children → leurs.', whyNp: 'धेरै बच्चा → leurs।' },
        { question: '___ hôtel est cher. (this)', questionNp: '___ hôtel est cher। (यो)', answer: 'Cet', options: ['Cet', 'Ce', 'Cette', 'Ces'], why: 'hôtel is masculine and starts with a silent h: cet.', whyNp: 'hôtel पुलिङ्ग र नबोलिने h बाट सुरु: cet।' },
        { question: '___ semaine, je travaille beaucoup. (this)', questionNp: '___ semaine, je travaille beaucoup। (यो)', answer: 'Cette', options: ['Cette', 'Ce', 'Cet', 'Ces'], why: 'semaine is feminine: cette.', whyNp: 'semaine स्त्रीलिङ्ग: cette।' },
      ],
    },
    {
      kind: 'summary',
      title: 'Résumé · Summary',
      points: [
        'mon / ma / mes, ton / ta / tes, son / sa / ses, notre / nos, votre / vos, leur / leurs.',
        'They agree with the THING owned: Paul aime sa voiture.',
        'Before a vowel: mon / ton / son even for feminine (mon amie).',
        'this / that: ce (m.), cet (m. + vowel), cette (f.), ces (plural).',
      ],
      pointsNp: [
        'mon / ma / mes, ton / ta / tes, son / sa / ses, notre / nos, votre / vos, leur / leurs।',
        'वस्तुसँग मिल्छन्: Paul aime sa voiture।',
        'स्वरअघि स्त्रीलिङ्गमा पनि mon / ton / son (mon amie)।',
        'यो / त्यो: ce (पुं.), cet (पुं. + स्वर), cette (स्त्री.), ces (बहु.)।',
      ],
    },
  ],
}

export default lesson
