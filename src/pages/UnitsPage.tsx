// French Course › Course map: the full A1 → B2 (NCLC 7) syllabus as 4 levels × 8 units = 32 units,
// W3Schools-style: one table per level, every unit with its numbered sub-topics, grammar, vocabulary and TEF skill.
import { Link } from 'react-router-dom'
import { course, SKILLS, type Unit } from '../data/course'
import { getLesson } from '../data/lessons'
import { useStore } from '../lib/store'
import { lessonRatio } from '../lib/progress'
import { Bi } from '../lib/i18n'
import { Cell, BT, DocPage, DocTitle, H2, Note, P, PrevNext } from '../components/Doc'
import { Fr } from '../components/Sound'

function Status({ u }: { u: Unit }) {
  const { progress } = useStore()
  const main = getLesson(u.lessons[0].id)
  if (!main) return <span className="rounded bg-fr-line/70 px-1.5 text-xs font-semibold uppercase text-fr-mute">soon</span>
  const r = lessonRatio(main, progress)
  return (
    <Link to={`/lesson/${main.id}`} className="btn btn-primary !min-h-8 !px-2.5 !py-1 text-xs">
      {r >= 1 ? '✅' : r > 0 ? `${Math.round(r * 100)}%` : '▶'} <Bi en="Start" np="सुरु" />
    </Link>
  )
}

