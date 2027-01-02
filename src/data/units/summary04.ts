// Picture summary of Unit 0.4. The drawings are in components/UnitSummary.tsx, by lesson id.
import { t } from '../levels/types'
import type { SumCard } from './summary01'

export const SUMMARY04: Record<string, SumCard> = {
  'on-om': {
    rule: t('on, om = ओँ. Round lips, air through the nose, no n. Before b and p, write om.', 'on, om = ओँ। गोलो ओठ, सास नाकबाट, n बोलिँदैन। b र p अघि om।'),
    trick: t('Your lips are a horn 📯. Double n closes it: bon → bonne.', 'ओठ भोँपु 📯 हो। दुई n ले बन्द गर्छ: bon → bonne।'),
    ex: ['bon, bonne', 'good (masculine, feminine)', 'राम्रो, राम्री'],
  },
  'an-en': {
    rule: t('an, am, en, em = आँ. Open mouth, air through the nose, no n. Before b and p, write m.', 'an, am, en, em = आँ। खुला मुख, सास नाकबाट, n बोलिँदैन। b र p अघि m।'),
    trick: t('Say हाँ without ह. grand is big: open big!', 'ह बिनाको हाँ। grand ठूलो हो: मुख ठूलो खोल्नुहोस्!'),
    ex: ['un grand enfant', 'a big child', 'ठूलो बच्चा'],
  },
  'in-ain': {
    rule: t('in, im, ain, ein, yn, ym = एँ. Smile, air through the nose, no n. Before b and p, write im.', 'in, im, ain, ein, yn, ym = एँ। मुस्कान, सास नाकबाट, n बोलिँदैन। b र p अघि im।'),
    trick: t('My cousin eats bread in the morning and smiles 😁. Add e and the n wakes up: voisin → voisine.', 'काकाको छोरा बिहान पाउरोटी खाँदै मुस्काउँछ 😁। e थप्दा n ब्युँझन्छ: voisin → voisine।'),
    ex: ['Mon cousin mange du pain le matin.', 'My cousin eats bread in the morning.', 'मेरो काकाको छोरा बिहान पाउरोटी खान्छ।'],
  },
  'un-um': {
    rule: t('un = अँ, loose lips and the nose. une = युन, a real n. At the end, -um says ओम, but parfum keeps the nose.', 'un = अँ, खुकुलो ओठ र नाक। une = युन, साँचो न। अन्त्यको -um = ओम, तर parfum मा नाक।'),
    trick: t('Monday morning: lips too tired to smile 😐.', 'सोमबार बिहान: ओठलाई मुस्काउन पनि अल्छी 😐।'),
    ex: ['un lundi, une table', 'a Monday, a table', 'एउटा सोमबार, एउटा टेबल'],
  },
  ien: {
    rule: t('ien = येँ. A woman is -ienne, and many people are viennent: both have a real n. client and patient say याँ.', 'ien = येँ। महिला -ienne, धेरै जना viennent: दुवैमा साँचो न। client र patient = याँ।'),
    trick: t('The Canadian dog 🐶 is fine and wants nothing.', 'क्यानडाली कुकुर 🐶 सन्चै छ, केही चाहिँदैन।'),
    ex: ['Le chien canadien va bien.', 'The Canadian dog is well.', 'क्यानडाली कुकुर सन्चै छ।'],
  },
  oin: {
    rule: t('oin = वेँ, a quick व and a smile. Without n, oi = वा: moi, moins.', 'oin = वेँ, छिटो व र मुस्कान। n बिना oi = वा: moi, moins।'),
    trick: t('l-o-in: first o 😗, then in 😁. Kiss, then smile.', 'l-o-in: पहिले o 😗, अनि in 😁। गोलो, अनि मुस्कान।'),
    ex: ["J'ai besoin d'aide.", 'I need help.', 'मलाई मद्दत चाहिन्छ।'],
  },
}
