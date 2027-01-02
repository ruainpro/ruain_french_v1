// The 4 "all lessons" print sheets (posters/lessons.mjs → /my/sheets): title of each sheet and the lessons it covers.
import type { Text } from './levels/types'

/** `topics`: A0 topic ids. `lessons`: unit/lesson of My learning. */
export interface LessonSheet { title: Text; lead: Text; topics: string[]; lessons: string[] }
const t = (en: string, np: string): Text => ({ en, np })
export const LESSON_SHEETS: LessonSheet[] = [
  { title: t('Letters and accents', 'अक्षर र accent'), lead: t('Same colour = same vowel in the letter name.', 'एउटै रङ = अक्षरको नाममा एउटै स्वर।'), topics: ['alphabet'], lessons: ['0.1/alphabet', '0.1/aigu', '0.1/grave', '0.1/circonflexe', '0.1/trema-cedille', '0.1/epeler'] },
  { title: t('Vowels and nose sounds', 'स्वर र नाके आवाज'), lead: t('Make the face first. Then the sound comes. a = आ and i, y = ई, as in Nepali.', 'पहिले अनुहार बनाउनुहोस्, अनि आवाज आउँछ। a = आ, i र y = ई।'), topics: ['voyelles', 'les-e', 'nasales'], lessons: ['0.4/on-om', '0.4/an-en', '0.4/in-ain', '0.4/un-um', '0.4/ien', '0.4/oin'] },
  { title: t('Consonants, silent letters, linking', 'व्यञ्जन, मौन अक्षर, जोड'), lead: t('Look at the next letter. It decides the sound.', 'पछिको अक्षर हेर्नुहोस्। आवाज त्यसैले तय गर्छ।'), topics: ['consonnes', 'graphies', 'rythme', 'sons'], lessons: ['0.2/muettes', '0.2/elision', '0.2/liaison'] },
  { title: t('First words', 'पहिला शब्द'), lead: t('Learn each sentence as one piece, like a song.', 'हरेक वाक्य गीतजस्तै एउटै टुक्रामा सिक्नुहोस्।'), topics: ['saluer', 'tu-vous', 'nombres', 'survie'], lessons: [] },
]