export default function UnitsPage() {
  const total = course.reduce((n, l) => n + l.units.length, 0)
  return (
    <DocPage>
      <DocTitle
        eyebrow={<Bi en="French Course · Course map" np="फ्रेन्च कोर्स · कोर्स नक्सा" />}
        title={{ en: 'Course map: zero to NCLC 7 in 32 units', np: 'कोर्स नक्सा: शून्यदेखि NCLC 7 सम्म ३२ एकाइ' }}
        fr="Le programme complet : de A1 à B2"
        lead={{ en: `4 levels × 8 units = ${total} units. Do them in order, one unit every 3–5 days. Every unit lesson has the same 10 steps, so you always know what comes next.`, np: `४ स्तर × ८ एकाइ = ${total} एकाइ। क्रमैसँग गर्नुहोस्, ३–५ दिनमा एक एकाइ। हरेक एकाइ पाठमा उही १० चरण हुन्छन्।` }}
      />

      <H2 t={{ en: 'The 4 levels at a glance', np: '४ स्तर एकै नजरमा' }} />
      <div className="overflow-x-auto rounded-lg border border-fr-line">
        <table className="stack-phone w-full min-w-[34rem] text-left text-[15px]">
          <thead className="bg-bar text-white">
            <tr>
              <th className="px-3 py-2">Level</th><th className="px-3 py-2">NCLC</th><th className="px-3 py-2"><Bi en="Units" np="एकाइ" /></th><th className="px-3 py-2"><Bi en="Study hours" np="अध्ययन घण्टा" /></th><th className="px-3 py-2"><Bi en="You can…" np="तपाईं सक्नुहुन्छ…" /></th>
            </tr>
          </thead>
          <tbody>
            {course.map((l, i) => (
              <tr key={l.id} className="border-t border-fr-line">
                <td className="px-3 py-2 font-bold"><a href={`#lvl-${l.id}`} className="text-fr-link hover:underline">{l.code}</a> <span className="font-normal text-fr-mute"><Bi en={l.en} np={l.np} /></span></td>
                <td className="px-3 py-2"><Cell label="NCLC">{l.nclc}</Cell></td>
                <td className="px-3 py-2"><Cell label={<Bi en="Units" np="एकाइ" />}>{l.units[0].num}–{l.units[l.units.length - 1].num}</Cell></td>
                <td className="px-3 py-2"><Cell label={<Bi en="Study hours" np="अध्ययन घण्टा" />}>{l.hours}</Cell></td>
                <td className="px-3 py-2 text-sm">
                  <BT t={[
                    { en: 'introduce yourself, numbers, shopping, simple questions', np: 'परिचय, संख्या, किनमेल, सरल प्रश्न' },
                    { en: 'talk about the past, housing, work, health, messages', np: 'विगत, घर, काम, स्वास्थ्य, सन्देश' },
                    { en: 'tell stories, give opinions, handle paperwork', np: 'कथा, विचार, कागजपत्र' },
                    { en: 'argue clearly and pass TEF Canada at NCLC 7', np: 'स्पष्ट तर्क र TEF Canada मा NCLC 7' },
                  ][i]} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Note label={<Bi en="Every unit lesson = 10 steps" np="हरेक एकाइ पाठ = १० चरण" />}>
        <ol className="grid list-decimal gap-x-6 pl-5 sm:grid-cols-2">
          {[
            ['Objective', 'उद्देश्य'], ['Warm-up', 'तयारी'], ['Vocabulary (20–30 words)', 'शब्दावली (२०–३० शब्द)'], ['Grammar + Key rule', 'व्याकरण + मुख्य नियम'], ['Examples FR → EN → NP', 'उदाहरण'],
            ['Dialogue', 'संवाद'], ['Pronunciation', 'उच्चारण'], ['Practice: speak, write, fill', 'अभ्यास'], ['Mini-test (10 MCQ)', 'सानो परीक्षा (१० प्रश्न)'], ['Summary checklist', 'सारांश'],
          ].map(([en, np]) => <li key={en}><Bi en={en} np={np} /></li>)}
        </ol>
      </Note>
      <P t={{ en: 'Skills: 🎧 CO = listening · 📖 CE = reading · ✍️ EE = writing · 🗣️ EO = speaking (the 4 TEF Canada tests). From B1, every unit adds TEF-style tasks. Unit 32 is a full mock exam.', np: 'सीप: 🎧 CO = सुनाइ · 📖 CE = पढाइ · ✍️ EE = लेखाइ · 🗣️ EO = बोलाइ (TEF Canada का ४ परीक्षा)। B1 देखि हरेक एकाइमा TEF शैलीका अभ्यास थपिन्छ। एकाइ ३२ पूर्ण नमुना परीक्षा हो।' }} />

      {course.map((l) => (
        <section key={l.id} id={`lvl-${l.id}`} className="scroll-mt-24">
          <H2 t={{ en: `${l.code} · ${l.en} (${l.nclc}) · ${l.hours}`, np: `${l.code} · ${l.np} (${l.nclc}) · ${l.hours}` }} />
          <div className="space-y-3">
            {l.units.map((u) => (
              <article key={u.id} className="rounded-lg border border-fr-line">
                <header className="flex flex-wrap items-center gap-2 border-b border-fr-line bg-fr-soft px-3 py-2">
                  <span className="grid size-8 place-items-center rounded-full bg-fr-blue text-sm font-bold text-white">{u.num}</span>
                  <div className="min-w-0 flex-1">
                    <Fr fr={u.fr} className="font-display font-bold" />
                    <div className="text-sm"><Bi en={u.en} np={u.np} /></div>
                  </div>
                  <span className="flex gap-1">
                    {u.skill.map((k) => <span key={k} title={SKILLS[k].en} className="rounded bg-surface px-1.5 py-0.5 text-xs font-semibold">{SKILLS[k].icon} {k}</span>)}
                  </span>
                  <Status u={u} />
                </header>
                <div className="grid gap-3 p-3 text-[15px] sm:grid-cols-[1.3fr_1fr]">
                  <ol className="space-y-0.5">
                    {u.topics.map(([fr, en, np], i) => (
                      <li key={fr} className="flex gap-2">
                        <span className="w-9 shrink-0 font-semibold text-fr-mute">{u.num}.{i + 1}</span>
                        <span><Fr fr={fr} className="font-semibold" under={false} /> · <Bi en={en} np={np} /></span>
                      </li>
                    ))}
                  </ol>
                  <div className="space-y-1 text-sm">
                    <div><b>📐 <Bi en="Grammar" np="व्याकरण" />:</b> <BT t={u.grammar} /></div>
                    <div><b>📚 <Bi en="Vocabulary" np="शब्दावली" />:</b> <BT t={u.vocab} /></div>
                    {u.lessons.length > 1 && (
                      <div>
                        <b>➕ <Bi en="Go deeper" np="थप गहिरो" />:</b>{' '}
                        {u.lessons.slice(1).map((x, i) => (
                          <span key={x.id}>
                            {i > 0 && ' · '}
                            {getLesson(x.id) ? <Link to={`/lesson/${x.id}`} className="text-fr-link hover:underline"><Bi en={x.en} np={x.np} /></Link> : <Bi en={x.en} np={x.np} />}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <Note tone="tip" label={<Bi en={`${l.code} level test`} np={`${l.code} स्तर परीक्षा`} />}>
            <Bi en={`After unit ${l.units[l.units.length - 1].num}: 25 MCQs + 1 writing task + 1 speaking task. Meanwhile, use the Practice hub’s timed test for ${l.code}.`} np={`एकाइ ${l.units[l.units.length - 1].num} पछि: २५ प्रश्न + १ लेखाइ + १ बोलाइ। अहिलेलाई Practice hub को ${l.code} समयबद्ध परीक्षा प्रयोग गर्नुहोस्।`} />{' '}
            <Link to={`/practice?scope=level&id=${l.id}&mode=mock`} className="font-semibold text-fr-link hover:underline">⏱ Practice ›</Link>
          </Note>
        </section>
      ))}
      <PrevNext />
    </DocPage>
  )
}
