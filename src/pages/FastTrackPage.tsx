// French Course › Fast track: NCLC 5 first, then NCLC 7.
// Targets → what to learn first → free words (cognates) → tricks per level → what changes from 5 to 7 → habits.
import { Link } from 'react-router-dom'
import { COGNATES, FALSE_FRIENDS, FIRST, HABITS, LEVELS, SKILL_GAP, TARGETS, type Trick } from '../data/fastTrack'
import { Bi, T } from '../lib/i18n'
import { Cell, BT, DocPage, DocTitle, Example, ExLine, H2, Note, P, PrevNext, UL } from '../components/Doc'

const SKILLS = [
  { en: 'Listening', np: 'सुनाइ' },
  { en: 'Reading', np: 'पढाइ' },
  { en: 'Writing', np: 'लेखाइ' },
  { en: 'Speaking', np: 'बोलाइ' },
]

function TrickCard({ t }: { t: Trick }) {
  return (
    <div className="rounded-lg border border-fr-line p-4">
      <h4 className="font-display text-[17px] font-semibold">
        {t.icon} <Bi en={t.title.en} np={t.title.np} />
      </h4>
      <p className="mt-1 text-[15px] leading-7"><BT t={t.how} /></p>
      {t.ex && (
        <div className="mt-2 rounded-md bg-fr-soft px-3 py-1">
          {t.ex.map((e) => <ExLine key={e.fr} fr={e.fr} t={{ en: e.en, np: e.np }} />)}
        </div>
      )}
      {t.to && <Link to={t.to} className="mt-2 inline-block text-sm font-semibold text-fr-link hover:underline"><T k="open" /> ›</Link>}
    </div>
  )
}

