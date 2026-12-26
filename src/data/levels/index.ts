// Level-wise section: A0, A1 and A2 are complete; B1 and B2 are plans until their topics are written.
import { a0Sounds, a0Survival } from './a0'
import { a1Part1 } from './a1-1'
import { a1Part2 } from './a1-2'
import { a1Part3 } from './a1-3'
import { a2 } from './a2'
import { rows, t, type Row, type Text, type TopicGroup } from './types'

export interface LevelInfo {
  id: string
  code: string
  nclc: string
  can: Text
  groups: TopicGroup[]
  /** Topics planned for levels that are not written yet */
  plan?: Row[]
}

// These topics were first part of A1. They now belong to A0, but keep their old key so saved progress is not lost.
const start = a1Part1.find((g) => g.id === 'start')!.topics
const MOVED = new Set(start.map((x) => x.id))
const moved = (id: string) => start.find((x) => x.id === id)!

export const LEVELS: LevelInfo[] = [
  {
    id: 'a0', code: 'A0', nclc: 'Before NCLC 1',
    can: t('Read any French word aloud, greet people, count, and survive a first conversation.', 'जुनसुकै फ्रेन्च शब्द पढ्ने, अभिवादन गर्ने, गन्ने र पहिलो कुराकानी चलाउने।'),
    groups: [
      { id: 'sounds', emoji: '👄', en: 'The sounds of French', np: 'फ्रेन्चका आवाज', topics: [moved('alphabet'), ...a0Sounds, moved('sons')] },
      { id: 'first', emoji: '👋', en: 'First words', np: 'पहिला शब्द', topics: [moved('saluer'), moved('tu-vous'), moved('nombres'), a0Survival] },
    ],
  },
  {
    id: 'a1', code: 'A1', nclc: 'NCLC 1–3', groups: [...a1Part1.filter((g) => g.id !== 'start'), ...a1Part2, ...a1Part3],
    can: t('Introduce yourself, ask simple questions, shop, tell the time, talk about your family, home and routine.', 'आफ्नो परिचय, सरल प्रश्न, किनमेल, समय, परिवार, घर र दिनचर्याबारे बोल्ने।'),
  },
  {
    id: 'a2', code: 'A2', nclc: 'NCLC 4', groups: a2,
    can: t('Tell what happened, describe the past, make plans, handle everyday tasks at work and in offices.', 'के भयो भन्ने, विगत वर्णन, योजना, काम र कार्यालयका दैनिक कुरा मिलाउने।'),
  },
  {
    id: 'b1', code: 'B1', nclc: 'NCLC 5–6', groups: [],
    can: t('Give and defend an opinion, tell a story, deal with most situations in Canada.', 'राय दिने र बचाउ गर्ने, कथा भन्ने, क्यानडाका धेरैजसो अवस्था सम्हाल्ने।'),
    plan: rows(`Le subjonctif présent | The subjunctive | subjonctif
Si + imparfait, conditionnel | If I had… I would… | यदि… भए
Le plus-que-parfait | The past before the past | भूतकालअघिको भूतकाल
Dont, ce qui, ce que | More relative pronouns | थप सम्बन्धवाचक सर्वनाम
Le discours indirect | Reported speech | अप्रत्यक्ष कथन
Le gérondif | While doing | गर्दै
La voix passive | The passive | कर्मवाच्य
Cause, conséquence, but | Cause, result, goal | कारण, नतिजा, उद्देश्य`),
  },
  {
    id: 'b2', code: 'B2', nclc: 'NCLC 7+', groups: [],
    can: t('Argue clearly, understand the news and long texts, reach the NCLC 7 target.', 'स्पष्ट तर्क गर्ने, समाचार र लामा पाठ बुझ्ने, NCLC 7 लक्ष्यमा पुग्ने।'),
    plan: rows(`Le subjonctif passé | The past subjunctive | भूतकालको subjonctif
Si + plus-que-parfait | If I had known… | थाहा भएको भए
Lequel, auquel, duquel | Compound relative pronouns | संयुक्त सम्बन्धवाचक सर्वनाम
La concession : bien que, malgré | Although, despite | यद्यपि, बावजुद
La mise en relief | Putting the focus | जोड दिने संरचना
Les connecteurs logiques | Advanced linking | उन्नत जोड्ने शब्द
Le registre soutenu | Formal style | औपचारिक शैली`),
  },
]

export const getLevel = (id?: string) => LEVELS.find((l) => l.id === id)
export const topicsOf = (l: LevelInfo) => l.groups.flatMap((g) => g.topics)
/** Key for saved progress and quiz scores */
export const topicKey = (level: string, id: string) => `lv-${level === 'a0' && MOVED.has(id) ? 'a1' : level}-${id}`
/** Level that holds a topic id (old addresses of moved topics still work) */
export const levelOfTopic = (id: string) => LEVELS.find((l) => topicsOf(l).some((x) => x.id === id))
/** Topic of a saved key such as lv-a2-cod */
export const topicOfKey = (key: string) => {
  for (const level of LEVELS) for (const topic of topicsOf(level)) if (topicKey(level.id, topic.id) === key) return { level, topic }
  return undefined
}
/** Learned topics whose review day has come */
export const dueTopics = (p: { done: Record<string, number[]>; review: Record<string, { due: number }> }, now: number) =>
  LEVELS.flatMap((level) => topicsOf(level).map((topic) => ({ level, topic, key: topicKey(level.id, topic.id) }))).filter(({ key }) => p.done[key]?.length && (p.review[key]?.due ?? 0) <= now)
/** First topic not learned yet, over all written levels */
export const nextTopic = (done: Record<string, number[]>) => {
  for (const level of LEVELS) for (const topic of topicsOf(level)) if (!done[topicKey(level.id, topic.id)]?.length) return { level, topic }
  return undefined
}
