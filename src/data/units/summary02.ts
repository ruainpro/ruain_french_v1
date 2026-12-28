// Picture summary of Unit 0.2. The drawings are in components/UnitSummary.tsx, by lesson id.
import { t } from '../levels/types'
import type { SumCard } from './summary01'

export const SUMMARY02: Record<string, SumCard> = {
  muettes: {
    rule: t('The last consonant usually sleeps. Say only c, r, f, l: CaReFuL.', 'अन्तिम व्यञ्जन प्रायः सुत्छ। c, r, f, l मात्र बोल्नुहोस्: CaReFuL।'),
    trick: t('e is an alarm clock: it is silent, but it wakes the letter before it.', 'e अलार्म घडी हो: आफू मौन, तर अघिल्लो अक्षर ब्युँझाउँछ।'),
    ex: ['petit, petite', 'small (masculine, feminine)', 'सानो, सानी'],
  },
  elision: {
    rule: t('Two vowels crash: the small word loses its last vowel and gets an apostrophe.', 'दुई स्वर ठोक्किन्छन्: सानो शब्दको अन्तिम स्वर हट्छ र apostrophe आउँछ।'),
    trick: t('Small words of two letters that end in e, plus la and que. The apostrophe is a plaster 🩹 where the vowel was.', 'e मा सकिने दुई अक्षरका साना शब्द, अनि la र que। हटेको स्वरको ठाउँमा apostrophe पट्टी 🩹 हो।'),
    ex: ["l'ami", 'the friend', 'साथी'],
  },
  liaison: {
    rule: t('A vowel wakes the silent letter before it. Link words of the same team. Never link after et.', 'स्वरले अघिल्लो मौन अक्षर ब्युँझाउँछ। एउटै समूहका शब्द जोड्नुहोस्। et पछि कहिल्यै नजोड्नुहोस्।'),
    trick: t('The six sounds: 📺 ZeN TV KoRea. s, x → z · d → t · f → v.', 'छ आवाज: 📺 ZeN TV KoRea। s, x → z · d → t · f → v।'),
    ex: ['les amis', 'the friends', 'साथीहरू'],
  },
}
