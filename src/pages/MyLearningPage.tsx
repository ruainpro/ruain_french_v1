// "My learning":  /my  every section   /my/<id>  one section (ready-made or the learner's own).
// Finished level topics land in their section by themselves; everything else is what the learner puts in.
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { LEVELS, topicKey, topicsOf, type LevelInfo } from '../data/levels'
import type { Topic } from '../data/levels/types'
import { SKILL_GLANCE } from '../data/glance'
import { READY, STARTERS, sectionOfTopic } from '../data/myLearning'
import { UNITS, unitKey } from '../data/units'
import { topicTag, youtubeSearch } from '../data/tutorialLinks'
import { Bi } from '../lib/i18n'
import { KINDS, linesOf, toMarkdown, type Line, type MyItem, type MyKind } from '../lib/my'
import { download, safeUrl, useStore } from '../lib/store'
import { useMy, type AnySection } from '../lib/useMy'
import { BT, DocPage, DocTitle, Example, ExLine, H2, More, Note, PrevNext, UL } from '../components/Doc'
import { GlanceOf } from '../components/Glance'
import Icon from '../components/Icon'
import { Formula } from '../components/LevelPics'
import { ItemCard, ItemForm, field } from '../components/MyItems'
import MyPractice from '../components/MyPractice'
import { kindIcon } from '../components/Resources'
import TopicNote from '../components/TopicNote'
import VideoBox from '../components/VideoBox'

interface Learned { level: LevelInfo; topic: Topic; key: string }
const TOPICS: Learned[] = LEVELS.flatMap((level) => topicsOf(level).map((topic) => ({ level, topic, key: topicKey(level.id, topic.id) })))
const inSection = (id: string) => TOPICS.filter((x) => sectionOfTopic(x.topic.id) === id)
const pinnedFirst = (a: MyItem, b: MyItem) => Number(b.pinned) - Number(a.pinned)
const ICONS = ['📁', '🏦', '🏥', '💼', '🚌', '🛒', '🍲', '🏠', '📞', '✈️', '👨‍👩‍👧', '⭐', '❤️', '🎵', '📰', '🍁']

function SectionForm({ title: t0 = '', icon: i0 = '📁', onSave, onCancel }: { title?: string; icon?: string; onSave: (title: string, icon: string) => void; onCancel?: () => void }) {
  const [title, setTitle] = useState(t0)
  const [icon, setIcon] = useState(i0)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (title.trim()) onSave(title.trim(), icon)
  }
  return (
    <form onSubmit={submit} data-newsection className="my-4 rounded-xl border-2 border-dashed border-fr-line p-4">
      <label className="font-semibold"><Bi en="Name of my section" np="मेरो खण्डको नाम" />
        <input name="section" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={60} placeholder="At the bank · बैंकमा" className={`${field} mt-1 font-normal`} />
      </label>
      <div className="my-3 flex flex-wrap gap-1" role="group" aria-label="Icon">
        {ICONS.map((x) => <button type="button" key={x} aria-pressed={x === icon} aria-label={`Icon ${x}`} onClick={() => setIcon(x)} className={`grid size-10 place-items-center rounded-lg border-2 text-xl ${x === icon ? 'border-fr-blue bg-fr-blue/10' : 'border-transparent hover:bg-fr-soft'}`}>{x}</button>)}
      </div>
      <button disabled={!title.trim()} className="btn btn-primary disabled:opacity-50"><Icon name="check" className="size-4" /> <Bi en="Save section" np="खण्ड राख्नुहोस्" /></button>
      {onCancel && <button type="button" onClick={onCancel} className="btn btn-ghost ml-2"><Bi en="Cancel" np="रद्द" /></button>}
    </form>
  )
}

