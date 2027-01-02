// The animal word list: one source used by the Word lists page and the "liste essentielle" lesson.
// p = priority: 1 must know (A1 core), 2 useful, 3 bonus. cat = category id below.
import type { Entry } from '../../types'

export interface VocabWord extends Entry {
  cat: string
  p: 1 | 2 | 3
}

export interface VocabCategory {
  id: string
  emoji: string
  fr: string
  en: string
  np: string
}

export interface VocabList {
  id: string
  emoji: string
  fr: string
  en: string
  np: string
  /** Lesson where the study plan lives */
  planLesson?: string
  /** Lessons that teach this list (their cover links here) */
  lessons: string[]
  categories: VocabCategory[]
  words: VocabWord[]
}

const categories: VocabCategory[] = [
  { id: 'pets', emoji: '🏠', fr: 'Animaux domestiques', en: 'Pets', np: 'घरपालुवा जनावर' },
  { id: 'farm', emoji: '🚜', fr: 'Animaux de la ferme', en: 'Farm animals', np: 'फार्मका जनावर' },
  { id: 'garden', emoji: '🌻', fr: 'Jardin et petites bêtes', en: 'Garden & small creatures', np: 'बगैंचा र साना जीव' },
  { id: 'wild', emoji: '🦁', fr: 'Animaux sauvages', en: 'Wild animals', np: 'जंगली जनावर' },
  { id: 'sea', emoji: '🌊', fr: "La mer et l'eau", en: 'Sea & water', np: 'समुद्र र पानीका जीव' },
  { id: 'canada', emoji: '🍁', fr: 'Animaux du Canada', en: 'Animals of Canada', np: 'क्यानडाका जनावर' },
]

