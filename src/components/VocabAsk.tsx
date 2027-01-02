// One vocabulary question, used in the trainer, the games, the review, the test and the word pop-up.
import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import type { Row } from '../data/levels/types'
import { Bi } from '../lib/i18n'
import { speak } from '../lib/speech'
import { clean, heard, typed, type Card, type Q } from '../lib/vocabTrain'
import { openWord } from '../lib/wordCard'
import { AccentKeys, FrInput, type Result } from './PracticeKit'
import { Fr, SoundText } from './Sound'
import { compareWords } from './TypeCheck'
import { Ask } from './WritePractice'

/** « le chat »: the small word takes the colour of its gender */
export function GenderWord({ fr, g, className = '' }: { fr: string; g?: 'm' | 'f'; className?: string }) {
  const m = /^(le |la |l')(.*)$/i.exec(fr)
  return <span lang="fr" className={className}>{m && g ? <><span className={g === 'f' ? 'text-rose-600 dark:text-rose-400' : 'text-blue-600 dark:text-blue-400'}>{m[1]}</span>{m[2]}</> : fr}</span>
}
/** An example with the word in colour, or hidden */
export const Lit = ({ m, hide = false }: { m: string; hide?: boolean }) => <>{m.split(/(\[[^\]]+\])/).map((x, i) => (x[0] !== '[' ? <span key={i}>{x}</span> : hide ? <span key={i} className="mx-0.5 inline-block min-w-14 border-b-4 border-fr-blue" aria-label="gap">&nbsp;</span> : <mark key={i} className="rounded bg-amber-200 px-0.5 text-inherit dark:bg-amber-700/60">{x.slice(1, -1)}</mark>))}</>

export function Example({ ex }: { ex: Row }) {
  return <div data-example><Fr fr={clean(ex[0])} className="text-lg font-semibold"><Lit m={ex[0]} /></Fr><p className="text-[15px]">{ex[1]} · <span className="font-np">{ex[2]}</span></p></div>
}

const Listen = ({ fr }: { fr: string }) => (
  <div className="mb-4 flex justify-center gap-2">
    <button type="button" data-listen onClick={() => speak(heard(fr))} className="btn btn-primary text-lg">🔊 <Bi en="Listen" np="सुन्नुहोस्" /></button>
    <button type="button" aria-label="Listen slowly" onClick={() => speak(heard(fr), true)} className="btn btn-secondary">🐢</button>
  </div>
)
const Title = ({ en, np }: { en: string; np: string }) => <p className="mb-3 text-center font-semibold text-fr-mute"><Bi en={en} np={np} /></p>

function Meet({ c, next }: { c: Card; next: () => void }) {
  return (
    <div data-meet={c.fr} className="text-center">
      <Title en="New word. Listen and say it aloud twice." np="नयाँ शब्द। सुनेर दुई पटक ठूलो स्वरले भन्नुहोस्।" />
      <div className="animate-pop text-7xl" aria-hidden="true">{c.pic}</div>
      <button type="button" onClick={() => speak(heard(c.fr))} className="mt-3"><GenderWord fr={c.fr} g={c.item?.g} className="break-words font-display text-4xl font-bold" /><SoundText fr={c.fr} say={c.say} dev={c.dev} className="mt-1 block text-lg" /></button>
      <p className="mt-1 text-xl font-semibold">{c.en} · <span className="font-np">{c.np}</span></p>
      {c.item?.memo && <p className="mx-auto mt-3 max-w-md rounded-xl bg-amber-100 px-3 py-2 text-[15px] dark:bg-amber-900/40">💡 <Bi en={c.item.memo} np={c.item.memoNp ?? c.item.memo} /></p>}
      {c.ex[0] && <div className="mx-auto mt-4 max-w-md rounded-xl bg-fr-soft p-3 text-left"><Example ex={c.ex[0]} /></div>}
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <button type="button" aria-label="Listen slowly" onClick={() => speak(heard(c.fr), true)} className="btn btn-secondary">🐢 <Bi en="Slowly" np="बिस्तारै" /></button>
        {c.item && <button type="button" data-more onClick={() => openWord(c.fr)} className="btn btn-secondary">🔎 <Bi en="All about it" np="पूरा जानकारी" /></button>}
        <button type="button" data-next onClick={next} className="btn btn-primary"><Bi en="Next" np="अर्को" /> ❯</button>
      </div>
    </div>
  )
}

