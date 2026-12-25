/* oxlint-disable react/jsx-key -- table rows below are plain data arrays; the Table component adds keys when rendering */
// TEF / TCF tutorial: one short chapter per page (W3Schools-style). Order comes from data/sections.ts.
import type { ReactNode } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { CHECKLIST, FAQ, PHRASES, SKILL_META, STRATEGIES, TCF, TCF_NCLC, TEF, type ExamPart } from '../data/exam'
import { ELIMINATION, GOLDEN_RULES, SKILL_TIPS, TIME_BUDGET } from '../data/examTips'
import { BT, DocPage, DocTitle, Example, ExLine, H2, Note, P, PrevNext, TryIt, UL, type Text } from '../components/Doc'
import { Bi } from '../lib/i18n'
import Icon from '../components/Icon'

const IRCC = 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html'

function Official() {
  return (
    <Note tone="warn">
      <BT t={{ en: 'Formats, scores and rules can change. Always confirm on the official websites before you book or apply.', np: 'ढाँचा, अंक र नियम बदलिन सक्छन्। बुक वा आवेदन गर्नुअघि सधैं आधिकारिक वेबसाइटमा पुष्टि गर्नुहोस्।' }} />
      <span className="mt-1 flex flex-wrap gap-x-4 font-semibold">
        <a className="inline-flex items-center gap-1 text-fr-link hover:underline" href={IRCC} target="_blank" rel="noopener noreferrer">IRCC <Icon name="external" className="size-3.5" /></a>
        <a className="inline-flex items-center gap-1 text-fr-link hover:underline" href={TCF.url} target="_blank" rel="noopener noreferrer">TCF Canada <Icon name="external" className="size-3.5" /></a>
        <a className="inline-flex items-center gap-1 text-fr-link hover:underline" href={TEF.url} target="_blank" rel="noopener noreferrer">TEF Canada <Icon name="external" className="size-3.5" /></a>
      </span>
    </Note>
  )
}

