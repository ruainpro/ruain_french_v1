// /my/gallery: every picture and PDF. Two tabs; each has sections, and each section has sub-sections.
//   ?sec=units            one section of pictures      ?pic=lessons-2   one picture, big
//   ?tab=pdf&pdf=lessons&page=2   one PDF, open at a page
import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { PAID } from '../lib/paid'
import { Bi } from '../lib/i18n'
import { useStore } from '../lib/store'
import { wordsOfPicture } from '../data/wordSets'
import { PDFS, PICTURES, getPdf, picturesOf, type Picture, type PictureSection } from '../data/gallery'
import { BT, DocPage, DocTitle, H2, More, PrevNext, Tabs } from '../components/Doc'
import PicView, { Formula } from '../components/LevelPics'
import ComboWords from '../components/ComboWords'
import ExampleLab from '../components/ExampleLab'
import SheetLessons from '../components/SheetLessons'
import { TapPicture } from '../components/SheetViewer'
import { Fr } from '../components/Sound'
import { LessonArt, LessonCard } from '../components/UnitSummary'

const at = (file: string) => `${import.meta.env.BASE_URL}posters/${file}`
const TABS = [
  { id: 'pictures', icon: '🖼️', en: 'Pictures', np: 'चित्र' },
  { id: 'pdf', icon: '📄', en: 'PDFs to print', np: 'छाप्ने PDF' },
] as const
const chip = (on: boolean) => `min-h-11 rounded-xl border-2 px-3 font-bold ${on ? 'border-fr-blue bg-fr-blue text-white' : 'border-fr-line hover:border-fr-blue'}`

/** Pictures the learner can already say from memory */
function useKnown() {
  const { progress, toggleSyllabus } = useStore()
  const isKnown = (p: Picture) => progress.syllabus.includes(`pic:${p.id}`)
  return { isKnown, toggle: (p: Picture) => toggleSyllabus(`pic:${p.id}`) }
}

/** The picture itself, small: nothing inside can be pressed */
function Small({ p }: { p: Picture }) {
  if (p.kind === 'sheet') return <img src={at(`small/${p.id}.webp`)} alt="" width={560} height={433} loading="lazy" className="block h-auto w-full" />
  if (p.kind === 'lesson') return <div inert aria-hidden="true"><LessonArt id={p.lesson.id} /></div>
  return (
    <div inert aria-hidden="true" className="relative h-40 overflow-hidden">
      <div className="absolute left-0 top-0 w-[200%] origin-top-left scale-50 p-4"><PicView pic={p.topic.pic} /></div>
      <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-surface to-transparent" />
    </div>
  )
}

function Big({ p }: { p: Picture }) {
  if (p.kind === 'sheet') {
    return (
      <>
        <p className="mb-2">👆 <Bi en="Tap any word to hear it." np="शब्द थिचेर सुन्नुहोस्।" /></p>
        <TapPicture src={p.file} alt={p.title.en} w={p.w} h={p.h} spots={p.spots} />
        <div className="mt-3 flex flex-wrap gap-2">
          <a data-newtab href={at(p.file)} target="_blank" rel="noreferrer" className="btn btn-secondary">↗ <Bi en="Open in a new tab" np="नयाँ ट्याबमा खोल्नुहोस्" /></a>
          <Link data-topdf to={`/my/gallery?tab=pdf&pdf=${p.pdf}&page=${p.page}`} className="btn btn-secondary">📄 <Bi en="Print it (PDF)" np="छाप्नुहोस् (PDF)" /></Link>
        </div>
        {p.pdf === 'lessons' && <SheetLessons key={p.id} n={p.page - 1} />}
      </>
    )
  }
  return (
    <>
      {p.kind === 'lesson' ? <div className="mx-auto max-w-xl"><LessonCard lesson={p.lesson} n={p.n} /></div> : (
        <div className="card p-4">
          <Fr fr={p.topic.fr} className="text-xl font-bold text-fr-link" />
          <div className="my-4"><PicView pic={p.topic.pic} /></div>
          <Formula lines={p.topic.formula} />
          <p className="mt-3 text-[17px]">💡 <BT t={p.topic.memo} /></p>
        </div>
      )}
      <p className="mt-3"><Link data-lesson to={p.to} className="btn btn-secondary">📖 <Bi en="Open the lesson" np="पाठ खोल्नुहोस्" /></Link></p>
    </>
  )
}

