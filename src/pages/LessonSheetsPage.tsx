// /my/sheets: every A0 and unit lesson on 4 printable sheets. The sheets are made by posters/lessons.mjs.
import { Bi } from '../lib/i18n'
import { getPdf, type Spot } from '../data/gallery'
import SPOTS from '../data/posters/lessons.json'
import SheetLessons from '../components/SheetLessons'
import SheetViewer from '../components/SheetViewer'
import { BT, DocPage, DocTitle, More } from '../components/Doc'
import ToGallery from '../components/ToGallery'

const { pages, steps } = getPdf('lessons')
const pdf = `${import.meta.env.BASE_URL}posters/lessons.pdf`

export default function LessonSheetsPage() {
  return (
    <DocPage>
      <ToGallery />
      <DocTitle title={{ en: '🖨️ All lessons on 4 sheets', np: 'सबै पाठ ४ पानामा' }} lead={{ en: 'Every A0 lesson and Units 0.1, 0.2 and 0.4, ready to print: the rule, the reason or trick, and examples with their sound.', np: 'A0 का सबै पाठ र एकाइ 0.1, 0.2, 0.4 छाप्न तयार: नियम, कारण वा जुक्ति, र आवाज सहितका उदाहरण।' }} />
      <div className="flex flex-wrap gap-2">
        <a data-pdf href={pdf} target="_blank" rel="noreferrer" className="btn btn-primary min-h-13 px-6 text-lg">🖨️ <Bi en="Open to print" np="छाप्न खोल्नुहोस्" /></a>
        <a href={pdf} download="French-all-lessons.pdf" className="btn btn-secondary">⬇️ <Bi en="Download" np="डाउनलोड" /></a>
      </div>
      <More t={{ en: '📌 How to print it and use it', np: '📌 कसरी छाप्ने र प्रयोग गर्ने' }}>
        <ol className="list-decimal space-y-2 pl-6 text-[17px] leading-7">{steps.map((s) => <li key={s.en}><BT t={s} /></li>)}</ol>
      </More>
      <SheetViewer name="lessons" sheets={pages} spots={SPOTS as unknown as Spot[][]} below={(n) => <SheetLessons key={n} n={n} />} />
    </DocPage>
  )
}