function Home() {
  const { progress } = useStore()
  const { my, all, addSection, hide } = useMy()
  const go = useNavigate()
  const [q, setQ] = useState('')
  const [quick, setQuick] = useState(false)
  const [making, setMaking] = useState(false)
  const done = (x: Learned) => !!progress.done[x.key]?.length
  const term = q.trim().toLowerCase()
  const nameOf = (id: string) => all.find((s) => s.id === id)
  const found = term ? my.items.filter((i) => [i.title, i.body, i.ex, i.url].some((x) => x.toLowerCase().includes(term))) : []
  const foundTopics = term ? TOPICS.filter((x) => done(x) && [x.topic.fr, x.topic.en, x.topic.np].some((s) => s.toLowerCase().includes(term))) : []
  const visible = all.filter((s) => !my.hidden.includes(s.id))
  const card = (s: AnySection) => {
    const topics = s.own ? [] : inSection(s.id)
    const learned = topics.filter(done).length
    const mine = my.items.filter((i) => i.section === s.id)
    return (
      <Link key={s.id} to={`/my/${s.id}`} className="card flex min-w-0 items-center gap-3 p-4 hover:border-fr-blue">
        <span className="text-3xl" aria-hidden="true">{s.icon}</span>
        <span className="min-w-0 flex-1">
          <span className="block break-words font-semibold">{s.own ? s.en : <Bi en={s.en} np={s.np} />}</span>
          {(learned > 0 || mine.length > 0) && <span className="block text-sm text-fr-mute">{learned > 0 && <>✅ {learned} </>}{mine.length > 0 && <>📝 {mine.length}</>}</span>}
        </span>
      </Link>
    )
  }
  return (
    <DocPage>
      <DocTitle title={{ en: '📒 My learning', np: 'मेरो सिकाइ' }} />
      {UNITS.map((u) => {
        const n = u.lessons.filter((l) => progress.done[unitKey(u.id, l.id)]?.length).length
        return (
          <Link key={u.id} to={`/my/unit/${u.id}`} data-unit className="mt-5 flex items-center gap-4 rounded-2xl bg-fr-blue p-5 text-white hover:opacity-95">
            <span className="grid size-16 shrink-0 place-items-center rounded-full bg-white font-display text-xl font-bold text-ink">{u.id}</span>
            <span className="min-w-0 flex-1">
              <span className="block font-display text-xl font-bold"><Bi en={u.en} np={u.np} /></span>
              <span className="mt-2 block h-2.5 overflow-hidden rounded-full bg-white/30"><span className="block h-full bg-amber-300" style={{ width: `${(n / u.lessons.length) * 100}%` }} /></span>
              <span className="mt-1 block text-sm">{n} / {u.lessons.length} <Bi en="lessons" np="पाठ" /></span>
            </span>
            <span className="text-2xl" aria-hidden="true">❯</span>
          </Link>
        )
      })}

      <Link to="/my/combinations" data-combos className="card mt-5 flex items-center gap-4 p-4 hover:border-fr-blue">
        <span className="text-4xl" aria-hidden="true">🧩</span>
        <span className="min-w-0 flex-1"><span className="block font-display text-xl font-bold text-fr-link"><Bi en="All combinations" np="सबै जोडी" /></span><BT t={{ en: 'Every letter team and word join, with sound, reason and trick.', np: 'हरेक अक्षर जोडी र शब्द जोडाइ, आवाज, कारण र जुक्तिसहित।' }} /></span>
        <span aria-hidden="true">❯</span>
      </Link>
      <Link to="/my/gallery" data-gallery className="card mt-3 flex items-center gap-4 p-4 hover:border-fr-blue">
        <span className="text-4xl" aria-hidden="true">🖼️</span>
        <span className="min-w-0 flex-1"><span className="block font-display text-xl font-bold text-fr-link"><Bi en="Pictures and PDFs" np="चित्र र PDF" /></span><BT t={{ en: 'Every poster, memory picture and PDF in one place, for quick review.', np: 'सबै पोस्टर, सम्झने चित्र र PDF एकै ठाउँमा, छिटो दोहोर्याउन।' }} /></span>
        <span aria-hidden="true">❯</span>
      </Link>

      <H2 t={{ en: 'My notebook', np: 'मेरो कापी' }} />
      <p className="mb-4"><BT t={{ en: 'Finished lessons, notes, words and links, sorted by skill.', np: 'सकेका पाठ, नोट, शब्द र लिङ्क, सीपअनुसार।' }} /></p>
      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">{[...visible.filter((s) => s.own), ...visible.filter((s) => !s.own)].map(card)}</div>
      <div className="mt-5 flex flex-wrap gap-2">
        <button data-quick onClick={() => { setQuick(!quick); setMaking(false) }} aria-expanded={quick} className="btn btn-primary">➕ <Bi en="Add something" np="केही थप्नुहोस्" /></button>
        <button data-make onClick={() => { setMaking(!making); setQuick(false) }} aria-expanded={making} className="btn btn-secondary">📁 <Bi en="New section" np="नयाँ खण्ड" /></button>
      </div>
      {quick && <ItemForm section={visible[0]?.id ?? 'grammar'} onDone={() => setQuick(false)} />}
      {making && <SectionForm onSave={(title, icon) => go(`/my/${addSection(title, icon)}`)} onCancel={() => setMaking(false)} />}

      {(my.items.length > 0 || TOPICS.some(done)) && (
        <label className="mt-6 block text-sm font-semibold">🔎 <Bi en="Search in my learning" np="मेरो सिकाइमा खोज्नुहोस्" />
          <input type="search" name="q" value={q} onChange={(e) => setQ(e.target.value)} className={`${field} mt-1 font-normal`} />
        </label>
      )}
      {term && (
        <section className="my-4 space-y-3" data-found>
          <p className="font-semibold">{found.length + foundTopics.length} <Bi en="found" np="भेटियो" /></p>
          {foundTopics.map((x) => <Link key={x.key} to={`/levels/${x.level.id}/${x.topic.id}`} className="card block p-3 font-semibold text-fr-link">🎯 {x.level.code} · {x.topic.en} · <span className="font-np">{x.topic.np}</span></Link>)}
          {found.map((i) => <ItemCard key={i.id} item={i} where={nameOf(i.section)?.en} />)}
        </section>
      )}
      {my.hidden.length > 0 && (
        <p className="mt-4 flex flex-wrap items-center gap-2 text-sm"><Bi en="Hidden:" np="लुकाइएका:" />
          {all.filter((s) => my.hidden.includes(s.id)).map((s) => <button key={s.id} onClick={() => hide(s.id, false)} className="chip border border-fr-line hover:border-fr-blue">{s.icon} <Bi en={`Show ${s.en}`} np={`${s.np} देखाउनुहोस्`} /></button>)}
        </p>
      )}
      <p className="mt-8 text-sm text-fr-mute"><BT t={{ en: 'Saved only in this browser. Make a backup in ⚙ Settings once a month.', np: 'यही ब्राउजरमा मात्र राखिन्छ। महिनामा एकपटक ⚙ Settings मा ब्याकअप राख्नुहोस्।' }} /></p>
    </DocPage>
  )
}

