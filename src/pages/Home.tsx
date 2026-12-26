/* oxlint-disable react/jsx-key -- table rows below are plain data arrays; the Table component adds keys when rendering */
// Home (W3Schools-style landing): a dark hero, then one band per subject with a short pitch,
// two clear buttons and an example on the side. No dashboard clutter: progress lives in Practice & Tools.
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { nextTopic, topicKey, topicsOf, LEVELS } from '../data/levels'
import { TCF, TEF } from '../data/exam'
import { useStore } from '../lib/store'
import { Bi } from '../lib/i18n'
import { BT, type Text } from '../components/Doc'

function Band({ tone, title, sub, buttons, side }: { tone: 'soft' | 'white'; title: Text; sub: Text; buttons: ReactNode; side: ReactNode }) {
  return (
    <section className={tone === 'soft' ? 'bg-fr-soft' : 'bg-surface'}>
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:px-8 md:grid-cols-2 md:py-16">
        <div>
          <h2 className="font-display text-4xl font-bold sm:text-5xl"><Bi en={title.en} np={title.np} /></h2>
          <p className="mt-3 text-lg"><BT t={sub} /></p>
          <div className="mt-6 flex flex-wrap gap-3">{buttons}</div>
        </div>
        <div className="rounded-xl border border-fr-line bg-surface p-5 shadow-sm">{side}</div>
      </div>
    </section>
  )
}

