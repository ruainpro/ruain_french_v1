// The course map: Level → Unit → Lesson.
// A lesson appears as "coming soon" until a lesson file with the same `id` is added to `lessons/index.ts`.
import { getLesson, lessons } from './lessons'
import type { Lesson } from '../types'

export interface LessonRef {
  id: string
  fr: string
  en: string
  np: string
}
export interface Unit {
  id: string
  fr: string
  en: string
  np: string
  lessons: LessonRef[]
}
export interface Level {
  id: string
  code: string
  /** Approximate Canadian Language Benchmark equivalent */
  nclc: string
  en: string
  np: string
  units: Unit[]
}

export const course: Level[] = [
  {
    id: 'a1',
    code: 'A1',
    nclc: 'NCLC 1–2',
    en: 'Beginner',
    np: 'सुरुवाती',
    units: [
      {
        id: 'a1-nombres', fr: 'Les nombres', en: 'Numbers', np: 'संख्या',
        lessons: [
          { id: 'a1-nombres-systeme', fr: 'Le système des nombres', en: 'How French numbers work (start here)', np: 'फ्रेन्च संख्या कसरी बन्छन् (यहाँबाट सुरु)' },
          { id: '01-nombres', fr: 'Les nombres de 0 à 10', en: 'Numbers 0 to 10', np: 'संख्या ० देखि १० सम्म' },
          { id: 'a1-nombres-11-20', fr: 'Les nombres de 11 à 20', en: 'Numbers 11 to 20', np: 'संख्या ११ देखि २० सम्म' },
          { id: 'a1-nombres-21-69', fr: 'Les nombres de 21 à 69', en: 'Numbers 21 to 69', np: 'संख्या २१ देखि ६९ सम्म' },
          { id: 'a1-nombres-70-99', fr: 'Les nombres de 70 à 99', en: 'Numbers 70 to 99', np: 'संख्या ७० देखि ९९ सम्म' },
          { id: 'a1-nombres-grands', fr: 'De cent à un million', en: '100 to a million', np: 'सय देखि दस लाख सम्म' },
          { id: 'a1-ordinaux', fr: 'Premier, deuxième… : les ordinaux', en: '1st, 2nd, 3rd: ordinal numbers', np: 'पहिलो, दोस्रो… (क्रमसूचक संख्या)' },
          { id: 'a1-nombres-vie', fr: 'Les nombres dans la vie', en: 'Numbers in real life: prices, phone, age', np: 'दैनिक जीवनमा संख्या: मूल्य, फोन, उमेर' },
        ],
      },
      {
        id: 'a1-u1', fr: 'Les bases', en: 'The basics', np: 'आधारभूत कुरा',
        lessons: [
          { id: 'a1-salutations', fr: 'Les salutations', en: 'Greetings', np: 'अभिवादन' },
          { id: 'a1-alphabet', fr: "L'alphabet et les sons", en: 'Alphabet and sounds', np: 'वर्णमाला र उच्चारण' },
          { id: 'a1-sons-nepalais', fr: 'Les sons difficiles', en: 'Pronunciation for Nepali speakers', np: 'नेपालीभाषीका लागि उच्चारण' },
          { id: 'a1-liaison', fr: 'La liaison', en: 'Linking sounds (liaison)', np: 'आवाज जोड्ने (liaison)' },
          { id: 'a1-francais-parle', fr: 'Le français parlé', en: 'Spoken French: words that stick together', np: 'बोलिने फ्रेन्च: टाँसिने शब्द' },
          { id: 'a1-presenter', fr: 'Se présenter', en: 'Introducing yourself', np: 'आफ्नो परिचय दिने' },
        ],
      },
      {
        id: 'a1-u3', fr: 'Grammaire essentielle', en: 'Essential grammar (A1)', np: 'आवश्यक व्याकरण (A1)',
        lessons: [
          { id: 'a1-grammaire-carte', fr: 'Les mots de la phrase', en: 'Start here: the 10 kinds of words', np: 'यहाँबाट सुरु: शब्दका १० प्रकार' },
          { id: 'a1-pronoms-sujets', fr: 'Les pronoms sujets', en: 'Subject pronouns: je, tu, vous…', np: 'कर्ता सर्वनाम: je, tu, vous…' },
          { id: 'a1-etre-avoir', fr: 'Être et avoir', en: 'être (to be) and avoir (to have)', np: 'être (हुनु) र avoir (छ)' },
          { id: 'a1-noms-genre', fr: 'Le nom : genre et pluriel', en: 'Nouns: gender and plural', np: 'नाम: लिङ्ग र बहुवचन' },
          { id: 'a1-articles', fr: 'Les articles', en: 'Articles: le, un, du', np: 'आर्टिकल: le, un, du' },
          { id: 'a1-verbes-er', fr: 'Les verbes en -er', en: 'Regular -er verbs', np: '-er क्रियापद' },
          { id: 'a1-aller-faire', fr: 'Aller, faire, venir', en: 'aller, faire, venir + near future', np: 'aller, faire, venir + नजिकको भविष्य' },
          { id: 'a1-adjectifs', fr: 'Les adjectifs', en: 'Adjectives: agreement and position', np: 'विशेषण: मिलान र स्थान' },
          { id: 'a1-possessifs', fr: 'Possessifs et démonstratifs', en: 'my, your… this, these', np: 'मेरो, तिम्रो… यो, यी' },
          { id: 'a1-negation', fr: 'La négation', en: 'Saying no: ne … pas', np: 'नकारात्मक: ne … pas' },
          { id: 'a1-questions', fr: 'Poser des questions', en: 'Asking questions', np: 'प्रश्न सोध्ने' },
          { id: 'a1-prepositions', fr: 'Prépositions et il y a', en: 'Prepositions of place + il y a', np: 'स्थानका नामयोगी + il y a' },
          { id: 'a1-petits-mots', fr: 'Conjonctions et adverbes', en: 'Linking words and adverbs', np: 'जोड्ने शब्द र क्रियाविशेषण' },
          { id: 'a1-relatifs', fr: 'Qui, que, où', en: 'Relative pronouns: qui, que, où', np: 'सम्बन्धवाचक: qui, que, où' },
        ],
      },
      {
        id: 'a1-u2', fr: 'Ma vie quotidienne', en: 'My everyday life', np: 'मेरो दैनिक जीवन',
        lessons: [
          { id: 'a1-jours', fr: 'Les jours, les mois, la date', en: 'Days, months and dates', np: 'बार, महिना र मिति' },
          { id: 'a1-heure', fr: "Quelle heure est-il ?", en: 'Telling the time', np: 'समय भन्ने' },
          { id: 'a1-famille', fr: 'La famille', en: 'Family', np: 'परिवार' },
        ],
      },
      {
        id: 'a1-animaux-u', fr: 'Les animaux et la nature', en: 'Animals and nature', np: 'जनावर र प्रकृति',
        lessons: [
          { id: 'a1-animaux-liste', fr: 'Les animaux : la liste essentielle', en: 'Start here: essential words + how to study', np: 'यहाँबाट सुरु: आवश्यक शब्द + कसरी पढ्ने' },
          { id: 'a1-animaux', fr: 'Les animaux', en: 'Animals: pets, garden, farm', np: 'जनावरहरू: घरपालुवा, बगैंचा, फार्म' },
          { id: 'a1-animaux-sauvages', fr: 'Les animaux sauvages', en: 'Wild animals', np: 'जंगली जनावर' },
          { id: 'a1-decrire-animal', fr: 'Décrire un animal', en: 'Describing an animal: colour and size', np: 'जनावरको वर्णन: रङ र आकार' },
        ],
      },
      {
        id: 'a1-u4', fr: 'En ville', en: 'Around town', np: 'सहरमा',
        lessons: [
          { id: 'a1-achats', fr: 'Faire les courses', en: 'Shopping and prices', np: 'किनमेल र मूल्य' },
          { id: 'a1-cafe', fr: 'Au café', en: 'Food and the café', np: 'खाना र क्याफे' },
          { id: 'a1-transport', fr: 'Les directions et le transport', en: 'Directions and transport', np: 'बाटो र यातायात' },
        ],
      },
    ],
  },
  {
    id: 'a2',
    code: 'A2',
    nclc: 'NCLC 3–4',
    en: 'Elementary',
    np: 'प्रारम्भिक',
    units: [
      {
        id: 'a2-u1', fr: 'Parler du passé', en: 'Talking about the past', np: 'विगतको कुरा',
        lessons: [
          { id: 'a2-pc-avoir', fr: 'Le passé composé avec avoir', en: 'Past tense with avoir', np: 'भूतकाल (avoir सँग)' },
          { id: 'a2-pc-etre', fr: 'Le passé composé avec être', en: 'Past tense with être', np: 'भूतकाल (être सँग)' },
          { id: 'a2-routine', fr: 'Ma routine : les verbes pronominaux', en: 'Daily routine: reflexive verbs', np: 'दैनिक दिनचर्या' },
        ],
      },
      {
        id: 'a2-u2', fr: 'Projets et futur', en: 'Plans and the future', np: 'योजना र भविष्य',
        lessons: [
          { id: 'a2-futur-proche', fr: 'Le futur proche', en: 'Near future: aller + verb', np: 'नजिकको भविष्य' },
          { id: 'a2-rendez-vous', fr: 'Prendre rendez-vous', en: 'Making appointments', np: 'भेटघाट मिलाउने' },
          { id: 'a2-meteo', fr: 'La météo et les saisons', en: 'Weather and seasons', np: 'मौसम र ऋतु' },
        ],
      },
      {
        id: 'a2-u3', fr: 'Maison et travail', en: 'Home and work', np: 'घर र काम',
        lessons: [
          { id: 'a2-logement', fr: 'Chercher un logement', en: 'Finding a place to live', np: 'घर खोज्ने' },
          { id: 'a2-travail', fr: 'Au travail', en: 'At work', np: 'काममा' },
          { id: 'a2-sante', fr: 'Chez le médecin', en: 'Health and the doctor', np: 'स्वास्थ्य र डाक्टर' },
        ],
      },
    ],
  },
  {
    id: 'b1',
    code: 'B1',
    nclc: 'NCLC 5–6',
    en: 'Intermediate',
    np: 'मध्यम',
    units: [
      {
        id: 'b1-u1', fr: 'Raconter', en: 'Telling stories', np: 'कथा भन्ने',
        lessons: [
          { id: 'b1-imparfait', fr: "L'imparfait", en: 'The imperfect tense', np: 'अपूर्ण भूतकाल' },
          { id: 'b1-imp-pc', fr: 'Imparfait ou passé composé ?', en: 'Imperfect vs past tense', np: 'कुन भूतकाल प्रयोग गर्ने?' },
          { id: 'b1-y-en', fr: 'Les pronoms y et en', en: 'The pronouns y and en', np: 'y र en सर्वनाम' },
        ],
      },
      {
        id: 'b1-u2', fr: 'Donner son avis', en: 'Giving your opinion', np: 'आफ्नो विचार भन्ने',
        lessons: [
          { id: 'b1-opinion', fr: 'Exprimer une opinion', en: 'Expressing an opinion', np: 'विचार व्यक्त गर्ने' },
          { id: 'b1-accord', fr: "Être d'accord ou pas", en: 'Agreeing and disagreeing', np: 'सहमति र असहमति' },
          { id: 'b1-conditionnel', fr: 'Le conditionnel', en: 'The conditional', np: 'सशर्त वाक्य' },
        ],
      },
      {
        id: 'b1-u3', fr: 'La vie au Canada', en: 'Life in Canada', np: 'क्यानडामा जीवन',
        lessons: [
          { id: 'b1-demarches', fr: 'Les démarches administratives', en: 'Government paperwork', np: 'सरकारी कागजपत्र' },
          { id: 'b1-entretien', fr: "L'entretien d'embauche", en: 'The job interview', np: 'जागिरको अन्तर्वार्ता' },
        ],
      },
    ],
  },
  {
    id: 'b2',
    code: 'B2',
    nclc: 'NCLC 7+',
    en: 'Upper intermediate · TEF/TCF',
    np: 'उच्च मध्यम · परीक्षा तयारी',
    units: [
      {
        id: 'b2-u1', fr: 'Préparer le TEF / TCF', en: 'TEF / TCF exam strategies', np: 'TEF / TCF परीक्षा रणनीति',
        lessons: [
          { id: 'b2-co', fr: 'Compréhension orale', en: 'Listening', np: 'सुनाइ' },
          { id: 'b2-ce', fr: 'Compréhension écrite', en: 'Reading', np: 'पढाइ' },
          { id: 'b2-ee', fr: 'Expression écrite', en: 'Writing', np: 'लेखाइ' },
          { id: 'b2-eo', fr: 'Expression orale', en: 'Speaking', np: 'बोलाइ' },
        ],
      },
      {
        id: 'b2-u2', fr: 'Grammaire avancée', en: 'Advanced grammar', np: 'उच्च व्याकरण',
        lessons: [
          { id: 'b2-subjonctif', fr: 'Le subjonctif', en: 'The subjunctive', np: 'subjonctif (इच्छा/आवश्यकता)' },
          { id: 'b2-connecteurs', fr: 'Les connecteurs logiques', en: 'Linking words', np: 'जोड्ने शब्दहरू' },
        ],
      },
    ],
  },
]

