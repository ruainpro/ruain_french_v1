// /my/poster: the printable consonant + vowel wall poster. The sheets are made by posters/syllables.mjs.
import { Link } from 'react-router-dom'
import { Bi } from '../lib/i18n'
import { getPdf, type Spot } from '../data/gallery'
import SPOTS from '../data/posters/syllables.json'
import SheetViewer from '../components/SheetViewer'
import { BT, DocPage, DocTitle, More } from '../components/Doc'
import ToGallery from '../components/ToGallery'

const at = (name: string) => `${import.meta.env.BASE_URL}posters/${name}`
const { pages, steps } = getPdf('syllables')

export default function WallPosterPage() {
  return (
    <DocPage>
      <ToGallery />
      <DocTitle title={{ en: '🖨️ Wall poster: consonant + vowel', np: 'भित्ते पोस्टर: व्यञ्जन + स्वर (बाह्रखरी)' }} lead={{ en: '9 sheets to print and stick on your wall: 13 vowels, 213 syllables, and a picture word for each one.', np: 'छापेर भित्तामा टाँस्ने ९ पाना: १३ स्वर, २१३ अक्षर, र हरेकको चित्र सहितको शब्द।' }} />
      <div className="flex flex-wrap gap-2">
        <a data-pdf href={at('syllables.pdf')} target="_blank" rel="noreferrer" className="btn btn-primary min-h-13 px-6 text-lg">🖨️ <Bi en="Open to print" np="छाप्न खोल्नुहोस्" /></a>
        <a href={at('syllables.pdf')} download="French-wall-poster.pdf" className="btn btn-secondary">⬇️ <Bi en="Download" np="डाउनलोड" /></a>
      </div>
      <More t={{ en: '📌 How to print it and use it', np: '📌 कसरी छाप्ने र प्रयोग गर्ने' }}>
        <ol className="list-decimal space-y-2 pl-6 text-[17px] leading-7">{steps.map((s) => <li key={s.en}><BT t={s} /></li>)}</ol>
      </More>

      <SheetViewer name="syllables" sheets={pages} spots={SPOTS as unknown as Spot[][]} short={(i) => i > 2} />
      <p className="mt-5"><Link to="/my/combinations?tab=syllables" className="btn btn-secondary">🔡 <Bi en="Practise the syllables" np="अक्षर अभ्यास" /></Link></p>
    </DocPage>
  )
}
