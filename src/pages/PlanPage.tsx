// TEF / TCF › 90-day plan. First visit: choose the hours, see an honest forecast. After that: what to do today.
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { LEVELS, topicKey, topicsOf } from '../data/levels'
import { CHECKS, DAYS, LADDER, LISTEN, PACES, STAGES, WEEKS, isCheckDay, paceOf, plannedBy, stageOf, taskSet, weekOf, type BlockId, type Pace, type Stage } from '../data/plan90'
import { TCF, TEF } from '../data/exam'
import { useStore } from '../lib/store'
import { speak } from '../lib/speech'
import { planDay, today } from '../lib/plan'
import { Bi } from '../lib/i18n'
import { BT, DocTitle, Example, ExLine, H2, More, Note, P, PrevNext, UL, type Text } from '../components/Doc'
import { Recorder } from '../components/PracticeKit'
import { openWritingPad } from '../components/UnitBlocks'
import { SoundText } from '../components/Sound'
import Icon from '../components/Icon'

const TOPICS = (['a0', 'a1', 'a2'] as const).flatMap((id) => { const l = LEVELS.find((x) => x.id === id)!; return topicsOf(l).map((topic) => ({ level: l, topic })) })
const SIZES = Object.fromEntries(LEVELS.map((l) => [l.id, topicsOf(l).length])) as Partial<Record<Stage, number>>
const MAX = 660

