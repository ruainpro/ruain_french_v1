// Note editor used in the Notebook page and the lesson notes panel.
// Autosaves while typing. Has a French accent bar (é, è, ç…) for keyboards without French letters.
import { useRef, useState } from 'react'
import { useStore, type Note } from '../lib/store'
import { T, useT, type Key } from '../lib/i18n'
import { allLessons } from '../data/course'
import Markdown from './Markdown'
import Icon from './Icon'

const ACCENTS = ['é', 'è', 'ê', 'ë', 'à', 'â', 'ç', 'î', 'ï', 'ô', 'û', 'ù', 'ü', 'œ', 'æ', '«', '»', '’']

const TEMPLATES: { k: Key; text: string }[] = [
  { k: 'tplWord', text: '**mot** · sound: \n- English: \n- नेपाली: \n- Example: \n' },
  { k: 'tplRule', text: '## Rule · नियम\n- \n\n## Examples · उदाहरण\n- \n' },
  { k: 'tplMistake', text: '- ❌ I said: \n- ✅ Correct: \n- Why: \n' },
  { k: 'tplQuestion', text: '> ❓ \n' },
]

export default function NoteEditor({ note, compact = false, onDelete }: { note: Note; compact?: boolean; onDelete?: () => void }) {
  const { updateNote, deleteNote, notes } = useStore()
  const t = useT()
  const ref = useRef<HTMLTextAreaElement>(null)
  const [mode, setMode] = useState<'edit' | 'preview'>(note.body ? 'preview' : 'edit')
  const [tagDraft, setTagDraft] = useState('')

  const allTags = [...new Set(notes.flatMap((n) => n.tags))].filter((x) => !note.tags.includes(x)).sort()

  /** Insert text at the cursor, or wrap the current selection with `before`/`after`. */
  const insert = (before: string, after = '', block = false) => {
    const ta = ref.current
    if (!ta) {
      updateNote(note.id, { body: note.body + before + after })
      return
    }
    const { selectionStart: s, selectionEnd: e, value } = ta
    let pre = before
    if (block && s > 0 && value[s - 1] !== '\n') pre = '\n' + pre
    const next = value.slice(0, s) + pre + value.slice(s, e) + after + value.slice(e)
    updateNote(note.id, { body: next })
    requestAnimationFrame(() => {
      ta.focus()
      const pos = s + pre.length + (e - s)
      ta.setSelectionRange(e > s ? s + pre.length : pos, pos)
    })
  }

  const addTag = (raw: string) => {
    const tag = raw.trim().replace(/^#/, '').toLowerCase()
    if (tag && !note.tags.includes(tag)) updateNote(note.id, { tags: [...note.tags, tag] })
    setTagDraft('')
  }

  const remove = () => {
    if (!confirm(t('confirmDelete'))) return
    deleteNote(note.id)
    onDelete?.()
  }

  const tool = 'min-h-9 min-w-9 rounded-lg px-2 text-sm font-semibold hover:bg-fr-soft'

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-start gap-2">
        <input
          value={note.title}
          onChange={(e) => updateNote(note.id, { title: e.target.value })}
          placeholder={t('titlePlaceholder')}
          aria-label={t('titlePlaceholder')}
          className={`min-w-0 flex-1 rounded-lg bg-transparent px-1 font-display font-semibold outline-none placeholder:text-fr-mute/60 ${compact ? 'text-lg' : 'text-2xl'}`}
        />
        <button
          onClick={() => updateNote(note.id, { pinned: !note.pinned })}
          title={note.pinned ? t('unpin') : t('pin')}
          aria-label={note.pinned ? t('unpin') : t('pin')}
          aria-pressed={note.pinned}
          className={`grid size-9 shrink-0 place-items-center rounded-lg hover:bg-fr-soft ${note.pinned ? 'text-fr-red' : 'text-fr-mute'}`}
        >
          <Icon name="pin" className="size-4" filled={note.pinned} />
        </button>
        <button onClick={remove} title={t('delete')} aria-label={t('delete')} className="grid size-9 shrink-0 place-items-center rounded-lg text-fr-mute hover:bg-red-50 hover:text-fr-red dark:hover:bg-red-500/10">
          <Icon name="trash" className="size-4" />
        </button>
      </div>

      {/* Meta: lesson link + tags */}
      <div className="flex flex-wrap items-center gap-2 text-sm">
        {!compact && (
          <select
            value={note.lessonId ?? ''}
            onChange={(e) => updateNote(note.id, { lessonId: e.target.value || undefined, section: undefined })}
            aria-label={t('linkedLesson')}
            className="max-w-full rounded-lg border border-fr-line bg-surface px-2 py-1.5"
          >
            <option value="">{t('noLesson')}</option>
            {allLessons.filter((p) => p.lesson).map((p) => (
              <option key={p.ref.id} value={p.ref.id}>{p.level.code} · {p.number}. {p.ref.fr}</option>
            ))}
          </select>
        )}
        {note.tags.map((tag) => (
          <span key={tag} className="inline-flex items-center gap-1 rounded-full bg-fr-soft px-2.5 py-1 font-medium">
            #{tag}
            <button onClick={() => updateNote(note.id, { tags: note.tags.filter((x) => x !== tag) })} aria-label={`${t('remove')} ${tag}`} className="text-fr-mute hover:text-fr-red">
              <Icon name="close" className="size-3.5" />
            </button>
          </span>
        ))}
        <input
          value={tagDraft}
          onChange={(e) => setTagDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ',') {
              e.preventDefault()
              addTag(tagDraft)
            }
          }}
          onBlur={() => tagDraft && addTag(tagDraft)}
          list={`tags-${note.id}`}
          placeholder={t('addTag')}
          aria-label={t('tags')}
          className="w-36 rounded-lg border border-dashed border-fr-line bg-transparent px-2 py-1"
        />
        <datalist id={`tags-${note.id}`}>{allTags.map((x) => <option key={x} value={x} />)}</datalist>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-1 rounded-xl border border-fr-line bg-fr-soft/40 p-1">
        <div role="tablist" className="mr-1 flex rounded-lg bg-surface p-0.5">
          {(['edit', 'preview'] as const).map((m) => (
            <button key={m} role="tab" aria-selected={mode === m} onClick={() => setMode(m)} className={`rounded-md px-3 py-1 text-sm font-semibold ${mode === m ? 'bg-fr-blue text-white' : 'text-fr-mute'}`}>
              <T k={m} />
            </button>
          ))}
        </div>
        {mode === 'edit' && (
          <>
            <button className={tool} onClick={() => insert('**', '**')} title="Bold"><b>B</b></button>
            <button className={`${tool} italic`} onClick={() => insert('*', '*')} title="Italic">I</button>
            <button className={tool} onClick={() => insert('## ', '', true)} title="Heading">H</button>
            <button className={tool} onClick={() => insert('- ', '', true)} title="List">•</button>
            <button className={tool} onClick={() => insert('- [ ] ', '', true)} title="Checklist">☐</button>
            <button className={tool} onClick={() => insert('==', '==')} title="Highlight"><span className="rounded bg-amber-200 px-1 text-slate-900">H</span></button>
            <details className="relative">
              <summary className={`${tool} flex cursor-pointer list-none items-center`}><T k="templates" /> ▾</summary>
              <div className="absolute left-0 z-20 mt-1 w-56 rounded-xl border border-fr-line bg-surface p-1 shadow-xl">
                {TEMPLATES.map((tp) => (
                  <button
                    key={tp.k}
                    onClick={(e) => {
                      insert(tp.text, '', true)
                      ;(e.currentTarget.closest('details') as HTMLDetailsElement).open = false
                    }}
                    className="block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-fr-soft"
                  >
                    <T k={tp.k} />
                  </button>
                ))}
              </div>
            </details>
          </>
        )}
      </div>

      {mode === 'edit' ? (
        <>
          <div className="flex flex-wrap gap-1" aria-label={t('accents')}>
            {ACCENTS.map((c) => (
              <button
                key={c}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => insert(c)}
                className="min-h-9 min-w-9 rounded-lg border border-fr-line bg-surface font-display text-lg hover:border-fr-blue"
              >
                {c}
              </button>
            ))}
          </div>
          <textarea
            ref={ref}
            value={note.body}
            onChange={(e) => updateNote(note.id, { body: e.target.value })}
            placeholder={t('bodyPlaceholder')}
            aria-label={t('bodyPlaceholder')}
            autoFocus={!note.body && !!note.title}
            className={`w-full flex-1 resize-y rounded-xl border border-fr-line bg-surface p-3 font-np leading-relaxed outline-none focus:border-fr-blue ${compact ? 'min-h-48' : 'min-h-72'}`}
          />
          <div className="text-xs text-fr-mute"><T k="formatHelp" /></div>
        </>
      ) : (
        <div onDoubleClick={() => setMode('edit')} className={`flex-1 rounded-xl border border-fr-line bg-surface p-4 ${compact ? 'min-h-32' : 'min-h-72'}`}>
          {note.body ? <Markdown text={note.body} /> : <p className="text-fr-mute">{t('bodyPlaceholder')}</p>}
        </div>
      )}

      <div className="flex items-center justify-between text-xs text-fr-mute">
        <span>✓ <T k="saved" /> · {new Date(note.updatedAt).toLocaleString()}</span>
      </div>
    </div>
  )
}
