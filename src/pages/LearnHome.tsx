// French Course › French Home (the first chapter, like "Java HOME" on W3Schools).
import { Link } from 'react-router-dom'
import { allLessons, course, findPath } from '../data/course'
import { getLesson } from '../data/lessons'
import { useStore } from '../lib/store'
import { Bi, T } from '../lib/i18n'
import { BT, DevGuide, DocPage, DocTitle, Example, ExLine, H2, Note, P, PrevNext, UL } from '../components/Doc'

export default function LearnHome() {
  const { progress } = useStore()
  const first = allLessons.find((p) => p.lesson)
  const last = progress.last ? findPath(progress.last.lessonId) : undefined

  return (
    <DocPage>
      <DocTitle
        eyebrow="A1 → B2 · NCLC 7 · TEF / TCF Canada"
        title={{ en: 'French Tutorial', np: 'फ्रेन्च पाठ' }}
        lead={{
          en: 'Learn French from zero to NCLC 7, the level you need for TEF / TCF Canada. No French knowledge needed: every explanation is in English and Nepali, and every French word has audio.',
          np: 'शून्यदेखि NCLC 7 सम्म फ्रेन्च सिक्नुहोस्, TEF / TCF Canada का लागि चाहिने स्तर। फ्रेन्च जान्नु पर्दैन: हरेक व्याख्या अंग्रेजी र नेपालीमा, र हरेक फ्रेन्च शब्दको आवाज छ।',
        }}
      />
      <div className="my-5 flex flex-wrap gap-2">
        {first && <Link to={`/lesson/${first.ref.id}`} className="btn btn-primary px-6 text-lg"><T k="startLearning" /></Link>}
        {last?.lesson && progress.last && (
          <Link to={`/lesson/${last.ref.id}#s-${progress.last.section}`} className="btn btn-secondary">
            <T k="continueLearning" />
          </Link>
        )}
      </div>
      <PrevNext />
      <Note tone="tip" label={<Bi en="New here? Start with the plan" np="नयाँ हुनुहुन्छ? योजनाबाट सुरु गर्नुहोस्" />}>
        <BT t={{ en: 'Your targets are NCLC 5 first, then NCLC 7. See what to learn first and the shortcuts for each level.', np: 'तपाईंको लक्ष्य पहिले NCLC 5, अनि NCLC 7। पहिले के सिक्ने र हरेक स्तरका छोटो बाटो हेर्नुहोस्।' }} />{' '}
        <Link to="/learn/fast-track" className="font-semibold text-fr-link hover:underline">⚡ <Bi en="Fast track: NCLC 5 → 7" np="छिटो बाटो: NCLC 5 → 7" /> ›</Link>
      </Note>

      <Example title={<Bi en="Your first French sentences" np="तपाईंका पहिला फ्रेन्च वाक्य" />}>
        <ExLine fr="Bonjour ! Je m'appelle Rupesh." t={{ en: 'Hello! My name is Rupesh.', np: 'नमस्ते! मेरो नाम रुपेश हो।' }} />
        <ExLine fr="Je viens du Népal." t={{ en: 'I come from Nepal.', np: 'म नेपालबाट आएको हुँ।' }} />
        <ExLine fr="J'apprends le français pour le Canada." t={{ en: 'I am learning French for Canada.', np: 'म क्यानडाका लागि फ्रेन्च सिक्दैछु।' }} />
      </Example>
      <DevGuide />
      <Note tone="tip"><BT t={{ en: 'Tap 🔊 to hear each sentence. Repeat it out loud: speaking from day one is the fastest way to learn.', np: 'हरेक वाक्य सुन्न 🔊 थिच्नुहोस्। ठूलो स्वरमा दोहोर्याउनुहोस्: पहिलो दिनदेखि बोल्नु सिक्ने सबैभन्दा छिटो तरिका हो।' }} /></Note>

      <H2 t={{ en: 'Learning by examples', np: 'उदाहरणबाट सिक्ने' }} />
      <P t={{ en: 'Every chapter follows the same pattern, so you always know what to do:', np: 'हरेक अध्याय उही ढाँचामा छ, त्यसैले के गर्ने सधैं थाहा हुन्छ:' }} />
      <UL items={[
        { en: 'A short explanation in simple English and Nepali.', np: 'सजिलो अंग्रेजी र नेपालीमा छोटो व्याख्या।' },
        { en: 'Example boxes: French words and sentences with audio, pronunciation and meaning.', np: 'उदाहरण बाकस: आवाज, उच्चारण र अर्थसहित फ्रेन्च शब्द र वाक्य।' },
        { en: 'Notes and tips that explain WHY French works this way.', np: 'फ्रेन्च किन यस्तो छ भनेर बुझाउने नोट र टिप्स।' },
        { en: '"Try it Yourself »": flashcards, quiz and spelling on exactly what you just learned.', np: '"आफैं प्रयास गर्नुहोस् »": भर्खर सिकेको कुरामा फ्ल्यासकार्ड, क्विज र हिज्जे।' },
        { en: 'An exercise at the end, then "Next ❯" to the next chapter.', np: 'अन्त्यमा अभ्यास, अनि अर्को अध्यायमा जान "Next ❯"।' },
      ]} />

      <H2 t={{ en: 'Course structure', np: 'कोर्सको संरचना' }} />
      <div className="my-4 overflow-x-auto rounded-lg border border-fr-line">
        <table className="w-full min-w-[28rem] text-left text-[15px]">
          <thead className="bg-fr-soft">
            <tr>
              <th className="px-3 py-2.5"><Bi en="Level" np="स्तर" /></th>
              <th className="px-3 py-2.5">NCLC</th>
              <th className="px-3 py-2.5"><Bi en="Units" np="एकाइ" /></th>
              <th className="px-3 py-2.5"><Bi en="Chapters ready" np="तयार अध्याय" /></th>
            </tr>
          </thead>
          <tbody>
            {course.map((l) => {
              const all = l.units.flatMap((u) => u.lessons)
              return (
                <tr key={l.id} className="border-t border-fr-line">
                  <td className="px-3 py-2.5 font-semibold">{l.code} · <Bi en={l.en} np={l.np} /></td>
                  <td className="px-3 py-2.5">{l.nclc}</td>
                  <td className="px-3 py-2.5"><Bi en={l.units.map((u) => u.en).join(', ')} np={l.units.map((u) => u.np).join(', ')} /></td>
                  <td className="px-3 py-2.5">{all.filter((r) => getLesson(r.id)).length} / {all.length}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <Note><BT t={{ en: 'Chapters marked "soon" in the menu are planned. The full plan is in the Syllabus chapter (next).', np: 'मेनुमा "soon" लेखिएका अध्याय योजनामा छन्। पूरा योजना Syllabus अध्यायमा छ (अर्को)।' }} /></Note>
    </DocPage>
  )
}
