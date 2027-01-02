// "My learning": the form to add anything, and the card that shows it (a note, tip, words, playable video, link or lesson).
import { useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { topicOfKey } from '../data/levels'
import { Bi } from '../lib/i18n'
import { PAID } from '../lib/paid'
import { KINDS, kindOf, linesOf, youtubeId, type MyItem, type MyKind } from '../lib/my'
import { speak } from '../lib/speech'
import { safeUrl } from '../lib/store'
import { useMy } from '../lib/useMy'
import { BT } from './Doc'
import { AccentBar } from './exam/common'
import Icon from './Icon'
import { Formula } from './LevelPics'
import Markdown from './Markdown'
import { SoundText } from './Sound'

const TONE: Record<MyKind, string> = {
  note: 'border-fr-blue', tip: 'border-green-600', remember: 'border-amber-500', words: 'border-violet-600', video: 'border-fr-red', link: 'border-sky-600', lesson: 'border-emerald-600',
}
export const field = 'w-full rounded-lg border border-fr-line bg-surface px-3 py-2 text-[16px] outline-none focus:border-fr-blue'

/** Section and sub-section menus, used when adding or moving an item */
export function PlacePicker({ section, sub, onChange }: { section: string; sub: string; onChange: (section: string, sub: string) => void }) {
  const { my, all } = useMy()
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      <label className="text-sm font-semibold"><Bi en="Section" np="खण्ड" />
        <select value={section} onChange={(e) => onChange(e.target.value, '')} className={`${field} mt-1 font-normal`}>
          {all.map((s) => <option key={s.id} value={s.id}>{s.icon} {s.en}</option>)}
        </select>
      </label>
      <label className="text-sm font-semibold"><Bi en="Sub-section" np="उप-खण्ड" />
        <select value={sub} onChange={(e) => onChange(section, e.target.value)} className={`${field} mt-1 font-normal`}>
          <option value="">General · सामान्य</option>
          {my.subs.filter((s) => s.section === section).map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
        </select>
      </label>
    </div>
  )
}

export function ItemForm({ item, section, sub = '', kind: firstKind = 'note', onDone }: { item?: MyItem; section: string; sub?: string; kind?: MyKind; onDone: () => void }) {
  const { addItem, editItem } = useMy()
  const [kind, setKind] = useState<MyKind>(item?.kind ?? firstKind)
  const [title, setTitle] = useState(item?.title ?? '')
  const [body, setBody] = useState(item?.body ?? '')
  const [ex, setEx] = useState(item?.ex ?? '')
  const [url, setUrl] = useState(item?.url ?? '')
  const [place, setPlace] = useState({ section: item?.section ?? section, sub: item?.sub ?? sub })
  const [err, setErr] = useState<'url' | 'empty' | null>(null)
  const exBox = useRef<HTMLTextAreaElement>(null)
  const web = kind === 'link' || kind === 'video'

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const u = url.trim() ? safeUrl(url) : ''
    if (u === null || (web && !u)) return setErr('url')
    if (kind !== 'lesson' && !web && ![title, body, ex].some((x) => x.trim())) return setErr('empty')
    if (kind === 'words' && !linesOf(ex).length) return setErr('empty')
    const data = { ...place, kind, title: title.trim() || (web ? new URL(u).hostname.replace(/^www\./, '') : ''), body: body.trim(), ex: ex.trim(), url: u }
    if (item) editItem(item.id, data)
    else addItem(data)
    onDone()
  }

  return (
    <form onSubmit={submit} data-form className="animate-slide-up my-4 space-y-3 rounded-xl border-2 border-fr-blue bg-fr-soft/50 p-4">
      {kind !== 'lesson' && (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Type">
          {KINDS.filter((k) => k.id !== 'lesson').map((k) => (
            <button key={k.id} type="button" aria-pressed={k.id === kind} onClick={() => { setKind(k.id); setErr(null) }} className={`min-h-10 rounded-lg border px-3 text-sm font-semibold ${k.id === kind ? 'border-fr-blue bg-fr-blue text-white' : 'border-fr-line bg-surface hover:border-fr-blue'}`}>
              {k.icon} <Bi en={k.en} np={k.np} />
            </button>
          ))}
        </div>
      )}
      {web && (
        <label className="block text-sm font-semibold"><Bi en="Address (paste it here)" np="ठेगाना (यहाँ टाँस्नुहोस्)" />
          <input name="url" value={url} onChange={(e) => { setUrl(e.target.value); setErr(null) }} placeholder={kind === 'video' ? 'https://www.youtube.com/watch?v=…' : 'https://…'} className={`${field} mt-1 font-normal`} />
        </label>
      )}
      <label className="block text-sm font-semibold"><Bi en="Title" np="शीर्षक" />
        <input name="title" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} className={`${field} mt-1 font-normal`} />
      </label>
      <label className="block text-sm font-semibold"><Bi en="My notes: the rule, why, and where I use it" np="मेरो नोट: नियम, किन, र कहाँ प्रयोग गर्छु" />
        <textarea name="body" value={body} onChange={(e) => { setBody(e.target.value); setErr(null) }} rows={3} className={`${field} mt-1 font-normal`} />
      </label>
      <div>
        <label className="block text-sm font-semibold">
          {kind === 'words' ? <Bi en="Words, one per line: French = English = Nepali" np="शब्द, हरेक लाइनमा एक: फ्रेन्च = अंग्रेजी = नेपाली" /> : <Bi en="Examples, one per line: French = English = Nepali" np="उदाहरण, हरेक लाइनमा एक: फ्रेन्च = अंग्रेजी = नेपाली" />}
          <textarea ref={exBox} name="ex" value={ex} onChange={(e) => { setEx(e.target.value); setErr(null) }} rows={kind === 'words' ? 5 : 2} placeholder="le pain = bread = रोटी" className={`${field} mb-2 mt-1 font-normal`} />
        </label>
        <AccentBar target={() => exBox.current} onInsert={(next, caret) => { setEx(next); requestAnimationFrame(() => { exBox.current?.focus(); exBox.current?.setSelectionRange(caret, caret) }) }} />
      </div>
      <PlacePicker {...place} onChange={(s, b) => setPlace({ section: s, sub: b })} />
      {err && (
        <p role="alert" className="font-semibold text-fr-red">
          <BT t={err === 'url' ? { en: 'Please paste a full web address, such as https://…', np: 'कृपया पूरा वेब ठेगाना टाँस्नुहोस्, जस्तै https://…' } : kind === 'words' ? { en: 'Write at least one word.', np: 'कम्तीमा एउटा शब्द लेख्नुहोस्।' } : { en: 'Write something first.', np: 'पहिले केही लेख्नुहोस्।' }} />
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <button className="btn btn-primary"><Icon name="check" className="size-4" /> <Bi en="Save" np="राख्नुहोस्" /></button>
        <button type="button" onClick={onDone} className="btn btn-ghost"><Bi en="Cancel" np="रद्द" /></button>
      </div>
    </form>
  )
}

export function Lines({ ex }: { ex: string }) {
  const lines = linesOf(ex)
  if (!lines.length) return null
  return (
    <ul className="mt-2 divide-y divide-fr-line rounded-lg border border-fr-line">
      {lines.map((l, i) => (
        <li key={i} className="flex items-start gap-3 px-3 py-2">
          <button onClick={() => speak(l.fr)} aria-label={`Listen: ${l.fr}`} className="grid size-9 shrink-0 place-items-center rounded-lg bg-fr-soft hover:bg-fr-blue hover:text-white"><Icon name="sound" className="size-4" /></button>
          <span className="min-w-0 flex-1 break-words">
            <span lang="fr" className="font-semibold text-fr-link">{l.fr}</span> <SoundText fr={l.fr} className="text-sm" />
            <span className="block text-[15px]">{l.en}{l.en && l.np && ' · '}<span className="font-np">{l.np}</span></span>
          </span>
        </li>
      ))}
    </ul>
  )
}

/** The video plays next to a note box, so you can write while you watch. */
function VideoNotes({ item, id }: { item: MyItem; id: string }) {
  const { editItem } = useMy()
  const [play, setPlay] = useState(false)
  if (!play)
    return (
      <button onClick={() => setPlay(true)} className="mt-2 flex w-full items-center gap-3 rounded-lg bg-gradient-to-br from-fr-deep to-fr-red p-4 text-left font-semibold text-white hover:opacity-90">
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-xl text-fr-red" aria-hidden="true">▶</span>
        <Bi en="Watch here and take notes" np="यहीँ हेर्दै नोट लेख्नुहोस्" />
      </button>
    )
  return (
    <div className="mt-2 grid gap-3 md:grid-cols-[3fr_2fr]">
      {PAID ? <a href={`https://youtu.be/${id}`} target="_blank" rel="noreferrer" className="grid aspect-video w-full place-items-center rounded-lg bg-bar font-semibold text-white">▶ <Bi en="Open on YouTube" np="YouTube मा खोल्नुहोस्" /> ↗</a> : <iframe title={item.title} src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" className="aspect-video w-full rounded-lg border-0 bg-bar" />}
      <label className="flex flex-col text-sm font-semibold">📝 <Bi en="Notes while watching (saved as you type)" np="हेर्दै नोट (लेख्दालेख्दै सुरक्षित)" />
        <textarea name="live" value={item.body} onChange={(e) => editItem(item.id, { body: e.target.value })} rows={5} className={`${field} mt-1 flex-1 font-normal`} />
      </label>
    </div>
  )
}

export function ItemCard({ item, where }: { item: MyItem; where?: string }) {
  const { editItem, removeItem } = useMy()
  const [edit, setEdit] = useState(false)
  if (edit) return <ItemForm item={item} section={item.section} onDone={() => setEdit(false)} />
  const k = kindOf(item.kind)
  const url = safeUrl(item.url)
  const vid = url ? youtubeId(url) : null
  const topic = item.topic ? topicOfKey(item.topic) : undefined
  const name = item.title || k.en
  return (
    <article data-item={item.kind} className={`card min-w-0 border-l-4 p-4 ${TONE[item.kind]}`}>
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <div className="text-xs font-bold text-fr-mute">{item.pinned && '📌 '}{k.icon} <Bi en={k.en} np={k.np} />{where && ` · ${where}`}</div>
          {item.title && <h4 className="break-words font-display text-lg font-semibold">{item.title}</h4>}
        </div>
        <button onClick={() => editItem(item.id, { pinned: !item.pinned })} aria-pressed={item.pinned} aria-label={`Pin: ${name}`} title="Pin to top" className={`grid size-9 shrink-0 place-items-center rounded-lg hover:bg-fr-soft ${item.pinned ? 'text-fr-link' : 'text-fr-mute'}`}><Icon name="pin" className="size-4" /></button>
        <button onClick={() => setEdit(true)} aria-label={`Edit: ${name}`} title="Edit or move" className="grid size-9 shrink-0 place-items-center rounded-lg text-fr-mute hover:bg-fr-soft"><Icon name="edit" className="size-4" /></button>
        <button onClick={() => confirm(`Delete "${name}"?\nयो मेटाउने?`) && removeItem(item.id)} aria-label={`Delete: ${name}`} title="Delete" className="grid size-9 shrink-0 place-items-center rounded-lg text-fr-mute hover:bg-fr-red/10 hover:text-fr-red"><Icon name="trash" className="size-4" /></button>
      </div>
      {topic && (
        <div className="mt-2">
          <Formula lines={topic.topic.formula} />
          <p className="text-[15px]">🧠 <BT t={topic.topic.memo} /></p>
          <Link to={`/levels/${topic.level.id}/${topic.topic.id}`} className="btn btn-secondary mt-2"><Bi en="Open the lesson" np="पाठ खोल्नुहोस्" /> ❯</Link>
        </div>
      )}
      {vid && <VideoNotes item={item} id={vid} />}
      {item.body && <div className="mt-2"><Markdown text={item.body} /></div>}
      <Lines ex={item.ex} />
      {url && <a href={url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block max-w-full break-all text-sm font-semibold text-fr-link hover:underline"><Bi en="Open the page" np="पेज खोल्नुहोस्" /> ↗</a>}
    </article>
  )
}
