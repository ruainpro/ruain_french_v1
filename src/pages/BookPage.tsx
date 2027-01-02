// Learn by level › My book: the learner's own PDF in a viewer, with one button for every part and every topic.
import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { LEVELS, topicsOf } from '../data/levels'
import { BOOK_PAGE } from '../data/levels/videos'
import { loadBook, removeBook, saveBook, type Book } from '../lib/book'
import { Bi } from '../lib/i18n'
import { BT, DocPage, DocTitle, Note } from '../components/Doc'

const PARTS: [page: number, icon: string, en: string, np: string][] = [
  [5, '🧭', 'How to study', 'कसरी पढ्ने'], [9, '👄', 'Pronunciation', 'उच्चारण'], [11, '🧩', 'Grammar and verbs', 'व्याकरण र क्रिया'],
  [15, '📚', 'Vocabulary', 'शब्द'], [16, '💬', 'Expressions', 'वाक्यांश'], [17, '✍️', 'Practise more', 'थप अभ्यास'], [20, '🌍', 'Websites, books, films', 'वेबसाइट, किताब, फिल्म'],
  [30, '🗓️', 'Weekly planner', 'साप्ताहिक योजना'], [65, '📝', 'Word sheets', 'शब्द पाना'], [83, '🔁', 'Verb sheets', 'क्रिया पाना'],
]

