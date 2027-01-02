// "My links & references": add, show and manage learner links, connected to a level, lesson or section.
import { PAID } from '../lib/paid'
import { youtubeId } from '../lib/my'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { safeUrl, useStore, type Resource, type ResourceKind } from '../lib/store'
import { T, useT, type Key } from '../lib/i18n'
import { allLessons, course, findPath } from '../data/course'
import { suggested } from '../data/resources'
import Icon from './Icon'

export const KINDS: { id: ResourceKind; icon: string; k: Key }[] = [
  { id: 'video', icon: '🎬', k: 'kindVideo' },
  { id: 'article', icon: '📰', k: 'kindArticle' },
  { id: 'audio', icon: '🎧', k: 'kindAudio' },
  { id: 'exercise', icon: '✍️', k: 'kindExercise' },
  { id: 'book', icon: '📚', k: 'kindBook' },
  { id: 'other', icon: '🔗', k: 'kindOther' },
]
export const kindIcon = (k: ResourceKind) => KINDS.find((x) => x.id === k)?.icon ?? '🔗'

/** Guess the type from the address. */
export function guessKind(url: string): ResourceKind {
  const u = url.toLowerCase()
  if (/youtube\.com|youtu\.be|vimeo\.com|tv5monde|dailymotion/.test(u)) return 'video'
  if (/spotify|podcast|soundcloud|\.mp3|rfi\.fr|forvo/.test(u)) return 'audio'
  if (/\.pdf($|\?)|books\.google|dictionary|wordreference|larousse/.test(u)) return 'book'
  if (/quiz|exerci|conjug|kahoot|quizlet/.test(u)) return 'exercise'
  return 'article'
}

const host = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

