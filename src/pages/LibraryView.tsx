// Notebook → Library: every link the learner saved, filterable by type, level and status, plus trusted resources.
import { useMemo, useState } from 'react'
import { course, findPath } from '../data/course'
import { useStore } from '../lib/store'
import { normalize } from '../lib/progress'
import { T, useT } from '../lib/i18n'
import { KINDS, ResourceCard, ResourceForm, SuggestedResources } from '../components/Resources'
import Icon from '../components/Icon'

export default function LibraryView() {
  const { resources } = useStore()
  const t = useT()
  const [adding, setAdding] = useState(false)
  const [q, setQ] = useState('')
  const [kind, setKind] = useState('')
  const [level, setLevel] = useState('')

  const list = useMemo(() => {
    const nq = normalize(q.trim())
    return resources
      .filter((r) => !kind || r.kind === kind)
      .filter((r) => !level || r.levelId === level || (r.lessonId && findPath(r.lessonId)?.level.id === level))
      .filter((r) => !nq || normalize(`${r.title} ${r.url} ${r.note} ${r.tags.join(' ')}`).includes(nq))
      .sort((a, b) => Number(a.done) - Number(b.done) || b.createdAt - a.createdAt)
  }, [resources, q, kind, level])

  const doneCount = resources.filter((r) => r.done).length

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="mr-auto">
            <h2 className="font-display text-xl font-semibold"><T k="myLinks" /></h2>
            <p className="max-w-2xl text-sm text-fr-mute"><T k="linksHelp" /></p>
          </div>
          {!adding && (
            <button onClick={() => setAdding(true)} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-fr-blue px-4 font-semibold text-white">
              <Icon name="plus" /> <T k="addLink" />
            </button>
          )}
        </div>

        {adding && <ResourceForm onDone={() => setAdding(false)} />}

        {resources.length > 0 && (
          <>
            <div className="flex flex-wrap items-center gap-2">
              <label className="flex min-w-56 flex-1 items-center gap-2 rounded-xl border border-fr-line bg-surface px-3">
                <Icon name="search" className="size-4 text-fr-mute" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('searchNotes')} aria-label="Search links" className="min-h-11 min-w-0 flex-1 bg-transparent outline-none" />
              </label>
              <span className="text-sm text-fr-mute">✓ {doneCount}/{resources.length}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button onClick={() => setKind('')} aria-pressed={!kind} className={`rounded-full px-3 py-1 text-sm font-semibold ${!kind ? 'bg-fr-blue text-white' : 'bg-fr-soft'}`}><T k="allLevels" /></button>
              {KINDS.map((k) => (
                <button key={k.id} onClick={() => setKind(kind === k.id ? '' : k.id)} aria-pressed={kind === k.id} className={`rounded-full px-3 py-1 text-sm font-semibold ${kind === k.id ? 'bg-fr-blue text-white' : 'bg-fr-soft'}`}>
                  {k.icon} <T k={k.k} />
                </button>
              ))}
              <span className="mx-1 w-px bg-fr-line" />
              {course.map((l) => (
                <button key={l.id} onClick={() => setLevel(level === l.id ? '' : l.id)} aria-pressed={level === l.id} className={`rounded-full px-3 py-1 text-sm font-semibold ${level === l.id ? 'bg-fr-red text-white' : 'bg-fr-soft'}`}>
                  {l.code}
                </button>
              ))}
            </div>
          </>
        )}

        {resources.length === 0 && !adding ? (
          <div className="rounded-2xl border border-dashed border-fr-line p-8 text-center text-fr-mute">
            <div className="text-4xl">🔗</div>
            <p className="mt-2"><T k="noLinks" /></p>
          </div>
        ) : (
          <div className="grid gap-3 lg:grid-cols-2">
            {list.map((r) => <ResourceCard key={r.id} r={r} />)}
          </div>
        )}
      </section>

      <SuggestedResources />
    </div>
  )
}
