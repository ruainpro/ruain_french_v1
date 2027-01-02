// French Course › Tutorial links by section: trusted free sites, ready-made YouTube searches and the matching
// lessons for each skill. Any link (curated or your own) can be saved into a section; saved links are normal
// library resources tagged "topic:<id>", so they also show in Notebook › Library.
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { LINK_TOPICS, topicTag, youtubeSearch, type LinkTopic } from '../data/tutorialLinks'
import { safeUrl, useStore, type ResourceKind } from '../lib/store'
import { Bi } from '../lib/i18n'
import { BT, DocPage, DocTitle, Note, PrevNext } from '../components/Doc'
import { guessKind, kindIcon } from '../components/Resources'
import Icon from '../components/Icon'

function useTopicSave(topic: LinkTopic) {
  const { resources, addResource, updateResource, deleteResource } = useStore()
  const tag = topicTag(topic.id)
  const saved = resources.filter((r) => r.tags.includes(tag))
  const isSaved = (url: string) => saved.some((r) => r.url === url)
  const save = (url: string, title: string, kind: ResourceKind) => {
    const existing = resources.find((r) => r.url === url)
    if (existing) {
      if (!existing.tags.includes(tag)) updateResource(existing.id, { tags: [...existing.tags, tag] })
    } else addResource({ url, title, kind, note: '', tags: [tag] })
  }
  const remove = (id: string) => {
    const r = resources.find((x) => x.id === id)
    if (!r) return
    const rest = r.tags.filter((t) => t !== tag)
    if (rest.length || r.lessonId || r.levelId) updateResource(id, { tags: rest })
    else deleteResource(id)
  }
  return { saved, isSaved, save, remove }
}

function SaveButton({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      disabled={on}
      className={`grid size-9 shrink-0 place-items-center rounded-lg ${on ? 'bg-green-600 text-white' : 'bg-fr-soft hover:bg-fr-blue hover:text-white'}`}
      aria-label={on ? `Saved: ${label}` : `Save: ${label}`}
      title={on ? 'Saved' : 'Save to this section'}
    >
      <Icon name={on ? 'check' : 'plus'} className="size-4" />
    </button>
  )
}

function AddOwn({ onAdd }: { onAdd: (url: string, title: string) => void }) {
  const [url, setUrl] = useState('')
  const [title, setTitle] = useState('')
  const [err, setErr] = useState(false)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const u = safeUrl(url)
    if (!u) return setErr(true)
    onAdd(u, title.trim() || new URL(u).hostname.replace(/^www\./, ''))
    setUrl('')
    setTitle('')
    setErr(false)
  }
  return (
    <form onSubmit={submit} className="mt-3 flex flex-col gap-2 sm:flex-row">
      <input value={url} onChange={(e) => { setUrl(e.target.value); setErr(false) }} placeholder="https://… (YouTube video, website, PDF)" aria-label="Link address" className={`min-w-0 flex-[2] rounded-lg border bg-surface px-3 py-2 text-sm ${err ? 'border-fr-red' : 'border-fr-line'}`} />
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Name (optional)" aria-label="Link name" className="min-w-0 flex-1 rounded-lg border border-fr-line bg-surface px-3 py-2 text-base lg:text-sm" />
      <button className="btn btn-primary shrink-0 justify-center"><Icon name="plus" className="size-4" /> <Bi en="Save link" np="लिङ्क राख्नुहोस्" /></button>
    </form>
  )
}

