// /my/gallery: every picture and every PDF, in sections and sub-sections.
import type { Text, Topic } from './levels/types'
import type { Unit, UnitLesson } from './units/types'
import { LEVELS, topicsOf } from './levels'
import { UNITS, lessonNo } from './units'
import { LESSON_SHEETS } from './lessonSheets'
import a0 from './posters/a0.json'
import lessons from './posters/lessons.json'
import forming from './posters/forming.json'
import syllables from './posters/syllables.json'

/** Where a word is on a picture, in % of its size */
export type Spot = [fr: string, x: number, y: number, w: number, h: number]
const t = (en: string, np: string): Text => ({ en, np })

/* ---------- PDFs ---------- */
export type PdfId = 'lessons' | 'forming' | 'syllables' | 'a0'
export interface PdfFile { id: PdfId; icon: string; title: Text; what: Text; file: string; save: string; pages: Text[]; steps: Text[] }

const PRINT = t('Press “Open in a new tab”, then Ctrl + P (on a phone: Share → Print).', '“नयाँ ट्याबमा खोल्नुहोस्” थिच्नुहोस्, अनि Ctrl + P (फोनमा: Share → Print)।')
const LANDSCAPE = t('Choose Landscape, Colour and “Fit to page”. Letter and A4 both work. For bigger letters, ask a print shop for 11 × 17 or A3.', 'Landscape, Colour र “Fit to page” छान्नुहोस्। Letter र A4 दुवै हुन्छ। ठूलो अक्षर चाहिए पसलमा 11 × 17 वा A3 भन्नुहोस्।')
export const PDFS: PdfFile[] = [
  {
    id: 'lessons', icon: '📖', file: 'lessons.pdf', save: 'French-all-lessons.pdf', title: t('All lessons', 'सबै पाठ'), what: t('Every A0 lesson and Units 0.1, 0.2 and 0.4 on 4 sheets.', 'A0 का सबै पाठ र एकाइ 0.1, 0.2, 0.4, ४ पानामा।'),
    pages: LESSON_SHEETS.map((s) => s.title),
    steps: [PRINT, LANDSCAPE, t('Put up one sheet a week. Each day, cover the sounds of one row, read it aloud, then check.', 'हप्तामा एउटा पाना टाँस्नुहोस्। हरेक दिन एउटा लहरको आवाज छोपेर ठूलो स्वरले पढ्नुहोस्, अनि जाँच्नुहोस्।')],
  },
  {
    id: 'forming', icon: '🏗️', file: 'forming.pdf', save: 'French-how-it-is-formed.pdf', title: t('How it is formed', 'कसरी बन्छ'), what: t('How letters join into a syllable, and syllables into a word.', 'अक्षर जोडिएर आवाज, र आवाज जोडिएर शब्द कसरी बन्छ।'),
    pages: [t('Form a syllable', 'अक्षर बनाउने'), t('Vowels team up', 'स्वर जोडिने'), t('Which letter?', 'कुन अक्षर?'), t('Build a word', 'शब्द बनाउने')],
    steps: [PRINT, LANDSCAPE, t('Start with sheet 1. Say the sound before you read it.', 'पाना १ बाट सुरु गर्नुहोस्। पढ्नुअघि आवाज भन्नुहोस्।')],
  },
  {
    id: 'syllables', icon: '🔡', file: 'syllables.pdf', save: 'French-wall-poster.pdf', title: t('Wall poster: consonant + vowel', 'भित्ते पोस्टर: व्यञ्जन + स्वर'), what: t('The French बाह्रखरी: 13 vowels, 213 syllables and their picture words.', 'फ्रेन्च बाह्रखरी: १३ स्वर, २१३ अक्षर र चित्र सहितका शब्द।'),
    pages: [t('Vowels', 'स्वर'), t('Chart, part 1', 'तालिका, भाग १'), t('Chart, part 2', 'तालिका, भाग २'), ...['b, c, d', 'f, g, j', 'l, m, n', 'p, r, s', 't, v, z', 'ch, gn'].map((x) => t(x, x))],
    steps: [PRINT, LANDSCAPE, t('Stick sheet 1 beside a mirror. Tape sheet 2 above sheet 3 to make one big chart.', 'पाना १ ऐना छेउमा टाँस्नुहोस्। पाना २ लाई पाना ३ को माथि जोडेर एउटै ठूलो तालिका बनाउनुहोस्।'), t('Put up one word sheet (4 to 9) at a time. Change it when you can read it with the sounds covered.', 'शब्दको पाना (४ देखि ९) एक पटकमा एउटा मात्र टाँस्नुहोस्। आवाज छोपेर पढ्न सकेपछि फेर्नुहोस्।')],
  },
  {
    id: 'a0', icon: '🌱', file: 'a0.pdf', save: 'French-A0-poster.pdf', title: t('A0 on one page', 'A0 एउटै पानामा'), what: t('All of A0 in 14 boxes, with 5 mistakes to stop. It prints on 2 sheets.', 'A0 का सबै कुरा १४ बाकसमा, र रोक्नुपर्ने ५ गल्ती। २ पानामा छापिन्छ।'),
    pages: [t('Top half', 'माथिल्लो भाग'), t('Bottom half', 'तल्लो भाग')],
    steps: [PRINT, t('Choose Portrait, Colour and “Fit to page”. Tape sheet 1 above sheet 2.', 'Portrait, Colour र “Fit to page” छान्नुहोस्। पाना १ लाई पाना २ को माथि जोड्नुहोस्।'), t('Cover one box with your hand, say the rule aloud, then look.', 'एउटा बाकस हातले छोप्नुहोस्, नियम ठूलो स्वरले भन्नुहोस्, अनि हेर्नुहोस्।')],
  },
]
export const getPdf = (id: PdfId) => PDFS.find((p) => p.id === id)!

