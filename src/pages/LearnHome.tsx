// Extra lessons home: a plain list of the longer lessons that support the levels.
import { Link } from 'react-router-dom'
import { extraLessons } from '../data/sections'
import { Bi } from '../lib/i18n'
import { BT, DocPage, DocTitle, Note, PrevNext } from '../components/Doc'

export default function LearnHome() {
  return (
    <DocPage>
      <DocTitle
        title={{ en: 'Extra lessons', np: 'थप पाठ' }}
        lead={{ en: 'Longer lessons with flashcards, games and spelling. Open one when a topic in the levels needs more practice.', np: 'फ्ल्यासकार्ड, खेल र हिज्जेसहित लामा पाठ। स्तरको कुनै विषयमा थप अभ्यास चाहिए खोल्नुहोस्।' }}
      />
      <Note tone="tip" label={<Bi en="New here?" np="नयाँ हुनुहुन्छ?" />}>
        <BT t={{ en: 'Do not start here. Follow the levels in order: that is the main course.', np: 'यहाँबाट सुरु नगर्नुहोस्। स्तर क्रमैसँग पछ्याउनुहोस्: मुख्य कोर्स त्यही हो।' }} />{' '}
        <Link to="/levels" className="font-semibold text-fr-link hover:underline"><Bi en="Go to the levels" np="स्तरमा जानुहोस्" /> ›</Link>
      </Note>
      <PrevNext />
      {extraLessons.map((g) => (
        <section key={g.en}>
          <h2 className="mb-2 mt-7 font-display text-2xl font-bold"><Bi en={g.en} np={g.np} /></h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {g.chapters.map((c) => (
              <li key={c.path}><Link to={c.path} className="block rounded-lg border border-fr-line p-3 font-semibold text-fr-link hover:border-fr-blue"><Bi en={c.en} np={c.np} /></Link></li>
            ))}
          </ul>
        </section>
      ))}
      <PrevNext />
    </DocPage>
  )
}