function Topic({ t }: { t: LinkTopic }) {
  const { saved, isSaved, save, remove } = useTopicSave(t)
  return (
    <section id={t.id} className="scroll-mt-28">
      <hr className="my-8 border-fr-line" />
      <h2 className="font-display text-2xl font-bold">{t.icon} <Bi en={t.en} np={t.np} /></h2>
      <p className="mt-1 text-[15px] text-fr-mute"><BT t={t.why} /></p>

      <div className="mt-3 flex flex-wrap gap-2">
        {t.lessons.map((l) => (
          <Link key={l.path} to={l.path} className="chip bg-fr-blue/10 font-semibold text-fr-link hover:underline">📘 <Bi en={l.en} np={l.np} /></Link>
        ))}
      </div>

      <h3 className="eyebrow mt-5 mb-2"><Bi en="Websites" np="वेबसाइट" /></h3>
      <ul className="grid gap-2 sm:grid-cols-2">
        {t.links.map((l) => (
          <li key={l.url} className="flex gap-3 rounded-xl border border-fr-line bg-surface p-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-fr-soft" aria-hidden="true">{kindIcon(l.kind)}</span>
            <div className="min-w-0 flex-1">
              <a href={l.url} target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-fr-link hover:underline">{l.title} <Icon name="external" className="inline size-3.5" /></a>
              <p className="text-sm text-fr-mute"><BT t={{ en: l.en, np: l.np }} /></p>
            </div>
            <SaveButton on={isSaved(l.url)} onClick={() => save(l.url, l.title, l.kind)} label={l.title} />
          </li>
        ))}
      </ul>

      <h3 className="eyebrow mt-5 mb-2"><Bi en="YouTube tutorials (live search)" np="YouTube पाठ (प्रत्यक्ष खोज)" /></h3>
      <ul className="flex flex-wrap gap-2">
        {t.searches.map((s) => {
          const url = youtubeSearch(s.q)
          return (
            <li key={s.q} className="flex items-center gap-1 rounded-full border border-fr-line bg-surface py-1 pr-1 pl-3">
              <a href={url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium hover:text-fr-link hover:underline" title={s.q}>▶ <Bi en={s.en} np={s.np} /></a>
              <button onClick={() => save(url, `YouTube: ${s.q}`, 'video')} disabled={isSaved(url)} className={`grid size-7 place-items-center rounded-full ${isSaved(url) ? 'bg-green-600 text-white' : 'bg-fr-soft hover:bg-fr-blue hover:text-white'}`} aria-label={`Save search: ${s.en}`}>
                <Icon name={isSaved(url) ? 'check' : 'plus'} className="size-3.5" />
              </button>
            </li>
          )
        })}
      </ul>

      <div className="mt-5 rounded-xl border-2 border-dashed border-fr-line p-4">
        <h3 className="font-display text-lg font-semibold">⭐ <Bi en={`My saved links: ${t.en}`} np={`मेरा राखिएका लिङ्क: ${t.np}`} /> <span className="text-sm font-normal text-fr-mute">({saved.length})</span></h3>
        {saved.length === 0 ? (
          <p className="mt-1 text-sm text-fr-mute"><Bi en="Nothing saved yet. Press + on a link above, or paste your favourite video below." np="अहिलेसम्म केही छैन। माथिको लिङ्कमा + थिच्नुहोस्, वा तल मनपर्ने भिडियो टाँस्नुहोस्।" /></p>
        ) : (
          <ul className="mt-2 divide-y divide-fr-line">
            {saved.map((r) => (
              <li key={r.id} className="flex items-center gap-2 py-2">
                <span aria-hidden="true">{kindIcon(r.kind)}</span>
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="min-w-0 flex-1 truncate text-sm font-medium hover:text-fr-link hover:underline">{r.title}</a>
                <button onClick={() => remove(r.id)} className="grid size-8 shrink-0 place-items-center rounded-lg text-fr-mute hover:bg-fr-red/10 hover:text-fr-red" aria-label={`Remove ${r.title}`}>
                  <Icon name="trash" className="size-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
        <AddOwn onAdd={(url, title) => save(url, title, guessKind(url))} />
      </div>
    </section>
  )
}

export default function LinksPage() {
  return (
    <DocPage>
      <DocTitle
        eyebrow="Free · Saved on this device"
        title={{ en: 'Tutorial links by section', np: 'खण्ड अनुसार ट्युटोरियल लिङ्क' }}
        lead={{
          en: 'The best free websites and YouTube tutorials for each skill, next to the lessons on this site that teach it. Press + to save a link into its section, or paste your own videos and pages.',
          np: 'हरेक सीपका लागि उत्कृष्ट निःशुल्क वेबसाइट र YouTube पाठ, यही साइटका सम्बन्धित पाठसँगै। लिङ्कलाई त्यसको खण्डमा राख्न + थिच्नुहोस्, वा आफ्नै भिडियो र पेज टाँस्नुहोस्।',
        }}
      />
      <PrevNext />

      <nav aria-label="Sections" className="my-4 flex flex-wrap gap-2">
        {LINK_TOPICS.map((t) => (
          <a key={t.id} href={`#${t.id}`} className="chip border border-fr-line bg-surface hover:border-fr-blue">{t.icon} <Bi en={t.en} np={t.np} /></a>
        ))}
      </nav>

      <Note tone="tip">
        <BT t={{
          en: 'YouTube links open a live search, so they never go dead and always show the newest videos. When you find a video you like, copy its address and save it under "My saved links". Everything you save also appears in Notebook › Library. Inside each lesson, the 🔗 Links tab of the notes panel lets you attach a link to one exact section.',
          np: 'YouTube लिङ्कले प्रत्यक्ष खोज खोल्छ, त्यसैले कहिल्यै बिग्रँदैन र सधैं नयाँ भिडियो देखाउँछ। मनपर्ने भिडियो भेटे, त्यसको ठेगाना कपी गरेर "मेरा राखिएका लिङ्क" मा राख्नुहोस्। राखेका सबै Notebook › Library मा पनि देखिन्छन्। हरेक पाठभित्र नोट प्यानलको 🔗 Links ट्याबले कुनै एउटा खण्डमै लिङ्क जोड्न दिन्छ।',
        }} />
      </Note>

      {LINK_TOPICS.map((t) => <Topic key={t.id} t={t} />)}

      <PrevNext />
    </DocPage>
  )
}
