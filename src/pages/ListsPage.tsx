// Word lists: /lists shows all lists, /lists/:id shows one list (e.g. animals) with
// categories, priorities, "I know this" ticks, search, filters, listen-all, practice and print.
import { useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getList, vocabLists } from '../data/vocab'
import type { VocabWord } from '../data/vocab/animals'
import { useStore } from '../lib/store'
import { speak } from '../lib/speech'
import { devFor, sayFor } from '../lib/devanagari'
import { normalize } from '../lib/progress'
import { T, useT, type Key } from '../lib/i18n'
import type { Mode, Pool } from '../lib/practice'
import PracticeSession, { PracticeOverlay } from '../components/PracticeSession'
import SpeakButton from '../components/SpeakButton'
import SaveWordButton from '../components/SaveWordButton'
import Icon from '../components/Icon'
import { Bilingual, FrenchTag } from '../components/PageHeader'
import { BT, DevGuide, DocPage, DocTitle, H2, Note, P, PrevNext } from '../components/Doc'

const STARS = ['', '⭐', '⭐⭐', '⭐⭐⭐']
const PRIORITY: { p: 0 | 1 | 2 | 3; k: Key }[] = [
  { p: 0, k: 'all' },
  { p: 1, k: 'mustKnow' },
  { p: 2, k: 'useful' },
  { p: 3, k: 'bonus' },
]
const PRACTICE: { mode: Mode; icon: string; k: Key }[] = [
  { mode: 'flash', icon: '🃏', k: 'modeFlash' },
  { mode: 'quiz', icon: '🎯', k: 'modeQuiz' },
  { mode: 'listen', icon: '🎧', k: 'modeListen' },
  { mode: 'spell', icon: '⌨️', k: 'modeSpell' },
  { mode: 'match', icon: '🧩', k: 'modeMatch' },
]