function LearnedCard({ x }: { x: Learned }) {
  const { progress } = useStore()
  const [open, setOpen] = useState(false)
  const due = progress.review[x.key]?.due
  return (
    <details data-learned className="card p-4" onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary className="cursor-pointer font-semibold">
        {x.topic.emoji} <span className="chip bg-fr-soft">{x.level.code}</span> <span lang="fr" className="text-fr-link">{x.topic.fr}</span>
        <span className="mt-1 block text-sm font-normal"><BT t={x.topic} /></span>
      </summary>
      {open && (
        <div className="mt-3">
          <Formula lines={x.topic.formula} />
          <Note tone="tip" label={<Bi en="Memory trick" np="सम्झने तरिका" />}><BT t={x.topic.memo} /></Note>
          <UL items={x.topic.tips} />
          <Example>{x.topic.ex.map(([fr, en, np]) => <ExLine key={fr} fr={fr} t={{ en, np }} />)}</Example>
          <div className="grid gap-4 md:grid-cols-2">
            <VideoBox id={x.topic.id} search={x.topic.en} />
            <TopicNote storeKey={x.key} title={`${x.level.code} · ${x.topic.en}`} level={x.level.code} />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link to={`/levels/${x.level.id}/${x.topic.id}`} className="btn btn-primary"><Bi en="Open the lesson" np="पाठ खोल्नुहोस्" /> ❯</Link>
            {due && <span className="text-sm text-fr-mute">🔁 <Bi en="Next review:" np="अर्को दोहोर्याइ:" /> {new Date(due).toLocaleDateString()}</span>}
          </div>
        </div>
      )}
    </details>
  )
}

const TABS = [
  { id: 'learn', icon: '📖', en: 'Learn', np: 'सिक्ने' },
  { id: 'mine', icon: '📒', en: 'My content', np: 'मेरो सामग्री' },
  { id: 'practise', icon: '🎮', en: 'Practise', np: 'अभ्यास' },
  { id: 'links', icon: '🎬', en: 'Videos and links', np: 'भिडियो र लिङ्क' },
] as const
type Tab = (typeof TABS)[number]['id']