const ASKS: Record<string, { en: string; np: string }> = {
  mean: { en: 'What does it mean?', np: 'यसको अर्थ के हो?' }, hear: { en: 'Which word do you hear?', np: 'कुन शब्द सुन्नुभयो?' },
  gender: { en: 'un or une?', np: 'un कि une?' }, gap: { en: 'Which word is missing?', np: 'कुन शब्द छुटेको छ?' },
}
function Choose({ q, test, next }: { q: Q; test: boolean; next: (r: Result<Q>) => void }) {
  const [given, setGiven] = useState('')
  const { c } = q
  const ok = given === q.answer
  const noun = c.fr.replace(/^(le |la |l')/, '')
  const pick = (o: string) => {
    if (test) return next({ item: q, ok: o === q.answer, given: o })
    setGiven(o)
    speak(q.kind === 'gap' ? clean(q.ex![0]) : q.kind === 'gender' ? `${q.answer} ${noun}` : heard(c.fr))
  }
  const label = (o: string): ReactNode => {
    const l = q.label?.[o]
    return q.kind === 'mean' && l ? <span className="flex items-center gap-3 text-left"><span className="text-2xl" aria-hidden="true">{test ? '' : l.pic}</span><span>{l.en}<span className="block font-np text-base font-normal">{l.np}</span></span></span> : <span lang="fr">{o}</span>
  }
  return (
    <div data-choose={q.kind} data-answer={q.answer}>
      <Title {...ASKS[q.kind]} />
      {q.kind === 'mean' && <button type="button" onClick={() => speak(heard(c.fr))} className="mx-auto mb-4 block text-center"><span className="break-words font-display text-4xl font-bold">🔊 <GenderWord fr={c.fr} g={c.item?.g} /></span></button>}
      {q.kind === 'hear' && <Listen fr={c.fr} />}
      {q.kind === 'gender' && <p className="mb-4 text-center font-display text-4xl font-bold"><span aria-hidden="true">{c.pic}</span> … <span lang="fr">{noun}</span></p>}
      {q.kind === 'gap' && <div className="mb-4 text-center"><p lang="fr" className="text-2xl font-semibold leading-10"><Lit m={q.ex![0]} hide={!given} /></p><p className="mt-1">{q.ex![1]} · <span className="font-np">{q.ex![2]}</span></p></div>}
      <div className="grid gap-2 sm:grid-cols-2">
        {q.options.map((o) => <button key={o} type="button" data-opt={o} disabled={!!given} onClick={() => pick(o)} className={`min-h-14 min-w-0 break-words rounded-xl border-2 px-3 py-2 text-lg font-semibold ${given && o === q.answer ? 'animate-pop border-green-600 bg-green-600/15' : given === o ? 'border-fr-red bg-fr-red/10' : 'border-fr-line enabled:hover:border-fr-blue'}`}>{label(o)}</button>)}
      </div>
      {given && (
        <div role="status" data-verdict={ok ? 'ok' : 'no'} className="animate-slide-up mt-4 rounded-xl bg-fr-soft p-3">
          <p className="font-semibold">{ok ? <>✅ <Bi en="Correct!" np="ठिक!" /></> : <>❌ <Bi en="Look at the green one. It comes back soon." np="हरियो हेर्नुहोस्। यो चाँडै फेरि आउँछ।" /></>}</p>
          <div className="mt-1 flex items-center gap-3"><span className="text-3xl" aria-hidden="true">{c.pic}</span><div className="min-w-0"><Fr fr={heard(q.kind === 'gender' ? `${q.answer} ${noun}` : c.fr)} className="break-words font-display text-xl font-bold" /><p className="text-[15px]">{c.en} · <span className="font-np">{c.np}</span></p></div></div>
          <button type="button" data-next autoFocus onClick={() => next({ item: q, ok, given })} className="btn btn-primary mt-3"><Bi en="Next" np="अर्को" /> ❯</button>
        </div>
      )}
    </div>
  )
}

/** Written answer of the test: no help and no verdict */
function TestWrite({ q, next }: { q: Q; next: (r: Result<Q>) => void }) {
  const [text, setText] = useState('')
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const marks = compareWords(text, q.answer)
    next({ item: q, ok: marks.length > 0 && marks.every((m) => m.s === 'ok' || m.s === 'accent'), given: text })
  }
  return (
    <form onSubmit={submit} data-testwrite={q.answer}>
      {q.kind === 'dict' ? <><Title en="Write what you hear" np="सुनेको लेख्नुहोस्" /><Listen fr={q.answer} /></> : <><Title en="Write it in French, with le, la or l'" np="फ्रेन्चमा लेख्नुहोस्, le, la वा l' सहित" /><p className="mb-3 text-center text-2xl font-bold">{q.c.en} · <span className="font-np">{q.c.np}</span></p></>}
      <FrInput name="write" lang="fr" value={text} onChange={(e) => setText(e.target.value)} aria-label="Write in French" placeholder="Écrivez en français…" />
      <AccentKeys add={(x) => setText(text + x)} first="'" />
      <button data-next disabled={!text.trim()} className="btn btn-primary mt-4 disabled:opacity-40"><Bi en="Next" np="अर्को" /> ❯</button>
    </form>
  )
}

export default function VocabAsk({ q, next, test = false }: { q: Q; next: (r: Result<Q>) => void; test?: boolean }) {
  // The sound plays by itself when the question is about the sound
  useEffect(() => { if (q.kind === 'meet' || q.kind === 'hear' || q.kind === 'dict') speak(heard(q.c.fr)) }, [q])
  if (q.kind === 'meet') return <Meet c={q.c} next={() => next({ item: q, ok: true, given: '' })} />
  if (q.kind === 'write' || q.kind === 'dict') return test ? <TestWrite q={q} next={next} /> : <Ask l={{ fr: typed(q.c.fr), en: q.c.en, np: q.c.np }} mode={q.kind === 'dict' ? 'hear' : 'fr'} next={(r) => next({ item: q, ok: r.ok, given: r.given })} />
  return <Choose q={q} test={test} next={next} />
}