/** "le chien" → article "le " coloured by gender + "chien" */
function FrenchWord({ w, className = '' }: { w: VocabWord; className?: string }) {
  const m = /^(le |la |les |l')(.*)$/i.exec(w.fr)
  const color = w.g === 'f' ? 'text-rose-600 dark:text-rose-400' : 'text-blue-600 dark:text-blue-400'
  return (
    <span className={`font-display font-semibold ${className}`}>
      {m ? <><span className={color}>{m[1]}</span><span>{m[2]}</span></> : w.fr}
    </span>
  )
}

function KnowButton({ fr, small = false }: { fr: string; small?: boolean }) {
  const { progress, toggleKnown } = useStore()
  const t = useT()
  const on = (progress.known ?? []).includes(fr)
  return (
    <button
      onClick={() => toggleKnown(fr)}
      aria-pressed={on}
      aria-label={`${t('iKnowThis')}: ${fr}`}
      title={t('iKnowThis')}
      className={`grid shrink-0 place-items-center rounded-full transition active:scale-95 ${small ? 'size-9' : 'size-11'} ${on ? 'bg-green-600 text-white' : 'bg-fr-soft text-fr-mute hover:text-green-700'}`}
    >
      <Icon name="check" className="size-4" />
    </button>
  )
}

function ListIndex() {
  const { progress } = useStore()
  const total = vocabLists.reduce((a, l) => a + l.words.length, 0)
  const must = vocabLists.reduce((a, l) => a + l.words.filter((w) => w.p === 1).length, 0)
  const known = vocabLists.reduce((a, l) => a + l.words.filter((w) => (progress.known ?? []).includes(w.fr)).length, 0)
  return (
    <DocPage>
      <DocTitle
        title={{ en: 'French Vocabulary', np: 'फ्रेन्च शब्द भण्डार' }}
        lead={{ en: `${total} essential words in ${vocabLists.length} themed lists, chosen for daily life in Canada and TEF / TCF topics. Every word has audio, pronunciation, English and Nepali.`, np: `क्यानडाको दैनिक जीवन र TEF / TCF विषयका लागि छानिएका ${total} आवश्यक शब्द, ${vocabLists.length} विषयगत सूचीमा। हरेक शब्दको आवाज, उच्चारण, अंग्रेजी र नेपाली छ।` }}
      />
      <PrevNext />
      <div className="my-4 grid grid-cols-3 gap-3 text-center">
        <div className="rounded-lg bg-fr-soft p-3"><div className="font-display text-2xl font-bold">{total}</div><div className="text-xs text-fr-mute"><T k="words" /></div></div>
        <div className="rounded-lg bg-fr-soft p-3"><div className="font-display text-2xl font-bold">{must}</div><div className="text-xs text-fr-mute">⭐ <T k="mustKnow" /></div></div>
        <div className="rounded-lg bg-fr-soft p-3"><div className="font-display text-2xl font-bold text-green-700 dark:text-green-400">{known}</div><div className="text-xs text-fr-mute">✓ <T k="known" /></div></div>
      </div>
      <ListCards />

      <DevGuide />
      <H2 t={{ en: 'How to learn vocabulary fast', np: 'छिटो शब्द सिक्ने तरिका' }} />
      <P t={{ en: 'The 1,000–2,000 most common words cover most of what you hear in everyday conversation. With 15–20 new words a day you can learn about 1,500 words in 3 months.', np: 'सबैभन्दा धेरै प्रयोग हुने १,०००–२,००० शब्दले दैनिक कुराकानीको धेरैजसो भाग समेट्छन्। दिनको १५–२० नयाँ शब्द सिके ३ महिनामा करिब १,५०० शब्द सिकिन्छ।' }} />
      <ol className="my-3 list-decimal space-y-2 pl-6 text-[16px] leading-7 marker:font-bold marker:text-fr-blue">
        {[
          { en: 'Start with ⭐ Must know words in each list, then ⭐⭐, then ⭐⭐⭐.', np: 'हरेक सूचीमा पहिले ⭐ अनिवार्य, अनि ⭐⭐, अनि ⭐⭐⭐ शब्द।' },
          { en: 'Learn nouns WITH le / la (blue = masculine, red = feminine). Never learn a noun alone.', np: 'नाम le / la सहित सिक्नुहोस् (नीलो = पुलिङ्ग, रातो = स्त्रीलिङ्ग)। नाम एक्लै कहिल्यै नसिक्नुहोस्।' },
          { en: 'Picture → sound → say it 3 times out loud → only then look at the translation.', np: 'चित्र → आवाज → ३ पटक ठूलो स्वरमा → अनि मात्र अनुवाद।' },
          { en: 'Use each new word in one true sentence about your life.', np: 'हरेक नयाँ शब्दलाई आफ्नो जीवनको एउटा साँचो वाक्यमा प्रयोग गर्नुहोस्।' },
          { en: 'Flashcards the same day, then review with ☆ My words: it shows what to repeat each day (spaced repetition).', np: 'सोही दिन फ्ल्यासकार्ड, अनि ☆ मेरा शब्दमा दोहोर्याउनुहोस्: हरेक दिन के दोहोर्याउने देखाउँछ।' },
          { en: 'Tick ✓ "I know this" only when you can say the word from the picture without looking.', np: 'चित्र हेरेर नहेरी भन्न सक्दा मात्र ✓ "मलाई आउँछ" लगाउनुहोस्।' },
          { en: 'Learn useful chunks, not only single words: "j’ai mal à…", "il fait froid", "à mon avis".', np: 'एक्लो शब्द मात्र होइन, काम लाग्ने वाक्यांश सिक्नुहोस्: "j’ai mal à…", "il fait froid", "à mon avis"।' },
        ].map((x) => <li key={x.en}><BT t={x} /></li>)}
      </ol>
      <Note tone="tip"><BT t={{ en: 'Put sticky notes with French words on things at home (la porte, la fenêtre, le frigo). You will see them 20 times a day.', np: 'घरका सामानमा फ्रेन्च शब्द लेखेको स्टिकी नोट टाँस्नुहोस् (la porte, la fenêtre)। दिनमा २० पटक देख्नुहुन्छ।' }} /></Note>
    </DocPage>
  )
}

/** All word lists as a clean table (used on /lists and in Words › Word lists). */
export function ListCards() {
  const { progress } = useStore()
  return (
    <div className="my-4 overflow-hidden rounded-lg border border-fr-line">
      {vocabLists.map((l, i) => {
        const known = l.words.filter((w) => (progress.known ?? []).includes(w.fr)).length
        return (
          <Link key={l.id} to={`/lists/${l.id}`} className={`flex items-center gap-4 border-t border-fr-line px-4 py-3 transition first:border-0 hover:bg-fr-soft/60 ${i % 2 ? 'bg-fr-soft/30' : ''}`}>
            <span className="text-3xl" aria-hidden="true">{l.emoji}</span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold"><Bilingual en={l.en} np={l.np} /></span>
              <span className="text-xs text-fr-mute">FR: {l.fr} · {l.words.length} <T k="words" /> · ⭐ {l.words.filter((w) => w.p === 1).length}</span>
            </span>
            <span className="hidden w-28 sm:block">
              <span className="block h-1.5 overflow-hidden rounded-full bg-fr-soft"><span className="block h-full rounded-full bg-green-600" style={{ width: `${(known / l.words.length) * 100}%` }} /></span>
              <span className="mt-0.5 block text-right text-xs text-fr-mute">{known}/{l.words.length}</span>
            </span>
            <Icon name="chevron" className="size-5 text-fr-mute" />
          </Link>
        )
      })}
    </div>
  )
}

export default function ListsPage() {
  const { id } = useParams()
  const list = id ? getList(id) : undefined
  const { prefs, progress } = useStore()
  const t = useT()
  const [q, setQ] = useState('')
  const [prio, setPrio] = useState<0 | 1 | 2 | 3>(0)
  const [cat, setCat] = useState('')
  const [hideKnown, setHideKnown] = useState(false)
  const [view, setView] = useState<'cards' | 'list'>('cards')
  const [playing, setPlaying] = useState<string | null>(null)
  const [practice, setPractice] = useState<Mode | null>(null)
  const stopRef = useRef(false)

  const known = useMemo(() => new Set(progress.known ?? []), [progress.known])
  const filtered = useMemo(() => {
    if (!list) return []
    const nq = normalize(q.trim())
    return list.words.filter(
      (w) =>
        (!prio || w.p === prio) &&
        (!cat || w.cat === cat) &&
        (!hideKnown || !known.has(w.fr)) &&
        (!nq || normalize(`${w.fr} ${w.en} ${w.np}`).includes(nq)),
    )
  }, [list, q, prio, cat, hideKnown, known])

  if (!id) return <ListIndex />
  if (!list) return <main className="p-8 text-center"><T k="notFound" /> <Link to="/lists" className="text-fr-link underline"><T k="wordLists" /></Link></main>

  const knownCount = list.words.filter((w) => known.has(w.fr)).length
  const mustCount = list.words.filter((w) => w.p === 1).length

  const playAll = () => {
    if (playing) {
      stopRef.current = true
      window.speechSynthesis?.cancel()
      setPlaying(null)
      return
    }
    stopRef.current = false
    const queue = [...filtered]
    const next = () => {
      const w = queue.shift()
      if (!w || stopRef.current) return setPlaying(null)
      setPlaying(w.fr)
      speak(w.fr, prefs.slow, () => setTimeout(next, 700))
    }
    next()
  }

  const pool: Pool = { items: filtered.map((w) => ({ ...w, lessonId: list.planLesson ?? '', section: 1 })), quiz: [] }

  return (
    <main className="page max-w-6xl">
      <PrevNext />
      <nav className="mb-3 flex items-center gap-1 text-sm text-fr-mute print:hidden" aria-label="Breadcrumb">
        <Link to="/lists" className="hover:text-fr-link"><T k="wordLists" /></Link>
        <Icon name="chevron" className="size-3.5" />
        <span>{list.en}</span>
      </nav>

      {/* Header */}
      <section className="card p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-4">
          <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-fr-soft text-4xl print:hidden">{list.emoji}</span>
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-2xl font-bold sm:text-3xl"><Bilingual en={list.en} np={list.np} /></h1>
            <FrenchTag text={list.fr} className="mt-2" />
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div><div className="font-display text-2xl font-bold">{list.words.length}</div><div className="text-xs text-fr-mute"><T k="words" /></div></div>
            <div><div className="font-display text-2xl font-bold">{mustCount}</div><div className="text-xs text-fr-mute">⭐ <T k="mustKnow" /></div></div>
            <div><div className="font-display text-2xl font-bold text-green-700 dark:text-green-400">{knownCount}</div><div className="text-xs text-fr-mute">✓ <T k="known" /></div></div>
          </div>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-fr-soft print:hidden">
          <div className="h-full rounded-full bg-green-600 transition-all" style={{ width: `${(knownCount / list.words.length) * 100}%` }} />
        </div>
        <div className="mt-5 flex flex-wrap gap-2 print:hidden">
          <button onClick={playAll} className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-4 font-semibold text-white ${playing ? 'bg-fr-deep' : 'bg-fr-blue'}`}>
            {playing ? <>■ <T k="stop" /></> : <><Icon name="play" className="size-4" /> <T k="listenAll" /></>}
          </button>
          {PRACTICE.map((m) => (
            <button key={m.mode} onClick={() => setPractice(m.mode)} disabled={filtered.length < (m.mode === 'match' ? 3 : 1)} className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-fr-soft px-3 font-semibold disabled:opacity-40">
              {m.icon} <T k={m.k} />
            </button>
          ))}
          <button onClick={() => window.print()} className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-fr-soft px-3 font-semibold">
            🖨 <T k="printList" />
          </button>
        </div>
      </section>

      {/* How to study */}
      <details className="mt-4 rounded-2xl border border-amber-300/60 bg-amber-50 px-5 py-3 print:hidden dark:bg-amber-400/10" open={knownCount === 0}>
        <summary className="cursor-pointer py-1 font-display text-lg font-semibold">🧭 <T k="studyThisList" /></summary>
        <ol className="mt-2 grid gap-2 pb-2 sm:grid-cols-2">
          {(['study1', 'study2', 'study3', 'study4'] as const).map((k, i) => (
            <li key={k} className="flex gap-3">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-amber-400 text-xs font-bold text-slate-900">{i + 1}</span>
              <T k={k} stack className="text-[15px]" />
            </li>
          ))}
        </ol>
        {list.planLesson && (
          <Link to={`/lesson/${list.planLesson}#s-0`} className="mb-2 inline-block text-sm font-semibold text-fr-link hover:underline"><T k="fullPlan" /> ›</Link>
        )}
      </details>

      {/* Toolbar */}
      <div className="z-10 -mx-4 mt-4 md:sticky md:top-[calc(env(safe-area-inset-top)+3.5rem)] space-y-2 border-b border-fr-line bg-fr-bg/95 px-4 py-3 backdrop-blur print:hidden">
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex min-w-52 flex-1 items-center gap-2 rounded-xl border border-fr-line bg-surface px-3">
            <Icon name="search" className="size-4 text-fr-mute" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('searchWords')} aria-label={t('searchWords')} className="min-h-11 min-w-0 flex-1 bg-transparent outline-none" />
          </label>
          <div className="flex rounded-xl bg-fr-soft p-1 text-sm font-semibold" role="group" aria-label="Priority">
            {PRIORITY.map((x) => (
              <button key={x.p} onClick={() => setPrio(x.p)} aria-pressed={prio === x.p} className={`min-h-9 rounded-lg px-2.5 ${prio === x.p ? 'bg-surface text-fr-link shadow' : 'text-fr-mute'}`}>
                {x.p ? <span className="mr-1">{STARS[x.p]}</span> : null}<T k={x.k} />
              </button>
            ))}
          </div>
          <button onClick={() => setHideKnown((v) => !v)} aria-pressed={hideKnown} className={`min-h-11 rounded-xl px-3 text-sm font-semibold ${hideKnown ? 'bg-green-600 text-white' : 'bg-fr-soft text-fr-mute'}`}>
            ✓ <T k="hideKnown" />
          </button>
          <div className="flex rounded-xl bg-fr-soft p-1 text-sm font-semibold" role="group" aria-label="View">
            {(['cards', 'list'] as const).map((v) => (
              <button key={v} onClick={() => setView(v)} aria-pressed={view === v} className={`min-h-9 rounded-lg px-3 ${view === v ? 'bg-surface text-fr-link shadow' : 'text-fr-mute'}`}>
                <T k={v === 'cards' ? 'cardsView' : 'listView'} />
              </button>
            ))}
          </div>
        </div>
        <div className="scrollbar-none -mx-4 flex gap-1.5 overflow-x-auto px-4">
          <button onClick={() => setCat('')} aria-pressed={!cat} className={`shrink-0 rounded-full px-3 py-1.5 text-sm font-semibold ${!cat ? 'bg-fr-blue text-white' : 'bg-surface ring-1 ring-fr-line'}`}><T k="all" /></button>
          {list.categories.map((c) => (
            <button key={c.id} onClick={() => setCat(cat === c.id ? '' : c.id)} aria-pressed={cat === c.id} className={`shrink-0 rounded-full px-3 py-1.5 text-sm font-semibold ${cat === c.id ? 'bg-fr-blue text-white' : 'bg-surface ring-1 ring-fr-line'}`}>
              {c.emoji} {c.en}
            </button>
          ))}
        </div>
      </div>

      {/* Words, grouped by category */}
      {filtered.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-fr-line p-8 text-center text-fr-mute"><T k="noWordsFound" stack /></p>
      ) : (
        <div className="mt-5 space-y-8">
          {list.categories.map((c) => {
            const ws = filtered.filter((w) => w.cat === c.id)
            if (!ws.length) return null
            const catKnown = list.words.filter((w) => w.cat === c.id && known.has(w.fr)).length
            const catTotal = list.words.filter((w) => w.cat === c.id).length
            return (
              <section key={c.id} className="break-inside-avoid">
                <header className="mb-3 flex items-end gap-3 border-b border-fr-line pb-2">
                  <span className="text-3xl" aria-hidden="true">{c.emoji}</span>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-display text-xl font-semibold"><Bilingual en={c.en} np={c.np} /></h2>
                    <span className="text-xs text-fr-mute">FR: {c.fr}</span>
                  </div>
                  <span className="text-sm font-semibold text-fr-mute">✓ {catKnown}/{catTotal}</span>
                </header>

                {view === 'cards' ? (
                  <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                    {ws.map((w) => (
                      <li
                        key={w.fr}
                        className={`relative flex flex-col rounded-2xl border bg-surface p-3 text-center transition ${playing === w.fr ? 'border-fr-red ring-2 ring-fr-red/30' : known.has(w.fr) ? 'border-green-600/40' : 'border-fr-line'}`}
                      >
                        <span className="absolute left-2 top-2 text-[10px]" title={STARS[w.p]}>{STARS[w.p]}</span>
                        {known.has(w.fr) && <span className="absolute right-2 top-2 grid size-5 place-items-center rounded-full bg-green-600 text-white"><Icon name="check" className="size-3" /></span>}
                        {w.emoji && (
                          <button onClick={() => speak(w.fr, prefs.slow)} className="mx-auto mt-3 text-5xl leading-none transition active:scale-90 sm:text-6xl" aria-label={`${t('listen')}: ${w.fr}`}>
                            {w.emoji}
                          </button>
                        )}
                        <FrenchWord w={w} className={`${w.emoji ? 'mt-3' : 'mt-5'} text-lg leading-tight`} />
                        <span className="text-xs text-fr-mute">{prefs.showSay && sayFor(w)}</span>
                        {prefs.showDev && <span className="font-np text-xs text-fr-mute">{devFor(w)}</span>}
                        <span className="mt-1.5 text-sm">{prefs.showEn && w.en}</span>
                        {prefs.showNp && <span className="font-np text-sm text-fr-mute">{w.np}</span>}
                        {w.pl && <span className="mt-1 text-[11px] text-fr-mute">pl. {w.pl}</span>}
                        {(w.memo || w.memoNp) && (
                          <span className="mt-2 rounded-md bg-amber-50 px-2 py-1 text-left text-[12px] leading-snug dark:bg-amber-400/10">
                            💡 {prefs.uiLang === 'np' ? w.memoNp ?? w.memo : w.memo ?? w.memoNp}
                          </span>
                        )}
                        <span className="mt-auto flex justify-center gap-1.5 pt-3 print:hidden">
                          <SpeakButton text={w.fr} />
                          <KnowButton fr={w.fr} />
                          <SaveWordButton entry={w} lessonId={list.planLesson} />
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ul className="divide-y divide-fr-line overflow-hidden rounded-2xl border border-fr-line bg-surface">
                    {ws.map((w) => (
                      <li key={w.fr} className={`grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-3 px-3 py-2.5 sm:grid-cols-[2.5rem_minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)_auto] ${playing === w.fr ? 'bg-red-50 dark:bg-red-500/10' : ''}`}>
                        <span className="text-center text-2xl">{w.emoji}</span>
                        <span className="min-w-0">
                          <FrenchWord w={w} className="text-lg" />
                          <span className="ml-1.5 text-[10px]">{STARS[w.p]}</span>
                          <span className="block truncate text-xs text-fr-mute">{prefs.showSay && sayFor(w)}{prefs.showDev && <span className="font-np"> · {devFor(w)}</span>}{w.pl && <> · pl. {w.pl}</>}</span>
                          <span className="block truncate text-sm sm:hidden">{w.en} · <span className="font-np">{w.np}</span></span>
                          {w.memo && <span className="block text-xs text-fr-mute">💡 {prefs.uiLang === 'np' ? w.memoNp ?? w.memo : w.memo}</span>}
                        </span>
                        <span className="hidden truncate text-sm sm:block">{w.en}</span>
                        <span className="hidden truncate font-np text-sm sm:block">{w.np}</span>
                        <span className="flex gap-1 print:hidden">
                          <SpeakButton text={w.fr} />
                          <KnowButton fr={w.fr} small />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )
          })}
        </div>
      )}

      {practice && (
        <PracticeOverlay>
          <PracticeSession pool={pool} mode={practice} count={practice === 'flash' || practice === 'match' ? 0 : Math.min(filtered.length, 15)} title={<>{list.emoji} {list.fr}</>} onExit={() => setPractice(null)} />
        </PracticeOverlay>
      )}
      <PrevNext />
    </main>
  )
}
