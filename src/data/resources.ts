// Trusted free resources shown in Notebook → Library. Learners can add any of them to their own library.
import type { ResourceKind } from '../lib/store'

export interface Suggested {
  title: string
  url: string
  kind: ResourceKind
  en: string
  np: string
  /** CEFR range it suits */
  levels: string
}

export const suggested: Suggested[] = [
  {
    title: 'TV5MONDE · Apprendre le français',
    url: 'https://apprendre.tv5monde.com/',
    kind: 'video',
    en: 'Short videos with exercises, sorted by level A1 to C1.',
    np: 'स्तर अनुसार (A1–C1) छोटा भिडियो र अभ्यास।',
    levels: 'A1–C1',
  },
  {
    title: 'RFI · Français facile',
    url: 'https://francaisfacile.rfi.fr/',
    kind: 'audio',
    en: 'News in easy French with transcripts. Great for listening practice.',
    np: 'सजिलो फ्रेन्चमा समाचार र लिखित पाठ। सुनाइ अभ्यासका लागि उत्तम।',
    levels: 'A2–B2',
  },
  {
    title: 'Podcast Français Facile',
    url: 'https://www.podcastfrancaisfacile.com/',
    kind: 'audio',
    en: 'Everyday dialogues, grammar and listening tests (DELF/TCF style).',
    np: 'दैनिक संवाद, व्याकरण र सुनाइ परीक्षा (DELF/TCF शैली)।',
    levels: 'A1–B2',
  },
  {
    title: 'TCF Canada · France Éducation international',
    url: 'https://www.france-education-international.fr/test/tcf-canada',
    kind: 'article',
    en: 'Official TCF Canada page: test format, sections and sample questions.',
    np: 'TCF Canada को आधिकारिक पेज: परीक्षाको ढाँचा, खण्ड र नमुना प्रश्न।',
    levels: 'Exam',
  },
  {
    title: 'TEF Canada · Le français des affaires (CCI Paris)',
    url: 'https://www.lefrancaisdesaffaires.fr/',
    kind: 'article',
    en: 'Official TEF publisher: exam format and practice material.',
    np: 'TEF को आधिकारिक प्रकाशक: परीक्षाको ढाँचा र अभ्यास सामग्री।',
    levels: 'Exam',
  },
  {
    title: 'Centre for Canadian Language Benchmarks (NCLC)',
    url: 'https://www.language.ca/',
    kind: 'article',
    en: 'What each NCLC / CLB level means, with can-do descriptions.',
    np: 'हरेक NCLC / CLB स्तरको अर्थ र त्यस स्तरमा के गर्न सकिन्छ।',
    levels: 'Exam',
  },
  {
    title: 'WordReference · English–French dictionary',
    url: 'https://www.wordreference.com/enfr/',
    kind: 'book',
    en: 'Reliable dictionary with example sentences and a forum.',
    np: 'उदाहरण वाक्य सहितको भरपर्दो शब्दकोश।',
    levels: 'All',
  },
  {
    title: 'Le Conjugueur',
    url: 'https://leconjugueur.lefigaro.fr/',
    kind: 'exercise',
    en: 'Conjugation tables for every French verb, in every tense.',
    np: 'हरेक फ्रेन्च क्रियापदको सबै कालको रूप।',
    levels: 'All',
  },
  {
    title: 'Forvo · French pronunciation',
    url: 'https://forvo.com/languages/fr/',
    kind: 'audio',
    en: 'Hear real native speakers say any word.',
    np: 'कुनै पनि शब्द फ्रेन्च मातृभाषीले बोलेको सुन्नुहोस्।',
    levels: 'All',
  },
]