export interface LessonPath {
  level: Level
  unit: Unit
  ref: LessonRef
  /** 1-based position in the whole course */
  number: number
  lesson?: Lesson
}

/** Every lesson in course order, with its level and unit. */
export const allLessons: LessonPath[] = (() => {
  let n = 0
  return course.flatMap((level) =>
    level.units.flatMap((unit) => unit.lessons.map((ref) => ({ level, unit, ref, number: ++n, lesson: getLesson(ref.id) }))),
  )
})()

// Lessons that exist as files but aren't placed in the map still show up, at the end of A1.
for (const l of lessons) {
  if (!allLessons.some((p) => p.ref.id === l.id)) {
    const level = course[0]
    const unit = level.units[level.units.length - 1]
    const ref = { id: l.id, fr: l.title, en: l.titleEn, np: l.titleNp }
    unit.lessons.push(ref)
    allLessons.push({ level, unit, ref, number: allLessons.length + 1, lesson: l })
  }
}

export const findPath = (id: string) => allLessons.find((p) => p.ref.id === id)

/** Next / previous lesson that actually has content */
export function neighbours(id: string) {
  const ready = allLessons.filter((p) => p.lesson)
  const i = ready.findIndex((p) => p.ref.id === id)
  return { prev: i > 0 ? ready[i - 1] : undefined, next: i >= 0 ? ready[i + 1] : undefined }
}