/** Hours needed for each level, and how far this speed goes in 90 days */
function Forecast({ pace }: { pace: Pace }) {
  const hours = pace.hours * DAYS
  const months = 610 / pace.hours / 30.4
  return (
    <div data-forecast={hours} className="my-5 rounded-xl border border-fr-line p-4 sm:p-5">
      <div className="text-lg font-bold"><Bi en={`${DAYS} days × ${pace.hours} hours = ${hours} hours`} np={`${DAYS} दिन × ${pace.hours} घण्टा = ${hours} घण्टा`} /></div>
      <div className="relative mt-3 h-6 overflow-hidden rounded-full bg-fr-soft" aria-hidden="true">
        <div className="h-full rounded-full bg-fr-blue transition-[width] duration-700" style={{ width: `${(hours / MAX) * 100}%` }} />
        {LADDER.map((x) => <span key={x.level} className="absolute top-0 h-full w-0.5 bg-ink/60" style={{ left: `${(x.hours / MAX) * 100}%` }} />)}
      </div>
      <ol className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {LADDER.map((x) => (
          <li key={x.level} className={`rounded-lg border-2 p-2 text-center ${hours >= x.hours ? 'border-green-600' : 'border-dashed border-fr-line'}`}>
            <span className="font-display text-xl font-bold">{x.level} {hours >= x.hours && '✓'}</span>
            <span className="block text-sm">{x.nclc}</span>
            <span className="block text-sm text-fr-mute">≈ {x.hours} <Bi en="hours" np="घण्टा" /></span>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-[16px] font-semibold"><BT t={pace.reach} /></p>
      <p className="mt-1 text-[15px] text-fr-mute"><BT t={{ en: `At this speed, 610 hours take about ${months < 3.2 ? '3' : Math.round(months)} months. These are averages: some people need less, many need more.`, np: `यो गतिमा ६१० घण्टालाई करिब ${months < 3.2 ? '3' : Math.round(months)} महिना लाग्छ। यी औसत हुन्: कसैलाई कम, धेरैलाई बढी चाहिन्छ।` }} /></p>
    </div>
  )
}

function PacePicker({ hours, pick }: { hours: number; pick: (h: number) => void }) {
  return (
    <div role="radiogroup" aria-label="Hours a day" className="my-4 grid gap-3 sm:grid-cols-3">
      {PACES.map((p) => (
        <button key={p.hours} data-pace={p.hours} role="radio" aria-checked={p.hours === hours} onClick={() => pick(p.hours)} className={`rounded-xl border-2 p-4 text-center ${p.hours === hours ? 'border-fr-blue bg-fr-soft' : 'border-fr-line hover:border-fr-blue'}`}>
          <span className="text-4xl" aria-hidden="true">{p.icon}</span>
          <span className="mt-1 block text-lg font-bold"><BT t={p.name} /></span>
        </button>
      ))}
    </div>
  )
}

/** 13 steps going up, one per week, coloured by level. A flag marks a week that decides something. */
function Stairs({ pace, week, pick }: { pace: Pace; week?: number; pick?: (w: number) => void }) {
  const used = [...new Set(pace.weeks)]
  return (
    <figure className="mb-5 mt-10">
      <div className="flex h-44 items-end gap-1 sm:gap-1.5" data-stairs>
        {pace.weeks.map((s, i) => {
          const w = i + 1
          return (
            <button key={w} data-week={w} disabled={!pick} onClick={() => pick?.(w)} aria-current={w === week ? 'step' : undefined} aria-label={`Week ${w}: ${STAGES[s].code}`} style={{ height: `${28 + (i * 72) / (WEEKS - 1)}%` }}
              className={`relative min-w-0 flex-1 rounded-t-md pt-1 text-center text-sm font-bold text-white ${STAGES[s].colour} ${w === week ? 'outline-4 outline-offset-1 outline-ink' : 'enabled:hover:opacity-85'}`}>
              {CHECKS[pace.hours][w] && <span className="absolute inset-x-0 -top-6 text-lg" aria-hidden="true">🚩</span>}
              {w}
            </button>
          )
        })}
      </div>
      <figcaption className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
        {used.map((s) => <span key={s} className="inline-flex items-center gap-1.5"><span className={`size-3.5 rounded ${STAGES[s].colour}`} aria-hidden="true" /><b>{STAGES[s].code}</b> <Bi en={STAGES[s].en} np={STAGES[s].np} /></span>)}
        <span>🚩 <Bi en="Test week" np="जाँचको हप्ता" /></span>
      </figcaption>
    </figure>
  )
}

interface Block { id: string; icon: string; t: Text; minutes: number; body: ReactNode }
const go = 'inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-fr-soft px-3 py-1.5 font-semibold text-fr-link hover:bg-fr-line'

function dayBlocks(day: number, pace: Pace, done: (k: string) => boolean): Block[] {
  const stage = stageOf(day, pace)
  const min = (id: BlockId) => pace.minutes[id]
  const review: Block = { id: 'review', icon: '🔁', t: { en: 'Review', np: 'दोहोर्याइ' }, minutes: min('review'), body: <Link className={go} to="/levels/review"><Bi en="Review today" np="आजको दोहोर्याइ" /> ›</Link> }
  if (isCheckDay(day)) {
    const c = CHECKS[pace.hours][weekOf(day)]
    const later = stage === 'b1' || stage === 'b2' || stage === 'exam'
    const total = pace.hours * 60
    return [
      review,
      c ? {
        id: 'check', icon: '🚩', t: c.title, minutes: Math.round(total * 0.4), body: (
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
              <Link className={go} to={c.to}><BT t={c.link} /> ›</Link>
              {later && [['TEF Canada', TEF.url], ['TCF Canada', TCF.url]].map(([n, url]) => <a key={n} className={go} href={url} target="_blank" rel="noopener noreferrer">{n}: <Bi en="official samples" np="आधिकारिक नमुना" /> <Icon name="external" className="size-3.5" /></a>)}
            </div>
            <p>✅ <BT t={c.pass} /></p>
            <p>⏳ <BT t={c.fail} /></p>
          </div>),
      } : { id: 'check', icon: '📝', t: { en: 'Weekly test', np: 'साप्ताहिक जाँच' }, minutes: Math.round(total * 0.4), body: later ? <Link className={go} to="/practice/exam?test=tef&mode=exam"><Bi en="Two timed sections" np="समय राखेर दुई खण्ड" /> ›</Link> : <BT t={{ en: 'Repeat the quiz of every topic you learned this week. Aim for 80%.', np: 'यो हप्ता सिकेका सबै विषयको क्विज फेरि गर्नुहोस्। लक्ष्य ८०%।' }} /> },
      { id: 'talk', icon: '🧑‍🏫', t: { en: 'Talk with a real person', np: 'साँचो मानिससँग बोल्नुहोस्' }, minutes: Math.round(total * 0.3), body: <><BT t={{ en: 'A tutor or a language partner. Ask them to correct you and write down 5 mistakes.', np: 'शिक्षक वा भाषा साथी। सच्याउन भन्नुहोस् र ५ गल्ती टिप्नुहोस्।' }} /><Link className={`${go} mt-2 flex w-fit`} to="/learn/links"><Bi en="Where to find one" np="कहाँ भेट्ने" /> ›</Link></> },
      { id: 'fix', icon: '🛠️', t: { en: 'Fix your mistakes, then rest', np: 'गल्ती सच्याएर आराम' }, minutes: Math.round(total * 0.2), body: <BT t={{ en: 'Read your mistake list aloud, in the correct form. Then stop: sleep helps memory.', np: 'गल्तीको सूची सही रूपमा ठूलो स्वरमा पढ्नुहोस्। अनि रोक्नुहोस्: निद्राले सम्झन मद्दत गर्छ।' }} /> },
    ]
  }
  const topics = TOPICS.slice(plannedBy(day - 1, pace, SIZES), plannedBy(day, pace, SIZES))
  const level = LEVELS.find((l) => l.id === stage)
  const nth = Array.from({ length: day }, (_, i) => i + 1).filter((d) => stageOf(d, pace) === stage && !isCheckDay(d)).length - 1
  const set = taskSet(stage)
  const say = set.speak[nth % set.speak.length]
  const write = set.write[nth % set.write.length]
  const hear = LISTEN[stage]
  let lesson: ReactNode
  if (stage === 'exam') {
    const skill = (['listening', 'reading', 'writing', 'speaking'] as const)[nth % 4]
    const name = { listening: ['Listening', 'सुनाइ'], reading: ['Reading', 'पढाइ'], writing: ['Writing', 'लेखाइ'], speaking: ['Speaking', 'बोलाइ'] }[skill]
    lesson = (
      <div className="flex flex-wrap gap-2">
        <a className={go} href={TEF.url} target="_blank" rel="noopener noreferrer"><Bi en={`One official sample, timed: ${name[0]}`} np={`समय राखेर आधिकारिक नमुना: ${name[1]}`} /> <Icon name="external" className="size-3.5" /></a>
        <Link className={go} to={`/exam/${skill}`}><Bi en={`Tips: ${name[0]}`} np={`सुझाव: ${name[1]}`} /> ›</Link>
      </div>)
  } else if (stage === 'b1' || stage === 'b2') {
    const row = level!.plan![nth % level!.plan!.length]
    lesson = <><div><b lang="fr">{row[0]}</b> · <BT t={{ en: row[1], np: row[2] }} /></div><SoundText fr={row[0]} className="block text-sm" /><Link className={`${go} mt-2 flex w-fit`} to={`/levels/${stage}`}><Bi en="Watch the video, then write 10 sentences" np="भिडियो हेर्नुहोस्, अनि १० वाक्य लेख्नुहोस्" /> ›</Link></>
  } else {
    lesson = topics.length ? (
      <div className="flex flex-col items-start gap-2">
        {topics.map(({ level: l, topic }) => <Link key={topic.id} data-topic={topic.id} className={go} to={`/levels/${l.id}/${topic.id}`}>{done(topicKey(l.id, topic.id)) ? '✅' : topic.emoji} <span><Bi en={topic.en} np={topic.np} /></span></Link>)}
      </div>
    ) : <><BT t={{ en: 'No new topic today. Repeat the games of your weakest topic.', np: 'आज नयाँ विषय छैन। सबैभन्दा कमजोर विषयका खेल फेरि खेल्नुहोस्।' }} /><Link className={`${go} mt-2 flex w-fit`} to={`/levels/${stage}`}><Bi en="Choose a topic" np="विषय छान्नुहोस्" /> ›</Link></>
  }
  return [
    review,
    { id: 'lesson', icon: '📖', t: stage === 'exam' ? { en: 'Timed practice', np: 'समय राखेर अभ्यास' } : { en: 'New lesson', np: 'नयाँ पाठ' }, minutes: min('lesson'), body: lesson },
    { id: 'words', icon: '🔤', t: stage === 'a0' ? { en: 'Sounds', np: 'आवाज' } : { en: '15 to 25 new words', np: '१५ देखि २५ नयाँ शब्द' }, minutes: min('words'), body: stage === 'a0' ? <Link className={go} to={`/my/unit/${['0.1', '0.2', '0.4'][nth % 3]}`}><Bi en="One sound lesson in My learning" np="मेरो सिकाइमा एउटा आवाजको पाठ" /> ›</Link> : <Link className={go} to="/vocabulary/today"><Bi en="Today's words" np="शब्दसूची छान्नुहोस्" /> ›</Link> },
    { id: 'listen', icon: '🎧', t: { en: 'Listen', np: 'सुन्नुहोस्' }, minutes: min('listen'), body: <><BT t={hear.t} /><a className={`${go} mt-2 flex w-fit`} href={hear.url} target="_blank" rel="noopener noreferrer">{hear.name} <Icon name="external" className="size-3.5" /></a></> },
    { id: 'speak', icon: '🗣️', t: { en: 'Speak', np: 'बोल्नुहोस्' }, minutes: min('speak'), body: (
      <div className="space-y-2">
        <BT t={say} />
        <button onClick={() => speak(say.fr.replace(/…/g, ' '))} className="block text-left"><span className="text-sm text-fr-mute"><Bi en="Begin like this:" np="यसरी सुरु:" /></span> <b lang="fr">🔊 {say.fr}</b><SoundText fr={say.fr} className="block text-sm" /></button>
        <Recorder />
      </div>) },
    { id: 'write', icon: '✍️', t: { en: 'Write', np: 'लेख्नुहोस्' }, minutes: min('write'), body: (
      <div className="space-y-2">
        <BT t={write} />
        <button onClick={() => speak(write.fr.replace(/…/g, ' '))} className="block text-left"><span className="text-sm text-fr-mute"><Bi en="Begin like this:" np="यसरी सुरु:" /></span> <b lang="fr">🔊 {write.fr}</b><SoundText fr={write.fr} className="block text-sm" /></button>
        <button className={go} onClick={() => openWritingPad({ ...write, level: STAGES[stage].code })}><Bi en="Write it here and check it" np="यहीँ लेखेर जाँच्नुहोस्" /> ›</button>
      </div>) },
  ]
}

function Today({ plan, pace }: { plan: { start: string; hours: number; ticks: string[] }; pace: Pace }) {
  const { progress, setPlan } = useStore()
  const now = planDay(plan.start)
  const [day, setDay] = useState(now)
  const done = (k: string) => (progress.done[k] ?? []).length > 0
  const stage = stageOf(day, pace)
  const blocks = dayBlocks(day, pace, done)
  const ticked = blocks.filter((b) => plan.ticks.includes(`${day}:${b.id}`)).length
  const learned = TOPICS.filter((x) => done(topicKey(x.level.id, x.topic.id))).length
  const behind = plannedBy(now - 1, pace, SIZES) - learned
  const next = TOPICS.find((x) => !done(topicKey(x.level.id, x.topic.id)))
  const toggle = (id: string) => setPlan((p) => p && ({ ...p, ticks: p.ticks.includes(id) ? p.ticks.filter((x) => x !== id) : [...p.ticks, id] }))
  return (
    <>
      <Stairs pace={pace} week={weekOf(day)} pick={(w) => setDay(w === weekOf(now) ? now : (w - 1) * 7 + 1)} />
      {behind > 0 && next && (
        <Note tone="warn" label={<Bi en={`${behind} ${behind === 1 ? 'lesson' : 'lessons'} behind`} np={`${behind} पाठ पछि`} />}>
          <BT t={{ en: 'Do not skip them. Do this one first, or choose a slower speed below.', np: 'नछोड्नुहोस्। पहिले यो गर्नुहोस्, वा तल ढिलो गति छान्नुहोस्।' }} />{' '}
          <Link className="font-semibold text-fr-link hover:underline" to={`/levels/${next.level.id}/${next.topic.id}`}><Bi en={next.topic.en} np={next.topic.np} /> ›</Link>
        </Note>
      )}
      <section data-day={day} className={`my-5 overflow-hidden rounded-2xl border-2 ${day === now ? 'border-fr-blue' : 'border-fr-line'}`}>
        <header className={`flex items-center gap-2 p-3 text-white ${STAGES[stage].colour}`}>
          <button data-prev disabled={day === 1} onClick={() => setDay(day - 1)} aria-label="Day before" className="grid size-11 shrink-0 place-items-center rounded-lg text-xl hover:bg-white/15 disabled:opacity-40">❮</button>
          <div className="min-w-0 flex-1 text-center">
            <div className="font-display text-2xl font-bold"><Bi en={`Day ${day} of ${DAYS}`} np={`दिन ${day} / ${DAYS}`} /></div>
            <div className="text-sm">{day === now && <b><Bi en="Today" np="आज" /> · </b>}{STAGES[stage].code} · <Bi en={STAGES[stage].en} np={STAGES[stage].np} /></div>
          </div>
          <button data-next disabled={day === DAYS} onClick={() => setDay(day + 1)} aria-label="Day after" className="grid size-11 shrink-0 place-items-center rounded-lg text-xl hover:bg-white/15 disabled:opacity-40">❯</button>
        </header>
        <div className="h-2 bg-fr-soft"><div className="h-full bg-green-600 transition-[width]" style={{ width: `${(ticked / blocks.length) * 100}%` }} /></div>
        <ol className="divide-y divide-fr-line">
          {blocks.map((b) => {
            const id = `${day}:${b.id}`
            const on = plan.ticks.includes(id)
            return (
              <li key={id} data-block={b.id} className="flex gap-3 p-4">
                <input type="checkbox" checked={on} onChange={() => toggle(id)} aria-label={`Done: ${b.t.en}`} className="mt-1 size-6 shrink-0 accent-green-600" />
                <div className="min-w-0 flex-1">
                  <div className={`mb-1.5 text-lg font-bold ${on ? 'text-fr-mute line-through' : ''}`}>{b.icon} <Bi en={b.t.en} np={b.t.np} /> <span className="whitespace-nowrap text-sm font-normal text-fr-mute">{b.minutes} min</span></div>
                  {!on && <div className="text-[16px]">{b.body}</div>}
                </div>
              </li>
            )
          })}
        </ol>
        {ticked === blocks.length && <div data-daydone className="animate-slide-up bg-green-600/15 p-4 text-center text-lg font-bold">🏆 <Bi en="Day finished. See you tomorrow!" np="आजको दिन सकियो। भोलि भेटौँला!" /></div>}
      </section>
      {day !== now && <button onClick={() => setDay(now)} className="btn btn-secondary">↩ <Bi en="Back to today" np="आजमा फर्कनुहोस्" /></button>}
    </>
  )
}

const WORD_LISTS: [string, Text, string][] = [
  ['💼', { en: 'Work', np: 'काम' }, 'travail'], ['🏙️', { en: 'Housing and city', np: 'घर र सहर' }, 'ville'], ['🩺', { en: 'Health', np: 'स्वास्थ्य' }, 'sante'], ['🌦️', { en: 'Weather', np: 'मौसम' }, 'meteo'],
  ['🛒', { en: 'Food and shopping', np: 'खाना र किनमेल' }, 'nourriture'], ['👨‍👩‍👧', { en: 'Family', np: 'परिवार' }, 'famille'], ['🍁', { en: 'Immigration', np: 'आप्रवासन' }, 'canada'], ['🔗', { en: 'Linking words', np: 'जोड्ने शब्द' }, 'connecteurs'],
]

function Extras() {
  return (
    <>
      <H2 t={{ en: 'Your tutor says', np: 'शिक्षकको सल्लाह' }} />
      <More t={{ en: '📅 When should I book the exam?', np: '📅 परीक्षा कहिले बुक गर्ने?' }}>
        <UL items={[
          { en: 'Not today. Book when a full practice test gives you NCLC 5 in all four skills. Good centres fill up 6 to 8 weeks ahead.', np: 'आज होइन। पूरा नमुना परीक्षामा चारै सीपमा NCLC 5 आएपछि बुक गर्नुहोस्। राम्रा केन्द्र ६–८ हप्ताअघि नै भरिन्छन्।' },
          { en: 'Read the rules for changing the date and for taking the test again before you pay.', np: 'पैसा तिर्नुअघि मिति सार्ने र फेरि परीक्षा दिने नियम पढ्नुहोस्।' },
          { en: 'An exam taken too early costs money and gives you NCLC 4. Two more months can give you NCLC 7.', np: 'चाँडो दिएको परीक्षाले पैसा खर्च गराउँछ र NCLC 4 दिन्छ। थप दुई महिनाले NCLC 7 दिन सक्छ।' },
        ]} />
      </More>
      <More t={{ en: '🎯 What NCLC 7 asks for', np: '🎯 NCLC 7 लाई के चाहिन्छ' }}>
        <UL items={[
          { en: 'NCLC 7 in each of the four skills. One weak skill blocks the French bonus, so give it the most time.', np: 'चारै सीपमा NCLC 7। एउटा कमजोर सीपले बोनस रोक्छ, त्यसैले त्यसैलाई बढी समय।' },
          { en: 'Writing and speaking need a person. A website finds small mistakes, but only a teacher can say if you are at NCLC 7.', np: 'लेखाइ र बोलाइलाई मानिस चाहिन्छ। वेबसाइटले साना गल्ती भेट्छ, तर NCLC 7 पुगियो कि भन्न शिक्षक नै चाहिन्छ।' },
          { en: 'The B1 and B2 lessons of this site are not written yet. In those weeks, use the videos, the news and your tutor.', np: 'यो साइटका B1 र B2 पाठ अझै लेखिएका छैनन्। ती हप्तामा भिडियो, समाचार र शिक्षक प्रयोग गर्नुहोस्।' },
        ]} />
        <Link to="/exam/scores" className={go}><Bi en="Scores and NCLC levels" np="अंक र NCLC स्तर" /> ›</Link>
      </More>
      <More t={{ en: '🎧 Shadowing: train your ear and your mouth together', np: '🎧 Shadowing: कान र मुख सँगै अभ्यास' }}>
        <ol className="my-3 list-decimal space-y-1.5 pl-6 text-[16px] leading-7 marker:font-bold marker:text-fr-blue">
          {[
            { en: 'Choose 1 minute of audio that has a text.', np: 'लिखित पाठ भएको १ मिनेटको अडियो छान्नुहोस्।' },
            { en: 'Listen once. Then read the text and look up the new words.', np: 'एक पटक सुन्नुहोस्। अनि पाठ पढेर नयाँ शब्द हेर्नुहोस्।' },
            { en: 'Play it again and speak with the speaker, one second behind.', np: 'फेरि बजाएर वक्तासँगै, एक सेकेन्ड पछि बोल्नुहोस्।' },
            { en: 'Repeat 5 times, then record yourself and compare.', np: '५ पटक दोहोर्याउनुहोस्, अनि रेकर्ड गरी तुलना गर्नुहोस्।' },
          ].map((x) => <li key={x.en}><BT t={x} /></li>)}
        </ol>
      </More>
      <More t={{ en: '📓 Keep a mistake list', np: '📓 गल्तीको सूची राख्नुहोस्' }}>
        <P t={{ en: 'For every mistake write three things: what you said, the correct French, and the rule. Most learners repeat the same 20 mistakes.', np: 'हरेक गल्तीमा तीन कुरा: के भन्नुभयो, सही फ्रेन्च, र नियम। धेरैले उही २० गल्ती दोहोर्याउँछन्।' }} />
        <Example>
          <ExLine fr="J'ai 30 ans." t={{ en: 'Not « je suis 30 ans ». Age uses avoir.', np: '« je suis 30 ans » होइन। उमेरमा avoir।' }} />
          <ExLine fr="Je suis allé au Canada." t={{ en: 'Not « j’ai allé ». aller uses être in the past.', np: '« j’ai allé » होइन। aller को भूतकालमा être।' }} />
        </Example>
        <Link to="/my" className={go}><Bi en="Keep it in My learning" np="मेरो सिकाइमा राख्नुहोस्" /> ›</Link>
      </More>
      <More t={{ en: '🔤 Words the exam loves', np: '🔤 परीक्षामा धेरै आउने शब्द' }}>
        <div className="my-2 flex flex-wrap gap-2">{WORD_LISTS.map(([icon, t, id]) => <Link key={id} to={`/vocabulary/${id}`} className={go}>{icon} <span><Bi en={t.en} np={t.np} /></span></Link>)}</div>
      </More>
    </>
  )
}

export default function PlanPage() {
  const { progress, setPlan } = useStore()
  const plan = progress.plan
  const [hours, setHours] = useState(4)
  const pace = paceOf(plan?.hours ?? hours)
  if (!plan) return (
    <>
      <DocTitle title={{ en: 'NCLC 7 in 90 days: your plan', np: '९० दिनमा NCLC 7: तपाईंको योजना' }} lead={{ en: 'Be honest about your time. The plan changes with it, and tells you every day what to do.', np: 'आफ्नो समयबारे इमानदार हुनुहोस्। योजना त्यहीअनुसार बन्छ, र हरेक दिन के गर्ने भन्छ।' }} />
      <H2 t={{ en: 'How many hours can you study every day?', np: 'दिनहुँ कति घण्टा पढ्न सक्नुहुन्छ?' }} />
      <PacePicker hours={hours} pick={setHours} />
      <Forecast key={hours} pace={pace} />
      <Stairs pace={pace} />
      <button data-startplan onClick={() => { setPlan(() => ({ start: today(), hours, ticks: [] })); window.scrollTo(0, 0) }} className="btn btn-primary min-h-14 w-full text-xl">🚀 <Bi en="Start today: day 1" np="आजै सुरु: दिन १" /></button>
      <Extras />
      <PrevNext />
    </>
  )
  return (
    <>
      <DocTitle title={{ en: 'Your 90-day plan', np: 'तपाईंको ९० दिने योजना' }} lead={{ en: 'Do the blocks from top to bottom. Tick each one when you finish.', np: 'माथिदेखि तलसम्म गर्नुहोस्। सकेपछि चिन्ह लगाउनुहोस्।' }} />
      <Today key={`${plan.start}${plan.hours}`} plan={plan} pace={pace} />
      <More t={{ en: '⚙️ My forecast, and change my speed', np: '⚙️ मेरो अनुमान, र गति बदल्ने' }}>
        <PacePicker hours={plan.hours} pick={(h) => setPlan((p) => p && ({ ...p, hours: h }))} />
        <Forecast key={plan.hours} pace={pace} />
        <button data-restart onClick={() => { if (window.confirm('Start again from day 1? Your ticks will be removed. Your lessons stay saved.')) setPlan(() => ({ start: today(), hours: plan.hours, ticks: [] })) }} className="btn btn-ghost text-sm">↻ <Bi en="Start again from day 1" np="दिन १ बाट फेरि सुरु" /></button>
      </More>
      <Extras />
      <PrevNext />
    </>
  )
}
