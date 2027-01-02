// Practice & Tools › "How to use this site" and "Daily study routine" (docs chapters).
import { Link, useLocation } from 'react-router-dom'
import { weeklyRhythm } from '../data/syllabus'
import { Bi } from '../lib/i18n'
import { Cell, BT, DocPage, DocTitle, Example, H2, Note, P, PrevNext, UL, type Text } from '../components/Doc'

function Steps({ items }: { items: (Text & { title: Text; to?: string; cta?: Text })[] }) {
  return (
    <ol className="my-4 space-y-3">
      {items.map((s, i) => (
        <li key={s.title.en} className="flex gap-4 rounded-lg border border-fr-line p-4">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-fr-blue font-bold text-white">{i + 1}</span>
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold"><Bi en={s.title.en} np={s.title.np} /></h3>
            <p className="mt-0.5 text-[15px] leading-7"><BT t={s} /></p>
            {s.to && s.cta && <Link to={s.to} className="mt-1 inline-block text-sm font-semibold text-fr-link hover:underline"><Bi en={s.cta.en} np={s.cta.np} /> ›</Link>}
          </div>
        </li>
      ))}
    </ol>
  )
}

function HowToUse() {
  return (
    <>
      <DocTitle
        title={{ en: 'How to use this site', np: 'यो साइट कसरी प्रयोग गर्ने' }}
        lead={{ en: 'A 5-minute guide to using the platform like a professional learner: what each part is for, in what order to use it, and the habits that get you to NCLC 7.', np: 'पेशेवर विद्यार्थीझैं प्लेटफर्म प्रयोग गर्ने ५ मिनेटको गाइड: हरेक भाग केका लागि, कुन क्रममा प्रयोग गर्ने, र NCLC 7 पुर्‍याउने बानी।' }}
      />
      <PrevNext />

      <H2 t={{ en: 'The 3 parts of this site', np: 'यो साइटका ३ भाग' }} />
      <div className="my-4 overflow-x-auto rounded-lg border border-fr-line">
        <table className="stack-phone w-full min-w-[30rem] text-left text-[15px]">
          <thead className="bg-fr-soft">
            <tr>
              <th className="px-3 py-2.5"><Bi en="Part" np="भाग" /></th>
              <th className="px-3 py-2.5"><Bi en="What it is for" np="केका लागि" /></th>
              <th className="px-3 py-2.5"><Bi en="When" np="कहिले" /></th>
            </tr>
          </thead>
          <tbody>
            {[
              { to: '/exam', name: '🍁 TEF / TCF', what: { en: 'Understand the exam: format, scores, strategies.', np: 'परीक्षा बुझ्ने: ढाँचा, अंक, रणनीति।' }, when: { en: 'Read once now; review monthly.', np: 'अहिले एक पटक; हरेक महिना दोहोर्याउने।' } },
              { to: '/learn', name: '📘 French Course', what: { en: 'Learn French step by step, chapter by chapter.', np: 'अध्याय-अध्याय गरी चरणबद्ध फ्रेन्च सिक्ने।' }, when: { en: 'Every day: one chapter or one section.', np: 'हरेक दिन: एउटा अध्याय वा खण्ड।' } },
              { to: '/tools', name: '🧰 Practice & Tools', what: { en: 'Review words, practise, mock exams, notes, progress.', np: 'शब्द दोहोर्याउने, अभ्यास, नमुना परीक्षा, नोट, प्रगति।' }, when: { en: 'Every day after the lesson; mock exam weekly.', np: 'हरेक दिन पाठपछि; नमुना परीक्षा हप्तामा।' } },
            ].map((r) => (
              <tr key={r.to} className="border-t border-fr-line align-top">
                <td className="whitespace-nowrap px-3 py-2.5 font-semibold"><Link to={r.to} className="text-fr-link hover:underline">{r.name}</Link></td>
                <td className="px-3 py-2.5"><BT t={r.what} /></td>
                <td className="px-3 py-2.5"><Cell label={<Bi en="When" np="कहिले" />}><BT t={r.when} /></Cell></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <H2 t={{ en: 'Step by step', np: 'चरणबद्ध' }} />
      <Steps
        items={[
          { title: { en: 'Choose your language', np: 'भाषा छान्नुहोस्' }, en: 'Top bar: EN (English), ने (Nepali) or EN+ने (both). 🐢 makes French audio slower. ⚙️ Settings lets you hide English or Nepali to test yourself.', np: 'माथिको पट्टी: EN (अंग्रेजी), ने (नेपाली) वा EN+ने (दुवै)। 🐢 ले फ्रेन्च आवाज बिस्तारै बनाउँछ। ⚙️ सेटिङमा आफैं जाँच्न अंग्रेजी वा नेपाली लुकाउन सकिन्छ।' },
          { title: { en: 'Follow the French Course in order', np: 'French Course क्रमैसँग पछ्याउनुहोस्' }, en: 'Open the course and press Next ❯ at the bottom of each page. The left menu (☰ on phones) shows where you are. Don’t skip chapters: each one builds on the last.', np: 'कोर्स खोलेर हरेक पेजको तल Next ❯ थिच्नुहोस्। बायाँ मेनु (फोनमा ☰) ले तपाईं कहाँ हुनुहुन्छ देखाउँछ। अध्याय नछोड्नुहोस्: हरेक अघिल्लोमा आधारित छ।', to: '/learn', cta: { en: 'Open French Course', np: 'French Course खोल्नुहोस्' } },
          { title: { en: 'Read, listen, repeat, then "Try it Yourself »"', np: 'पढ्ने, सुन्ने, दोहोर्याउने, अनि "आफैं प्रयास"' }, en: 'In every section: read the explanation, tap 🔊 on each word and repeat it out loud, then press "Try it Yourself »" for flashcards, a quiz and spelling. Finish with the Exercise at the end of the chapter.', np: 'हरेक खण्डमा: व्याख्या पढ्नुहोस्, हरेक शब्दमा 🔊 थिचेर ठूलो स्वरमा दोहोर्याउनुहोस्, अनि फ्ल्यासकार्ड, क्विज र हिज्जेका लागि "आफैं प्रयास" थिच्नुहोस्। अध्यायको अन्त्यमा अभ्यास गर्नुहोस्।' },
          { title: { en: 'Save hard words and review them daily', np: 'गाह्रो शब्द सेभ गरी दिनहुँ दोहोर्याउनुहोस्' }, en: 'Tap ☆ next to any word. "My words" shows exactly which words to review today (spaced repetition: easy words come back less often). Word lists let you tick words you know.', np: 'कुनै पनि शब्दको छेउमा ☆ थिच्नुहोस्। "मेरा शब्द" ले आज कुन शब्द दोहोर्याउने ठ्याक्कै देखाउँछ। शब्द सूचीमा आउने शब्दमा चिनो लगाउन सकिन्छ।', to: '/words', cta: { en: 'Open My words', np: 'मेरा शब्द खोल्नुहोस्' } },
          { title: { en: 'Practise like the exam', np: 'परीक्षा जस्तै अभ्यास गर्नुहोस्' }, en: 'In the Practice hub choose what (a lesson, a level, everything, your mistakes) and how (listening, spelling, mock exam…). Every wrong answer goes to "My mistakes" until you get it right twice.', np: 'अभ्यास केन्द्रमा के (पाठ, स्तर, सबै, गल्ती) र कसरी (सुनाइ, हिज्जे, नमुना परीक्षा…) छान्नुहोस्। हरेक गलत उत्तर दुई पटक सही नभएसम्म "मेरा गल्ती" मा रहन्छ।', to: '/practice', cta: { en: 'Open Practice hub', np: 'अभ्यास केन्द्र खोल्नुहोस्' } },
          { title: { en: 'Take notes and save useful links', np: 'नोट लेख्नुहोस् र काम लाग्ने लिङ्क सेभ गर्नुहोस्' }, en: 'Press 📝 Notes in any chapter to write in your own words (English, Nepali or French). Save videos or articles with 🔗 Links. Export all notes from the Notes page.', np: 'कुनै पनि अध्यायमा 📝 नोट थिचेर आफ्नै शब्दमा लेख्नुहोस्। भिडियो वा लेख 🔗 लिङ्कमा सेभ गर्नुहोस्। Notes पेजबाट सबै नोट निर्यात गर्न सकिन्छ।', to: '/notes', cta: { en: 'Open Notes', np: 'नोट खोल्नुहोस्' } },
          { title: { en: 'Speak out loud and get a score 🎤', np: 'ठूलो स्वरमा बोल्नुहोस् र अंक पाउनुहोस् 🎤' }, en: 'Every word table has a 🎤 button next to 🔊: listen, then say the word. The browser writes what it heard and gives a score (works in Chrome, Edge and Android; allow the microphone). Practice › Speak does the same for a whole lesson and counts as your Speaking skill.', np: 'हरेक शब्द तालिकामा 🔊 छेउमा 🎤 बटन छ: सुन्नुहोस्, अनि शब्द भन्नुहोस्। ब्राउजरले के सुन्यो लेख्छ र अंक दिन्छ (Chrome, Edge र Android मा चल्छ; माइक्रोफोन अनुमति दिनुहोस्)। Practice › Speak ले पूरा पाठका लागि यही गर्छ र तपाईंको बोलाइ सीपमा गनिन्छ।', to: '/practice?scope=all&mode=speak', cta: { en: 'Practise speaking', np: 'बोल्ने अभ्यास' } },
          { title: { en: 'Check your progress weekly and back it up', np: 'हप्तामा प्रगति हेर्नुहोस् र ब्याकअप लिनुहोस्' }, en: 'My progress shows your streak, exam skills and next steps. Everything is saved on this device only: use ⚙️ Settings → Download backup to move to another phone or computer.', np: 'मेरो प्रगतिले लगातार दिन, परीक्षाका सीप र अर्को काम देखाउँछ। सबै यही डिभाइसमा मात्र सेभ हुन्छ: अर्को फोन वा कम्प्युटरमा लैजान ⚙️ सेटिङ → ब्याकअप डाउनलोड।', to: '/tools/progress', cta: { en: 'Open My progress', np: 'मेरो प्रगति खोल्नुहोस्' } },
          { title: { en: 'Install it on your phone', np: 'फोनमा इन्स्टल गर्नुहोस्' }, en: 'iPhone: Safari → Share → Add to Home Screen. Android: Chrome menu → Install app. It opens like an app and works offline.', np: 'iPhone: Safari → Share → Add to Home Screen। Android: Chrome मेनु → Install app। एप जस्तै खुल्छ र इन्टरनेट बिना पनि चल्छ।' },
        ]}
      />
      <Note tone="tip" label={<Bi en="Habits of successful learners" np="सफल विद्यार्थीका बानी" />}>
        <ul className="list-disc space-y-1 pl-5">
          <li><BT t={{ en: 'Study a little every day (20–60 min) instead of a lot once a week.', np: 'हप्तामा एक पटक धेरैभन्दा हरेक दिन थोरै (२०–६० मिनेट) पढ्नुहोस्।' }} /></li>
          <li><BT t={{ en: 'Always speak out loud. Silent study is slow.', np: 'सधैं ठूलो स्वरमा बोल्नुहोस्। मनमनै पढ्नु ढिलो हुन्छ।' }} /></li>
          <li><BT t={{ en: 'Do a timed mock exam every week from B1 onward.', np: 'B1 देखि हरेक हप्ता समय सहितको नमुना परीक्षा दिनुहोस्।' }} /></li>
        </ul>
      </Note>
    </>
  )
}

function Routine() {
  const week: (Text & { day: Text })[] = [
    { day: { en: 'Mon–Fri', np: 'सोम–शुक्र' }, en: 'Daily hour: new chapter section + review + listening + output (see table above).', np: 'दैनिक एक घण्टा: नयाँ खण्ड + दोहोर्याइ + सुनाइ + प्रयोग (माथिको तालिका)।' },
    { day: { en: 'Saturday', np: 'शनिबार' }, en: 'Write one text for the exam (TCF task / TEF section) and correct it with the checklist.', np: 'परीक्षाका लागि एउटा लेख लेख्नुहोस् (TCF काम / TEF खण्ड) र सूचीले सच्याउनुहोस्।' },
    { day: { en: 'Sunday', np: 'आइतबार' }, en: 'Review the week’s Key points, then one timed mock exam or listening practice. Rest the brain the rest of the day.', np: 'हप्ताका मुख्य कुरा दोहोर्याउनुहोस्, अनि एउटा समय सहितको नमुना परीक्षा वा सुनाइ अभ्यास।' },
  ]
  return (
    <>
      <DocTitle title={{ en: 'Daily study routine', np: 'दैनिक अध्ययन तालिका' }} lead={{ en: 'The simplest routine that works: one focused hour, 5–6 days a week.', np: 'काम गर्ने सबैभन्दा सजिलो तालिका: हप्तामा ५–६ दिन, एक घण्टा ध्यान दिएर।' }} />
      <PrevNext />
      <H2 t={{ en: 'Your daily hour', np: 'तपाईंको दैनिक एक घण्टा' }} />
      <div className="my-4 overflow-hidden rounded-lg border border-fr-line">
        {weeklyRhythm.map((r) => (
          <div key={r.en} className="flex items-start gap-3 border-t border-fr-line px-3 py-2.5 first:border-0">
            <span className="w-14 shrink-0 font-semibold">{r.min} min</span>
            <span className="text-[15px]">{r.icon} <BT t={r} /></span>
          </div>
        ))}
      </div>
      <Note tone="tip"><BT t={{ en: 'Short on time? Do 10 minutes of word review and 10 minutes of listening. Never skip two days in a row.', np: 'समय छैन? १० मिनेट शब्द दोहोर्याइ र १० मिनेट सुनाइ गर्नुहोस्। लगातार दुई दिन नछोड्नुहोस्।' }} /></Note>
      <H2 t={{ en: 'Your week', np: 'तपाईंको हप्ता' }} />
      <Example title={<Bi en="Weekly plan" np="साप्ताहिक योजना" />}>
        {week.map((w) => (
          <div key={w.day.en} className="flex gap-3 border-b border-fr-line py-2 last:border-0">
            <span className="w-24 shrink-0 font-semibold"><Bi en={w.day.en} np={w.day.np} /></span>
            <span className="text-[15px]"><BT t={w} /></span>
          </div>
        ))}
      </Example>
      <H2 t={{ en: 'Every month', np: 'हरेक महिना' }} />
      <UL items={[
        { en: 'Take the level test of the stage you are in. 70% or more = keep going.', np: 'आफू भएको चरणको स्तर परीक्षा दिनुहोस्। ७०% वा बढी = अघि बढ्नुहोस्।' },
        { en: 'Record yourself speaking for 2 minutes and compare with last month.', np: '२ मिनेट बोलेको रेकर्ड गरी अघिल्लो महिनासँग तुलना गर्नुहोस्।' },
        { en: 'Tick what you mastered in the Syllabus.', np: 'सिकेका कुरामा पाठ्यक्रममा चिनो लगाउनुहोस्।' },
      ]} />
      <P t={{ en: 'Open the Syllabus to see what to study in each stage.', np: 'हरेक चरणमा के पढ्ने हेर्न पाठ्यक्रम खोल्नुहोस्।' }} />
      <Link to="/learn/syllabus" className="btn btn-primary"><Bi en="Open the Syllabus »" np="पाठ्यक्रम खोल्नुहोस् »" /></Link>
    </>
  )
}

export default function ToolsPage() {
  const { pathname } = useLocation()
  return (
    <DocPage>
      {pathname.startsWith('/tools/routine') ? <Routine /> : <HowToUse />}
      <PrevNext />
    </DocPage>
  )
}