function Mine({ section, number }: { section: AnySection; number: number }) {
  const { my, addSub, renameSub, removeSub, moveSub } = useMy()
  const [kind, setKind] = useState<MyKind | 'all'>('all')
  const [adding, setAdding] = useState<{ sub: string; kind: MyKind } | null>(null)
  const [name, setName] = useState('')
  const subs = my.subs.filter((s) => s.section === section.id)
  const items = my.items.filter((i) => i.section === section.id)
  const shown = items.filter((i) => kind === 'all' || i.kind === kind).sort(pinnedFirst)
  const newSub = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    addSub(section.id, name.trim())
    setName('')
  }
  const icon = 'grid size-9 place-items-center rounded-lg text-fr-mute hover:bg-fr-soft disabled:opacity-30'
  return (
    <div className="animate-slide-up">
      <p className="mb-2 font-semibold"><Bi en="Add to this section:" np="यो खण्डमा थप्नुहोस्:" /></p>
      <div className="flex flex-wrap gap-2">
        {KINDS.filter((k) => k.id !== 'lesson').map((k) => <button key={k.id} data-add={k.id} onClick={() => setAdding({ sub: '', kind: k.id })} className="btn btn-secondary">➕ {k.icon} <Bi en={k.en} np={k.np} /></button>)}
      </div>
      {adding?.sub === '' && <ItemForm key={adding.kind} section={section.id} kind={adding.kind} onDone={() => setAdding(null)} />}

      {items.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Show">
          {[{ id: 'all' as const, icon: '📚', en: 'All', np: 'सबै' }, ...KINDS].map((k) => {
            const n = k.id === 'all' ? items.length : items.filter((i) => i.kind === k.id).length
            return n > 0 && <button key={k.id} aria-pressed={kind === k.id} onClick={() => setKind(k.id)} className={`chip border ${kind === k.id ? 'border-fr-blue bg-fr-blue text-white' : 'border-fr-line hover:border-fr-blue'}`}>{k.icon} <Bi en={k.en} np={k.np} /> {n}</button>
          })}
        </div>
      )}

      {[{ id: '', title: '' }, ...subs].map((s, n) => {
        const list = shown.filter((i) => i.sub === s.id)
        return (
          <section key={s.id} id={`sub-${s.id || 'general'}`} data-sub className="mt-7 scroll-mt-28">
            <div className="flex flex-wrap items-center gap-1 border-b-2 border-fr-line pb-1">
              <h3 className="min-w-0 flex-1 break-words font-display text-xl font-bold">{number}.{n + 1} {s.id ? s.title : <Bi en="General" np="सामान्य" />}</h3>
              {s.id && (
                <>
                  <button onClick={() => setAdding({ sub: s.id, kind: 'note' })} aria-label={`Add to ${s.title}`} title="Add here" className={icon}><Icon name="plus" className="size-4" /></button>
                  <button disabled={n === 1} onClick={() => moveSub(s.id, -1)} aria-label={`Move ${s.title} up`} title="Move up" className={icon}>↑</button>
                  <button disabled={n === subs.length} onClick={() => moveSub(s.id, 1)} aria-label={`Move ${s.title} down`} title="Move down" className={icon}>↓</button>
                  <button onClick={() => { const t = prompt('New name · नयाँ नाम', s.title)?.trim(); if (t) renameSub(s.id, t.slice(0, 60)) }} aria-label={`Rename ${s.title}`} title="Rename" className={icon}><Icon name="edit" className="size-4" /></button>
                  <button onClick={() => confirm(`Delete the sub-section "${s.title}"? Its content moves to General.\nउप-खण्ड मेटाउने? भित्रका कुरा "सामान्य" मा सर्छन्।`) && removeSub(s.id)} aria-label={`Delete ${s.title}`} title="Delete" className={icon}><Icon name="trash" className="size-4" /></button>
                </>
              )}
            </div>
            {s.id && adding?.sub === s.id && <ItemForm section={section.id} sub={s.id} kind={adding.kind} onDone={() => setAdding(null)} />}
            {list.length ? <div className="mt-3 space-y-3">{list.map((i) => <ItemCard key={i.id} item={i} />)}</div> : <p className="mt-2 text-sm text-fr-mute"><Bi en="Nothing here yet." np="अहिले केही छैन।" /></p>}
          </section>
        )
      })}

      <form onSubmit={newSub} data-newsub className="mt-7 flex flex-col gap-2 rounded-xl border-2 border-dashed border-fr-line p-4 sm:flex-row sm:items-end">
        <label className="flex-1 text-sm font-semibold"><Bi en="New sub-section" np="नयाँ उप-खण्ड" />
          <input name="sub" value={name} onChange={(e) => setName(e.target.value)} maxLength={60} placeholder="Verbs I forget · बिर्सने क्रिया" className={`${field} mt-1 font-normal`} />
        </label>
        <button disabled={!name.trim()} className="btn btn-primary justify-center disabled:opacity-50">➕ <Bi en="Add sub-section" np="उप-खण्ड थप्नुहोस्" /></button>
      </form>
    </div>
  )
}