/* ---------- Pictures ---------- */
export type Picture = { id: string; title: Text } & (
  | { kind: 'sheet'; file: string; h: number; w: number; spots: Spot[]; pdf: PdfId; page: number }
  | { kind: 'lesson'; lesson: UnitLesson; n: number; to: string }
  | { kind: 'topic'; topic: Topic; to: string }
)
export interface PictureSub { id: string; title: Text; items: Picture[] }
export interface PictureSection { id: string; icon: string; title: Text; subs: PictureSub[] }

const SPOTS = { lessons, forming, syllables } as unknown as Record<'lessons' | 'forming' | 'syllables', Spot[][]>
const sheets = (pdf: 'lessons' | 'forming' | 'syllables', from = 0, to = 99): Picture[] => getPdf(pdf).pages.map((title, i): Picture => ({ kind: 'sheet', id: `${pdf}-${i + 1}`, title, file: `${pdf}-${i + 1}.webp`, w: 1690, h: 1306, spots: SPOTS[pdf][i], pdf, page: i + 1 })).slice(from, to)
const unitSub = (u: Unit): PictureSub => ({ id: u.id, title: t(`Unit ${u.id} · ${u.en}`, `एकाइ ${u.id} · ${u.np}`), items: u.lessons.map((l, i) => ({ kind: 'lesson', id: `${u.id}/${l.id}`, title: t(l.en, l.np), lesson: l, n: lessonNo(u, i), to: `/my/unit/${u.id}/${l.id}` })) })

export const PICTURES: PictureSection[] = [
  {
    id: 'sheets', icon: '🖨️', title: t('Posters', 'पोस्टर'),
    subs: [
      { id: 'a0', title: getPdf('a0').title, items: [{ kind: 'sheet', id: 'a0', title: getPdf('a0').title, file: 'a0.png', w: 2400, h: a0.height, spots: a0.boxes.flatMap((b) => b.words.map((x): Spot => [x.fr, x.x, x.y, x.w, x.h])), pdf: 'a0', page: 1 }] },
      { id: 'lessons', title: getPdf('lessons').title, items: sheets('lessons') },
      { id: 'forming', title: getPdf('forming').title, items: sheets('forming') },
      { id: 'chart', title: t('Vowels and the big chart', 'स्वर र ठूलो तालिका'), items: sheets('syllables', 0, 3) },
      { id: 'words', title: t('Picture words by consonant', 'व्यञ्जनअनुसार चित्र शब्द'), items: sheets('syllables', 3) },
    ],
  },
  { id: 'units', icon: '📒', title: t('My units', 'मेरा एकाइ'), subs: UNITS.map(unitSub) },
  ...LEVELS.filter((l) => l.groups.length).map((l): PictureSection => ({
    id: l.id, icon: '🎯', title: t(l.code, l.code),
    subs: l.groups.map((g) => ({ id: g.id, title: t(`${g.emoji} ${g.en}`, `${g.emoji} ${g.np}`), items: g.topics.map((x) => ({ kind: 'topic', id: `${l.id}/${x.id}`, title: t(`${topicsOf(l).indexOf(x) + 1}. ${x.en}`, `${topicsOf(l).indexOf(x) + 1}. ${x.np}`), topic: x, to: `/levels/${l.id}/${x.id}` })) })),
  })),
]
export const picturesOf = (s: PictureSection) => s.subs.flatMap((x) => x.items)
