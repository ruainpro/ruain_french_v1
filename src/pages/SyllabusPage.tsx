// French Course › Syllabus: the full plan from zero to NCLC 7, as one document (W3Schools-style).
// Overview table → daily hour → each stage: goal, can-do, grammar, vocabulary, skills, exam focus, checkpoint.
import { Link } from 'react-router-dom'
import { stages, weeklyRhythm, type SyllabusItem } from '../data/syllabus'
import { findPath } from '../data/course'
import { useStore } from '../lib/store'
import { speak } from '../lib/speech'
import { Bi, T } from '../lib/i18n'
import { Cell, BT, DocPage, DocTitle, H2, Note, P, PrevNext } from '../components/Doc'
import Icon from '../components/Icon'
import { SoundText } from '../components/Sound'

function Check({ it }: { it: SyllabusItem }) {
  const { progress, toggleSyllabus, prefs } = useStore()
  const done = (progress.syllabus ?? []).includes(it.id)
  const lesson = it.lesson ? findPath(it.lesson) : undefined
  const to = it.link ?? (lesson?.lesson ? `/lesson/${it.lesson}` : undefined)
  return (
    <li className="flex items-start gap-3 border-b border-fr-line py-2.5 last:border-0">
      <button
        onClick={() => toggleSyllabus(it.id)}
        aria-pressed={done}
        aria-label={done ? 'Mark as not done' : 'Mark as done'}
        className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded border-2 transition ${done ? 'border-green-600 bg-green-600 text-white' : 'border-fr-mute/40 text-transparent hover:border-green-600'}`}
      >
        <Icon name="check" className="size-3.5" />
      </button>
      <div className={`min-w-0 flex-1 text-[15px] leading-6 ${done ? 'text-fr-mute line-through decoration-fr-mute/40' : ''}`}>
        <BT t={it} />
        {it.fr && (
          <button onClick={() => speak(it.fr!, prefs.slow)} className="mt-1 inline-flex max-w-full items-center gap-1.5 rounded bg-fr-soft px-2 py-0.5 text-left text-sm no-underline">
            <span className="text-xs font-bold text-fr-mute">FR</span>
            <span className="truncate italic">{it.fr}</span>
            <SoundText fr={it.fr} className="hidden truncate not-italic sm:inline" />
            <Icon name="sound" className="size-3.5 shrink-0 text-fr-link" />
          </button>
        )}
      </div>
      {to && <Link to={to} className="shrink-0 text-sm font-semibold text-fr-link hover:underline"><T k="open" /> ›</Link>}
    </li>
  )
}

function CheckList({ title, items }: { title: { en: string; np: string }; items: SyllabusItem[] }) {
  const { progress } = useStore()
  const done = items.filter((i) => (progress.syllabus ?? []).includes(i.id)).length
  return (
    <div className="my-5">
      <h3 className="mb-1 flex items-baseline justify-between gap-2 font-display text-lg font-semibold">
        <Bi en={title.en} np={title.np} />
        <span className="text-sm font-normal text-fr-mute">{done}/{items.length}</span>
      </h3>
      <ul className="rounded-lg border border-fr-line px-3">{items.map((it) => <Check key={it.id} it={it} />)}</ul>
    </div>
  )
}

export default function SyllabusPage() {
  const { progress } = useStore()
  const checked = new Set(progress.syllabus ?? [])
  const pct = (id: string) => {
    const s = stages.find((x) => x.id === id)!
    const all = [...s.canDo, ...s.grammar, ...s.vocab, ...s.exam, ...s.checkpoint]
    return Math.round((all.filter((i) => checked.has(i.id)).length / all.length) * 100)
  }

  return (
    <DocPage>
      <DocTitle
        title={{ en: 'French Syllabus: zero to NCLC 7', np: 'फ्रेन्च पाठ्यक्रम: शून्यदेखि NCLC 7' }}
        lead={{ en: 'The complete study plan in 4 stages. Each stage lists what you will be able to do, the grammar and vocabulary to learn, the exam tasks to train, and a checkpoint. Tick items as you master them.', np: '४ चरणको पूरा अध्ययन योजना। हरेक चरणमा के गर्न सक्नुहुनेछ, सिक्ने व्याकरण र शब्द, अभ्यास गर्ने परीक्षाका काम, र जाँच छन्। सिकेपछि चिनो लगाउनुहोस्।' }}
      />
      <PrevNext />
      <Note tone="tip" label={<Bi en="Two targets" np="दुई लक्ष्य" />}>
        <BT t={{ en: 'Aim for NCLC 5 first (end of stage 3), then NCLC 7 (stage 4). The Fast track chapter shows what to learn first and the tricks for each level.', np: 'पहिले NCLC 5 (चरण ३ को अन्त्य), अनि NCLC 7 (चरण ४)। छिटो बाटो अध्यायले पहिले के सिक्ने र हरेक स्तरका जुक्ति देखाउँछ।' }} />{' '}
        <Link to="/learn/fast-track" className="font-semibold text-fr-link hover:underline">⚡ <Bi en="Fast track" np="छिटो बाटो" /> ›</Link>
      </Note>

      <div className="my-4 overflow-x-auto rounded-lg border border-fr-line">
        <table className="stack-phone w-full min-w-[30rem] text-left text-[15px]">
          <thead className="bg-fr-soft">
            <tr>
              <th className="px-3 py-2.5"><Bi en="Stage" np="चरण" /></th>
              <th className="px-3 py-2.5">NCLC</th>
              <th className="px-3 py-2.5"><Bi en="When" np="कहिले" /></th>
              <th className="px-3 py-2.5"><Bi en="Study hours" np="अध्ययन घण्टा" /></th>
              <th className="px-3 py-2.5"><Bi en="Done" np="पूरा" /></th>
            </tr>
          </thead>
          <tbody>
            {stages.map((s, i) => (
              <tr key={s.id} className="border-t border-fr-line">
                <td className="px-3 py-2.5"><a href={`#${s.id}`} className="font-semibold text-fr-link hover:underline">{i + 1}. {s.code} · <Bi en={s.title.en.split(':')[0]} np={s.title.np.split(':')[0]} /></a></td>
                <td className="px-3 py-2.5 whitespace-nowrap"><Cell label="NCLC">{s.nclc}</Cell></td>
                <td className="px-3 py-2.5 whitespace-nowrap"><Cell label={<Bi en="When" np="कहिले" />}>{s.months}</Cell></td>
                <td className="px-3 py-2.5 whitespace-nowrap"><Cell label={<Bi en="Study hours" np="अध्ययन घण्टा" />}>{s.hours}</Cell></td>
                <td className="px-3 py-2.5"><Cell label={<Bi en="Done" np="पूरा" />}>{pct(s.id)}%</Cell></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Note><BT t={{ en: 'Hours are typical guided-study estimates. With about 1 hour a day, NCLC 7 takes roughly 12–16 months.', np: 'घण्टा सामान्य अनुमान हुन्। दिनको करिब १ घण्टा पढे NCLC 7 करिब १२–१६ महिनामा।' }} /></Note>

      <H2 t={{ en: 'Your daily hour', np: 'तपाईंको दैनिक एक घण्टा' }} />
      <P t={{ en: '5–6 days a week. Consistency beats long weekend sessions.', np: 'हप्तामा ५–६ दिन। सप्ताहान्तका लामा सत्रभन्दा नियमितता राम्रो।' }} />
      <div className="my-4 overflow-hidden rounded-lg border border-fr-line">
        {weeklyRhythm.map((r) => (
          <div key={r.en} className="flex items-start gap-3 border-t border-fr-line px-3 py-2.5 first:border-0">
            <span className="w-14 shrink-0 font-semibold">{r.min} min</span>
            <span className="text-[15px]">{r.icon} <BT t={r} /></span>
          </div>
        ))}
      </div>

      {stages.map((s, i) => (
        <section key={s.id}>
          <H2 id={s.id} t={{ en: `Stage ${i + 1} · ${s.code}: ${s.title.en}`, np: `चरण ${i + 1} · ${s.code}: ${s.title.np}` }} />
          <p className="text-sm font-semibold text-fr-mute">{s.nclc} · {s.months} · {s.hours}</p>
          <P t={s.goal} />
          <div className="flex flex-wrap gap-2">
            <Link to={`/practice?scope=level&id=${s.levelId}&mode=mock`} className="btn btn-secondary">⏱️ <T k="levelTest" /> {s.code}</Link>
          </div>
          <CheckList title={{ en: '🎯 You will be able to', np: '🎯 तपाईं गर्न सक्नुहुनेछ' }} items={s.canDo} />
          <CheckList title={{ en: '🧩 Grammar', np: '🧩 व्याकरण' }} items={s.grammar} />
          <CheckList title={{ en: '📚 Vocabulary themes', np: '📚 शब्द-विषय' }} items={s.vocab} />
          <h3 className="mt-5 font-display text-lg font-semibold"><Bi en="🏋️ Skills practice" np="🏋️ सीप अभ्यास" /></h3>
          <div className="my-2 overflow-hidden rounded-lg border border-fr-line">
            {(['listening', 'reading', 'writing', 'speaking'] as const).map((k) => (
              <div key={k} className="flex gap-3 border-t border-fr-line px-3 py-2.5 text-[15px] first:border-0">
                <span className="w-24 shrink-0 font-semibold">{{ listening: '🎧', reading: '📖', writing: '✍️', speaking: '🗣️' }[k]} <T k={k === 'listening' ? 'skillListening' : k === 'reading' ? 'skillReading' : k === 'writing' ? 'skillWriting' : 'skillSpeaking'} /></span>
                <BT t={s.skills[k]} />
              </div>
            ))}
          </div>
          <CheckList title={{ en: '📝 Exam focus', np: '📝 परीक्षा केन्द्रित' }} items={s.exam} />
          <Note tone="done" label={<Bi en="Checkpoint before the next stage" np="अर्को चरणअघि जाँच" />}>
            <ul>{s.checkpoint.map((it) => <Check key={it.id} it={it} />)}</ul>
          </Note>
        </section>
      ))}
    </DocPage>
  )
}
