// Study panel inside a lesson (right column on desktop, full-screen sheet on phones): Notes + Links.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../lib/store'
import { T, useT } from '../lib/i18n'
import type { Lesson } from '../types'
import NoteEditor from './NoteEditor'
import Markdown from './Markdown'
import Icon from './Icon'
import { ResourceCard, ResourceForm } from './Resources'

export type PanelTab = 'notes' | 'links'

export default function NotesPanel({ lesson, section, tab, setTab, onClose }: { lesson: Lesson; section: number; tab: PanelTab; setTab: (t: PanelTab) => void; onClose: () => void }) {
  const { notes, addNote, resources } = useStore()
  const t = useT()
  const [openId, setOpenId] = useState<string | null>(null)
  const [adding, setAdding] = useState(false)
  const mine = notes
    .filter((n) => n.lessonId === lesson.id)
    .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.updatedAt - a.updatedAt)
  const links = resources
    .filter((r) => r.lessonId === lesson.id)
    .sort((a, b) => Number(b.section === section) - Number(a.section === section) || b.createdAt - a.createdAt)
  const open = mine.find((n) => n.id === openId)

  const create = () => {
    const s = lesson.sections[section]
    const n = addNote({ lessonId: lesson.id, section, title: s?.title ?? lesson.title, tags: [lesson.level.toLowerCase()] })
    setOpenId(n.id)
  }

  return (
    <aside
      aria-label={t('studyPanel')}
      className="fixed inset-0 z-40 flex flex-col bg-fr-bg animate-slide-up lg:sticky lg:top-[calc(env(safe-area-inset-top)+7rem)] lg:z-0 lg:h-[calc(100dvh-8rem)] lg:rounded-2xl lg:border lg:border-fr-line lg:bg-surface lg:animate-none"
    >
      <div className="flex items-center gap-2 border-b border-fr-line px-3 pb-2 pt-[calc(env(safe-area-inset-top)+0.5rem)] lg:pt-2">
        {open && tab === 'notes' ? (
          <button onClick={() => setOpenId(null)} className="min-h-10 rounded-lg px-2 font-semibold text-fr-link hover:bg-fr-soft">‹ <T k="back" /></button>
        ) : (
          <div role="tablist" className="flex flex-1 rounded-xl bg-fr-soft p-1">
            {(['notes', 'links'] as const).map((x) => (
              <button
                key={x}
                role="tab"
                aria-selected={tab === x}
                onClick={() => setTab(x)}
                className={`flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-lg text-sm font-semibold ${tab === x ? 'bg-surface text-fr-link shadow' : 'text-fr-mute'}`}
              >
                {x === 'notes' ? '📝' : '🔗'} <T k={x === 'notes' ? 'notes' : 'links'} />
                <span className="text-xs opacity-70">{x === 'notes' ? mine.length : links.length}</span>
              </button>
            ))}
          </div>
        )}
        <button onClick={onClose} aria-label={t('close')} className="ml-auto grid size-10 shrink-0 place-items-center rounded-lg hover:bg-fr-soft">
          <Icon name="close" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {tab === 'notes' &&
          (open ? (
            <NoteEditor key={open.id} note={open} compact onDelete={() => setOpenId(null)} />
          ) : (
            <div className="space-y-3">
              <button onClick={create} className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-fr-blue px-4 font-semibold text-white">
                <Icon name="plus" /> <T k="newNote" />
              </button>
              {mine.length === 0 && <p className="rounded-xl border border-dashed border-fr-line p-4 text-sm text-fr-mute"><T k="noNotes" stack /></p>}
              {mine.map((n) => (
                <button key={n.id} onClick={() => setOpenId(n.id)} className="block w-full rounded-xl border border-fr-line bg-surface p-3 text-left transition hover:border-fr-blue/60 lg:bg-fr-bg/40">
                  <div className="flex items-center gap-2">
                    {n.pinned && <Icon name="pin" className="size-3.5 text-fr-red" filled />}
                    <span className="truncate font-semibold">{n.title || t('untitled')}</span>
                  </div>
                  {n.section !== undefined && lesson.sections[n.section] && (
                    <div className="text-xs text-fr-mute"><T k="section" /> {n.section + 1} · {lesson.sections[n.section].title}</div>
                  )}
                  {n.body && (
                    <div className="mt-1 line-clamp-3 text-sm text-fr-mute">
                      <Markdown text={n.body.split('\n').slice(0, 4).join('\n')} />
                    </div>
                  )}
                </button>
              ))}
            </div>
          ))}

        {tab === 'links' && (
          <div className="space-y-3">
            <p className="text-sm text-fr-mute"><T k="linksHelp" /></p>
            {adding ? (
              <ResourceForm defaults={{ lessonId: lesson.id, section }} onDone={() => setAdding(false)} />
            ) : (
              <button onClick={() => setAdding(true)} className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-fr-blue px-4 font-semibold text-white">
                <Icon name="link" /> <T k="addLink" />
              </button>
            )}
            {links.length === 0 && !adding && <p className="rounded-xl border border-dashed border-fr-line p-4 text-center text-sm text-fr-mute"><T k="noLinks" /></p>}
            {links.map((r) => (
              <div key={r.id}>
                {r.section !== undefined && lesson.sections[r.section] && (
                  <div className="mb-1 text-xs font-semibold text-fr-mute">{r.section === section ? '● ' : ''}<T k="section" /> {r.section + 1} · {lesson.sections[r.section].title}</div>
                )}
                <ResourceCard r={r} compact />
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-fr-line p-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] text-center lg:pb-3">
        <Link to={tab === 'links' ? '/notes?tab=library' : open ? `/notes?id=${open.id}` : '/notes'} className="text-sm font-semibold text-fr-link hover:underline">
          <T k={tab === 'links' ? 'library' : 'openNotebook'} /> ›
        </Link>
      </div>
    </aside>
  )
}
