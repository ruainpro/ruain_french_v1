// Notebook: all notes with search, tag / level filters, pinning, and Markdown export.
import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { course, findPath } from '../data/course'
import { topicOfKey } from '../data/levels'
import { unitOfKey } from '../data/units'
import { download, useStore, type Note } from '../lib/store'
import { normalize } from '../lib/progress'
import { T, useT } from '../lib/i18n'
import NoteEditor from '../components/NoteEditor'
import Icon from '../components/Icon'
import PageHeader from '../components/PageHeader'
import LibraryView from './LibraryView'

function toMarkdown(notes: Note[]) {
  return notes
    .map((n) => {
      const p = n.lessonId ? findPath(n.lessonId) : undefined
      const meta = [p && `${p.level.code} · ${p.ref.en} (${p.ref.fr})`, n.tags.length && n.tags.map((x) => `#${x}`).join(' '), new Date(n.updatedAt).toLocaleDateString()]
        .filter(Boolean)
        .join(' · ')
      return `# ${n.title || 'Untitled'}\n_${meta}_\n\n${n.body}\n`
    })
    .join('\n---\n\n')
}

export default function NotebookPage() {
  const { notes, addNote, resources } = useStore()
  const t = useT()
  const [params, setParams] = useSearchParams()
  const [q, setQ] = useState('')
  const [tag, setTag] = useState('')
  const [level, setLevel] = useState('')
  const selectedId = params.get('id')
  const view = params.get('tab') === 'library' ? 'library' : 'notes'

  const tags = useMemo(() => [...new Set(notes.flatMap((n) => n.tags))].sort(), [notes])

  const filtered = useMemo(() => {
    const nq = normalize(q.trim())
    return notes
      .filter((n) => !tag || n.tags.includes(tag))
      .filter((n) => !level || (n.lessonId && (findPath(n.lessonId)?.level.id ?? topicOfKey(n.lessonId)?.level.id) === level))
      .filter((n) => !nq || normalize(`${n.title} ${n.body} ${n.tags.join(' ')}`).includes(nq))
      .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.updatedAt - a.updatedAt)
  }, [notes, q, tag, level])

  const selected = notes.find((n) => n.id === selectedId)
  const topicLink = selected?.lessonId ? topicOfKey(selected.lessonId) : undefined
  const unitLink = selected?.lessonId ? unitOfKey(selected.lessonId) : undefined
  const select = (id: string | null) => setParams(id ? { id } : {}, { replace: false })
  const create = () => select(addNote({ tags: tag ? [tag] : [] }).id)

  return (
    <main className="page max-w-6xl">
      <PageHeader title="notebook" sub="notesSub" />
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div role="tablist" className="mr-auto flex rounded-xl bg-fr-soft p-1">
          {(['notes', 'library'] as const).map((v) => (
            <button
              key={v}
              role="tab"
              aria-selected={view === v}
              onClick={() => setParams(v === 'library' ? { tab: 'library' } : {}, { replace: true })}
              className={`min-h-9 rounded-lg px-3 text-sm font-semibold ${view === v ? 'bg-surface text-fr-link shadow' : 'text-fr-mute'}`}
            >
              {v === 'notes' ? '📝' : '🔗'} <T k={v === 'notes' ? 'notes' : 'library'} /> <span className="text-xs opacity-70">{v === 'notes' ? notes.length : resources.length}</span>
            </button>
          ))}
        </div>
        {view === 'notes' && notes.length > 0 && (
          <button onClick={() => download(`french-notes-${new Date().toISOString().slice(0, 10)}.md`, toMarkdown(filtered), 'text/markdown')} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-fr-soft px-4 font-semibold">
            <Icon name="download" className="size-4" /> <T k="exportMd" />
          </button>
        )}
        {view === 'notes' && (
          <button onClick={create} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-fr-blue px-4 font-semibold text-white">
            <Icon name="plus" /> <T k="newNote" />
          </button>
        )}
      </div>

      {view === 'library' ? <LibraryView /> : (
      <div className="grid gap-6 md:grid-cols-[18rem_minmax(0,1fr)] lg:grid-cols-[20rem_minmax(0,1fr)]">
        {/* List */}
        <div className={`space-y-3 ${selected ? 'hidden md:block' : ''}`}>
          <label className="flex items-center gap-2 rounded-xl border border-fr-line bg-surface px-3">
            <Icon name="search" className="size-4 text-fr-mute" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('searchNotes')} aria-label={t('searchNotes')} className="min-h-11 min-w-0 flex-1 bg-transparent outline-none" />
          </label>
          <div className="flex flex-wrap gap-1.5">
            <button onClick={() => setLevel('')} aria-pressed={!level} className={`rounded-full px-3 py-1 text-sm font-semibold ${!level ? 'bg-fr-blue text-white' : 'bg-fr-soft'}`}><T k="allNotes" /></button>
            {course.map((l) => (
              <button key={l.id} onClick={() => setLevel(level === l.id ? '' : l.id)} aria-pressed={level === l.id} className={`rounded-full px-3 py-1 text-sm font-semibold ${level === l.id ? 'bg-fr-blue text-white' : 'bg-fr-soft'}`}>
                {l.code}
              </button>
            ))}
          </div>
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {tags.map((x) => (
                <button key={x} onClick={() => setTag(tag === x ? '' : x)} aria-pressed={tag === x} className={`rounded-full border px-2.5 py-0.5 text-sm ${tag === x ? 'border-fr-red bg-fr-red text-white' : 'border-fr-line bg-surface'}`}>
                  #{x}
                </button>
              ))}
            </div>
          )}

          {notes.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-fr-line p-6 text-center text-fr-mute">
              <div className="text-4xl">📝</div>
              <p className="mt-2 text-sm"><T k="noNotes" stack /></p>
            </div>
          ) : filtered.length === 0 ? (
            <p className="p-4 text-center text-sm text-fr-mute"><T k="noNotesFound" /></p>
          ) : (
            <ul className="space-y-2">
              {filtered.map((n) => {
                const p = n.lessonId ? findPath(n.lessonId) : undefined
                const active = n.id === selectedId
                return (
                  <li key={n.id}>
                    <button
                      onClick={() => select(n.id)}
                      className={`block w-full rounded-xl border p-3 text-left transition ${active ? 'border-fr-blue bg-fr-soft' : 'border-fr-line bg-surface hover:border-fr-blue/50'}`}
                    >
                      <div className="flex items-center gap-2">
                        {n.pinned && <Icon name="pin" className="size-3.5 shrink-0 text-fr-red" filled />}
                        <span className="truncate font-semibold">{n.title || t('untitled')}</span>
                      </div>
                      <div className="mt-0.5 line-clamp-2 font-np text-sm text-fr-mute">{n.body.replace(/^\s*(#{1,3}|[-*>]|\d+[.)])\s*(\[[ x]\]\s*)?/gim, '').replace(/\*\*|==|`|\*/g, '').slice(0, 140) || '—'}</div>
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs text-fr-mute">
                        {p && <span className="rounded bg-fr-blue/10 px-1.5 py-0.5 font-semibold text-fr-link">{p.level.code} · {p.number}</span>}
                        {n.tags.slice(0, 3).map((x) => <span key={x}>#{x}</span>)}
                        <span className="ml-auto">{new Date(n.updatedAt).toLocaleDateString()}</span>
                      </div>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        {/* Editor */}
        <div className={selected ? '' : 'hidden md:block'}>
          {selected ? (
            <div className="rounded-2xl border border-fr-line bg-surface p-4 sm:p-6">
              <div className="mb-3 flex items-center gap-3 text-sm">
                <button onClick={() => select(null)} className="font-semibold text-fr-link md:hidden">‹ <T k="back" /></button>
                {topicLink && (
                  <Link to={`/levels/${topicLink.level.id}/${topicLink.topic.id}`} className="ml-auto inline-flex items-center gap-1 rounded-full bg-fr-soft px-3 py-1 font-semibold text-fr-link hover:underline">
                    {topicLink.topic.emoji} {topicLink.level.code} · {topicLink.topic.fr} ›
                  </Link>
                )}
                {unitLink && <Link to={unitLink.path} className="ml-auto inline-flex items-center gap-1 rounded-full bg-fr-soft px-3 py-1 font-semibold text-fr-link hover:underline">📒 {unitLink.title} ›</Link>}
                {selected.lessonId && findPath(selected.lessonId)?.lesson && (
                  <Link
                    to={`/lesson/${selected.lessonId}${selected.section !== undefined ? `#s-${selected.section}` : ''}`}
                    className="ml-auto inline-flex items-center gap-1 rounded-full bg-fr-soft px-3 py-1 font-semibold text-fr-link hover:underline"
                  >
                    📖 {findPath(selected.lessonId)?.ref.fr} ›
                  </Link>
                )}
              </div>
              <NoteEditor key={selected.id} note={selected} onDelete={() => select(null)} />
            </div>
          ) : (
            <div className="grid min-h-80 place-items-center rounded-2xl border border-dashed border-fr-line p-8 text-center text-fr-mute">
              <div>
                <div className="text-5xl">🗒️</div>
                <button onClick={create} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-fr-blue px-4 font-semibold text-white">
                  <Icon name="plus" /> <T k="newNote" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      )}
    </main>
  )
}
