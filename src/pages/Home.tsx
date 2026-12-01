/* oxlint-disable react/jsx-key -- table rows below are plain data arrays; the Table component adds keys when rendering */
// Home (W3Schools-style landing): a dark hero, then one band per subject with a short pitch,
// two clear buttons and an example on the side. No dashboard clutter: progress lives in Practice & Tools.
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { allLessons, findPath } from '../data/course'
import { TCF, TEF } from '../data/exam'
import { useStore } from '../lib/store'
import { Bi } from '../lib/i18n'
import { BT, ExLine, type Text } from '../components/Doc'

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
  const first = allLessons.find((p) => p.lesson)
  const last = progress.last ? findPath(progress.last.lessonId) : undefined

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
            {last?.lesson && progress.last ? (
              <Link to={`/lesson/${last.ref.id}#s-${progress.last.section}`} className="btn btn-primary min-h-12 px-6 text-lg">
                <Bi en="Continue learning »" np="सिकाइ जारी राख्नुहोस् »" />
              </Link>
            ) : (
              first && <Link to="/learn" className="btn btn-primary min-h-12 px-6 text-lg"><Bi en="Start the French course »" np="फ्रेन्च कोर्स सुरु गर्नुहोस् »" /></Link>
            )}
            <Link to="/tools" className="btn min-h-12 bg-white/10 px-6 text-white hover:bg-white/20"><Bi en="How to use this site" np="यो साइट कसरी प्रयोग गर्ने" /></Link>
          </div>
          <p className="mt-5 text-sm">
            <Link to="/exam/3-months" className="font-semibold text-white/90 underline-offset-4 hover:underline">
              📅 <Bi en="Test in 3 months? Follow the 3-month TEF / TCF plan ›" np="३ महिनामा परीक्षा? ३ महिनाको TEF / TCF योजना पछ्याउनुहोस् ›" />
            </Link>
          </p>
          {last?.lesson && (
            <p className="mt-2 text-sm text-white/70">
              <Bi en="Last chapter:" np="अन्तिम अध्याय:" /> {last.level.code} · <Bi en={last.ref.en} np={last.ref.np} />
            </p>
          )}
        </div>
      </section>

      <Band
        tone="soft"
        title={{ en: 'TEF / TCF', np: 'TEF / TCF' }}
        sub={{ en: 'Everything about the French test for PR, in short chapters: format, scores, NCLC, CRS points and strategies for each skill.', np: 'PR का लागि फ्रेन्च परीक्षाबारे सबै, छोटा अध्यायमा: ढाँचा, अंक, NCLC, CRS अंक र हरेक सीपको रणनीति।' }}
        buttons={
          <>
            <Link to="/exam" className="btn btn-primary"><Bi en="Learn about the test" np="परीक्षाबारे जान्नुहोस्" /></Link>
            <Link to="/exam/scores" className="btn btn-secondary bg-surface"><Bi en="Scores & NCLC" np="अंक र NCLC" /></Link>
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
        tone="white"
        title={{ en: 'French Course', np: 'फ्रेन्च कोर्स' }}
        sub={{ en: 'A step-by-step syllabus from zero to NCLC 7. One topic per page, with examples you can hear and "Try it Yourself" practice.', np: 'शून्यदेखि NCLC 7 सम्मको चरणबद्ध पाठ्यक्रम। प्रति पेज एउटा विषय, सुन्न मिल्ने उदाहरण र "आफैं प्रयास" अभ्यास।' }}
        buttons={
          <>
            <Link to="/learn" className="btn btn-primary"><Bi en="Start learning" np="सिक्न सुरु गर्नुहोस्" /></Link>
            <Link to="/learn/syllabus" className="btn btn-secondary"><Bi en="See the syllabus" np="पाठ्यक्रम हेर्नुहोस्" /></Link>
          </>
        }
        side={
          <>
            <div className="mb-1 font-display text-lg font-bold"><Bi en="Example" np="उदाहरण" /></div>
            <ExLine fr="Bonjour ! Je m'appelle Rupesh." t={{ en: 'Hello! My name is Rupesh.', np: 'नमस्ते! मेरो नाम रुपेश हो।' }} />
            <ExLine fr="J'ai trente ans." t={{ en: "I'm thirty years old.", np: 'म तीस वर्षको भएँ।' }} />
            <ExLine fr="J'habite au Canada." t={{ en: 'I live in Canada.', np: 'म क्यानडामा बस्छु।' }} />
            <Link to="/learn" className="btn btn-primary mt-3 text-sm"><Bi en="Try it Yourself »" np="आफैं प्रयास गर्नुहोस् »" /></Link>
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
              { to: '/practice?scope=all&mode=mock', icon: '⏱️', t: { en: 'Timed mock exam', np: 'समय सहितको नमुना परीक्षा' } },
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
              { en: 'Read the TEF / TCF chapters once to know your goal.', np: 'लक्ष्य थाहा पाउन TEF / TCF अध्याय एक पटक पढ्नुहोस्।' },
              { en: 'Study one French chapter a day, in order. Press Next ❯.', np: 'हरेक दिन एउटा फ्रेन्च अध्याय क्रमैसँग पढ्नुहोस्। Next ❯ थिच्नुहोस्।' },
              { en: '“Try it Yourself” after each section, then review your words.', np: 'हरेक खण्डपछि "आफैं प्रयास", अनि शब्द दोहोर्याउनुहोस्।' },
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
