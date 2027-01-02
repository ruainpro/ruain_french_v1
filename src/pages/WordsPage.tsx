// My words: the saved list and a dictionary of every lesson word. The review itself is at /vocabulary/today.
import { useState, type ReactNode } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router-dom'
import { lessons } from '../data/lessons'
import { findPath } from '../data/course'
import type { Entry } from '../types'
import { dueWords, useStore } from '../lib/store'
import { normalize } from '../lib/progress'
import { entryDev } from '../lib/frenchNumbers'
import { Bi, T, useT, type Key } from '../lib/i18n'
import SpeakButton from '../components/SpeakButton'
import SaveWordButton from '../components/SaveWordButton'
import Icon from '../components/Icon'
import PageHeader from '../components/PageHeader'
import { allListWords } from '../data/vocab'
import { openWord } from '../lib/wordCard'
import { itemOf } from '../lib/wordInfo'
import { sayFor } from '../lib/devanagari'

const TABS: { id: string; k: Key }[] = [
  { id: 'saved', k: 'savedList' },
  { id: 'dictionary', k: 'dictionary' },
]

/** Every word/phrase from every lesson and vocabulary list, without duplicates. */
const dictionary: (Entry & { lessonId: string })[] = (() => {
  const seen = new Set<string>()
  const out: (Entry & { lessonId: string })[] = []
  for (const l of lessons)
    for (const s of l.sections)
      if (s.kind === 'cards' || s.kind === 'table')
        for (const e of s.items)
          if (!seen.has(e.fr)) {
            seen.add(e.fr)
            out.push({ ...e, lessonId: l.id })
          }
  // plus every word from the vocabulary lists
  for (const w of allListWords)
    if (!seen.has(w.fr)) {
      seen.add(w.fr)
      out.push({ ...w, lessonId: '' })
    }
  return out
})()

function WordRow({ e, lessonId, extra }: { e: Entry; lessonId?: string; extra?: ReactNode }) {
  const { prefs } = useStore()
  const it = itemOf(e.fr)
  const p = lessonId ? findPath(lessonId) : undefined
  return (
    <li className="flex items-center gap-3 p-4">
      <div className="min-w-0 flex-1">
        {it?.fr === e.fr ? <button type="button" data-open onClick={() => openWord(e.fr)} className="text-left font-display text-lg font-semibold text-fr-link max-lg:py-1.5 hover:underline">{e.fr} 🔎</button> : <div className="font-display text-lg font-semibold text-fr-link">{e.fr}</div>}
        {(prefs.showSay || prefs.showDev) && <div className="text-sm text-fr-mute">{prefs.showSay && sayFor(e)}{prefs.showDev && <span className="font-np">{prefs.showSay ? ' · ' : ''}{entryDev(e)}</span>}</div>}
        <div className="text-sm">
          {prefs.showEn && e.en}
          {prefs.showEn && prefs.showNp && ' · '}
          {prefs.showNp && <span className="font-np">{e.np}</span>}
        </div>
        {p && <Link to={`/lesson/${p.ref.id}`} className="text-xs text-fr-mute hover:text-fr-link hover:underline">{p.level.code} · {p.ref.en}</Link>}
      </div>
      {extra}
      <SpeakButton text={e.fr} />
    </li>
  )
}

export default function WordsPage() {
  const { words } = useStore()
  const t = useT()
  const [params, setParams] = useSearchParams()
  const [q, setQ] = useState('')
  const due = dueWords(words)
  const tab = TABS.find((x) => x.id === params.get('tab'))?.id ?? 'saved'

  const match = (e: Entry) => {
    const nq = normalize(q.trim())
    return !nq || normalize(`${e.fr} ${e.en} ${e.np} ${e.say}`).includes(nq)
  }

  // Older addresses
  if (params.get('tab') === 'review') return <Navigate to="/vocabulary/today" replace />
  if (params.get('tab') === 'lists') return <Navigate to="/vocabulary" replace />

  return (
    <main className="page max-w-4xl">
      <PageHeader title="myWords" sub="wordsSub" />

      <div role="tablist" className="grid grid-cols-2 gap-1 rounded-2xl bg-fr-soft p-1 ">
        {TABS.map((x) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={tab === x.id}
            onClick={() => setParams({ tab: x.id }, { replace: true })}
            className={`min-h-11 rounded-xl px-2 text-sm font-semibold ${tab === x.id ? 'bg-surface text-fr-link shadow' : 'text-fr-mute'}`}
          >
            <T k={x.k} />
            {x.id === 'saved' && <span className="ml-1 text-xs opacity-70">({words.length})</span>}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {tab === 'saved' && due.length > 0 && <Link to="/vocabulary/today" data-review className="btn btn-primary mb-5">🔁 <Bi en={`Review ${due.length} now`} np={`${due.length} अहिले दोहोर्‍याउने`} /> ❯</Link>}

        {(tab === 'saved' || tab === 'dictionary') && (
          <label className="mb-4 flex items-center gap-2 rounded-xl border border-fr-line bg-surface px-3">
            <Icon name="search" className="size-4 text-fr-mute" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('searchWords')} aria-label={t('searchWords')} className="min-h-12 min-w-0 flex-1 bg-transparent outline-none" />
          </label>
        )}

        {tab === 'saved' &&
          (words.length === 0 ? (
            <Empty />
          ) : (
            <ul className="divide-y divide-fr-line overflow-hidden rounded-2xl border border-fr-line bg-surface">
              {words.filter(match).map((w) => (
                <WordRow
                  key={w.fr}
                  e={w}
                  lessonId={w.lessonId}
                  extra={<span className="hidden rounded-full bg-fr-soft px-2 py-0.5 text-xs font-semibold text-fr-mute sm:inline" title="Memory level">{'●'.repeat(w.box)}{'○'.repeat(5 - w.box)}</span>}
                />
              ))}
            </ul>
          ))}

        {tab === 'dictionary' && (
          <>
            <p className="mb-2 text-sm text-fr-mute">{dictionary.filter(match).length} <T k="results" /></p>
            <ul className="divide-y divide-fr-line overflow-hidden rounded-2xl border border-fr-line bg-surface">
              {dictionary.filter(match).map((e) => (
                <WordRow key={e.fr} e={e} lessonId={e.lessonId} extra={<SaveWordButton entry={e} lessonId={e.lessonId} />} />
              ))}
            </ul>
          </>
        )}
      </div>
    </main>
  )
}

function Empty() {
  return (
    <div className="rounded-3xl border border-dashed border-fr-line p-10 text-center text-fr-mute">
      <div className="text-5xl">⭐</div>
      <p className="mt-3"><T k="noSavedWords" stack /></p>
      <Link to="/words?tab=dictionary" className="mt-4 inline-block font-semibold text-fr-link underline"><T k="dictionary" /> ›</Link>
    </div>
  )
}
