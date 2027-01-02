// The word pop-up: everything about one French word. Open it with openWord(fr) from lib/wordCard.ts.
//   top: picture, word, both sounds, meaning, trick   ·   1 Examples   ·   2 Pattern (forms, rule, words of the same kind, letters)   ·   3 Practise
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import type { Row } from '../data/levels/types'
import { WHO } from '../data/wordPatterns'
import { checkFrench } from '../lib/frenchCheck'
import { Bi } from '../lib/i18n'
import { recognitionSupported } from '../lib/listen'
import { speak, speakAll } from '../lib/speech'
import { useMy } from '../lib/useMy'
import { useVocab } from '../lib/useVocab'
import { ask, cardOf, clean, hasGender, heard, type Q } from '../lib/vocabTrain'
import { findItem, infoOf, itemOf, picOf, sameGroup, teamsIn, type Form, type Item } from '../lib/wordInfo'
import type { WordAsk } from '../lib/wordCard'
import { BT, Tabs } from './Doc'
import { AccentKeys, FrInput, Recorder, Run, Score } from './PracticeKit'
import { BigSayCheck } from './SayCheck'
import { Fr, SoundText } from './Sound'
import VocabAsk, { Example, GenderWord } from './VocabAsk'

const TABS = [
  { id: 'ex', icon: '💬', en: 'Examples', np: 'उदाहरण' },
  { id: 'pattern', icon: '🧩', en: 'Pattern', np: 'बनावट' },
  { id: 'practise', icon: '✍️', en: 'Practise', np: 'अभ्यास' },
] as const
type Tab = (typeof TABS)[number]['id']

const H = ({ en, np }: { en: string; np: string }) => <h3 className="mb-2 mt-6 font-display text-lg font-bold first:mt-0"><Bi en={en} np={np} /></h3>

function Forms({ forms }: { forms: Form[] }) {
  return <ul className="grid gap-2 sm:grid-cols-2">{forms.map(([t, fr]) => <li key={fr + t.en} data-form className="flex min-w-0 items-baseline gap-3 rounded-xl border border-fr-line px-3 py-2"><span className="w-20 shrink-0 text-sm text-fr-mute"><Bi en={t.en} np={t.np} /></span><Fr fr={fr} icon={false} className="break-words text-lg font-bold" /></li>)}</ul>
}