/** Simple bordered table (W3Schools style). */
function Table({ head, rows, highlight }: { head: ReactNode[]; rows: ReactNode[][]; highlight?: number }) {
  return (
    <div className="my-4 overflow-x-auto rounded-lg border border-fr-line">
      <table className="w-full min-w-[28rem] border-collapse text-left text-[15px]">
        {head.some((h) => h !== '') && <thead className="bg-fr-soft"><tr>{head.map((h, i) => <th key={i} className="px-3 py-2.5 font-bold">{h}</th>)}</tr></thead>}
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={`border-t border-fr-line ${i === highlight ? 'bg-fr-blue/10 font-semibold' : i % 2 ? 'bg-fr-soft/40' : ''}`}>
              {r.map((c, j) => <td key={j} className="px-3 py-2.5 align-top">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function TrapGrid({ traps }: { traps: NonNullable<(typeof SKILL_TIPS)['listening']['traps']> }) {
  return (
    <div className="my-4 grid gap-3 sm:grid-cols-2">
      {traps.map((t, i) => (
        <div key={t.name.en} className="rounded-lg border border-fr-line p-4">
          <div className="font-semibold">🪤 {i + 1}. <Bi en={t.name.en} np={t.name.np} /></div>
          {t.signal !== '—' && <div className="mt-1 rounded bg-fr-soft px-2 py-1 font-mono text-xs text-fr-link" lang="fr">{t.signal}</div>}
          <p className="mt-2 text-[15px] leading-6"><BT t={t.t} /></p>
        </div>
      ))}
    </div>
  )
}

const skillName = (s: ExamPart['skill']) => <>{SKILL_META[s].icon} <Bi en={SKILL_META[s].en} np={SKILL_META[s].np} /></>

function TestFormat({ test }: { test: typeof TCF }) {
  return (
    <>
      <Table
        head={[<Bi en="Part" np="भाग" />, <Bi en="Time" np="समय" />, <Bi en="Format" np="ढाँचा" />, <Bi en="Score" np="अंक" />]}
        rows={test.parts.map((p) => [<span className="whitespace-nowrap font-semibold">{skillName(p.skill)}</span>, <span className="whitespace-nowrap">{p.time}</span>, <BT t={p.format} className="text-sm" />, <span className="whitespace-nowrap text-sm">{p.score}</span>])}
      />
      {test.parts.filter((p) => p.tasks).map((p) => (
        <section key={p.skill}>
          <H2 t={{ en: `${SKILL_META[p.skill].en} tasks`, np: `${SKILL_META[p.skill].np}का काम` }} />
          {p.tasks!.map((t) => (
            <div key={t.title.en} className="my-3">
              <h3 className="font-semibold"><Bi en={t.title.en} np={t.title.np} /></h3>
              <p className="text-[15px] leading-7"><BT t={t} /></p>
            </div>
          ))}
        </section>
      ))}
    </>
  )
}

function SkillChapter({ skill }: { skill: ExamPart['skill'] }) {
  const s = STRATEGIES[skill]
  const pro = SKILL_TIPS[skill]
  const m = SKILL_META[skill]
  const tcf = TCF.parts.find((p) => p.skill === skill)!
  const tef = TEF.parts.find((p) => p.skill === skill)!
  const phraseGroups = skill === 'writing' ? ['structure', 'letters', 'opinion'] : skill === 'speaking' ? ['yourself', 'questions', 'opinion', 'persuade'] : []
  return (
    <>
      <DocTitle title={{ en: m.en, np: m.np }} fr={m.fr.split(' (')[0]} lead={{ en: `How the ${m.en.toLowerCase()} part works in each test, and the strategies that raise your score.`, np: `हरेक परीक्षामा ${m.np} भाग कसरी हुन्छ, र अंक बढाउने रणनीति।` }} />
      <PrevNext />
      <H2 t={{ en: 'What is tested', np: 'के जाँचिन्छ' }} />
      <Table
        head={['', <Bi en="Time" np="समय" />, <Bi en="Format" np="ढाँचा" />]}
        rows={[
          [<b>TCF Canada</b>, tcf.time, <BT t={tcf.format} className="text-sm" />],
          [<b>TEF Canada</b>, tef.time, <BT t={tef.format} className="text-sm" />],
        ]}
      />
      <H2 t={{ en: 'Strategies that work', np: 'काम गर्ने रणनीति' }} />
      <ol className="my-3 list-decimal space-y-2 pl-6 text-[16px] leading-7 marker:font-bold marker:text-fr-blue">
        {s.tips.map((t) => <li key={t.en}><BT t={t} /></li>)}
      </ol>

      <H2 t={{ en: 'Step-by-step method', np: 'चरणबद्ध विधि' }} />
      {pro.method.map((m) => (
        <div key={m.title.en} className="my-4 rounded-lg border border-fr-line">
          <h3 className="border-b border-fr-line bg-fr-soft px-4 py-2.5 font-semibold"><Bi en={m.title.en} np={m.title.np} /></h3>
          <ol className="space-y-2 p-4">
            {m.steps.map((st, i) => (
              <li key={st.en} className="flex gap-3 text-[15px] leading-7">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-fr-blue text-sm font-bold text-white">{i + 1}</span>
                <BT t={st} />
              </li>
            ))}
          </ol>
        </div>
      ))}

      {pro.traps && (
        <>
          <H2 t={{ en: 'The traps examiners set', np: 'परीक्षकले राख्ने जाल' }} />
          <P t={{ en: 'Wrong answers are not random: they are built on these 8 tricks. Learn the signal words and you will see the trap coming.', np: 'गलत उत्तर अनियमित हुँदैनन्: यी ८ तरिकामा बनाइन्छन्। संकेत शब्द सिक्नुहोस्, जाल पहिल्यै देखिन्छ।' }} />
          <TrapGrid traps={pro.traps} />
        </>
      )}

      {pro.criteria && (
        <>
          <H2 t={{ en: 'What the examiner marks', np: 'परीक्षकले के जाँच्छन्' }} />
          <Table
            head={[<Bi en="Criterion" np="मापदण्ड" />, <Bi en="What earns points" np="केमा अंक पाइन्छ" />]}
            rows={pro.criteria.map((c) => [<b className="whitespace-nowrap"><Bi en={c.name.en} np={c.name.np} /></b>, <BT t={c.t} className="text-sm" />])}
          />
        </>
      )}

      <Note tone="tip" label={<Bi en="Score boosters" np="अंक बढाउने उपाय" />}>
        <ul className="list-disc space-y-1 pl-5">{pro.boosters.map((x) => <li key={x.en}><BT t={x} /></li>)}</ul>
      </Note>
      <Note tone="warn" label={<Bi en="Common mistakes" np="सामान्य गल्ती" />}>
        <ul className="list-disc space-y-1 pl-5">{s.mistakes.map((x) => <li key={x.en}><BT t={x} /></li>)}</ul>
      </Note>
      {phraseGroups.length > 0 && (
        <>
          <H2 t={{ en: 'Useful phrases', np: 'काम लाग्ने वाक्यांश' }} />
          {PHRASES.filter((g) => phraseGroups.includes(g.id)).map((g) => (
            <Example key={g.id} title={<>{g.icon} <Bi en={g.title.en} np={g.title.np} /></>}>
              {g.items.map((p) => <ExLine key={p.fr} fr={p.fr} t={p} />)}
            </Example>
          ))}
        </>
      )}

      <H2 t={{ en: 'Practise it now', np: 'अहिल्यै अभ्यास गर्नुहोस्' }} />
      <div className="my-3 grid gap-3 sm:grid-cols-2">
        <Link to={`/practice/exam?skill=${skill}`} className="rounded-lg border-2 border-fr-line p-4 transition hover:border-fr-blue">
          <div className="font-semibold">🎓 <Bi en="Training mode" np="तालिम मोड" /></div>
          <div className="text-sm text-fr-mute"><Bi stack en="Exam-style tasks with an explanation after each answer." np="हरेक उत्तरपछि व्याख्यासहित परीक्षा शैलीका काम।" /></div>
        </Link>
        <Link to={`/practice/exam?skill=${skill}&mode=exam`} className="rounded-lg border-2 border-fr-line p-4 transition hover:border-fr-blue">
          <div className="font-semibold">⏱️ <Bi en="Exam conditions" np="परीक्षाको अवस्था" /></div>
          <div className="text-sm text-fr-mute"><Bi stack en="Strict timer, no help, estimated NCLC at the end." np="कडा समय, सहयोग बिना, अन्त्यमा अनुमानित NCLC।" /></div>
        </Link>
      </div>
      <TryIt to={s.practice.to} label={<><Bi en="Extra drill »" np="थप अभ्यास »" /> <span className="text-sm font-normal opacity-90">({s.practice.label.en})</span></>} />
    </>
  )
}

const CHAPTERS: Record<string, () => ReactNode> = {
  home: () => (
    <>
      <DocTitle
        eyebrow="Express Entry · CEC"
        title={{ en: 'TEF / TCF Tutorial', np: 'TEF / TCF पाठ' }}
        lead={{ en: 'To get extra points for Canada PR with French, you must pass TEF Canada or TCF Canada. This tutorial explains both tests in short, clear chapters: format, scores, strategies and test day.', np: 'फ्रेन्चबाट क्यानडा PR मा थप अंक पाउन TEF Canada वा TCF Canada पास गर्नुपर्छ। यो पाठले दुवै परीक्षा छोटा, स्पष्ट अध्यायमा बुझाउँछ: ढाँचा, अंक, रणनीति र परीक्षाको दिन।' }}
      />
      <PrevNext />
      <Example title={<Bi en="At a glance" np="एक नजरमा" />}>
        <Table
          head={['', '']}
          rows={[
            [<b><Bi en="Accepted tests" np="मान्य परीक्षा" /></b>, 'TEF Canada · TCF Canada'],
            [<b><Bi en="Skills tested" np="जाँचिने सीप" /></b>, <>🎧 🗣️ 📖 ✍️ <Bi en="Listening, Speaking, Reading, Writing" np="सुनाइ, बोलाइ, पढाइ, लेखाइ" /></>],
            [<b><Bi en="Your target" np="तपाईंको लक्ष्य" /></b>, <Bi en="NCLC 7 in each of the 4 skills" np="चारै सीपमा NCLC 7" />],
            [<b><Bi en="Total time" np="जम्मा समय" /></b>, `TCF ${TCF.total} · TEF ${TEF.total}`],
            [<b><Bi en="Results valid" np="नतिजा मान्य" /></b>, <Bi en="2 years for IRCC" np="IRCC का लागि २ वर्ष" />],
          ]}
        />
      </Example>
      <Note>
        <BT t={{ en: 'Only the "Canada" versions count for PR: TEF Canada and TCF Canada. Other versions (for example TCF Tout public) are not accepted.', np: 'PR का लागि "Canada" संस्करण मात्र मान्य: TEF Canada र TCF Canada। अरू संस्करण (जस्तै TCF Tout public) मान्य हुँदैन।' }} />
      </Note>
      <H2 t={{ en: 'How to use this tutorial', np: 'यो पाठ कसरी प्रयोग गर्ने' }} />
      <UL items={[
        { en: 'Read the chapters in order with the Next ❯ button (about 30 minutes in total).', np: 'Next ❯ थिचेर अध्याय क्रमैसँग पढ्नुहोस् (जम्मा करिब ३० मिनेट)।' },
        { en: 'Come back to the Skills chapters every month as your French improves.', np: 'फ्रेन्च सुध्रँदै जाँदा हरेक महिना सीपका अध्यायमा फर्कनुहोस्।' },
        { en: 'Learn the French itself in the French Course; train in Practice & Tools.', np: 'फ्रेन्च आफैं French Course मा सिक्नुहोस्; अभ्यास Practice & Tools मा गर्नुहोस्।' },
      ]} />
    </>
  ),
  why: () => (
    <>
      <DocTitle title={{ en: 'Why French for PR', np: 'PR का लागि किन फ्रेन्च' }} lead={{ en: 'Good French can add many CRS points and open special Express Entry draws.', np: 'राम्रो फ्रेन्चले धेरै CRS अंक थप्न र विशेष Express Entry ड्र खोल्न सक्छ।' }} />
      <PrevNext />
      <H2 t={{ en: '1. Bonus CRS points', np: '१. थप CRS अंक' }} />
      <P t={{ en: 'NCLC 7 or higher in all four French skills gives you extra points: 50 points if your English is CLB 5 or higher, 25 points if your English is CLB 4 or lower.', np: 'फ्रेन्चका चारै सीपमा NCLC 7 वा माथि भए थप अंक: अंग्रेजी CLB 5 वा माथि भए ५०, CLB 4 वा तल भए २५।' }} />
      <H2 t={{ en: '2. French-language draws', np: '२. फ्रेन्च भाषा ड्र' }} />
      <P t={{ en: 'IRCC holds Express Entry draws only for candidates with strong French (NCLC 7+ in all four skills). Their CRS cut-off is often much lower than in general draws.', np: 'IRCC ले राम्रो फ्रेन्च (चारै सीपमा NCLC 7+) भएका उम्मेदवारका लागि मात्र ड्र गर्छ। यसको CRS कट-अफ प्रायः सामान्य ड्रभन्दा धेरै कम हुन्छ।' }} />
      <H2 t={{ en: '3. CEC language minimum', np: '३. CEC भाषाको न्यूनतम' }} />
      <P t={{ en: 'For the Canadian Experience Class your first official language needs NCLC 7 (TEER 0–1 jobs) or NCLC 5 (TEER 2–3 jobs). French can be that language, and English your second.', np: 'Canadian Experience Class मा पहिलो आधिकारिक भाषामा NCLC 7 (TEER 0–1) वा NCLC 5 (TEER 2–3) चाहिन्छ। फ्रेन्च पहिलो र अंग्रेजी दोस्रो हुन सक्छ।' }} />
      <Official />
    </>
  ),
  tcf: () => (
    <>
      <DocTitle title={{ en: 'TCF Canada format', np: 'TCF Canada ढाँचा' }} fr="Test de connaissance du français" lead={{ en: `Run by ${TCF.by}. Four parts, about ${TCF.total} in total. Listening and reading questions get harder as you go.`, np: `${TCF.by} ले सञ्चालन गर्छ। चार भाग, जम्मा करिब ${TCF.total}। सुनाइ र पढाइका प्रश्न क्रमशः गाह्रो हुँदै जान्छन्।` }} />
      <PrevNext />
      <TestFormat test={TCF} />
      <Note tone="tip"><BT t={{ en: 'TCF speaking task 1 is always about you. Prepare a 2-minute self-introduction by heart.', np: 'TCF बोलाइ काम १ सधैं तपाईंको बारेमा हुन्छ। २ मिनेटको आफ्नो परिचय कण्ठ गर्नुहोस्।' }} /></Note>
      <Official />
    </>
  ),
  tef: () => (
    <>
      <DocTitle title={{ en: 'TEF Canada format', np: 'TEF Canada ढाँचा' }} fr="Test d'évaluation de français" lead={{ en: `Run by ${TEF.by}. Four parts, about ${TEF.total} in total. Speaking and writing are role-plays and real-life tasks.`, np: `${TEF.by} ले सञ्चालन गर्छ। चार भाग, जम्मा करिब ${TEF.total}। बोलाइ र लेखाइ भूमिका-खेल र वास्तविक जीवनका काम हुन्।` }} />
      <PrevNext />
      <TestFormat test={TEF} />
      <Note tone="tip"><BT t={{ en: 'TEF speaking section A rewards many different, polite questions. Practise 10 questions about any advertisement.', np: 'TEF बोलाइ खण्ड A मा धेरै फरक, शिष्ट प्रश्नले अंक दिन्छ। कुनै पनि विज्ञापनबारे १० प्रश्न अभ्यास गर्नुहोस्।' }} /></Note>
      <Official />
    </>
  ),
  compare: () => (
    <>
      <DocTitle title={{ en: 'TEF vs TCF', np: 'TEF र TCF तुलना' }} lead={{ en: 'Both are accepted equally by IRCC. The difference is the style of the tasks.', np: 'IRCC ले दुवैलाई बराबर मान्छ। फरक कामको शैलीमा मात्र छ।' }} />
      <PrevNext />
      <Table
        head={['', 'TCF Canada', 'TEF Canada']}
        rows={[
          ...(['listening', 'reading', 'writing', 'speaking'] as const).map((s) => {
            const a = TCF.parts.find((p) => p.skill === s)!
            const b = TEF.parts.find((p) => p.skill === s)!
            return [<span className="whitespace-nowrap font-semibold">{skillName(s)}</span>, <>{a.time}{a.tasks ? ` · ${a.tasks.length} tasks` : ''}</>, <>{b.time}{b.tasks ? ` · ${b.tasks.length} tasks` : ''}</>]
          }),
          [<b><Bi en="Total" np="जम्मा" /></b>, TCF.total, TEF.total],
          [<b><Bi en="Scores" np="अंक" /></b>, <Bi en="CO/CE 100–699 · EE/EO 0–20" np="CO/CE १००–६९९ · EE/EO ०–२०" />, <Bi en="Converted to NCLC (IRCC chart)" np="NCLC मा रूपान्तरण (IRCC तालिका)" />],
        ]}
      />
      <H2 t={{ en: 'How to choose', np: 'कसरी छान्ने' }} />
      <UL items={[
        { en: 'TCF: three shorter writing tasks and a shorter speaking test (~12 min) about you and your opinions.', np: 'TCF: तीन छोटा लेखन कार्य र आफ्नो बारेमा तथा विचारमा छोटो बोलाइ (~१२ मिनेट)।' },
        { en: 'TEF: two longer writing tasks (a story and an opinion) and role-play speaking (ask questions, persuade a friend).', np: 'TEF: दुई लामा लेखन कार्य (कथा र विचार) र भूमिका-खेल बोलाइ (प्रश्न सोध्ने, साथी मनाउने)।' },
        { en: 'Also consider dates, centre location and price.', np: 'मिति, केन्द्रको स्थान र मूल्य पनि विचार गर्नुहोस्।' },
      ]} />
      <Note tone="tip"><BT t={{ en: 'Tutor’s advice: look at sample tasks of both, choose one, then prepare only for that format.', np: 'शिक्षकको सल्लाह: दुवैका नमुना हेर्नुहोस्, एउटा छान्नुहोस्, अनि त्यसैको मात्र तयारी गर्नुहोस्।' }} /></Note>
    </>
  ),
  scores: () => (
    <>
      <DocTitle title={{ en: 'Scores & NCLC levels', np: 'अंक र NCLC स्तर' }} lead={{ en: 'Your score in each skill is converted to an NCLC level (1–12). NCLC 7 ≈ B2 (upper intermediate). You need it in EACH skill.', np: 'हरेक सीपको अंक NCLC स्तर (१–१२) मा बदलिन्छ। NCLC 7 ≈ B2 (उच्च मध्यम)। हरेक सीपमा चाहिन्छ।' }} />
      <PrevNext />
      <H2 t={{ en: 'TCF Canada score → NCLC', np: 'TCF Canada अंक → NCLC' }} />
      <Table
        head={['NCLC', <>🎧 <Bi en="Listening" np="सुनाइ" /></>, <>📖 <Bi en="Reading" np="पढाइ" /></>, <>✍️ <Bi en="Writing" np="लेखाइ" /></>, <>🗣️ <Bi en="Speaking" np="बोलाइ" /></>]}
        rows={TCF_NCLC.map((r) => [<b>{r.nclc}{r.nclc === '7' ? ' 🎯' : ''}</b>, r.co, r.ce, r.ee, r.eo])}
        highlight={TCF_NCLC.findIndex((r) => r.nclc === '7')}
      />
      <H2 t={{ en: 'TEF Canada score → NCLC', np: 'TEF Canada अंक → NCLC' }} />
      <P t={{ en: 'TEF Canada scores are converted with IRCC’s official chart. TEF changed its score scale recently, so always use the current chart (search “IRCC language test equivalency charts”).', np: 'TEF Canada को अंक IRCC को आधिकारिक तालिकाले बदलिन्छ। TEF ले हालै अंक मापदण्ड बदलेकोले सधैं हालको तालिका प्रयोग गर्नुहोस्।' }} />
      <Note><BT t={{ en: 'The lowest skill decides your French bonus. Balance all four skills.', np: 'सबैभन्दा कमजोर सीपले फ्रेन्च बोनस तय गर्छ। चारै सीप सन्तुलित राख्नुहोस्।' }} /></Note>
      <Official />
    </>
  ),
  crs: () => (
    <>
      <DocTitle title={{ en: 'CRS points for French', np: 'फ्रेन्चका CRS अंक' }} lead={{ en: 'How your TEF / TCF result turns into Express Entry points.', np: 'TEF / TCF नतिजा Express Entry अंकमा कसरी बदलिन्छ।' }} />
      <PrevNext />
      <Table
        head={[<Bi en="Your result" np="तपाईंको नतिजा" />, <Bi en="Bonus" np="बोनस" />]}
        rows={[
          [<Bi en="French NCLC 7+ in all 4 skills AND English CLB 5+ in all 4" np="चारै फ्रेन्च सीपमा NCLC 7+ र चारै अंग्रेजीमा CLB 5+" />, <b className="text-green-700 dark:text-green-400">+50</b>],
          [<Bi en="French NCLC 7+ in all 4 skills, English CLB 4 or lower (or no English test)" np="चारै फ्रेन्च सीपमा NCLC 7+, अंग्रेजी CLB 4 वा तल (वा परीक्षा नभए)" />, <b className="text-fr-link">+25</b>],
          [<Bi en="French below NCLC 7 in any skill" np="कुनै एक सीपमा NCLC 7 भन्दा कम" />, <b>0</b>],
        ]}
      />
      <Example>
        <BT t={{ en: 'Rupesh has English CLB 6 and French NCLC 7, 8, 7, 7 → he gets +50 bonus points (plus the normal second-language points).', np: 'रुपेशको अंग्रेजी CLB 6 र फ्रेन्च NCLC 7, 8, 7, 7 → उसले +५० बोनस अंक पाउँछ (साथै दोस्रो भाषाका सामान्य अंक)।' }} />
      </Example>
      <Official />
    </>
  ),
  '3-months': () => (
    <>
      <DocTitle
        title={{ en: '3-month TEF / TCF plan', np: '३ महिनाको TEF / TCF योजना' }}
        lead={{ en: 'An intensive 12-week plan (2½–3 hours a day) to get exam-ready. Read the honest expectations first, then follow the plan week by week.', np: 'परीक्षाका लागि तयार हुन १२ हप्ताको गहन योजना (दिनको २½–३ घण्टा)। पहिले यथार्थ अपेक्षा पढ्नुहोस्, अनि हप्ता-हप्ता योजना पछ्याउनुहोस्।' }}
      />
      <PrevNext />

      <H2 t={{ en: 'What 3 months can do (honestly)', np: '३ महिनामा के सम्भव छ (इमानदारीपूर्वक)' }} />
      <P t={{ en: '3 months × 2½ hours a day ≈ 200 hours. This is what that usually gives:', np: '३ महिना × दिनको २½ घण्टा ≈ २०० घण्टा। यसले प्रायः यति दिन्छ:' }} />
      <Table
        head={[<Bi en="You start at" np="सुरुको स्तर" />, <Bi en="After 3 months" np="३ महिनापछि" />, <Bi en="What it means" np="यसको अर्थ" />]}
        rows={[
          [<Bi en="Zero" np="शून्य" />, 'A2 · NCLC 3–4', <BT t={{ en: 'A strong base, not yet the bonus. Keep going with the syllabus.', np: 'बलियो आधार, तर बोनस होइन। पाठ्यक्रम जारी राख्नुहोस्।' }} className="text-sm" />],
          ['A2 · NCLC 3–4', 'B1 · NCLC 5', <BT t={{ en: 'Halfway. Many CEC jobs (TEER 2–3) need NCLC 5.', np: 'आधा बाटो। धेरै CEC काम (TEER 2–3) लाई NCLC 5 चाहिन्छ।' }} className="text-sm" />],
          ['B1 · NCLC 5–6', 'B2 · NCLC 7 🎯', <BT t={{ en: 'The classic 3-month exam sprint: this plan is made for you.', np: '३ महिनाको परीक्षा तयारी: यो योजना तपाईंकै लागि।' }} className="text-sm" />],
          ['B2 · NCLC 7', 'NCLC 8–9', <BT t={{ en: 'More CRS points for each skill.', np: 'हरेक सीपमा थप CRS अंक।' }} className="text-sm" />],
        ]}
        highlight={2}
      />
      <Note tone="warn">
        <BT t={{ en: 'From zero, NCLC 7 usually takes 550–650 hours (12–16 months at 1–1½ hours a day). If you start from zero, use these 3 months for Stages 1–2 of the syllabus, and use this exam plan in your last 3 months before the test.', np: 'शून्यबाट NCLC 7 पुग्न प्रायः ५५०–६५० घण्टा लाग्छ (दिनको १–१½ घण्टामा १२–१६ महिना)। शून्यबाट सुरु गर्दै हुनुहुन्छ भने यी ३ महिना पाठ्यक्रमको चरण १–२ मा लगाउनुहोस्, र परीक्षाअघिका अन्तिम ३ महिनामा यो योजना प्रयोग गर्नुहोस्।' }} />
      </Note>

      <H2 t={{ en: 'Your daily schedule (2½–3 hours)', np: 'तपाईंको दैनिक तालिका (२½–३ घण्टा)' }} />
      <Table
        head={[<Bi en="Time" np="समय" />, <Bi en="Activity" np="गतिविधि" />, <Bi en="Where" np="कहाँ" />]}
        rows={[
          ['30 min', <BT t={{ en: 'Vocabulary: 15–20 new words + review of due words.', np: 'शब्द: १५–२० नयाँ शब्द + बाँकी शब्द दोहोर्याइ।' }} className="text-sm" />, <a className="text-fr-link hover:underline" href="#vocab">Vocabulary · Words</a>],
          ['45 min', <BT t={{ en: 'Grammar / lesson: one chapter section, then write 5 example sentences.', np: 'व्याकरण / पाठ: एउटा खण्ड, अनि ५ उदाहरण वाक्य लेख्नुहोस्।' }} className="text-sm" />, 'French Course'],
          ['45 min', <BT t={{ en: 'Listening: exam-style questions + 15 min shadowing (see below).', np: 'सुनाइ: परीक्षा शैलीका प्रश्न + १५ मिनेट shadowing (तल हेर्नुहोस्)।' }} className="text-sm" />, 'Practice · Radio-Canada · RFI'],
          ['30 min', <BT t={{ en: 'Reading: one text with timed questions (1½ min per question).', np: 'पढाइ: समय सहितका प्रश्नसहित एउटा लेख (प्रति प्रश्न १½ मिनेट)।' }} className="text-sm" />, 'Practice · TV5MONDE'],
          ['30 min', <BT t={{ en: 'Output: writing task on Mon / Wed / Fri, recorded speaking task on Tue / Thu / Sat.', np: 'प्रयोग: सोम / बुध / शुक्र लेखन कार्य, मंगल / बिही / शनि रेकर्ड गरिएको बोलाइ।' }} className="text-sm" />, 'Notes · phone recorder'],
        ]}
      />

      <H2 t={{ en: 'The 12-week plan', np: '१२ हप्ताको योजना' }} />
      <Table
        head={[<Bi en="Weeks" np="हप्ता" />, <Bi en="Focus" np="केन्द्र" />, <Bi en="Key tasks" np="मुख्य काम" />, <Bi en="Goal" np="लक्ष्य" />]}
        rows={[
          ['1', <b><Bi en="Diagnose" np="जाँच" /></b>, <BT className="text-sm" t={{ en: 'Do a full timed mock. Choose TEF or TCF and book a date ~12 weeks away. Read the format chapters.', np: 'पूर्ण समय सहितको नमुना परीक्षा दिनुहोस्। TEF वा TCF छानी ~१२ हप्तापछिको मिति बुक गर्नुहोस्। ढाँचाका अध्याय पढ्नुहोस्।' }} />, <BT className="text-sm" t={{ en: 'Know your weakest skill.', np: 'सबैभन्दा कमजोर सीप थाहा पाउने।' }} />],
          ['2–4', <b><Bi en="Foundations" np="आधार" /></b>, <BT className="text-sm" t={{ en: 'Core tenses: présent, passé composé, imparfait, futur, conditionnel. 300+ words. Daily listening. 3 short writings a week.', np: 'मुख्य काल: présent, passé composé, imparfait, futur, conditionnel। ३००+ शब्द। दैनिक सुनाइ। हप्तामा ३ छोटा लेख।' }} />, <BT className="text-sm" t={{ en: 'Write 120 words without big mistakes.', np: 'ठूलो गल्ती बिना १२० शब्द लेख्ने।' }} />],
          ['5–8', <b><Bi en="Exam skills" np="परीक्षा सीप" /></b>, <BT className="text-sm" t={{ en: 'Every task type every week. Learn templates and the phrase bank. Timed sections. 2 corrected writings and daily recorded speaking.', np: 'हरेक हप्ता सबै प्रकारका काम। ढाँचा र वाक्यांश संग्रह सिक्ने। समय सहितका खण्ड। २ सच्याइएका लेख र दैनिक रेकर्ड गरिएको बोलाइ।' }} />, <BT className="text-sm" t={{ en: 'Finish every section on time.', np: 'हरेक खण्ड समयमै सक्ने।' }} />],
          ['9–11', <b><Bi en="Mock exams" np="नमुना परीक्षा" /></b>, <BT className="text-sm" t={{ en: '2 full timed mocks a week. Keep an error log. Extra work on the weakest skill. Polish opinion answers (3 arguments + examples).', np: 'हप्तामा २ पूर्ण नमुना परीक्षा। गल्तीको सूची राख्ने। कमजोर सीपमा थप काम। विचारका उत्तर (३ तर्क + उदाहरण) निखार्ने।' }} />, <BT className="text-sm" t={{ en: 'NCLC 7 level in every mock section.', np: 'हरेक नमुना खण्डमा NCLC 7 स्तर।' }} />],
          ['12', <b><Bi en="Taper" np="हल्का दोहोर्याइ" /></b>, <BT className="text-sm" t={{ en: 'Light review only: phrase bank, error log, self-introduction. Check ID, centre and time. Sleep well.', np: 'हल्का दोहोर्याइ मात्र: वाक्यांश, गल्तीको सूची, आफ्नो परिचय। परिचयपत्र, केन्द्र र समय जाँच्ने। राम्रोसँग सुत्ने।' }} />, <BT className="text-sm" t={{ en: 'Arrive calm and rested.', np: 'शान्त र आराम गरेर पुग्ने।' }} />],
        ]}
      />
      <TryIt to="/practice/exam?mode=exam" label={<Bi en="Start with a full mock exam »" np="पूर्ण नमुना परीक्षाबाट सुरु गर्नुहोस् »" />} />

      <H2 t={{ en: 'Weekly checklist', np: 'साप्ताहिक जाँचसूची' }} />
      <UL items={[
        { en: 'At least 6 study days.', np: 'कम्तीमा ६ दिन अध्ययन।' },
        { en: '100+ new words learned and reviewed.', np: '१००+ नयाँ शब्द सिकेर दोहोर्याइएको।' },
        { en: '2 writing tasks written AND corrected.', np: '२ लेखन कार्य लेखिएको र सच्याइएको।' },
        { en: '3 speaking tasks recorded and listened back.', np: '३ बोलाइ रेकर्ड गरी फेरि सुनिएको।' },
        { en: '1 timed mock section (from week 9: 2 full mocks).', np: '१ समय सहितको नमुना खण्ड (हप्ता ९ देखि: २ पूर्ण नमुना)।' },
        { en: 'Error log updated and reviewed.', np: 'गल्तीको सूची अद्यावधिक र दोहोर्याइएको।' },
      ]} />

      <H2 t={{ en: 'Shadowing: the best listening + speaking trick', np: 'Shadowing: सुनाइ र बोलाइको उत्तम तरिका' }} />
      <P t={{ en: 'Shadowing means speaking at the same time as a recording, like a shadow. It trains your ear, your pronunciation and your speed together.', np: 'Shadowing भनेको छायाँ जस्तै रेकर्डिङसँगै बोल्नु हो। यसले कान, उच्चारण र गति सँगै अभ्यास गराउँछ।' }} />
      <ol className="my-3 list-decimal space-y-1.5 pl-6 text-[16px] leading-7 marker:font-bold marker:text-fr-blue">
        {[
          { en: 'Choose 1–2 minutes of audio with a transcript (e.g. RFI Français facile).', np: 'लिखित पाठ भएको १–२ मिनेटको अडियो छान्नुहोस् (जस्तै RFI Français facile)।' },
          { en: 'Listen once. Then read the transcript and check new words.', np: 'एक पटक सुन्नुहोस्। अनि लिखित पाठ पढी नयाँ शब्द हेर्नुहोस्।' },
          { en: 'Play it again and speak WITH the speaker, one second behind.', np: 'फेरि बजाउनुहोस् र वक्तासँगै, एक सेकेन्ड पछाडि बोल्नुहोस्।' },
          { en: 'Repeat 5 times, then record yourself and compare.', np: '५ पटक दोहोर्याउनुहोस्, अनि आफ्नो आवाज रेकर्ड गरी तुलना गर्नुहोस्।' },
        ].map((x) => <li key={x.en}><BT t={x} /></li>)}
      </ol>

      <H2 t={{ en: 'Keep an error log', np: 'गल्तीको सूची राख्नुहोस्' }} />
      <P t={{ en: 'Create a note called "Erreurs" in Notes. For every mistake write: what I said → the correct French → the rule. Read it every Sunday. Most learners repeat the same 20 mistakes: fix those and your score jumps.', np: 'Notes मा "Erreurs" नामको नोट बनाउनुहोस्। हरेक गल्तीमा लेख्नुहोस्: मैले के भनेँ → सही फ्रेन्च → नियम। हरेक आइतबार पढ्नुहोस्। धेरैजसो विद्यार्थी उही २० गल्ती दोहोर्याउँछन्: ती सुधारे अंक उफ्रिन्छ।' }} />
      <Example title={<Bi en="Error log example" np="गल्तीको सूचीको उदाहरण" />}>
        <ExLine fr="J'ai 30 ans." t={{ en: '❌ Je suis 30 ans → ✅ J’ai 30 ans. Rule: age uses avoir.', np: '❌ Je suis 30 ans → ✅ J’ai 30 ans। नियम: उमेरमा avoir।' }} />
        <ExLine fr="Je suis allé au Canada." t={{ en: '❌ J’ai allé → ✅ Je suis allé. Rule: aller uses être in the past.', np: '❌ J’ai allé → ✅ Je suis allé। नियम: aller को भूतकालमा être।' }} />
      </Example>

      <H2 t={{ en: 'Topics that often come up', np: 'प्रायः आउने विषय' }} />
      <P t={{ en: 'Prepare vocabulary and 3 arguments for each of these. They appear again and again in reading, writing and speaking:', np: 'यी हरेकका लागि शब्द र ३ तर्क तयार राख्नुहोस्। पढाइ, लेखाइ र बोलाइमा बारम्बार आउँछन्:' }} />
      <div id="vocab" className="my-3 flex flex-wrap gap-2 text-sm">
        {[
          ['💼 Work & jobs', '/lists/travail'], ['🏙️ Housing & city life', '/lists/ville'], ['🩺 Health', '/lists/sante'], ['🌦️ Environment & weather', '/lists/meteo'],
          ['🛒 Shopping & consumption', '/lists/nourriture'], ['👨‍👩‍👧 Family & society', '/lists/famille'], ['🍁 Immigration & integration', '/lists/canada'], ['🔗 Opinions & linking words', '/lists/connecteurs'],
        ].map(([label, to]) => <Link key={to} to={to} className="chip bg-fr-soft hover:bg-fr-line">{label}</Link>)}
        <span className="chip bg-fr-soft text-fr-mute">📱 Technology</span>
        <span className="chip bg-fr-soft text-fr-mute">🎓 Education</span>
        <span className="chip bg-fr-soft text-fr-mute">✈️ Travel & leisure</span>
      </div>

      <H2 t={{ en: '10 tutor tips for your last 3 months', np: 'अन्तिम ३ महिनाका लागि शिक्षकका १० सुझाव' }} />
      <ol className="my-3 list-decimal space-y-2 pl-6 text-[16px] leading-7 marker:font-bold marker:text-fr-blue">
        {[
          { en: 'Book your test now. A fixed date makes you study every day.', np: 'अहिल्यै परीक्षा बुक गर्नुहोस्। तोकिएको मितिले हरेक दिन पढ्न बाध्य बनाउँछ।' },
          { en: 'Use the official sample tests on the TEF / TCF websites to learn the exact format.', np: 'ठ्याक्कै ढाँचा सिक्न TEF / TCF वेबसाइटका आधिकारिक नमुना परीक्षा प्रयोग गर्नुहोस्।' },
          { en: 'From week 5, always practise with a timer.', np: 'हप्ता ५ देखि सधैं टाइमर राखेर अभ्यास गर्नुहोस्।' },
          { en: 'Learn 5–6 writing templates (email, letter, story, opinion) and adapt them. Never memorise whole texts.', np: '५–६ लेखन ढाँचा (इमेल, पत्र, कथा, विचार) सिकेर मिलाउनुहोस्। पूरा लेख कहिल्यै कण्ठ नगर्नुहोस्।' },
          { en: 'For speaking, prepare: your introduction, 10 question forms, and 3 arguments for common topics.', np: 'बोलाइका लागि तयार राख्नुहोस्: आफ्नो परिचय, १० प्रश्नका रूप, र सामान्य विषयका ३ तर्क।' },
          { en: 'Get your writing corrected (teacher, tutor or language partner). Uncorrected mistakes become habits.', np: 'लेखाइ सच्याउन लगाउनुहोस् (शिक्षक, ट्युटर वा भाषा साथी)। नसच्याइएका गल्ती बानी बन्छन्।' },
          { en: 'Listen to French every day, including Canadian accents (Radio-Canada OHdio).', np: 'हरेक दिन फ्रेन्च सुन्नुहोस्, क्यानडाली लवज सहित (Radio-Canada OHdio)।' },
          { en: 'Balance all four skills: the weakest one decides your bonus.', np: 'चारै सीप सन्तुलित राख्नुहोस्: सबैभन्दा कमजोरले बोनस तय गर्छ।' },
          { en: 'Review your error log every week.', np: 'हरेक हप्ता गल्तीको सूची दोहोर्याउनुहोस्।' },
          { en: 'Rest the last two days. A tired brain loses points in listening.', np: 'अन्तिम दुई दिन आराम गर्नुहोस्। थाकेको दिमागले सुनाइमा अंक गुमाउँछ।' },
        ].map((x) => <li key={x.en}><BT t={x} /></li>)}
      </ol>

      <H2 t={{ en: 'Free resources', np: 'निःशुल्क स्रोत' }} />
      <ul className="my-3 space-y-2 text-[16px]">
        {[
          ['TV5MONDE · Apprendre le français', 'https://apprendre.tv5monde.com/', { en: 'videos + exercises by level', np: 'स्तर अनुसार भिडियो + अभ्यास' }],
          ['RFI · Français facile', 'https://francaisfacile.rfi.fr/', { en: 'easy news with transcripts (great for shadowing)', np: 'लिखित पाठसहित सजिलो समाचार (shadowing का लागि उत्तम)' }],
          ['Radio-Canada · OHdio', 'https://ici.radio-canada.ca/ohdio', { en: 'Canadian radio and podcasts', np: 'क्यानडाली रेडियो र पोडकास्ट' }],
          ['TCF Canada (official)', TCF.url, { en: 'format and sample questions', np: 'ढाँचा र नमुना प्रश्न' }],
          ['TEF Canada (official)', TEF.url, { en: 'format and practice material', np: 'ढाँचा र अभ्यास सामग्री' }],
        ].map(([name, url, d]) => (
          <li key={url as string} className="flex flex-wrap items-baseline gap-x-2">
            <a href={url as string} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-fr-link hover:underline">{name as string} <Icon name="external" className="size-3.5" /></a>
            <span className="text-sm text-fr-mute">· <Bi en={(d as Text).en} np={(d as Text).np} /></span>
          </li>
        ))}
      </ul>
    </>
  ),
  tips: () => (
    <>
      <DocTitle
        title={{ en: 'Pro tips & tricks', np: 'प्रो सुझाव र तरिका' }}
        lead={{ en: 'The exam technique tutors teach in the last weeks: how to manage time, how to spot traps, how to eliminate wrong answers, and the 10 golden rules.', np: 'अन्तिम हप्तामा शिक्षकले सिकाउने परीक्षा प्रविधि: समय व्यवस्थापन, जाल चिन्ने, गलत उत्तर हटाउने, र १० सुनौला नियम।' }}
      />
      <PrevNext />

      <H2 t={{ en: '1. Your time budget', np: '१. तपाईंको समय बजेट' }} />
      <Table
        head={['', 'TCF Canada', 'TEF Canada', <Bi en="Rule" np="नियम" />]}
        rows={TIME_BUDGET.map((r) => [<span className="whitespace-nowrap font-semibold">{skillName(r.skill)}</span>, <span className="whitespace-nowrap">{r.tcf}</span>, <span className="whitespace-nowrap">{r.tef}</span>, <BT t={r.rule} className="text-sm" />])}
      />

      <H2 t={{ en: '2. The 8 classic traps (listening & reading)', np: '२. ८ पुराना जाल (सुनाइ र पढाइ)' }} />
      <TrapGrid traps={SKILL_TIPS.listening.traps!} />

      <H2 t={{ en: '3. Elimination: a worked example', np: '३. हटाउने तरिका: उदाहरण' }} />
      <P t={{ en: 'When you are not sure, don’t look for the right answer: remove the wrong ones. Read this short text and see why 3 answers fail.', np: 'पक्का नभए सही उत्तर होइन, गलत हटाउनुहोस्। यो छोटो पाठ पढेर ३ उत्तर किन गलत हेर्नुहोस्।' }} />
      <Example title={<Bi en="Elimination example" np="हटाउने उदाहरण" />}>
        <p className="rounded bg-surface p-3 text-[15px] leading-7" lang="fr">{ELIMINATION.text}</p>
        <p className="mt-3 font-semibold" lang="fr">{ELIMINATION.question}</p>
        <ul className="mt-2 space-y-2">
          {ELIMINATION.options.map((o, i) => (
            <li key={o.o} className={`rounded border-l-4 bg-surface px-3 py-2 text-[15px] ${o.ok ? 'border-green-600' : 'border-fr-red'}`}>
              <span className="font-semibold" lang="fr">{'ABCD'[i]}. {o.o}</span>
              <div className="text-sm"><BT t={o.why} /></div>
            </li>
          ))}
        </ul>
      </Example>

      <H2 t={{ en: '4. Writing and speaking: the scoring grid', np: '४. लेखाइ र बोलाइ: अंक तालिका' }} />
      <P t={{ en: 'Examiners mark 5 things. Knowing them tells you where your easy points are.', np: 'परीक्षकले ५ कुरा जाँच्छन्। थाहा भए सजिलो अंक कहाँ छ बुझिन्छ।' }} />
      <Table
        head={[<Bi en="Criterion" np="मापदण्ड" />, <>✍️ <Bi en="Writing" np="लेखाइ" /></>, <>🗣️ <Bi en="Speaking" np="बोलाइ" /></>]}
        rows={SKILL_TIPS.writing.criteria!.map((c, i) => [<b><Bi en={c.name.en} np={c.name.np} /></b>, <BT t={c.t} className="text-sm" />, <BT t={SKILL_TIPS.speaking.criteria![i].t} className="text-sm" />])}
      />

      <H2 t={{ en: '5. The 10 golden rules', np: '५. १० सुनौला नियम' }} />
      <ol className="my-3 list-decimal space-y-2 pl-6 text-[16px] leading-7 marker:font-bold marker:text-fr-blue">
        {GOLDEN_RULES.map((x) => <li key={x.en}><BT t={x} /></li>)}
      </ol>

      <H2 t={{ en: '6. Score boosters by skill', np: '६. सीप अनुसार अंक बढाउने उपाय' }} />
      {(['listening', 'reading', 'writing', 'speaking'] as const).map((sk) => (
        <Example key={sk} title={skillName(sk)}>
          <ul className="list-disc space-y-1 pl-5 text-[15px] leading-7">{SKILL_TIPS[sk].boosters.map((b) => <li key={b.en}><BT t={b} /></li>)}</ul>
          <Link to={`/exam/${sk}`} className="mt-2 inline-block text-sm font-semibold text-fr-link hover:underline"><Bi en="Full strategy" np="पूरा रणनीति" /> ›</Link>
        </Example>
      ))}

      <Note tone="tip"><BT t={{ en: 'Tips only work with practice. Do one section of the simulator in training mode today, and one under exam conditions this week.', np: 'अभ्यास बिना सुझाव काम गर्दैन। आज तालिम मोडमा एउटा खण्ड, यो हप्ता परीक्षाको अवस्थामा एउटा।' }} /></Note>
      <TryIt to="/practice/exam" label={<Bi en="Open the exam simulator »" np="परीक्षा सिमुलेटर खोल्नुहोस् »" />} />
    </>
  ),
  listening: () => <SkillChapter skill="listening" />,
  reading: () => <SkillChapter skill="reading" />,
  writing: () => <SkillChapter skill="writing" />,
  speaking: () => <SkillChapter skill="speaking" />,
  phrases: () => (
    <>
      <DocTitle title={{ en: 'Exam phrase bank', np: 'परीक्षाका वाक्यांश' }} lead={{ en: 'Learn these by heart. Tap 🔊, listen, then say each phrase out loud 3 times.', np: 'यी कण्ठ गर्नुहोस्। 🔊 थिच्नुहोस्, सुन्नुहोस्, अनि हरेक वाक्यांश ३ पटक ठूलो स्वरमा भन्नुहोस्।' }} />
      <PrevNext />
      {PHRASES.map((g) => (
        <section key={g.id}>
          <H2 t={{ en: `${g.icon} ${g.title.en}`, np: `${g.icon} ${g.title.np}` }} />
          <p className="text-sm text-fr-mute"><BT t={g.use} /></p>
          <Example>{g.items.map((p) => <ExLine key={p.fr} fr={p.fr} t={p} />)}</Example>
        </section>
      ))}
    </>
  ),
  'test-day': () => (
    <>
      <DocTitle title={{ en: 'Test day checklist', np: 'परीक्षा दिनको सूची' }} lead={{ en: 'Follow these four short lists from booking to results.', np: 'बुकिङदेखि नतिजासम्म यी चार छोटा सूची पालना गर्नुहोस्।' }} />
      <PrevNext />
      {CHECKLIST.map((c, i) => (
        <section key={c.title.en}>
          <H2 t={{ en: `${i + 1}. ${c.title.en}`, np: `${i + 1}. ${c.title.np}` }} />
          <UL items={c.items} />
        </section>
      ))}
    </>
  ),
  faq: () => (
    <>
      <DocTitle title={{ en: 'TEF / TCF FAQ', np: 'TEF / TCF प्रश्नोत्तर' }} />
      <PrevNext />
      {FAQ.map((f) => (
        <section key={f.q.en}>
          <H2 t={f.q} />
          <P t={f.a} />
        </section>
      ))}
      <Official />
    </>
  ),
}

const ALIASES: Record<string, string> = { overview: 'home', skills: 'listening' }

export default function ExamPage() {
  const { page = 'home' } = useParams()
  if (ALIASES[page]) return <Navigate to={`/exam/${ALIASES[page] === 'home' ? '' : ALIASES[page]}`} replace />
  const Chapter = CHAPTERS[page] ?? CHAPTERS.home
  return (
    <DocPage>
      <Chapter />
      <PrevNext />
    </DocPage>
  )
}