/** Under every picture: many words for each of its combinations */
function Words({ p }: { p: Picture }) {
  if (p.kind === 'topic') return <section className="mt-8"><H2 t={{ en: '📚 Examples', np: '📚 उदाहरण' }} /><ExampleLab topic={p.topic} /></section>
  const groups = wordsOfPicture(p)
  return groups.length ? <ComboWords groups={groups} /> : null
}

/* ---------- One picture ---------- */
function OnePicture({ section, p, open, close }: { section: PictureSection; p: Picture; open: (id: string) => void; close: () => void }) {
  const { isKnown, toggle } = useKnown()
  const list = picturesOf(section)
  const i = list.indexOf(p)
  const prev = list[i - 1], next = list[i + 1]
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.target as Element).closest?.('input,textarea,select,[contenteditable]') || e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'ArrowLeft' && prev) open(prev.id)
      if (e.key === 'ArrowRight' && next) open(next.id)
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  })
  return (
    <div data-one={p.id}>
      <button data-back onClick={close} className="min-h-11 font-semibold text-fr-link hover:underline">❮ <Bi en="All pictures" np="सबै चित्र" /></button>
      <H2 t={p.title} />
      <div key={p.id} className="animate-slide-up"><Big p={p} /></div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
        <button data-prev disabled={!prev} onClick={() => open(prev.id)} className="btn bg-bar text-white disabled:opacity-30">❮ <Bi en="Previous" np="अघिल्लो" /></button>
        <button data-know aria-pressed={isKnown(p)} onClick={() => toggle(p)} className={`btn ${isKnown(p) ? 'bg-green-700 text-white' : 'btn-secondary'}`}>{isKnown(p) ? '✅' : '⬜'} <Bi en="I remember this" np="मलाई याद छ" /></button>
        <button data-next disabled={!next} onClick={() => open(next.id)} className="btn btn-primary disabled:opacity-30"><Bi en="Next" np="अर्को" /> ❯</button>
      </div>
      <p className="mt-2 text-center text-sm text-fr-mute">{i + 1} / {list.length}</p>
      <Words key={`w${p.id}`} p={p} />
    </div>
  )
}