const words: VocabWord[] = [
  // Pets
  { cat: 'pets', p: 1, fr: 'le chien', emoji: '🐶', g: 'm', pl: 'les chiens', say: 'luh shyan', dev: 'लु श्येँ', en: 'dog', np: 'कुकुर', memo: 'Female dog: la chienne.', memoNp: 'माउ कुकुर: la chienne।' },
  { cat: 'pets', p: 1, fr: 'le chat', emoji: '🐱', g: 'm', pl: 'les chats', say: 'luh sha', dev: 'लु शा', en: 'cat', np: 'बिरालो', memo: 'Silent t: "sha".', memoNp: 't बोलिँदैन: "शा"।' },
  { cat: 'pets', p: 1, fr: 'le lapin', emoji: '🐰', g: 'm', pl: 'les lapins', say: 'luh la-pan', dev: 'लु लापेँ', en: 'rabbit', np: 'खरायो' },
  { cat: 'pets', p: 1, fr: "l'oiseau", emoji: '🐦', g: 'm', pl: 'les oiseaux', say: 'lwa-zoh', dev: 'ल्वाजो', en: 'bird', np: 'चरा', memo: 'All 5 vowels: o-i-e-a-u.', memoNp: 'पाँचै स्वर: o-i-e-a-u।' },
  { cat: 'pets', p: 1, fr: 'le poisson', emoji: '🐟', g: 'm', pl: 'les poissons', say: 'luh pwa-sohn', dev: 'लु प्वासोँ', en: 'fish', np: 'माछा', memo: 'poisson (fish) ≠ poison (poison).', memoNp: 'poisson (माछा) ≠ poison (विष)।' },
  { cat: 'pets', p: 2, fr: 'le hamster', emoji: '🐹', g: 'm', pl: 'les hamsters', say: 'luh amm-stair', en: 'hamster', np: 'ह्याम्स्टर', memo: 'Not "l\'hamster": the h is a wall.', memoNp: '"l\'hamster" होइन।' },
  { cat: 'pets', p: 2, fr: 'le poisson rouge', emoji: '🐠', g: 'm', pl: 'les poissons rouges', say: 'luh pwa-sohn roozh', en: 'goldfish', np: 'सुनौलो माछा', memo: 'French says "red fish".', memoNp: 'फ्रेन्चमा "रातो माछा"।' },
  { cat: 'pets', p: 2, fr: 'la tortue', emoji: '🐢', g: 'f', pl: 'les tortues', say: 'la tor-tü', en: 'turtle / tortoise', np: 'कछुवा' },
  { cat: 'pets', p: 3, fr: "le cochon d'Inde", emoji: '🐹', g: 'm', pl: "les cochons d'Inde", say: 'luh ko-shohn dand', en: 'guinea pig', np: 'गिनी पिग' },
  { cat: 'pets', p: 3, fr: 'la perruche', emoji: '🦜', g: 'f', pl: 'les perruches', say: 'la pay-rüsh', en: 'budgie / parakeet', np: 'सुगा' },

  // Farm
  { cat: 'farm', p: 1, fr: 'la vache', emoji: '🐄', g: 'f', pl: 'les vaches', say: 'la vash', dev: 'ला भाश', en: 'cow', np: 'गाई', memo: 'The male is le taureau.', memoNp: 'भाले: le taureau।' },
  { cat: 'farm', p: 1, fr: 'le cheval', emoji: '🐴', g: 'm', pl: 'les chevaux', say: 'luh shuh-val', dev: 'लु श्भाल', en: 'horse', np: 'घोडा', memo: '-al → -aux: des chevaux.', memoNp: '-al → -aux: des chevaux।' },
  { cat: 'farm', p: 1, fr: 'le cochon', emoji: '🐷', g: 'm', pl: 'les cochons', say: 'luh ko-shohn', dev: 'लु कोशोँ', en: 'pig', np: 'सुँगुर' },
  { cat: 'farm', p: 1, fr: 'le mouton', emoji: '🐑', g: 'm', pl: 'les moutons', say: 'luh moo-tohn', en: 'sheep', np: 'भेडा', memo: 'mouton ≈ mutton.', memoNp: 'mouton ≈ mutton।' },
  { cat: 'farm', p: 1, fr: 'la chèvre', emoji: '🐐', g: 'f', pl: 'les chèvres', say: 'la shevr', en: 'goat', np: 'बाख्रो' },
  { cat: 'farm', p: 1, fr: 'la poule', emoji: '🐔', g: 'f', pl: 'les poules', say: 'la pool', en: 'hen / chicken', np: 'कुखुरा', memo: 'poultry ≈ poule.', memoNp: 'poultry ≈ poule।' },
  { cat: 'farm', p: 1, fr: 'le canard', emoji: '🦆', g: 'm', pl: 'les canards', say: 'luh ka-nar', en: 'duck', np: 'हाँस', memo: 'Silent d.', memoNp: 'd बोलिँदैन।' },
  { cat: 'farm', p: 2, fr: 'le coq', emoji: '🐓', g: 'm', pl: 'les coqs', say: 'luh kok', en: 'rooster', np: 'भाले', memo: 'Symbol of France. It says "cocorico"!', memoNp: 'फ्रान्सको प्रतीक। "cocorico" बास्छ!' },
  { cat: 'farm', p: 2, fr: 'le taureau', emoji: '🐂', g: 'm', pl: 'les taureaux', say: 'luh toh-roh', en: 'bull', np: 'साँढे', memo: 'Taurus = taureau.', memoNp: 'वृष राशि (Taurus) = taureau।' },
  { cat: 'farm', p: 2, fr: "l'âne", emoji: '🐴', g: 'm', pl: 'les ânes', say: 'lann', en: 'donkey', np: 'गधा' },
  { cat: 'farm', p: 3, fr: 'la dinde', emoji: '🦃', g: 'f', pl: 'les dindes', say: 'la dand', en: 'turkey', np: 'टर्की' },

  // Garden & small creatures
  { cat: 'garden', p: 1, fr: 'le papillon', emoji: '🦋', g: 'm', pl: 'les papillons', say: 'luh pa-pee-yohn', en: 'butterfly', np: 'पुतली' },
  { cat: 'garden', p: 1, fr: 'la souris', emoji: '🐭', g: 'f', pl: 'les souris', say: 'la soo-ree', dev: 'ला सुरी', en: 'mouse', np: 'मुसा', memo: 'Plural does not change. A computer mouse too!', memoNp: 'बहुवचनमा बदलिँदैन। कम्प्युटरको माउस पनि!' },
  { cat: 'garden', p: 2, fr: "l'abeille", emoji: '🐝', g: 'f', pl: 'les abeilles', say: 'la-bey', en: 'bee', np: 'मौरी' },
  { cat: 'garden', p: 2, fr: 'la fourmi', emoji: '🐜', g: 'f', pl: 'les fourmis', say: 'la foor-mee', en: 'ant', np: 'कमिला' },
  { cat: 'garden', p: 2, fr: "l'araignée", emoji: '🕷️', g: 'f', pl: 'les araignées', say: 'la-reh-nyay', en: 'spider', np: 'माकुरो' },
  { cat: 'garden', p: 2, fr: "l'escargot", emoji: '🐌', g: 'm', pl: 'les escargots', say: 'les-kar-goh', en: 'snail', np: 'शंखेकीरा' },
  { cat: 'garden', p: 2, fr: 'la grenouille', emoji: '🐸', g: 'f', pl: 'les grenouilles', say: 'la gruh-nooy', en: 'frog', np: 'भ्यागुतो' },
  { cat: 'garden', p: 2, fr: 'la mouche', emoji: '🪰', g: 'f', pl: 'les mouches', say: 'la moosh', en: 'fly', np: 'झिंगा' },
  { cat: 'garden', p: 2, fr: 'le moustique', emoji: '🦟', g: 'm', pl: 'les moustiques', say: 'luh moos-teek', en: 'mosquito', np: 'लामखुट्टे', memo: 'Very useful in a Canadian summer!', memoNp: 'क्यानडाको गर्मीमा धेरै काम लाग्ने!' },
  { cat: 'garden', p: 3, fr: 'la coccinelle', emoji: '🐞', g: 'f', pl: 'les coccinelles', say: 'la kok-see-nel', en: 'ladybug', np: 'लेडीबग' },
  { cat: 'garden', p: 3, fr: 'le hérisson', emoji: '🦔', g: 'm', pl: 'les hérissons', say: 'luh ay-ree-sohn', en: 'hedgehog', np: 'हेजहग' },

  // Wild
  { cat: 'wild', p: 1, fr: 'le lion', emoji: '🦁', g: 'm', pl: 'les lions', say: 'luh lyohn', en: 'lion', np: 'सिंह' },
  { cat: 'wild', p: 1, fr: 'le tigre', emoji: '🐯', g: 'm', pl: 'les tigres', say: 'luh teegr', en: 'tiger', np: 'बाघ', memo: 'Nepal\'s Bengal tiger: le tigre du Bengale.', memoNp: 'नेपालको पाटे बाघ: le tigre du Bengale।' },
  { cat: 'wild', p: 1, fr: "l'éléphant", emoji: '🐘', g: 'm', pl: 'les éléphants', say: 'lay-lay-fon', en: 'elephant', np: 'हात्ती' },
  { cat: 'wild', p: 1, fr: 'le singe', emoji: '🐒', g: 'm', pl: 'les singes', say: 'luh sanzh', dev: 'लु सेँज', en: 'monkey', np: 'बाँदर' },
  { cat: 'wild', p: 1, fr: "l'ours", emoji: '🐻', g: 'm', pl: 'les ours', say: 'loors', dev: 'लुर्स', en: 'bear', np: 'भालु', memo: 'Here the s IS pronounced. Plural does not change.', memoNp: 'यहाँ s बोलिन्छ। बहुवचनमा बदलिँदैन।' },
  { cat: 'wild', p: 1, fr: 'le serpent', emoji: '🐍', g: 'm', pl: 'les serpents', say: 'luh sair-pon', en: 'snake', np: 'सर्प', memo: 'serpent ≈ सर्प: almost the same word!', memoNp: 'serpent ≈ सर्प: झन्डै उस्तै!' },
  { cat: 'wild', p: 2, fr: 'le loup', emoji: '🐺', g: 'm', pl: 'les loups', say: 'luh loo', en: 'wolf', np: 'ब्वाँसो', memo: 'Silent p.', memoNp: 'p बोलिँदैन।' },
  { cat: 'wild', p: 2, fr: 'le renard', emoji: '🦊', g: 'm', pl: 'les renards', say: 'luh ruh-nar', en: 'fox', np: 'फ्याउरो' },
  { cat: 'wild', p: 2, fr: 'le cerf', emoji: '🦌', g: 'm', pl: 'les cerfs', say: 'luh sair', en: 'deer', np: 'मृग', memo: 'Silent f.', memoNp: 'f बोलिँदैन।' },
  { cat: 'wild', p: 2, fr: 'la girafe', emoji: '🦒', g: 'f', pl: 'les girafes', say: 'la zhee-raf', en: 'giraffe', np: 'जिराफ' },
  { cat: 'wild', p: 2, fr: 'le zèbre', emoji: '🦓', g: 'm', pl: 'les zèbres', say: 'luh zebr', en: 'zebra', np: 'जेब्रा' },
  { cat: 'wild', p: 2, fr: 'le crocodile', emoji: '🐊', g: 'm', pl: 'les crocodiles', say: 'luh kro-ko-deel', en: 'crocodile', np: 'गोही' },
  { cat: 'wild', p: 2, fr: 'le rhinocéros', emoji: '🦏', g: 'm', pl: 'les rhinocéros', say: 'luh ree-no-say-ros', en: 'rhinoceros', np: 'गैंडा', memo: 'Nepal\'s one-horned rhino lives in Chitwan.', memoNp: 'नेपालको एकसिङ्गे गैंडा चितवनमा।' },
  { cat: 'wild', p: 3, fr: 'le panda roux', emoji: '🐼', g: 'm', pl: 'les pandas roux', say: 'luh pon-da roo', en: 'red panda', np: 'हाब्रे', memo: 'Lives in the Himalayas of Nepal.', memoNp: 'नेपालको हिमालमा पाइन्छ।' },
  { cat: 'wild', p: 3, fr: 'le yack', emoji: '🐂', g: 'm', pl: 'les yacks', say: 'luh yak', en: 'yak', np: 'चौंरी / याक' },

  // Sea & water
  { cat: 'sea', p: 2, fr: 'la baleine', emoji: '🐋', g: 'f', pl: 'les baleines', say: 'la ba-len', en: 'whale', np: 'ह्वेल' },
  { cat: 'sea', p: 2, fr: 'le dauphin', emoji: '🐬', g: 'm', pl: 'les dauphins', say: 'luh doh-fan', en: 'dolphin', np: 'डल्फिन' },
  { cat: 'sea', p: 2, fr: 'le requin', emoji: '🦈', g: 'm', pl: 'les requins', say: 'luh ruh-kan', en: 'shark', np: 'सार्क' },
  { cat: 'sea', p: 3, fr: 'le crabe', emoji: '🦀', g: 'm', pl: 'les crabes', say: 'luh krab', en: 'crab', np: 'गँगटो' },
  { cat: 'sea', p: 3, fr: 'la pieuvre', emoji: '🐙', g: 'f', pl: 'les pieuvres', say: 'la pyuhvr', en: 'octopus', np: 'अक्टोपस' },

  // Canada
  { cat: 'canada', p: 2, fr: "l'orignal", emoji: '🦌', g: 'm', pl: 'les orignaux', say: 'lo-ree-nyal', en: 'moose', np: 'मुस (ठूलो हिरण)', memo: 'Canadian word (France says élan). -al → -aux.', memoNp: 'क्यानडाली शब्द। -al → -aux।' },
  { cat: 'canada', p: 2, fr: 'le castor', emoji: '🦫', g: 'm', pl: 'les castors', say: 'luh kas-tor', en: 'beaver', np: 'बीभर', memo: 'National animal of Canada, on the 5¢ coin.', memoNp: 'क्यानडाको राष्ट्रिय जनावर, ५ सेन्टको सिक्कामा।' },
  { cat: 'canada', p: 2, fr: "l'ours noir", emoji: '🐻', g: 'm', pl: 'les ours noirs', say: 'loors nwar', en: 'black bear', np: 'कालो भालु' },
  { cat: 'canada', p: 2, fr: 'le raton laveur', emoji: '🦝', g: 'm', pl: 'les ratons laveurs', say: 'luh ra-tohn la-vuhr', en: 'raccoon', np: 'र्‍याकुन', memo: '"The little rat that washes".', memoNp: '"धुने सानो मुसा"।' },
  { cat: 'canada', p: 2, fr: "l'écureuil", emoji: '🐿️', g: 'm', pl: 'les écureuils', say: 'lay-kü-ruhy', en: 'squirrel', np: 'लोखर्के' },
  { cat: 'canada', p: 3, fr: 'le huard', emoji: '🦆', g: 'm', pl: 'les huards', say: 'luh ü-ar', en: 'loon (and the $1 coin)', np: 'लुन चरा (१ डलरको सिक्का)', memo: 'The $1 coin is called "un huard".', memoNp: '१ डलरको सिक्कालाई "un huard" भनिन्छ।' },
  { cat: 'canada', p: 3, fr: 'la bernache', emoji: '🦆', g: 'f', pl: 'les bernaches', say: 'la bair-nash', en: 'Canada goose', np: 'क्यानडा हाँस' },
  { cat: 'canada', p: 3, fr: 'le caribou', emoji: '🦌', g: 'm', pl: 'les caribous', say: 'luh ka-ree-boo', en: 'caribou (on the 25¢ coin)', np: 'क्यारिबु' },
]

export const animalList: VocabList = {
  id: 'animaux',
  emoji: '🐾',
  fr: 'Les animaux',
  en: 'Animals',
  np: 'जनावरहरू',
  planLesson: 'a1-animaux-liste',
  lessons: ['a1-animaux-liste', 'a1-animaux'],
  categories,
  words,
}