export default function BookPage() {
  const [params, setParams] = useSearchParams()
  const page = Math.max(1, Math.floor(Number(params.get('page')) || 1))
  const [book, setBook] = useState<Book | null | undefined>(undefined)
  const [url, setUrl] = useState('')
  const [error, setError] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const view = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let live = true
    loadBook().then((b) => { if (live) setBook(b) })
    return () => { live = false }
  }, [])
  useEffect(() => {
    if (!book) return
    const u = URL.createObjectURL(book.blob)
    setUrl(u)
    return () => URL.revokeObjectURL(u)
  }, [book])

  const go = (n: number) => {
    setParams({ page: String(n) }, { replace: true })
    view.current?.scrollIntoView({ block: 'start' })
  }
  const pick = async (f?: File) => {
    if (!f) return
    try {
      setBook(await saveBook(f))
      setError(false)
    } catch {
      setError(true)
    }
  }
  const src = url && `${url}#page=${page}`

  return (
    <DocPage>
      <DocTitle
        title={{ en: '📕 My book (PDF)', np: '📕 मेरो किताब (PDF)' }}
        lead={{ en: 'Read your PDF here, next to the lessons. Press a part or a topic to jump to its page.', np: 'पाठसँगै यहीँ PDF पढ्नुहोस्। भाग वा विषय थिचेर सिधै त्यो पानामा जानुहोस्।' }}
      />
      <input ref={input} type="file" accept="application/pdf,.pdf" className="hidden" onChange={(e) => { void pick(e.target.files?.[0]); e.target.value = '' }} />

      {book === undefined && <p className="my-8 animate-pulse text-fr-mute"><Bi en="Opening your book…" np="किताब खुल्दै छ…" /></p>}
      {error && <Note tone="warn"><BT t={{ en: 'That file is not a PDF, or this browser could not save it. Try another file.', np: 'त्यो फाइल PDF होइन, वा ब्राउजरले राख्न सकेन। अर्को फाइल छान्नुहोस्।' }} /></Note>}

      {book === null && (
        <button
          onClick={() => input.current?.click()} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); void pick(e.dataTransfer.files[0]) }}
          className="my-6 block w-full rounded-2xl border-2 border-dashed border-fr-blue bg-fr-soft p-10 text-center hover:brightness-95"
        >
          <span className="block text-6xl" aria-hidden="true">📕</span>
          <span className="mt-3 block font-display text-2xl font-bold"><Bi en="Choose your PDF once" np="एक पटक आफ्नो PDF छान्नुहोस्" /></span>
          <span className="mt-2 block"><BT t={{ en: 'It stays only in this browser. It is not uploaded anywhere.', np: 'यो यही ब्राउजरमा मात्र रहन्छ। कतै अपलोड हुँदैन।' }} /></span>
        </button>
      )}

      {book && src && (
        <>
          <div className="my-4 flex flex-wrap gap-2">
            {PARTS.map(([n, icon, en, np]) => (
              <button key={n} onClick={() => go(n)} aria-pressed={page === n} className={`min-h-10 rounded-full border-2 px-3 text-sm font-semibold ${page === n ? 'border-fr-blue bg-fr-blue text-white' : 'border-fr-line bg-surface hover:border-fr-blue'}`}>{icon} <Bi en={en} np={np} /></button>
            ))}
          </div>
          <div ref={view} className="scroll-mt-28 overflow-hidden rounded-xl border-2 border-fr-line">
            <div className="flex flex-wrap items-center gap-2 bg-bar p-2 text-white">
              <button onClick={() => go(Math.max(1, page - 1))} className="btn min-h-9 bg-white/15 px-3 text-white" aria-label="Previous page">❮</button>
              <span className="text-sm font-semibold"><Bi en="Page" np="पाना" /> {page}</span>
              <button onClick={() => go(page + 1)} className="btn min-h-9 bg-white/15 px-3 text-white" aria-label="Next page">❯</button>
              <span className="hidden min-w-0 flex-1 truncate text-sm text-white/80 sm:block">{book.name}</span>
              <a href={src} target="_blank" rel="noreferrer" className="btn ml-auto min-h-9 bg-white text-sm text-black">↗ <Bi en="Open full screen" np="पूरा स्क्रिनमा" /></a>
            </div>
            <iframe key={src} src={src} title="My book" className="h-[78vh] w-full border-0 bg-white" />
          </div>
          <p className="mt-2 text-sm text-fr-mute sm:hidden"><BT t={{ en: 'On many phones the page above stays empty. Press "Open full screen".', np: 'धेरै फोनमा माथिको पाना खाली देखिन्छ। "पूरा स्क्रिनमा" थिच्नुहोस्।' }} /></p>
          <div className="my-3 flex flex-wrap gap-2">
            <button onClick={() => input.current?.click()} className="btn btn-secondary text-sm"><Bi en="Use another PDF" np="अर्को PDF राख्नुहोस्" /></button>
            <button onClick={async () => { await removeBook().catch(() => undefined); setBook(await loadBook()) }} className="btn btn-ghost text-sm"><Bi en="Remove my chosen PDF from this browser" np="छानेको PDF यो ब्राउजरबाट हटाउनुहोस्" /></button>
          </div>

          <h2 className="mb-2 mt-8 font-display text-2xl font-bold"><Bi en="Find your topic, level by level" np="स्तरअनुसार विषय खोज्नुहोस्" /></h2>
          {LEVELS.filter((l) => topicsOf(l).length).map((l) => (
            <details key={l.id} className="card my-3" open={l.id === 'a0'}>
              <summary className="cursor-pointer p-4 font-display text-xl font-bold">{l.code} <span className="text-base font-normal text-fr-mute">{l.nclc}</span></summary>
              <ul className="divide-y divide-fr-line border-t border-fr-line">
                {topicsOf(l).map((x) => (
                  <li key={x.id} className="flex flex-wrap items-center gap-2 px-4 py-2">
                    <Link to={`/levels/${l.id}/${x.id}`} className="min-w-0 flex-1 font-semibold text-fr-link max-lg:py-2 hover:underline">{x.emoji} <Bi en={x.en} np={x.np} /></Link>
                    {BOOK_PAGE[x.id] && <button onClick={() => go(BOOK_PAGE[x.id])} className="btn btn-secondary min-h-9 text-sm">📕 <Bi en={`Page ${BOOK_PAGE[x.id]}`} np={`पाना ${BOOK_PAGE[x.id]}`} /></button>}
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </>
      )}
    </DocPage>
  )
}