function LinksTab({ id }: { id: string }) {
  const { resources } = useStore()
  const { my, addItem } = useMy()
  const [adding, setAdding] = useState(false)
  const ready = READY.find((s) => s.id === id)!
  const mine = my.items.filter((i) => i.section === id && (i.kind === 'video' || i.kind === 'link')).sort(pinnedFirst)
  const old = resources.filter((r) => r.tags.includes(topicTag(id)) && !mine.some((i) => i.url === r.url))
  return (
    <div className="animate-slide-up">
      <H2 t={{ en: '⭐ My videos and links', np: '⭐ मेरा भिडियो र लिङ्क' }} />
      <button onClick={() => setAdding(!adding)} aria-expanded={adding} className="btn btn-primary">➕ <Bi en="Add a video or link" np="भिडियो वा लिङ्क थप्नुहोस्" /></button>
      {adding && <ItemForm section={id} kind="video" onDone={() => setAdding(false)} />}
      <div className="mt-3 space-y-3">{mine.map((i) => <ItemCard key={i.id} item={i} />)}</div>
      {old.map((r) => {
        const u = safeUrl(r.url)
        return u && <a key={r.id} href={u} target="_blank" rel="noopener noreferrer" className="mt-2 block break-words font-semibold text-fr-link hover:underline">{kindIcon(r.kind)} {r.title} ↗</a>
      })}

      <H2 t={{ en: '🌐 Practise online', np: '🌐 अनलाइन अभ्यास' }} />
      <div className="grid gap-3 sm:grid-cols-2">
        {ready.links.map((l) => {
          const saved = mine.some((i) => i.url === safeUrl(l.url))
          return (
            <div key={l.url} className="card flex min-w-0 flex-col p-4">
              <a href={l.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-fr-link hover:underline">{kindIcon(l.kind)} {l.title} ↗</a>
              <p className="my-1 flex-1 text-[15px]"><BT t={l} /></p>
              <button disabled={saved} onClick={() => addItem({ section: id, kind: 'link', title: l.title, url: safeUrl(l.url) ?? l.url })} className="btn btn-ghost self-start text-sm">{saved ? <>✓ <Bi en="In my content" np="मेरो सामग्रीमा छ" /></> : <>➕ <Bi en="Keep with my notes" np="मेरो नोटसँग राख्नुहोस्" /></>}</button>
            </div>
          )
        })}
      </div>

      <H2 t={{ en: '▶️ Find a video on YouTube', np: '▶️ YouTube मा भिडियो खोज्नुहोस्' }} />
      <div className="flex flex-wrap gap-2">
        {ready.searches.map((s) => <a key={s.q} href={youtubeSearch(s.q)} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">▶ <Bi en={s.en} np={s.np} /> ↗</a>)}
      </div>

      <H2 t={{ en: '📘 On this site', np: '📘 यही साइटमा' }} />
      <ul className="space-y-2">{ready.lessons.map((l) => <li key={l.path}><Link to={l.path} className="font-semibold text-fr-link hover:underline"><Bi en={l.en} np={l.np} /> ❯</Link></li>)}</ul>
    </div>
  )
}

function SectionPage({ section, number }: { section: AnySection; number: number }) {
  const { progress } = useStore()
  const { my, editSection, removeSection, hide } = useMy()
  const go = useNavigate()
  const [params] = useSearchParams()
  const sub = params.get('sub')
  const { id, own } = section
  const [tab, setTab] = useState<Tab>(own || sub || params.get('tab') === 'mine' ? 'mine' : 'learn')
  const [seenSub, setSeenSub] = useState(sub)
  if (sub !== seenSub) {
    setSeenSub(sub)
    if (sub) setTab('mine')
  }
  const [edit, setEdit] = useState(false)
  const top = useRef<HTMLDivElement>(null)
  const ready = READY.find((s) => s.id === id)
  const starter = STARTERS[id]
  const topics = useMemo(() => (own ? [] : inSection(id)), [own, id])
  const learned = topics.filter((x) => progress.done[x.key]?.length)
  const todo = topics.filter((x) => !progress.done[x.key]?.length)
  const items = my.items.filter((i) => i.section === id)

  // A sub-section chosen in the menu: show it (after Layout has scrolled the new page to the top)
  useEffect(() => {
    if (!sub) return
    const t = setTimeout(() => document.getElementById(`sub-${sub}`)?.scrollIntoView({ block: 'start' }), 60)
    return () => clearTimeout(t)
  }, [sub])

  const [onlyMine, setOnlyMine] = useState(false)
  const own1 = useMemo<Line[]>(() => my.items.filter((i) => i.section === id).flatMap((i) => [
    ...linesOf(i.ex),
    ...(TOPICS.find((x) => x.key === i.topic)?.topic.ex ?? []).map(([fr, en, np]) => ({ fr, en, np })),
  ]), [my.items, id])
  const lines = useMemo<Line[]>(() => (onlyMine ? own1 : [
    ...own1,
    ...(starter?.ex ?? []).map(([fr, en, np]) => ({ fr, en, np })),
    ...topics.filter((x) => progress.done[x.key]?.length).flatMap((x) => x.topic.ex.map(([fr, en, np]) => ({ fr, en, np }))),
  ]), [onlyMine, own1, starter, topics, progress.done])

  const tabs = own ? TABS.filter((t) => t.id === 'mine' || t.id === 'practise') : TABS
  const open = (t: Tab) => {
    setTab(t)
    requestAnimationFrame(() => top.current?.scrollIntoView({ block: 'nearest' }))
  }
  return (
    <DocPage>
      <DocTitle eyebrow={<Link to="/my">📒 <Bi en="My learning" np="मेरो सिकाइ" /></Link>} title={{ en: `${number}. ${section.icon} ${section.en}`, np: own ? `${number}. ${section.icon} ${section.en}` : section.np }} lead={ready?.why} />
      <div className="my-4 flex flex-wrap gap-2 print:hidden">
        {own && <button onClick={() => setEdit(!edit)} className="btn btn-ghost"><Icon name="edit" className="size-4" /> <Bi en="Rename" np="नाम फेर्नुहोस्" /></button>}
        {own && <button onClick={() => { if (confirm(`Delete "${section.en}" and the ${items.length} things in it?\nयो खण्ड र भित्रका ${items.length} कुरा मेटाउने?`)) { go('/my'); removeSection(id) } }} className="btn btn-ghost text-fr-red"><Icon name="trash" className="size-4" /> <Bi en="Delete section" np="खण्ड मेटाउनुहोस्" /></button>}
        {items.length > 0 && <button onClick={() => download(`my-${section.en.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, '-')}.md`, toMarkdown(section.en, my.subs.filter((s) => s.section === id), items), 'text/markdown')} className="btn btn-ghost"><Icon name="download" className="size-4" /> <Bi en="Download" np="डाउनलोड" /></button>}
        {own && <a href={youtubeSearch(`${section.en} French lesson for beginners`)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">🔎 <Bi en="Find videos" np="भिडियो खोज्नुहोस्" /> ↗</a>}
        {!own && !my.hidden.includes(id) && <button onClick={() => { hide(id, true); go('/my') }} className="btn btn-ghost text-sm"><Bi en="Hide this section" np="यो खण्ड लुकाउनुहोस्" /></button>}
      </div>
      {edit && <SectionForm title={section.en} icon={section.icon} onSave={(t, i) => { editSection(id, t, i); setEdit(false) }} onCancel={() => setEdit(false)} />}

      <div ref={top} role="tablist" aria-label="Parts" className={`my-4 grid scroll-mt-28 grid-cols-2 gap-2 print:hidden ${own ? '' : 'sm:grid-cols-4'}`}>
        {tabs.map((t, n) => (
          <button key={t.id} role="tab" data-tab={t.id} aria-selected={t.id === tab} onClick={() => open(t.id)} className={`min-h-12 rounded-xl border-2 border-fr-blue px-2 text-[15px] font-bold transition ${t.id === tab ? 'bg-fr-blue text-white' : 'bg-surface hover:bg-fr-soft'}`}>{n + 1}. {t.icon} <Bi en={t.en} np={t.np} /></button>
        ))}
      </div>

      {tab === 'learn' && starter && (
        <div className="animate-slide-up">
          {SKILL_GLANCE[id] && <GlanceOf key={id} g={SKILL_GLANCE[id]} />}
          <H2 t={{ en: '💡 Tips and tricks', np: '💡 सुझाव र जुक्ति' }} />
          <UL items={starter.tips} />
          <H2 t={{ en: '🧠 Things to remember', np: '🧠 सम्झने कुरा' }} />
          <Note tone="note" label={<Bi en="Remember" np="सम्झनुहोस्" />}><UL items={starter.remember} /></Note>
          <More t={{ en: '💬 Sentences to say', np: '💬 भन्ने वाक्य' }}>{starter.ex.map(([fr, en, np]) => <ExLine key={fr} fr={fr} t={{ en, np }} />)}</More>
          <H2 t={{ en: `🎯 What I learned (${learned.length})`, np: `🎯 मैले सिकेको (${learned.length})` }} />
          {learned.length ? <div className="space-y-3">{learned.map((x) => <LearnedCard key={x.key} x={x} />)}</div> : (
            <BT t={topics.length
              ? { en: 'Finish the quiz of a lesson below. The lesson then appears here with its rule, tips, video and your note.', np: 'तलको कुनै पाठको क्विज सक्नुहोस्। त्यसपछि पाठ नियम, जुक्ति, भिडियो र तपाईंको नोटसहित यहाँ देखिन्छ।' }
              : { en: 'No level lesson belongs only to this skill. Use "My content" to keep what you learn here.', np: 'यो सीपका लागि मात्र छुट्टै स्तर पाठ छैन। यहाँ सिकेका कुरा "मेरो सामग्री" मा राख्नुहोस्।' }} />
          )}
          {todo.length > 0 && (
            <>
              <H2 t={{ en: '➡️ Learn next', np: '➡️ अब सिक्ने' }} />
              <ul className="space-y-2">{todo.slice(0, 4).map((x) => <li key={x.key}><Link to={`/levels/${x.level.id}/${x.topic.id}`} className="card flex items-center gap-3 p-3 hover:border-fr-blue"><span className="text-2xl" aria-hidden="true">{x.topic.emoji}</span><span className="min-w-0 flex-1"><b className="text-fr-link">{x.level.code} · {x.topic.fr}</b><span className="block text-sm"><BT t={x.topic} /></span></span><span aria-hidden="true">❯</span></Link></li>)}</ul>
            </>
          )}
        </div>
      )}
      {tab === 'mine' && <Mine section={section} number={number} />}
      {tab === 'practise' && (
        <div className="animate-slide-up">
          {!own && own1.length > 0 && <label className="flex items-center gap-2 font-semibold"><input type="checkbox" checked={onlyMine} onChange={(e) => setOnlyMine(e.target.checked)} className="size-5" /> <Bi en="Only what I added" np="मैले थपेका मात्र" /></label>}
          <MyPractice key={String(onlyMine)} lines={lines} name={`My words · ${section.en}`} section={id} />
        </div>
      )}
      {tab === 'links' && ready && <LinksTab id={id} />}
      <PrevNext />
    </DocPage>
  )
}

export default function MyLearningPage() {
  const { id } = useParams()
  const { all } = useMy()
  if (!id) return <Home />
  const n = all.findIndex((s) => s.id === id)
  if (n < 0)
    return (
      <DocPage>
        <DocTitle title={{ en: 'This section does not exist', np: 'यो खण्ड छैन' }} lead={{ en: 'It may have been deleted, or it was made in another browser.', np: 'यो मेटाइएको हुन सक्छ, वा अर्को ब्राउजरमा बनाइएको थियो।' }} />
        <Link to="/my" className="btn btn-primary my-4">📒 <Bi en="All my sections" np="मेरा सबै खण्ड" /></Link>
      </DocPage>
    )
  return <SectionPage key={id} section={all[n]} number={n + 1} />
}
