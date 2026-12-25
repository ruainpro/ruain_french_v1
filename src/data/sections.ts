// Site map in W3Schools-style: 3 subjects in the top bar, each with an ordered chapter list in the sidebar.
// The order here IS the learning order: "Next ❯" on every page follows this list.
import { course } from './course'
import { getLesson } from './lessons'
import { vocabLists } from './vocab'

export interface Chapter {
  path: string
  en: string
  np: string
  /** Planned, not written yet */
  soon?: boolean
}
export interface ChapterGroup {
  en: string
  np: string
  chapters: Chapter[]
}
export interface Section {
  id: 'exam' | 'french' | 'tools'
  icon: string
  en: string
  np: string
  home: string
  /** Paths that belong to this section */
  match: string[]
  groups: ChapterGroup[]
}

const examSection: Section = {
  id: 'exam', icon: '🍁', en: 'TEF / TCF', np: 'TEF / TCF', home: '/exam', match: ['/exam'],
  groups: [
    {
      en: 'TEF / TCF Tutorial', np: 'TEF / TCF पाठ',
      chapters: [
        { path: '/exam', en: 'TEF / TCF Home', np: 'TEF / TCF गृहपृष्ठ' },
        { path: '/exam/why', en: 'Why French for PR', np: 'PR का लागि किन फ्रेन्च' },
      ],
    },
    {
      en: 'The tests', np: 'परीक्षाहरू',
      chapters: [
        { path: '/exam/tcf', en: 'TCF Canada format', np: 'TCF Canada ढाँचा' },
        { path: '/exam/tef', en: 'TEF Canada format', np: 'TEF Canada ढाँचा' },
        { path: '/exam/compare', en: 'TEF vs TCF', np: 'TEF र TCF तुलना' },
      ],
    },
    {
      en: 'Scores', np: 'अंक',
      chapters: [
        { path: '/exam/scores', en: 'Scores & NCLC levels', np: 'अंक र NCLC स्तर' },
        { path: '/exam/crs', en: 'CRS points for French', np: 'फ्रेन्चका CRS अंक' },
      ],
    },
    {
      en: 'Skills & strategy', np: 'सीप र रणनीति',
      chapters: [
        { path: '/exam/listening', en: 'Listening', np: 'सुनाइ' },
        { path: '/exam/reading', en: 'Reading', np: 'पढाइ' },
        { path: '/exam/writing', en: 'Writing', np: 'लेखाइ' },
        { path: '/exam/speaking', en: 'Speaking', np: 'बोलाइ' },
      ],
    },
    {
      en: 'Get ready', np: 'तयार हुनुहोस्',
      chapters: [
        { path: '/exam/3-months', en: '3-month study plan', np: '३ महिनाको अध्ययन योजना' },
        { path: '/exam/tips', en: 'Pro tips & tricks', np: 'प्रो सुझाव र तरिका' },
        { path: '/exam/phrases', en: 'Exam phrase bank', np: 'परीक्षाका वाक्यांश' },
        { path: '/exam/test-day', en: 'Test day checklist', np: 'परीक्षा दिनको सूची' },
        { path: '/exam/faq', en: 'FAQ', np: 'प्रायः सोधिने प्रश्न' },
      ],
    },
  ],
}

