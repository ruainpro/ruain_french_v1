// Pronunciation Lab data: minimal pairs (two or three words that differ by ONE sound), grouped by the sound
// contrasts that Nepali speakers find hardest. `s` on each word is the index of its sound in `sounds`.

export interface LabSound {
  label: string
  /** How to make it with your mouth */
  en: string
  np: string
}
export interface LabWord {
  fr: string
  s: number
  en: string
  np: string
}
export interface SoundSet {
  id: string
  icon: string
  en: string
  np: string
  why: { en: string; np: string }
  sounds: LabSound[]
  items: LabWord[][]
  lesson: string
}

export const SOUND_SETS: SoundSet[] = [
  {
    id: 'u-ou', icon: '😗', en: 'u (ü) or ou (oo)?', np: 'u (यु) कि ou (ऊ)?', lesson: '/lesson/a1-sons-nepalais',
    why: { en: 'The #1 problem for Nepali speakers: « tu » and « tout » are different words.', np: 'नेपालीभाषीको पहिलो समस्या: « tu » र « tout » फरक शब्द हुन्।' },
    sounds: [
      { label: 'u', en: 'Say ई, keep the tongue there, push the lips into a tight round kiss.', np: 'ई भन्नुहोस्, जिब्रो त्यहीँ राखेर ओठ चुम्बनझैं गोलो अगाडि।' },
      { label: 'ou', en: 'Plain ऊ: tongue back, lips round.', np: 'सादा ऊ: जिब्रो पछाडि, ओठ गोलो।' },
    ],
    items: [
      [{ fr: 'tu', s: 0, en: 'you', np: 'तिमी' }, { fr: 'tout', s: 1, en: 'all', np: 'सबै' }],
      [{ fr: 'vu', s: 0, en: 'seen', np: 'देखेको' }, { fr: 'vous', s: 1, en: 'you', np: 'तपाईं' }],
      [{ fr: 'la rue', s: 0, en: 'the street', np: 'सडक' }, { fr: 'la roue', s: 1, en: 'the wheel', np: 'पाङ्ग्रा' }],
      [{ fr: 'dessus', s: 0, en: 'on top', np: 'माथि' }, { fr: 'dessous', s: 1, en: 'underneath', np: 'मुनि' }],
      [{ fr: 'pur', s: 0, en: 'pure', np: 'शुद्ध' }, { fr: 'pour', s: 1, en: 'for', np: 'का लागि' }],
      [{ fr: 'lu', s: 0, en: 'read (past)', np: 'पढेको' }, { fr: 'loup', s: 1, en: 'wolf', np: 'ब्वाँसो' }],
      [{ fr: 'su', s: 0, en: 'known', np: 'थाहा भएको' }, { fr: 'sous', s: 1, en: 'under', np: 'मुनि' }],
    ],
  },
  {
    id: 'le-les', icon: '👂', en: 'Singular or plural? (le / les)', np: 'एकवचन कि बहुवचन? (le / les)', lesson: '/lesson/a1-sons-nepalais',
    why: { en: 'The final s is silent: only the vowel tells you if it is one thing or many. Exam listening tests this.', np: 'अन्तिम s बोलिँदैन: एक कि धेरै भनेर स्वरले मात्र बताउँछ। परीक्षाको सुनाइमा यो जाँचिन्छ।' },
    sounds: [
      { label: 'e (uh)', en: 'Relaxed "uh", lips a little round (like उ).', np: 'ढिलो "उ", ओठ अलिकति गोलो।' },
      { label: 'é (ay)', en: 'Short, closed "ay": smile, no glide.', np: 'छोटो बन्द "ए": मुस्कान, तन्काउने होइन।' },
    ],
    items: [
      [{ fr: 'le livre', s: 0, en: 'the book', np: 'किताब' }, { fr: 'les livres', s: 1, en: 'the books', np: 'किताबहरू' }],
      [{ fr: 'le chat', s: 0, en: 'the cat', np: 'बिरालो' }, { fr: 'les chats', s: 1, en: 'the cats', np: 'बिरालाहरू' }],
      [{ fr: 'de', s: 0, en: 'of', np: 'को' }, { fr: 'des', s: 1, en: 'some', np: 'केही' }],
      [{ fr: 'ce sac', s: 0, en: 'this bag', np: 'यो झोला' }, { fr: 'ces sacs', s: 1, en: 'these bags', np: 'यी झोलाहरू' }],
      [{ fr: 'me', s: 0, en: 'me', np: 'मलाई' }, { fr: 'mes', s: 1, en: 'my (plural)', np: 'मेरा' }],
    ],
  },
  {
    id: 'present-past', icon: '⏪', en: 'Present or past? (je / j’ai)', np: 'वर्तमान कि भूत? (je / j’ai)', lesson: '/lesson/a1-sons-nepalais',
    why: { en: '« je parle » (now) and « j’ai parlé » (before) differ by two small sounds: j’ai and the final é.', np: '« je parle » (अहिले) र « j’ai parlé » (पहिले) दुई साना आवाजले फरक: j’ai र अन्तिम é।' },
    sounds: [
      { label: 'present', en: 'je + verb: « zhuh parl ».', np: 'je + क्रिया: « झु पार्ल »।' },
      { label: 'past', en: 'j’ai + verb-é: « zhay par-lay ».', np: 'j’ai + क्रिया-é: « झे पार्ले »।' },
    ],
    items: [
      [{ fr: 'je parle', s: 0, en: 'I speak', np: 'म बोल्छु' }, { fr: "j'ai parlé", s: 1, en: 'I spoke', np: 'मैले बोलें' }],
      [{ fr: 'je mange', s: 0, en: 'I eat', np: 'म खान्छु' }, { fr: "j'ai mangé", s: 1, en: 'I ate', np: 'मैले खाएँ' }],
      [{ fr: 'je travaille', s: 0, en: 'I work', np: 'म काम गर्छु' }, { fr: "j'ai travaillé", s: 1, en: 'I worked', np: 'मैले काम गरें' }],
      [{ fr: "j'achète", s: 0, en: 'I buy', np: 'म किन्छु' }, { fr: "j'ai acheté", s: 1, en: 'I bought', np: 'मैले किनें' }],
    ],
  },
  {
    id: 'nasals', icon: '👃', en: 'Nasals: an, on or in?', np: 'नाके: an, on कि in?', lesson: '/lesson/a1-alphabet',
    why: { en: 'Three nasal vowels make three different words. Your ◌ँ helps: now learn to tell them apart.', np: 'तीन नाके स्वरले तीन फरक शब्द बनाउँछन्। तपाईंको ◌ँ ले मद्दत गर्छ: अब छुट्याउन सिक्नुहोस्।' },
    sounds: [
      { label: 'an / en', en: 'Mouth open, like आँ.', np: 'मुख खुला, आँ जस्तै।' },
      { label: 'on', en: 'Lips round and forward, deep, like ओँ.', np: 'ओठ गोलो र अगाडि, गहिरो, ओँ जस्तै।' },
      { label: 'in / ain', en: 'Smile, flatter, like ऐँ.', np: 'मुस्कान, च्याप्टो, ऐँ जस्तै।' },
    ],
    items: [
      [{ fr: 'vent', s: 0, en: 'wind', np: 'हावा' }, { fr: 'vont', s: 1, en: '(they) go', np: 'जान्छन्' }, { fr: 'vin', s: 2, en: 'wine', np: 'वाइन' }],
      [{ fr: 'banc', s: 0, en: 'bench', np: 'बेन्च' }, { fr: 'bon', s: 1, en: 'good', np: 'राम्रो' }, { fr: 'bain', s: 2, en: 'bath', np: 'नुहाइ' }],
      [{ fr: 'temps', s: 0, en: 'time', np: 'समय' }, { fr: 'thon', s: 1, en: 'tuna', np: 'टुना' }, { fr: 'teint', s: 2, en: 'complexion', np: 'छालाको रङ' }],
      [{ fr: 'blanc', s: 0, en: 'white', np: 'सेतो' }, { fr: 'blond', s: 1, en: 'blond', np: 'सुनौलो' }],
      [{ fr: 'lent', s: 0, en: 'slow', np: 'ढिलो' }, { fr: 'long', s: 1, en: 'long', np: 'लामो' }],
    ],
  },
  {
    id: 'nasal-n', icon: '🅽', en: 'Nasal or real n? (bon / bonne)', np: 'नाके कि साँच्चिको n? (bon / bonne)', lesson: '/lesson/a1-alphabet',
    why: { en: 'Masculine is often nasal, feminine says the n: un / une, bon / bonne. Gender is in the sound!', np: 'पुलिङ्ग प्रायः नाके, स्त्रीलिङ्गमा n बोलिन्छ: un / une, bon / bonne। लिङ्ग आवाजमै छ!' },
    sounds: [
      { label: 'nasal (no n)', en: 'Through the nose, mouth never closes on n.', np: 'नाकबाट, n मा मुख बन्द हुँदैन।' },
      { label: 'n said', en: 'Clean vowel, then a real n (न).', np: 'सफा स्वर, अनि साँच्चिको न।' },
    ],
    items: [
      [{ fr: 'bon', s: 0, en: 'good (m)', np: 'राम्रो' }, { fr: 'bonne', s: 1, en: 'good (f)', np: 'राम्री' }],
      [{ fr: 'un', s: 0, en: 'a (m)', np: 'एउटा' }, { fr: 'une', s: 1, en: 'a (f)', np: 'एउटी' }],
      [{ fr: 'plein', s: 0, en: 'full (m)', np: 'भरिएको' }, { fr: 'pleine', s: 1, en: 'full (f)', np: 'भरिएकी' }],
      [{ fr: 'fin', s: 0, en: 'end / thin', np: 'अन्त्य' }, { fr: 'fine', s: 1, en: 'thin (f)', np: 'पातली' }],
      [{ fr: 'italien', s: 0, en: 'Italian (m)', np: 'इटालियन (पु.)' }, { fr: 'italienne', s: 1, en: 'Italian (f)', np: 'इटालियन (स्त्री.)' }],
    ],
  },
  {
    id: 'v-b', icon: '🫦', en: 'v or b?', np: 'v कि b?', lesson: '/lesson/a1-sons-nepalais',
    why: { en: 'Nepali व often becomes b. In French that changes the word: vin (wine) ≠ bain (bath).', np: 'नेपाली व प्रायः ब बन्छ। फ्रेन्चमा शब्दै बदलिन्छ: vin (वाइन) ≠ bain (नुहाइ)।' },
    sounds: [
      { label: 'v', en: 'Top teeth gently bite the lower lip, buzz.', np: 'माथिल्लो दाँतले तल्लो ओठ हल्का टोक्ने, भुनभुन।' },
      { label: 'b', en: 'Both lips close, then pop open.', np: 'दुवै ओठ बन्द, अनि खुल्ने।' },
    ],
    items: [
      [{ fr: 'vin', s: 0, en: 'wine', np: 'वाइन' }, { fr: 'bain', s: 1, en: 'bath', np: 'नुहाइ' }],
      [{ fr: 'vous', s: 0, en: 'you', np: 'तपाईं' }, { fr: 'boue', s: 1, en: 'mud', np: 'हिलो' }],
      [{ fr: 'vol', s: 0, en: 'flight', np: 'उडान' }, { fr: 'bol', s: 1, en: 'bowl', np: 'कचौरा' }],
      [{ fr: 'veau', s: 0, en: 'calf', np: 'बाछो' }, { fr: 'beau', s: 1, en: 'handsome', np: 'राम्रो' }],
      [{ fr: 'vague', s: 0, en: 'wave', np: 'छाल' }, { fr: 'bague', s: 1, en: 'ring', np: 'औंठी' }],
    ],
  },
  {
    id: 's-z', icon: '🐝', en: 's or z?', np: 's कि z?', lesson: '/lesson/a1-sons-nepalais',
    why: { en: 'One s between vowels = z. « ils sont » (they are) vs « ils ont » (they have) is a classic exam trap.', np: 'दुई स्वरबीच एउटा s = z। « ils sont » (उनीहरू हुन्) र « ils ont » (उनीहरूसँग छ) परीक्षाको पुरानो जाल।' },
    sounds: [
      { label: 's', en: 'Hissing स, no voice.', np: 'स्, आवाजबिना।' },
      { label: 'z', en: 'Buzzing like a bee: s + voice. Never ज.', np: 'मौरीझैं भुनभुन: s + आवाज। ज होइन।' },
    ],
    items: [
      [{ fr: 'ils sont', s: 0, en: 'they are', np: 'उनीहरू हुन्' }, { fr: 'ils ont', s: 1, en: 'they have', np: 'उनीहरूसँग छ' }],
      [{ fr: 'le poisson', s: 0, en: 'the fish', np: 'माछा' }, { fr: 'le poison', s: 1, en: 'the poison', np: 'विष' }],
      [{ fr: 'le dessert', s: 0, en: 'the dessert', np: 'मिठाई' }, { fr: 'le désert', s: 1, en: 'the desert', np: 'मरुभूमि' }],
      [{ fr: 'le coussin', s: 0, en: 'the cushion', np: 'तकिया' }, { fr: 'le cousin', s: 1, en: 'the cousin', np: 'भाइ (काकाको छोरा)' }],
      [{ fr: 'nous savons', s: 0, en: 'we know', np: 'हामीलाई थाहा छ' }, { fr: 'nous avons', s: 1, en: 'we have', np: 'हामीसँग छ' }],
    ],
  },
  {
    id: 'ch-j', icon: '🤫', en: 'ch (sh) or j (zh)?', np: 'ch (श) कि j (झ़)?', lesson: '/lesson/a1-sons-nepalais',
    why: { en: 'Neither is च or ज. ch = श; j = the same mouth as श with your voice on.', np: 'कुनै पनि च वा ज होइन। ch = श; j = श कै मुखमा आवाज थपेको।' },
    sounds: [
      { label: 'ch', en: 'Plain श, no voice (shh!).', np: 'सादा श, आवाजबिना (श्श!)।' },
      { label: 'j / ge', en: 'श + voice: like the s in "measure".', np: 'श + आवाज: "measure" को s जस्तै।' },
    ],
    items: [
      [{ fr: 'le chou', s: 0, en: 'the cabbage', np: 'बन्दा' }, { fr: 'la joue', s: 1, en: 'the cheek', np: 'गाला' }],
      [{ fr: 'le chant', s: 0, en: 'the song', np: 'गीत' }, { fr: 'les gens', s: 1, en: 'the people', np: 'मानिसहरू' }],
      [{ fr: 'la bouche', s: 0, en: 'the mouth', np: 'मुख' }, { fr: 'il bouge', s: 1, en: 'he moves', np: 'ऊ हल्लिन्छ' }],
      [{ fr: 'la cache', s: 0, en: 'the hiding place', np: 'लुक्ने ठाउँ' }, { fr: 'la cage', s: 1, en: 'the cage', np: 'खोर' }],
    ],
  },
]
