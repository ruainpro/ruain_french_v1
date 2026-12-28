// Picture summary of Unit 0.1: one card per lesson. The drawings are in components/UnitSummary.tsx, by lesson id.
import { t, type Row, type Text } from '../levels/types'

export interface SumCard { rule: Text; trick: Text; ex: Row }
export const SUMMARY: Record<string, SumCard> = {
  alphabet: {
    rule: t('G is जे and J is जी. The opposite of English.', 'G = जे, J = जी। अंग्रेजीको उल्टो।'),
    trick: t('Say « J’ai GG ».', '« J’ai GG » भन्नुहोस्।'),
    ex: ['la gare', 'the station', 'रेल स्टेसन'],
  },
  aigu: {
    rule: t('é goes up: smile and say a short ए.', 'é माथि जान्छ: मुस्कुराएर छोटो ए।'),
    trick: t('Starts with é? Try an s: école → school.', 'é बाट सुरु? s राख्नुहोस्: école → school।'),
    ex: ['le café', 'coffee', 'कफी'],
  },
  grave: {
    rule: t('è goes down: open your mouth.', 'è तल झर्छ: मुख खोल्नुहोस्।'),
    trick: t('« avait » fits? Write a. If not, write à.', '« avait » मिल्छ? a। नमिले à।'),
    ex: ['le père', 'the father', 'बुबा'],
  },
  circonflexe: {
    rule: t('The hat often hides an old s.', 'टोपीले प्रायः पुरानो s लुकाउँछ।'),
    trick: t('Put the s back and look for English.', 's फिर्ता राखेर अंग्रेजी खोज्नुहोस्।'),
    ex: ['la forêt', 'the forest', 'जंगल'],
  },
  'trema-cedille': {
    rule: t('Two dots: say both vowels. Hook: c says स.', 'दुई थोप्ला: दुवै स्वर भन्ने। अंकुसे: c = स।'),
    trick: t('ç only before a, o, u.', 'ç केवल a, o, u अघि।'),
    ex: ['le garçon', 'the boy', 'केटा'],
  },
  epeler: {
    rule: t('Letter first, then its accent. Same letter twice: « deux ».', 'पहिले अक्षर, अनि accent। एउटै अक्षर दुईपटक: « deux »।'),
    trick: t('Deux L = deux ailes: a bird has two wings, and belle has two L.', 'Deux L = deux ailes: चराका दुई पखेटा, belle का दुई L।'),
    ex: ["Ça s'écrit Z, O, E accent aigu.", 'It is written Z, O, É.', 'यो Z, O, É लेखिन्छ।'],
  },
}