const frenchSection: Section = {
  id: 'french', icon: '📘', en: 'French Course', np: 'फ्रेन्च कोर्स', home: '/learn', match: ['/learn', '/lesson', '/lists'],
  groups: [
    {
      en: 'Get started', np: 'सुरु गर्नुहोस्',
      chapters: [
        { path: '/learn', en: 'French Home', np: 'फ्रेन्च गृहपृष्ठ' },
        { path: '/learn/method', en: 'How to learn French fast', np: 'फ्रेन्च छिटो कसरी सिक्ने' },
        { path: '/learn/fast-track', en: 'Fast track: NCLC 5 → NCLC 7', np: 'छिटो बाटो: NCLC 5 → NCLC 7' },
        { path: '/learn/syllabus', en: 'Syllabus: zero to NCLC 7', np: 'पाठ्यक्रम: शून्यदेखि NCLC 7' },
        { path: '/learn/links', en: 'Tutorial links by section', np: 'खण्ड अनुसार ट्युटोरियल लिङ्क' },
      ],
    },
    // Every unit of the course becomes a group; every lesson a chapter.
    ...course.flatMap((level) =>
      level.units.map((u) => ({
        en: `${level.code} · ${u.en}`,
        np: `${level.code} · ${u.np}`,
        chapters: u.lessons.map((l) => ({ path: `/lesson/${l.id}`, en: l.en, np: l.np, soon: !getLesson(l.id) })),
      })),
    ),
    {
      en: 'Vocabulary bank', np: 'शब्द भण्डार',
      chapters: [
        { path: '/lists', en: 'Vocabulary Home', np: 'शब्द भण्डार गृहपृष्ठ' },
        ...vocabLists.map((l) => ({ path: `/lists/${l.id}`, en: `${l.emoji} ${l.en}`, np: `${l.emoji} ${l.np}` })),
      ],
    },
  ],
}

const toolsSection: Section = {
  id: 'tools', icon: '🧰', en: 'Practice & Tools', np: 'अभ्यास र उपकरण', home: '/tools', match: ['/tools', '/practice', '/words', '/notes'],
  groups: [
    {
      en: 'Start here', np: 'यहाँबाट सुरु',
      chapters: [
        { path: '/tools', en: 'How to use this site', np: 'यो साइट कसरी प्रयोग गर्ने' },
        { path: '/tools/routine', en: 'Daily study routine', np: 'दैनिक अध्ययन तालिका' },
        { path: '/tools/progress', en: 'My progress', np: 'मेरो प्रगति' },
      ],
    },
    {
      en: 'Practice', np: 'अभ्यास',
      chapters: [
        { path: '/practice', en: 'Practice hub', np: 'अभ्यास केन्द्र' },
        { path: '/practice/sounds', en: 'Pronunciation Lab', np: 'उच्चारण प्रयोगशाला' },
        { path: '/practice/exam', en: 'TEF / TCF exam simulator', np: 'TEF / TCF परीक्षा सिमुलेटर' },
        { path: '/practice?scope=all&mode=mock', en: 'Timed vocabulary test', np: 'समय सहितको शब्द परीक्षा' },
        { path: '/practice?scope=mistakes&mode=quiz', en: 'Fix my mistakes', np: 'मेरा गल्ती सुधार्ने' },
      ],
    },
    {
      en: 'Words', np: 'शब्द',
      chapters: [
        { path: '/words', en: 'My words (review)', np: 'मेरा शब्द (दोहोर्याउने)' },
        { path: '/words?tab=dictionary', en: 'Dictionary', np: 'शब्दकोश' },
      ],
    },
    {
      en: 'Notes', np: 'नोट',
      chapters: [{ path: '/notes', en: 'Notes & links', np: 'नोट र लिङ्क' }],
    },
  ],
}

export const sections: Section[] = [examSection, frenchSection, toolsSection]

export const sectionFor = (pathname: string) => sections.find((s) => s.match.some((m) => pathname === m || pathname.startsWith(`${m}/`)))

/** Chapters in reading order (planned chapters skipped). */
export const flatChapters = (s: Section) => s.groups.flatMap((g) => g.chapters).filter((c) => !c.soon)

/** Previous / next chapter for the current address. */
export function neighboursOf(pathname: string, search = '') {
  const s = sectionFor(pathname)
  if (!s) return {}
  const list = flatChapters(s)
  const here = pathname + search
  let i = list.findIndex((c) => c.path === here)
  if (i < 0) i = list.findIndex((c) => c.path === pathname)
  return { section: s, prev: i > 0 ? list[i - 1] : undefined, next: i >= 0 && i < list.length - 1 ? list[i + 1] : undefined }
}
