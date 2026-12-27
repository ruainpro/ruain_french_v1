// Home: one clear button to go on learning, and three doors. Nothing else.
import { Link } from 'react-router-dom'
import { LEVELS, nextTopic, topicKey, topicsOf } from '../data/levels'
import { useStore } from '../lib/store'
import { Bi } from '../lib/i18n'
import { BT } from '../components/Doc'

const DOORS = [
  { to: '/my', icon: '📒', cls: 'border-t-fr-blue', t: { en: 'My learning', np: 'मेरो सिकाइ' }, sub: { en: 'Your own course and notebook.', np: 'तपाईंको आफ्नै कोर्स र कापी।' } },
  { to: '/practice', icon: '🎮', cls: 'border-t-amber-500', t: { en: 'Practice', np: 'अभ्यास' }, sub: { en: 'Words, sounds and quizzes.', np: 'शब्द, आवाज र क्विज।' } },
  { to: '/exam', icon: '🍁', cls: 'border-t-fr-red', t: { en: 'TEF / TCF', np: 'TEF / TCF' }, sub: { en: 'The French test for Canada PR.', np: 'क्यानडा PR को फ्रेन्च परीक्षा।' } },
]

export default function Home() {
  const { progress } = useStore()
  const next = nextTopic(progress.done)
  const started = LEVELS.some((l) => topicsOf(l).some((x) => progress.done[topicKey(l.id, x.id)]?.length))
  return (
    <main>
      <section className="bg-bar text-white">
        <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:py-20">
          <h1 className="font-display text-4xl font-bold leading-tight sm:text-6xl"><Bi en="Learn French for Canada PR" np="क्यानडा PR का लागि फ्रेन्च सिक्नुहोस्" /></h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/85"><Bi en="From zero, in English and Nepali. One short lesson a day." np="शून्यदेखि, अंग्रेजी र नेपालीमा। दिनको एउटा छोटो पाठ।" /></p>
          <Link to={started && next ? `/levels/${next.level.id}/${next.topic.id}` : '/levels'} className="btn btn-primary mt-8 min-h-14 px-8 text-xl">
            {started && next ? <Bi en={`Continue: ${next.topic.en}`} np={`जारी राख्नुहोस्: ${next.topic.np}`} /> : <Bi en="Start from zero" np="शून्यबाट सुरु" />} ❯
          </Link>
          <ol className="mx-auto mt-10 flex max-w-xl items-end justify-center gap-2" aria-label="Levels">
            {LEVELS.map((l, i) => <li key={l.id} className="flex-1"><Link to={`/levels/${l.id}`} style={{ height: `${3 + i * 0.9}rem` }} className={`grid place-items-center rounded-t-lg font-display text-lg font-bold hover:bg-fr-blue ${topicsOf(l).length ? 'bg-white/25' : 'border-2 border-b-0 border-dashed border-white/40'}`}>{l.code}</Link></li>)}
          </ol>
        </div>
      </section>
      <section className="mx-auto grid max-w-5xl gap-4 px-4 py-12 sm:grid-cols-3 sm:px-8">
        {DOORS.map((d) => (
          <Link key={d.to} to={d.to} className={`card border-t-4 p-6 text-center hover:-translate-y-1 ${d.cls}`}>
            <span className="text-5xl" aria-hidden="true">{d.icon}</span>
            <span className="mt-3 block font-display text-xl font-bold"><Bi en={d.t.en} np={d.t.np} /></span>
            <span className="mt-1 block text-[15px]"><BT t={d.sub} /></span>
          </Link>
        ))}
      </section>
    </main>
  )
}