/* ---------- Quick review: say it, look, decide ---------- */
function Review({ section, stop }: { section: PictureSection; stop: () => void }) {
  const { isKnown, toggle } = useKnown()
  // First the ones not remembered yet; when all are, go through all of them again
  const [queue, setQueue] = useState(() => { const all = picturesOf(section), left = all.filter((p) => !isKnown(p)); return left.length ? left : all })
  const [total] = useState(queue.length)
  const [shown, setShown] = useState(false)
  const p = queue[0]
  const answer = (yes: boolean) => {
    if (yes !== isKnown(p)) toggle(p)
    setQueue(yes ? queue.slice(1) : [...queue.slice(1), p])
    setShown(false)
  }
  if (!p) {
    return (
      <div data-finished className="my-8 rounded-2xl bg-fr-soft p-8 text-center">
        <p className="text-6xl" aria-hidden="true">🏆</p>
        <p className="mt-3 font-display text-2xl font-bold"><Bi en={`You remember all ${total}!`} np={`तपाईंलाई सबै ${total} याद छ!`} /></p>
        <p className="mt-2"><BT t={{ en: 'Do it again tomorrow, then after one week.', np: 'भोलि फेरि गर्नुहोस्, अनि एक हप्तापछि।' }} /></p>
        <button onClick={stop} className="btn btn-primary mt-4"><Bi en="Back to all pictures" np="सबै चित्रमा फर्कनुहोस्" /></button>
      </div>
    )
  }
  return (
    <div data-review={p.id} className="my-5">
      <div className="mb-4 flex items-center gap-3">
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-fr-soft"><div className="h-full bg-green-600 transition-all" style={{ width: `${((total - queue.length) / total) * 100}%` }} /></div>
        <span className="text-sm font-semibold">{total - queue.length} / {total}</span>
        <button data-stop onClick={stop} className="min-h-11 px-2 font-semibold text-fr-mute hover:text-fr-link">✕ <Bi en="Stop" np="रोक्नुहोस्" /></button>
      </div>
      <H2 t={p.title} />
      {shown ? (
        <>
          <div className="mb-4 grid gap-2 sm:grid-cols-2">
            <button data-again onClick={() => answer(false)} className="btn btn-secondary min-h-13 text-lg">🔁 <Bi en="Show it again" np="फेरि देखाउनुहोस्" /></button>
            <button data-yes onClick={() => answer(true)} className="btn min-h-13 bg-green-700 text-lg text-white">✅ <Bi en="I remembered" np="मलाई याद थियो" /></button>
          </div>
          <div className="animate-slide-up"><Big p={p} /></div>
        </>
      ) : (
        <div className="rounded-2xl border-2 border-dashed border-fr-blue p-8 text-center">
          <p className="text-6xl" aria-hidden="true">🗣️</p>
          <p className="mx-auto mt-3 max-w-md text-lg"><BT t={{ en: 'Say the rule and two French words aloud. Then look.', np: 'नियम र दुई फ्रेन्च शब्द ठूलो स्वरले भन्नुहोस्। अनि हेर्नुहोस्।' }} /></p>
          <button data-show onClick={() => setShown(true)} className="btn btn-primary mt-5 min-h-13 px-8 text-lg">👀 <Bi en="Show the picture" np="चित्र देखाउनुहोस्" /></button>
        </div>
      )}
    </div>
  )
}

/* ---------- Tab 1 ---------- */
function Pictures() {
  const [params, setParams] = useSearchParams()
  const { isKnown } = useKnown()
  const [review, setReview] = useState(false)
  const pic = params.get('pic')
  const section = PICTURES.find((s) => (pic ? picturesOf(s).some((p) => p.id === pic) : s.id === params.get('sec'))) ?? PICTURES[0]
  const all = picturesOf(section)
  const open = (id: string) => { setParams({ pic: id }); window.scrollTo({ top: 0 }) }
  const one = all.find((p) => p.id === pic)
  if (one) return <OnePicture section={section} p={one} open={open} close={() => setParams({ sec: section.id })} />
  if (review) return <Review section={section} stop={() => setReview(false)} />
  const known = all.filter(isKnown).length
  return (
    <>
      <div role="group" aria-label="Sections" className="flex flex-wrap gap-2">
        {PICTURES.map((s) => <button key={s.id} type="button" data-sec={s.id} aria-pressed={s === section} onClick={() => setParams({ sec: s.id }, { replace: true })} className={chip(s === section)}>{s.icon} <Bi en={s.title.en} np={s.title.np} /> <span className="font-normal">({picturesOf(s).length})</span></button>)}
      </div>
      <div className="my-5 flex flex-wrap items-center gap-4 rounded-2xl bg-fr-soft p-4">
        <button data-review-start onClick={() => setReview(true)} className="btn btn-primary min-h-13 px-6 text-lg">▶ <Bi en="Quick review" np="छिटो दोहोर्याउने" /></button>
        <span className="font-semibold" data-count>✅ {known} / {all.length} <Bi en="remembered" np="याद भयो" /></span>
      </div>
      {section.subs.map((sub, k) => (
        <More key={`${section.id}-${sub.id}`} open={all.length <= 20 || k === 0} t={{ en: `${sub.title.en} (${sub.items.length})`, np: `${sub.title.np} (${sub.items.length})` }}>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {sub.items.map((p) => (
              <button key={p.id} type="button" data-pic={p.id} onClick={() => open(p.id)} className="card flex min-w-0 flex-col overflow-hidden text-left hover:border-fr-blue">
                <Small p={p} />
                <span className="flex w-full flex-1 items-start gap-2 border-t border-fr-line p-3 font-semibold"><span className="min-w-0 flex-1"><Bi en={p.title.en} np={p.title.np} /></span>{isKnown(p) && <span title="Remembered">✅</span>}</span>
              </button>
            ))}
          </div>
        </More>
      ))}
      <PrevNext />
    </>
  )
}