/** Words with the same pattern. Those with their own card open it. */
function Sisters({ rows, now, open }: { rows: Row[]; now: string; open: (fr: string) => void }) {
  return (
    <ul data-sisters className="grid gap-2 sm:grid-cols-2">
      {rows.map(([fr, en, np]) => {
        const it = / \/ |\(/.test(fr) ? undefined : itemOf(fr)
        return (
          <li key={fr} className="flex min-w-0 items-start gap-2 rounded-xl bg-fr-soft p-3">
            <div className="min-w-0 flex-1"><Fr fr={fr} className="break-words text-lg font-bold" /><p className="text-[15px]">{en} · <span className="font-np">{np}</span></p></div>
            {it && it.fr !== now && <button type="button" data-open onClick={() => open(it.fr)} aria-label={`All about ${it.fr}`} className="grid size-10 shrink-0 place-items-center rounded-lg text-fr-link hover:bg-surface">🔎</button>}
          </li>
        )
      })}
    </ul>
  )
}

function Pattern({ w, open }: { w: Item; open: (fr: string) => void }) {
  const info = useMemo(() => infoOf(w), [w])
  const teams = useMemo(() => teamsIn(w.fr), [w])
  const bare = (s: string) => s.replace(/^(le|la|les) |^l'/, '')
  const sisters: Row[] = info.pattern
    ? info.pattern.sisters.filter(([fr]) => bare(fr) !== bare(w.fr) && !fr.startsWith(w.fr))
    : sameGroup(w).slice(0, 6).map((x) => [x.fr, x.en, x.np])
  return (
    <div data-pattern>
      {info.built && <><H en="How it is built" np="कसरी बन्छ" /><p data-built className="rounded-xl border-l-4 border-fr-blue bg-fr-soft px-4 py-3 text-[17px]"><BT t={info.built} /></p></>}
      {info.verb && (
        <>
          <H en="Today (present)" np="वर्तमान" />
          <ul className="grid gap-2 sm:grid-cols-2">{info.verb.present.map((fr, i) => <li key={fr} data-form className="flex min-w-0 items-baseline gap-3 rounded-xl border border-fr-line px-3 py-2"><span className="w-20 shrink-0 text-sm text-fr-mute"><Bi en={WHO[i][1]} np={WHO[i][2]} /></span><Fr fr={fr} icon={false} className="text-lg font-bold" /></li>)}</ul>
          <H en="Yesterday and tomorrow" np="हिजो र भोलि" />
          <Forms forms={[[{ en: 'I did it', np: 'गरेँ' }, info.verb.past], [{ en: 'I will do it', np: 'गर्नेछु' }, info.verb.future]]} />
          {info.verb.past.startsWith('je suis') && <p className="mt-2 text-[15px]">💡 <Bi en="Coming and going use être: je suis…, and a woman adds e." np="आउने-जाने क्रियामा être: je suis…, महिलाले e थप्छिन्।" /></p>}
        </>
      )}
      {info.forms.length > 0 && <><H en="Its forms" np="यसका रूप" /><Forms forms={info.forms} /></>}
      {info.note && <p className="mt-2 text-[15px]">💡 <BT t={info.note} /></p>}
      <H en={info.pattern ? 'The rule, and words like it' : 'Words of the same family'} np={info.pattern ? 'नियम र यस्तै शब्द' : 'उही परिवारका शब्द'} />
      {info.pattern && <div data-rule className="mb-3 rounded-xl border-2 border-fr-blue p-3"><span lang="fr" className="mr-2 rounded-lg bg-fr-blue px-2 py-1 font-bold text-white">{info.pattern.name}</span> <BT t={info.pattern.why} /></div>}
      <Sisters rows={sisters} now={w.fr} open={open} />
      {teams.length > 0 && (
        <>
          <H en="Letters that work together" np="मिलेर बोलिने अक्षर" />
          <ul data-teams className="space-y-2">{teams.map(({ c, letters }) => <li key={c.id} className="rounded-xl border border-fr-line p-3"><p className="text-lg font-bold"><span lang="fr">{letters}</span> = <span className="font-np">{c.dev}</span> · {c.say}</p><p className="text-[15px]"><BT t={c.how} /></p><p className="mt-1 flex flex-wrap gap-x-4">{c.words.slice(0, 3).map(([fr]) => <Fr key={fr} fr={clean(fr)} className="font-semibold" small="text-xs" />)}</p></li>)}</ul>
        </>
      )}
    </div>
  )
}

const MINE = '📝 My sentences'
function OwnSentence({ w }: { w: Item }) {
  const { my, addItem, editItem } = useMy()
  const [fr, setFr] = useState('')
  const [mean, setMean] = useState('')
  const [saved, setSaved] = useState(false)
  const line = fr.replace(/[=|\t]/g, ' ').replace(/\s+/g, ' ').trim()
  const issue = line.split(' ').length > 2 ? checkFrench(line).find((x) => x.fix) : undefined
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const m = mean.replace(/[=|\t]/g, ' ').trim()
    if (!line || !m) return
    const row = /[\u0900-\u097f]/.test(m) ? `${line} =  = ${m}` : `${line} = ${m} = `
    const item = my.items.find((i) => i.kind === 'words' && i.title === MINE)
    if (item) editItem(item.id, { ex: `${item.ex}\n${row}` })
    else addItem({ section: 'vocabulary', kind: 'words', title: MINE, ex: row })
    speak(line)
    setFr(''); setMean(''); setSaved(true)
  }
  return (
    <form data-own onSubmit={submit}>
      <H en="Your own sentence" np="तपाईंको आफ्नै वाक्य" />
      <p className="mb-2 text-[15px]"><Bi en="A true sentence about your life is the strongest memory. Use this word:" np="आफ्नो जीवनको साँचो वाक्य सबैभन्दा धेरै सम्झिन्छ। यो शब्द प्रयोग गर्नुहोस्:" /> <b lang="fr">{w.fr}</b></p>
      <FrInput name="own-fr" lang="fr" maxLength={160} value={fr} onChange={(e) => { setFr(e.target.value); setSaved(false) }} aria-label="Your sentence in French" placeholder="Ma phrase…" />
      <AccentKeys add={(c) => setFr(fr + c)} first="'" />
      {issue?.fix && <p data-issue className="mt-2 text-[15px]">💡 <s lang="fr">{issue.find}</s> → <b lang="fr">{issue.fix}</b> · <BT t={issue} /></p>}
      <input name="own-mean" value={mean} maxLength={160} onChange={(e) => setMean(e.target.value)} autoComplete="off" aria-label="Meaning" placeholder="Meaning / अर्थ" className="mt-2 w-full rounded-lg border border-fr-line bg-surface px-3 py-3 text-lg outline-none focus:border-fr-blue" />
      <button data-saveown disabled={!line || !mean.trim()} className="btn btn-primary mt-3 disabled:opacity-40">➕ <Bi en="Save my sentence" np="मेरो वाक्य राख्नुहोस्" /></button>
      {saved && <p role="status" data-savedown className="mt-2 font-semibold">✅ <Bi en="Saved in" np="राखियो:" /> <Link to="/my/vocabulary?step=2" className="text-fr-link underline"><Bi en="My learning › Vocabulary" np="मेरो सिकाइ › शब्द" /></Link></p>}
    </form>
  )
}

function Practise({ w }: { w: Item }) {
  const { learn } = useVocab()
  const [supported] = useState(recognitionSupported)
  const c = useMemo(() => cardOf(w), [w])
  const make = (): Q[] => [...(hasGender(c) ? [ask(c, 'gender')] : []), ask(c, 'gap'), ask(c, 'dict'), ask(c, 'write')]
  return (
    <div data-practise>
      <H en="Use it three ways" np="तीन तरिकाले प्रयोग" />
      <div className="rounded-xl border-2 border-fr-blue p-4">
        <Run<Q> live={false} make={make} ask={(q, next) => <VocabAsk q={q} next={next} />} onEnd={(r) => learn(c, r.every((x) => x.ok))} end={(r, again) => <Score ok={r.filter((x) => x.ok).length} total={r.length} again={again} />} />
      </div>
      <H en="Say it" np="भन्नुहोस्" />
      {supported ? <BigSayCheck text={heard(w.fr)} onResult={() => {}} /> : <Recorder />}
      <OwnSentence w={w} />
    </div>
  )
}

function Body({ w, list, go, close }: { w: Item; list: string[]; go: (fr: string, list?: string[]) => void; close: () => void }) {
  const { known, toggleKnown, isSaved, learn, toggleWord } = useVocab()
  const [tab, setTab] = useState<Tab>('ex')
  const c = useMemo(() => cardOf(w), [w])
  const top = useRef<HTMLDivElement>(null)
  const i = list.indexOf(w.fr)
  useEffect(() => { speak(heard(w.fr)) }, [w])
  const pick = (t: Tab) => { setTab(t); top.current?.scrollIntoView({ block: 'nearest' }) }
  const nav = 'grid size-11 place-items-center rounded-lg text-lg hover:bg-fr-soft disabled:opacity-25'
  const saved = isSaved(w.fr)
  return (
    <>
      <div className="flex items-center gap-1 border-b border-fr-line px-2 py-1">
        <button type="button" data-prevword disabled={i < 1} onClick={() => go(list[i - 1], list)} aria-label="Previous word" className={nav}>❮</button>
        <button type="button" data-nextword disabled={i < 0 || i >= list.length - 1} onClick={() => go(list[i + 1], list)} aria-label="Next word" className={nav}>❯</button>
        <span className="min-w-0 flex-1 truncate text-center text-sm text-fr-mute">{w.list.emoji} <Bi en={w.list.en} np={w.list.np} />{i >= 0 && list.length > 1 && ` · ${i + 1} / ${list.length}`}</span>
        <button type="button" data-closeword onClick={close} aria-label="Close" className={nav}>✕</button>
      </div>
      <div className="overflow-y-auto overscroll-contain px-4 pb-6 pt-4 sm:px-6">
        <div ref={top} className="flex items-start gap-4">
          <span className="animate-pop grid size-20 shrink-0 place-items-center rounded-2xl bg-fr-soft text-5xl" aria-hidden="true">{picOf(w)}</span>
          <div className="min-w-0 flex-1">
            <h2 id="word-title" className="break-words font-display text-3xl font-bold leading-tight"><GenderWord fr={w.fr} g={w.g} /></h2>
            <SoundText fr={w.fr} say={w.say} dev={w.dev} className="block text-lg" />
            <p className="text-lg font-semibold">{w.en} · <span className="font-np">{w.np}</span></p>
            {w.g && <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-sm font-semibold text-white ${w.g === 'f' ? 'bg-rose-600' : 'bg-blue-600'}`}>{w.g === 'f' ? <Bi en="feminine · une" np="स्त्रीलिङ्ग · une" /> : <Bi en="masculine · un" np="पुलिङ्ग · un" />}</span>}
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" data-listenword onClick={() => speak(heard(w.fr))} className="btn btn-primary">🔊 <Bi en="Listen" np="सुन्नुहोस्" /></button>
          <button type="button" aria-label="Listen slowly" onClick={() => speak(heard(w.fr), true)} className="btn btn-secondary">🐢</button>
          <button type="button" data-review aria-pressed={saved} onClick={() => (saved ? toggleWord(c) : learn(c, false))} className="btn btn-secondary">{saved ? <>⭐ <Bi en="In my review" np="दोहोर्‍याउने सूचीमा" /></> : <>☆ <Bi en="Review it" np="दोहोर्‍याउने" /></>}</button>
          <button type="button" data-know aria-pressed={known.has(w.fr)} onClick={() => toggleKnown(w.fr)} className={`btn ${known.has(w.fr) ? 'bg-green-700 text-white' : 'btn-secondary'}`}>✓ <Bi en="I know it" np="थाहा छ" /></button>
        </div>
        {w.memo && <p data-memo className="mt-4 rounded-xl bg-amber-100 px-4 py-3 dark:bg-amber-900/40">💡 <Bi en={w.memo} np={w.memoNp ?? w.memo} /></p>}
        <Tabs tabs={TABS} on={tab} pick={pick} label="About this word" />
        <div key={tab} className="animate-slide-up">
          {tab === 'ex' && (
            <div data-examples>
              <ol className="space-y-2">{c.ex.map((ex) => <li key={ex[0]} className="rounded-xl border border-fr-line p-3"><Example ex={ex} /></li>)}</ol>
              <button type="button" onClick={() => speakAll(c.ex.map((x) => clean(x[0])))} className="btn btn-secondary mt-3">▶ <Bi en="Play all" np="सबै बजाउनुहोस्" /></button>
            </div>
          )}
          {tab === 'pattern' && <Pattern w={w} open={(fr) => go(fr)} />}
          {tab === 'practise' && <Practise w={w} />}
        </div>
      </div>
    </>
  )
}

export default function WordCard() {
  const [at, setAt] = useState<{ w: Item; list: string[] } | null>(null)
  const ref = useRef<HTMLDialogElement>(null)
  const { pathname, search } = useLocation()
  const [page, setPage] = useState(pathname + search)
  if (page !== pathname + search) { setPage(pathname + search); setAt(null) }
  const go = (fr: string, list: string[] = []) => { const w = findItem(fr); if (w) setAt({ w, list }) }
  useEffect(() => {
    const open = (e: Event) => { const { fr, list = [] } = (e as CustomEvent<WordAsk>).detail; const w = findItem(fr); if (w) setAt({ w, list }) }
    window.addEventListener('word-card', open)
    return () => window.removeEventListener('word-card', open)
  }, [])
  const open = !!at
  useEffect(() => {
    const d = ref.current
    if (!d || !open) return
    d.showModal()
    document.body.style.overflow = 'hidden'
    return () => { d.close(); document.body.style.overflow = ''; window.speechSynthesis?.cancel() }
  }, [open])
  return (
    <dialog ref={ref} data-wordcard data-nopop aria-labelledby="word-title" onClose={() => setAt(null)} onClick={(e) => e.target === ref.current && setAt(null)} className="m-auto h-[min(46rem,calc(100dvh-1rem))] w-[min(44rem,calc(100%-1rem))] max-w-none rounded-3xl bg-surface p-0 text-ink shadow-2xl backdrop:bg-black/50 max-sm:mb-0 max-sm:w-full max-sm:rounded-b-none print:hidden">
      {at && <div key={at.w.fr} className="flex h-full flex-col"><Body w={at.w} list={at.list} go={go} close={() => setAt(null)} /></div>}
    </dialog>
  )
}