export default function FastTrackPage() {
  return (
    <DocPage>
      <DocTitle
        eyebrow="NCLC 5 → NCLC 7 · TEF / TCF Canada"
        title={{ en: 'Fast track: NCLC 5 first, then NCLC 7', np: 'छिटो बाटो: पहिले NCLC 5, अनि NCLC 7' }}
        lead={{
          en: 'Two targets, in order. NCLC 5 is your first milestone (about 7–10 months at 1 hour a day); NCLC 7 is the goal for the best PR options (about 12–16 months). This page shows what to learn first and the tricks that save the most time at each level.',
          np: 'दुई लक्ष्य, क्रमैसँग। NCLC 5 पहिलो लक्ष्य (दिनको १ घण्टा पढे करिब ७–१० महिना); NCLC 7 PR का उत्तम विकल्पका लागि (करिब १२–१६ महिना)। यो पृष्ठले पहिले के सिक्ने र हरेक स्तरमा धेरै समय बचाउने जुक्ति देखाउँछ।',
        }}
      />
      <PrevNext />

      <nav aria-label="On this page" className="my-4 rounded-lg border border-fr-line px-4 py-3">
        <div className="eyebrow mb-1.5"><T k="onThisPage" /></div>
        <ol className="grid gap-x-6 gap-y-1 text-[15px] sm:grid-cols-2">
          {[
            ['targets', 'Your two targets', 'तपाईंका दुई लक्ष्य'],
            ['first', 'What to learn first', 'पहिले के सिक्ने'],
            ['cognates', 'Free words from English', 'अंग्रेजीबाट सित्तैका शब्द'],
            ...LEVELS.map((l) => [l.id, `${l.code} tricks · ${l.nclc}`, `${l.code} जुक्ति · ${l.nclc}`]),
            ['gap', 'NCLC 5 vs NCLC 7', 'NCLC 5 र NCLC 7 को फरक'],
            ['habits', 'Habits that double your speed', 'गति दोब्बर बनाउने बानी'],
          ].map(([id, en, np], i) => (
            <li key={id}><a href={`#${id}`} className="text-fr-link hover:underline">{i + 1}. <Bi en={en} np={np} /></a></li>
          ))}
        </ol>
      </nav>

      {/* Targets */}
      <H2 id="targets" t={{ en: 'Your two targets', np: 'तपाईंका दुई लक्ष्य' }} />
      <P t={{ en: 'Minimum score in EACH skill. Your NCLC level is the LOWEST of your four skills, so a weak skill holds everything back.', np: 'हरेक सीपमा न्यूनतम अंक। तपाईंको NCLC चार सीपमध्ये सबैभन्दा कमको हुन्छ, त्यसैले एउटा कमजोर सीपले सबै रोक्छ।' }} />
      {TARGETS.map((t) => (
        <div key={t.nclc} className="my-4 overflow-x-auto rounded-lg border border-fr-line">
          <table className="stack-phone w-full min-w-[30rem] text-left text-[15px]">
            <thead className="bg-fr-soft">
              <tr>
                <th className="px-3 py-2.5 font-display text-lg">{t.nclc}</th>
                {SKILLS.map((s) => <th key={s.en} className="px-3 py-2.5"><Bi en={s.en} np={s.np} /></th>)}
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-fr-line"><td className="px-3 py-2.5 font-semibold">TEF Canada</td>{t.tef.map((x, i) => <td key={i} className="px-3 py-2.5"><Cell label={<Bi en={SKILLS[i].en} np={SKILLS[i].np} />}>≥ {x}</Cell></td>)}</tr>
              <tr className="border-t border-fr-line"><td className="px-3 py-2.5 font-semibold">TCF Canada</td>{t.tcf.map((x, i) => <td key={i} className="px-3 py-2.5"><Cell label={<Bi en={SKILLS[i].en} np={SKILLS[i].np} />}>≥ {x}{i > 1 ? ' / 20' : ''}</Cell></td>)}</tr>
            </tbody>
          </table>
          <div className="border-t border-fr-line bg-fr-soft/40 px-3 py-2.5 text-[15px]">🔓 <BT t={t.unlocks} /></div>
        </div>
      ))}
      <Note tone="warn">
        <BT t={{ en: 'IRCC updates these charts from time to time. Check "Language test equivalency charts" on canada.ca before you book your test.', np: 'IRCC ले यी तालिका बेलाबेला बदल्छ। परीक्षा बुक गर्नुअघि canada.ca मा "Language test equivalency charts" हेर्नुहोस्।' }} />{' '}
        <a href="https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/operational-bulletins-manuals/standard-requirements/language-requirements/test-equivalency-charts.html" target="_blank" rel="noreferrer" className="font-semibold text-fr-link hover:underline">canada.ca ↗</a>
      </Note>

      {/* First */}
      <H2 id="first" t={{ en: 'What to learn first (the 20% that gives 80%)', np: 'पहिले के सिक्ने (८०% दिने २०%)' }} />
      <P t={{ en: 'Learn these 10 things in this order. Together they are most of what NCLC 5 needs. Do not spend time on rare grammar before they are solid.', np: 'यी १० कुरा यही क्रममा सिक्नुहोस्। यिनले NCLC 5 को धेरैजसो आवश्यकता पूरा गर्छन्। यिनीहरू पक्का नहुन्जेल दुर्लभ व्याकरणमा समय नखर्चनुहोस्।' }} />
      <ol className="my-4 space-y-3">
        {FIRST.map((f, i) => (
          <li key={f.en} className="flex gap-3 rounded-lg border border-fr-line p-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-fr-blue font-display font-bold text-white">{i + 1}</span>
            <div className="min-w-0 flex-1">
              <div className="text-[15px] leading-7"><BT t={f} /></div>
              <div className="mt-1"><ExLine fr={f.fr} t={{ en: '', np: '' }} /></div>
              {f.to && <Link to={f.to} className="text-sm font-semibold text-fr-link hover:underline"><T k="open" /> ›</Link>}
            </div>
          </li>
        ))}
      </ol>

      {/* Cognates */}
      <H2 id="cognates" t={{ en: 'Free words from English', np: 'अंग्रेजीबाट सित्तैका शब्द' }} />
      <P t={{ en: 'You already know thousands of French words through English. These 10 patterns turn them into French. Say them the French way (🔊).', np: 'अंग्रेजीमार्फत तपाईंलाई हजारौं फ्रेन्च शब्द पहिले नै आउँछन्। यी १० ढाँचाले तिनलाई फ्रेन्च बनाउँछन्। फ्रेन्च तरिकाले भन्नुहोस् (🔊)।' }} />
      <div className="my-4 grid gap-3 md:grid-cols-2">
        {COGNATES.map((c) => (
          <div key={c.pattern} className="rounded-lg border border-fr-line p-3">
            <div className="font-mono text-[15px] font-bold text-fr-link">{c.pattern}</div>
            <div className="text-sm text-fr-mute"><BT t={c.rule} /></div>
            {c.ex.map((e) => <ExLine key={e.fr} fr={e.fr} t={{ en: e.en, np: e.np }} />)}
          </div>
        ))}
      </div>
      <Example title={<Bi en="⚠️ False friends: look English, mean something else" np="⚠️ झूटा साथी: अंग्रेजी जस्तो देखिन्छ, अर्थ अर्कै" />}>
        {FALSE_FRIENDS.map((e) => <ExLine key={e.fr} fr={e.fr} t={{ en: e.en, np: e.np }} />)}
      </Example>

      {/* Levels */}
      {LEVELS.map((l) => (
        <section key={l.id}>
          <H2 id={l.id} t={{ en: `${l.code} tricks · ${l.nclc}`, np: `${l.code} जुक्ति · ${l.nclc}` }} />
          <p className="text-sm font-semibold text-fr-mute"><Bi en={l.when.en} np={l.when.np} /></p>
          <Note tone="tip" label={<Bi en="Focus" np="ध्यान" />}><BT t={l.focus} /></Note>
          <div className="my-4 grid gap-3">{l.tricks.map((t) => <TrickCard key={t.title.en} t={t} />)}</div>
          <div className="flex flex-wrap gap-2">
            <Link to={`/learn/syllabus#${l.code.toLowerCase()}`} className="btn btn-secondary min-h-9 text-sm">📋 <Bi en={`${l.code} in the syllabus`} np={`पाठ्यक्रममा ${l.code}`} /></Link>
            <Link to={`/practice?scope=level&id=${l.code.toLowerCase()}&mode=mock`} className="btn btn-secondary min-h-9 text-sm">⏱️ <T k="levelTest" /> {l.code}</Link>
          </div>
        </section>
      ))}

      {/* Gap */}
      <H2 id="gap" t={{ en: 'What changes from NCLC 5 to NCLC 7', np: 'NCLC 5 बाट NCLC 7 मा के बदलिन्छ' }} />
      <div className="my-4 overflow-x-auto rounded-lg border border-fr-line">
        <table className="stack-phone w-full min-w-[34rem] text-left text-[15px]">
          <thead className="bg-fr-soft">
            <tr>
              <th className="px-3 py-2.5" />
              <th className="px-3 py-2.5">NCLC 5</th>
              <th className="px-3 py-2.5">NCLC 7</th>
            </tr>
          </thead>
          <tbody>
            {SKILL_GAP.map((g) => (
              <tr key={g.skill.en} className="border-t border-fr-line align-top">
                <td className="px-3 py-2.5 font-semibold whitespace-nowrap">{g.icon} <Bi en={g.skill.en} np={g.skill.np} /></td>
                <td className="px-3 py-2.5"><Cell label="NCLC 5"><BT t={g.n5} /></Cell></td>
                <td className="px-3 py-2.5"><Cell label="NCLC 7"><BT t={g.n7} /></Cell></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Note tone="tip"><BT t={{ en: 'Shortcut to NCLC 7: most learners lose points in speaking and writing, not in grammar knowledge. From month 9, spend half your time producing French (speaking, writing) and get it corrected.', np: 'NCLC 7 को छोटो बाटो: धेरैले व्याकरण ज्ञानमा होइन, बोलाइ र लेखाइमा अंक गुमाउँछन्। महिना ९ देखि आधा समय फ्रेन्च बोल्न र लेख्नमा लगाउनुहोस्, र सुधार गराउनुहोस्।' }} /></Note>

      {/* Habits */}
      <H2 id="habits" t={{ en: 'Habits that double your speed', np: 'गति दोब्बर बनाउने बानी' }} />
      <UL items={HABITS} />
      <Note tone="done">
        <BT t={{ en: 'Next: open the Syllabus to tick off each item, or start with How French numbers work.', np: 'अर्को: हरेक कुरामा चिनो लगाउन पाठ्यक्रम खोल्नुहोस्, वा "फ्रेन्च संख्या कसरी बन्छन्" बाट सुरु गर्नुहोस्।' }} />
        <div className="mt-2 flex flex-wrap gap-2">
          <Link to="/learn/syllabus" className="btn btn-primary min-h-9 text-sm"><Bi en="Open the syllabus" np="पाठ्यक्रम खोल्नुहोस्" /></Link>
          <Link to="/lesson/a1-nombres-systeme" className="btn btn-secondary min-h-9 text-sm"><Bi en="Start: numbers" np="सुरु: संख्या" /></Link>
        </div>
      </Note>
      <PrevNext />
    </DocPage>
  )
}