/* ---------- Tab 2 ---------- */
function Pdfs() {
  const [params, setParams] = useSearchParams()
  const pdf = PDFS.find((p) => p.id === params.get('pdf')) ?? PDFS[0]
  const page = Math.min(pdf.pages.length, Math.max(1, Math.floor(Number(params.get('page')) || 1)))
  const go = (id: string, n = 1) => setParams({ tab: 'pdf', pdf: id, page: String(n) }, { replace: true })
  const src = `${at(pdf.file)}#page=${page}&navpanes=0&view=FitH`
  return (
    <>
      <div role="group" aria-label="PDFs" className="flex flex-wrap gap-2">
        {PDFS.map((p) => <button key={p.id} type="button" data-file={p.id} aria-pressed={p === pdf} onClick={() => go(p.id)} className={chip(p === pdf)}>{p.icon} <Bi en={p.title.en} np={p.title.np} /></button>)}
        {!PAID && <Link to="/levels/book" data-book className={`${chip(false)} inline-flex items-center`}>📕 <span className="ml-1"><Bi en="My book" np="मेरो किताब" /></span></Link>}
      </div>
      <H2 t={pdf.title} />
      <p><BT t={pdf.what} /></p>
      <div className="my-4 flex flex-wrap gap-2">
        <a data-pdf href={src} target="_blank" rel="noreferrer" className="btn btn-primary">↗ <Bi en="Open in a new tab" np="नयाँ ट्याबमा खोल्नुहोस्" /></a>
        <a href={at(pdf.file)} download={pdf.save} className="btn btn-secondary">⬇️ <Bi en="Download" np="डाउनलोड" /></a>
      </div>
      <div role="group" aria-label="Pages" className="mb-3 flex flex-wrap gap-2">
        {pdf.pages.map((t, i) => <button key={t.en} type="button" data-page={i + 1} aria-pressed={i + 1 === page} onClick={() => go(pdf.id, i + 1)} className={`min-h-11 rounded-lg px-3 font-semibold ${i + 1 === page ? 'bg-bar text-white' : 'bg-fr-soft hover:text-fr-link'}`}>{i + 1}. <Bi en={t.en} np={t.np} /></button>)}
      </div>
      {/* Phones cannot show a PDF inside a page, so they get the picture of the same page */}
      <iframe key={src} src={src} title={`${pdf.title.en}, page ${page}`} style={{ height: '75vh' }} className="hidden w-full rounded-xl border-2 border-fr-line bg-white sm:block" />
      <img src={at(pdf.id === 'a0' ? 'a0.png' : `${pdf.id}-${page}.webp`)} alt={pdf.pages[page - 1].en} loading="lazy" className="block h-auto w-full rounded-xl border-2 border-fr-line sm:hidden" />
      <More key={pdf.id} t={{ en: '📌 How to print it and use it', np: '📌 कसरी छाप्ने र प्रयोग गर्ने' }}>
        <ol className="list-decimal space-y-2 pl-6 text-[17px] leading-7">{getPdf(pdf.id).steps.map((s) => <li key={s.en}><BT t={s} /></li>)}</ol>
      </More>
      <PrevNext />
    </>
  )
}

export default function GalleryPage() {
  const [params, setParams] = useSearchParams()
  const tab = params.get('tab') === 'pdf' ? 'pdf' : 'pictures'
  return (
    <DocPage>
      {!params.get('pic') && <DocTitle title={{ en: '🖼️ Pictures and PDFs', np: 'चित्र र PDF' }} lead={{ en: 'Everything for a quick review, in one place.', np: 'छिटो दोहोर्याउन सबै कुरा एकै ठाउँमा।' }} />}
      <Tabs tabs={TABS} on={tab} pick={(id) => setParams(id === 'pdf' ? { tab: 'pdf' } : {})} label="Pictures or PDFs" />
      {tab === 'pdf' ? <Pdfs /> : <Pictures />}
    </DocPage>
  )
}