/** Where a link is connected, as a short label + link. */
function Connection({ r }: { r: Resource }) {
  const p = r.lessonId ? findPath(r.lessonId) : undefined
  if (p) {
    const s = r.section !== undefined ? p.lesson?.sections[r.section] : undefined
    return (
      <Link to={`/lesson/${p.ref.id}${r.section !== undefined ? `#s-${r.section}` : ''}`} className="rounded bg-fr-blue/10 px-1.5 py-0.5 font-semibold text-fr-link hover:underline">
        {p.level.code} · {p.ref.en}{s && ` › ${s.titleEn ?? s.title}`}
      </Link>
    )
  }
  const lv = course.find((l) => l.id === r.levelId)
  if (lv) return <Link to="/learn/syllabus" className="rounded bg-fr-blue/10 px-1.5 py-0.5 font-semibold text-fr-link hover:underline">{lv.code}</Link>
  return null
}

/** Encoded "connect to" value: "", "level:a1", "lesson:01-nombres", "section:01-nombres:2" */
const encode = (r: Partial<Resource>) =>
  r.lessonId ? (r.section !== undefined ? `section:${r.lessonId}:${r.section}` : `lesson:${r.lessonId}`) : r.levelId ? `level:${r.levelId}` : ''
const decode = (v: string): Pick<Resource, 'lessonId' | 'section' | 'levelId'> => {
  const [kind, a, b] = v.split(':')
  if (kind === 'section') return { lessonId: a, section: Number(b), levelId: undefined }
  if (kind === 'lesson') return { lessonId: a, section: undefined, levelId: undefined }
  if (kind === 'level') return { levelId: a, lessonId: undefined, section: undefined }
  return { lessonId: undefined, section: undefined, levelId: undefined }
}

export function ResourceForm({ initial, defaults = {}, onDone }: { initial?: Resource; defaults?: Partial<Resource>; onDone: () => void }) {
  const { addResource, updateResource } = useStore()
  const t = useT()
  const [url, setUrl] = useState(initial?.url ?? '')
  const [title, setTitle] = useState(initial?.title ?? '')
  const [kind, setKind] = useState<ResourceKind>(initial?.kind ?? 'article')
  const [kindTouched, setKindTouched] = useState(!!initial)
  const [note, setNote] = useState(initial?.note ?? '')
  const [tags, setTags] = useState((initial?.tags ?? []).join(', '))
  const [conn, setConn] = useState(encode(initial ?? defaults))
  const [error, setError] = useState(false)

  const submit = () => {
    const safe = safeUrl(url)
    if (!safe) return setError(true)
    const data = {
      url: safe,
      title: title.trim() || host(safe),
      kind,
      note: note.trim(),
      tags: tags.split(',').map((x) => x.trim().replace(/^#/, '').toLowerCase()).filter(Boolean),
      ...decode(conn),
    }
    if (initial) updateResource(initial.id, data)
    else addResource(data)
    onDone()
  }

  const field = 'w-full rounded-xl border border-fr-line bg-surface px-3 py-2.5 outline-none focus:border-fr-blue'
  const label = 'mb-1 block text-sm font-semibold text-fr-mute'

  return (
    <form onSubmit={(e) => { e.preventDefault(); submit() }} className="space-y-3 rounded-2xl border border-fr-line bg-fr-soft/30 p-4">
      <div>
        <label className={label} htmlFor="res-url"><T k="linkUrl" /></label>
        <input
          id="res-url"
          value={url}
          onChange={(e) => {
            setUrl(e.target.value)
            setError(false)
            if (!kindTouched) setKind(guessKind(e.target.value))
          }}
          inputMode="url"
          autoComplete="off"
          placeholder="https://www.youtube.com/watch?v=…"
          autoFocus
          className={`${field} ${error ? 'border-fr-red' : ''}`}
        />
        {error && <p className="mt-1 text-sm text-fr-red"><T k="invalidUrl" /></p>}
      </div>
      <div>
        <label className={label} htmlFor="res-title"><T k="linkTitle" /></label>
        <input id="res-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder={url ? host(safeUrl(url) ?? url) : ''} className={field} />
      </div>
      <div>
        <span className={label}><T k="linkType" /></span>
        <div className="flex flex-wrap gap-1.5">
          {KINDS.map((k) => (
            <button
              type="button"
              key={k.id}
              aria-pressed={kind === k.id}
              onClick={() => { setKind(k.id); setKindTouched(true) }}
              className={`rounded-full border px-3 py-1.5 text-sm font-semibold ${kind === k.id ? 'border-fr-blue bg-fr-blue text-white' : 'border-fr-line bg-surface'}`}
            >
              {k.icon} <T k={k.k} />
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className={label} htmlFor="res-conn"><T k="connectTo" /></label>
        <select id="res-conn" value={conn} onChange={(e) => setConn(e.target.value)} className={field}>
          <option value="">{t('wholeCourse')}</option>
          {course.map((lv) => (
            <optgroup key={lv.id} label={`${lv.code} · ${lv.en}`}>
              <option value={`level:${lv.id}`}>{lv.code} · {t('wholeLevel')}</option>
              {allLessons.filter((p) => p.level.id === lv.id && p.lesson).flatMap((p) => [
                <option key={p.ref.id} value={`lesson:${p.ref.id}`}>{p.number}. {p.ref.en}</option>,
                ...p.lesson!.sections.map((s, i) => (
                  <option key={`${p.ref.id}:${i}`} value={`section:${p.ref.id}:${i}`}>{'   '}› {i + 1}. {s.titleEn ?? s.title}</option>
                )),
              ])}
            </optgroup>
          ))}
        </select>
      </div>
      <div>
        <label className={label} htmlFor="res-note"><T k="linkNote" /></label>
        <textarea id="res-note" value={note} onChange={(e) => setNote(e.target.value)} rows={2} className={`${field} font-np`} />
      </div>
      <div>
        <label className={label} htmlFor="res-tags"><T k="tags" /></label>
        <input id="res-tags" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="listening, tef, numbers" className={field} />
      </div>
      <div className="flex justify-end gap-2 pt-1">
        <button type="button" onClick={onDone} className="min-h-11 rounded-xl bg-fr-soft px-4 font-semibold"><T k="cancel" /></button>
        <button type="submit" className="min-h-11 rounded-xl bg-fr-blue px-5 font-semibold text-white"><T k="save" /></button>
      </div>
    </form>
  )
}

export function ResourceCard({ r, compact = false }: { r: Resource; compact?: boolean }) {
  const { updateResource, deleteResource } = useStore()
  const t = useT()
  const [editing, setEditing] = useState(false)
  const [watch, setWatch] = useState(false)
  const yt = youtubeId(r.url)

  if (editing) return <ResourceForm initial={r} onDone={() => setEditing(false)} />

  return (
    <div className={`rounded-2xl border bg-surface transition ${r.done ? 'border-green-600/40' : 'border-fr-line'} ${compact ? 'p-3' : 'p-4'}`}>
      <div className="flex gap-3">
        {yt && !compact ? (
          <button onClick={() => setWatch((w) => !w)} className="relative h-20 w-32 shrink-0 overflow-hidden rounded-xl bg-black" aria-label={`${t('open')}: ${r.title}`}>
            <img src={`https://i.ytimg.com/vi/${yt}/mqdefault.jpg`} alt="" loading="lazy" referrerPolicy="no-referrer" className="size-full object-cover opacity-90" />
            <span className="absolute inset-0 grid place-items-center"><span className="grid size-9 place-items-center rounded-full bg-fr-blue text-white"><Icon name="play" className="size-4" /></span></span>
          </button>
        ) : (
          <span className={`grid shrink-0 place-items-center rounded-xl bg-fr-soft ${compact ? 'size-10 text-xl' : 'size-14 text-2xl'}`} aria-hidden="true">{kindIcon(r.kind)}</span>
        )}
        <div className="min-w-0 flex-1">
          <a href={r.url} target="_blank" rel="noopener noreferrer" className={`inline-flex max-w-full items-center gap-1 font-semibold hover:text-fr-link hover:underline ${r.done ? 'text-fr-mute line-through' : ''}`}>
            <span className="truncate">{r.title}</span>
            <Icon name="external" className="size-3.5 shrink-0 opacity-60" />
          </a>
          <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-fr-mute">
            <span>{host(r.url)}</span>
            {!compact && <Connection r={r} />}
            {r.tags.map((x) => <span key={x}>#{x}</span>)}
          </div>
          {r.note && <p className="mt-1 font-np text-sm text-fr-mute">{r.note}</p>}
        </div>
        <div className="flex shrink-0 flex-col gap-1 sm:flex-row">
          <button
            onClick={() => updateResource(r.id, { done: !r.done })}
            aria-pressed={r.done}
            title={t('markDone')}
            aria-label={t('markDone')}
            className={`grid size-9 place-items-center rounded-lg ${r.done ? 'bg-green-600 text-white' : 'text-fr-mute hover:bg-fr-soft'}`}
          >
            <Icon name="check" className="size-4" />
          </button>
          {!compact && (
            <>
              <button onClick={() => setEditing(true)} title={t('edit')} aria-label={t('edit')} className="grid size-9 place-items-center rounded-lg text-fr-mute hover:bg-fr-soft">
                <Icon name="edit" className="size-4" />
              </button>
              <button onClick={() => confirm(t('confirmDeleteLink')) && deleteResource(r.id)} title={t('delete')} aria-label={t('delete')} className="grid size-9 place-items-center rounded-lg text-fr-mute hover:bg-red-50 hover:text-fr-red dark:hover:bg-red-500/10">
                <Icon name="trash" className="size-4" />
              </button>
            </>
          )}
        </div>
      </div>
      {watch && yt && (
        <div className="mt-3 aspect-video overflow-hidden rounded-xl bg-black">
          {PAID ? <a href={`https://youtu.be/${yt}`} target="_blank" rel="noreferrer" className="grid size-full place-items-center font-semibold text-white">▶ YouTube ↗</a> : <iframe
            src={`https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0`}
            title={r.title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="size-full"
          />}
        </div>
      )}
    </div>
  )
}

export function SuggestedResources() {
  const { resources, addResource, prefs } = useStore()
  return (
    <section>
      <h2 className="font-display text-xl font-semibold"><T k="suggested" /></h2>
      <p className="mb-3 text-sm text-fr-mute"><T k="suggestedHelp" /></p>
      <ul className="grid gap-3 sm:grid-cols-2">
        {suggested.map((s) => {
          const have = resources.some((r) => r.url === s.url)
          return (
            <li key={s.url} className="flex gap-3 rounded-2xl border border-fr-line bg-surface p-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-fr-soft text-xl" aria-hidden="true">{kindIcon(s.kind)}</span>
              <div className="min-w-0 flex-1">
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-fr-link hover:underline">{s.title}</a>
                <div className="text-xs font-semibold text-fr-link">{s.levels}</div>
                <p className="mt-0.5 text-sm text-fr-mute">
                  {prefs.uiLang !== 'np' && s.en}
                  {prefs.uiLang === 'both' && <br />}
                  {prefs.uiLang !== 'en' && <span className="font-np">{s.np}</span>}
                </p>
              </div>
              <button
                disabled={have}
                onClick={() => addResource({ url: s.url, title: s.title, kind: s.kind, note: '', tags: [] })}
                className={`grid size-10 shrink-0 place-items-center self-start rounded-xl ${have ? 'bg-green-600 text-white' : 'bg-fr-soft hover:bg-fr-blue hover:text-white'}`}
                aria-label={have ? 'Added' : `Add ${s.title}`}
              >
                <Icon name={have ? 'check' : 'plus'} className="size-4" />
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