export default function Home() {
  const { progress } = useStore()
  const next = nextTopic(progress.done)
  const started = LEVELS.some((l) => topicsOf(l).some((x) => progress.done[topicKey(l.id, x.id)]?.length))

  return (
    <main>
      {/* Hero */}
      <section className="bg-bar text-white">
        <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:py-20">
          <h1 className="font-display text-4xl font-bold leading-tight sm:text-6xl">
            <Bi en="Learn French for Canada PR" np="क्यानडा PR का लागि फ्रेन्च सिक्नुहोस्" />
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/85">
            <Bi en="From zero to NCLC 7 for TEF / TCF Canada. Explained in English and Nepali, with audio for every French word." np="शून्यदेखि TEF / TCF Canada का लागि NCLC 7 सम्म। अंग्रेजी र नेपालीमा बुझाइएको, हरेक फ्रेन्च शब्दको आवाज सहित।" />
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to={started && next ? `/levels/${next.level.id}/${next.topic.id}` : '/levels'} className="btn btn-primary min-h-12 px-6 text-lg">
              {started && next ? <Bi en={`Continue: ${next.topic.en} »`} np={`जारी राख्नुहोस्: ${next.topic.np} »`} /> : <Bi en="Start from zero (A0) »" np="शून्यबाट सुरु (A0) »" />}
            </Link>
            <Link to="/tools" className="btn min-h-12 bg-white/10 px-6 text-white hover:bg-white/20"><Bi en="How to use this site" np="यो साइट कसरी प्रयोग गर्ने" /></Link>
          </div>
          <p className="mt-5 text-sm">
            <Link to="/exam/3-months" className="font-semibold text-white/90 underline-offset-4 hover:underline">
              📅 <Bi en="Test in 3 months? Follow the 3-month TEF / TCF plan ›" np="३ महिनामा परीक्षा? ३ महिनाको TEF / TCF योजना पछ्याउनुहोस् ›" />
            </Link>
          </p>
        </div>
      </section>

      <Band
        tone="soft"
        title={{ en: 'Learn by level', np: 'स्तरअनुसार सिक्ने' }}
        sub={{ en: 'One path from A0 to B2. Every topic shows how it is formed, why, a picture, a video, and a box where you type and check your French.', np: 'A0 देखि B2 सम्म एउटै बाटो। हरेक विषयमा कसरी बन्छ, किन, चित्र, भिडियो र टाइप गरी जाँच्ने ठाउँ।' }}
        buttons={
          <>
            <Link to="/levels" className="btn btn-primary"><Bi en="Start here" np="यहाँबाट सुरु" /></Link>
            <Link to="/learn/method" className="btn btn-secondary bg-surface"><Bi en="How to learn fast" np="छिटो कसरी सिक्ने" /></Link>
          </>
        }
        side={
          <ul className="divide-y divide-fr-line">
            {LEVELS.map((l) => (
              <li key={l.id}>
                <Link to={`/levels/${l.id}`} className="flex items-center gap-4 py-3 hover:text-fr-link">
                  <span className="w-12 font-display text-2xl font-bold text-fr-link">{l.code}</span>
                  <span className="flex-1 text-[15px] font-semibold">{topicsOf(l).length ? <Bi en={`${topicsOf(l).length} topics ready`} np={`${topicsOf(l).length} विषय तयार`} /> : <Bi en="Plan and videos" np="योजना र भिडियो" />}</span>
                  <span className="text-fr-mute">›</span>
                </Link>
              </li>
            ))}
          </ul>
        }
      />

      <Band
        tone="white"
        title={{ en: 'TEF / TCF', np: 'TEF / TCF' }}
        sub={{ en: 'Everything about the French test for PR, in short chapters: format, scores, NCLC, CRS points and strategies for each skill.', np: 'PR का लागि फ्रेन्च परीक्षाबारे सबै, छोटा अध्यायमा: ढाँचा, अंक, NCLC, CRS अंक र हरेक सीपको रणनीति।' }}
        buttons={
          <>
            <Link to="/exam" className="btn btn-primary"><Bi en="Learn about the test" np="परीक्षाबारे जान्नुहोस्" /></Link>
            <Link to="/exam/scores" className="btn btn-secondary"><Bi en="Scores & NCLC" np="अंक र NCLC" /></Link>
          </>
        }
        side={
          <>
            <div className="mb-2 font-display text-lg font-bold"><Bi en="At a glance" np="एक नजरमा" /></div>
            <table className="w-full text-left text-[15px]">
              <tbody>
                {[
                  [<Bi en="Tests" np="परीक्षा" />, 'TEF Canada · TCF Canada'],
                  [<Bi en="Skills" np="सीप" />, '🎧 🗣️ 📖 ✍️'],
                  [<Bi en="Target" np="लक्ष्य" />, 'NCLC 7 × 4'],
                  [<Bi en="Time" np="समय" />, `TCF ${TCF.total} · TEF ${TEF.total}`],
                  [<Bi en="CRS bonus" np="CRS बोनस" />, '+25 / +50'],
                ].map(([a, b], i) => (
                  <tr key={i} className="border-t border-fr-line first:border-0">
                    <td className="py-2 pr-3 font-semibold text-fr-mute">{a}</td>
                    <td className="py-2">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        }
      />

      <Band
        tone="soft"
        title={{ en: 'Practice & Tools', np: 'अभ्यास र उपकरण' }}
        sub={{ en: 'Our own tools to make it stick: daily word review, exam-style practice, timed mock exams, notes and progress tracking.', np: 'सिकेको सम्झिराख्न हाम्रा आफ्नै उपकरण: दैनिक शब्द दोहोर्याइ, परीक्षा शैलीको अभ्यास, समय सहितको नमुना परीक्षा, नोट र प्रगति।' }}
        buttons={
          <>
            <Link to="/practice" className="btn btn-primary"><Bi en="Practise now" np="अहिले अभ्यास गर्नुहोस्" /></Link>
            <Link to="/tools/progress" className="btn btn-secondary bg-surface"><Bi en="My progress" np="मेरो प्रगति" /></Link>
          </>
        }
        side={
          <ul className="divide-y divide-fr-line">
            {[
              { to: '/words', icon: '⭐', t: { en: 'My words: daily review', np: 'मेरा शब्द: दैनिक दोहोर्याइ' } },
              { to: '/lists', icon: '📚', t: { en: 'Vocabulary bank (300+ words)', np: 'शब्द भण्डार (३००+ शब्द)' } },
              { to: '/practice/exam', icon: '🏁', t: { en: 'TEF / TCF exam simulator', np: 'TEF / TCF परीक्षा सिमुलेटर' } },
              { to: '/notes', icon: '📝', t: { en: 'Notes & links', np: 'नोट र लिङ्क' } },
              { to: '/tools/routine', icon: '⏰', t: { en: 'Daily study routine', np: 'दैनिक अध्ययन तालिका' } },
            ].map((x) => (
              <li key={x.to}>
                <Link to={x.to} className="flex items-center gap-3 py-2.5 hover:text-fr-link">
                  <span className="text-xl" aria-hidden="true">{x.icon}</span>
                  <span className="flex-1 font-semibold"><Bi en={x.t.en} np={x.t.np} /></span>
                  <span className="text-fr-mute">›</span>
                </Link>
              </li>
            ))}
          </ul>
        }
      />

      {/* How it works */}
      <section className="bg-surface">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
          <h2 className="text-center font-display text-3xl font-bold"><Bi en="How it works" np="यो कसरी काम गर्छ" /></h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { en: 'Start at A0 in “Learn by level”. Do not skip the sounds.', np: '"स्तरअनुसार सिक्ने" मा A0 बाट सुरु गर्नुहोस्। आवाज नछोड्नुहोस्।' },
              { en: 'Study one topic a day, in order. Press Next ❯.', np: 'हरेक दिन एउटा विषय क्रमैसँग पढ्नुहोस्। Next ❯ थिच्नुहोस्।' },
              { en: 'Type and check your own French on every topic, then do the quiz.', np: 'हरेक विषयमा फ्रेन्च टाइप गरी जाँच्नुहोस्, अनि क्विज गर्नुहोस्।' },
              { en: 'Take a mock exam every week and track your skills.', np: 'हरेक हप्ता नमुना परीक्षा दिनुहोस् र सीप ट्र्याक गर्नुहोस्।' },
            ].map((s, i) => (
              <li key={s.en} className="rounded-lg border border-fr-line p-4">
                <span className="grid size-9 place-items-center rounded-full bg-fr-blue font-bold text-white">{i + 1}</span>
                <p className="mt-3 text-[15px] leading-6"><BT t={s} /></p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  )
}
