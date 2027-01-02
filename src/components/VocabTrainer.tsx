// Learn a small group of words: meet, choose, hear, fill the gap, write. A missed question comes back three questions later.
import { useRef, useState } from 'react'
import { Bi } from '../lib/i18n'
import type { Card, Q } from '../lib/vocabTrain'
import { openWord } from '../lib/wordCard'
import { SoundText } from './Sound'
import VocabAsk, { GenderWord } from './VocabAsk'

const STEPS = [
  { k: 'meet', icon: '👀', en: 'Meet', np: 'चिन्ने' }, { k: 'mean', icon: '💡', en: 'Choose', np: 'छान्ने' }, { k: 'hear', icon: '👂', en: 'Hear', np: 'सुन्ने' },
  { k: 'gap', icon: '🧩', en: 'Use', np: 'प्रयोग' }, { k: 'write', icon: '✍️', en: 'Write', np: 'लेख्ने' },
]

/** `onWord`: called once per word, with "right the first time" */
export default function VocabTrainer({ make, steps = true, onWord, onEnd, onExit }: { make: () => Q[]; steps?: boolean; onWord: (c: Card, ok: boolean) => void; onEnd?: () => void; onExit: () => void }) {
  const [queue, setQueue] = useState(make)
  const [done, setDone] = useState(0)
  const [total] = useState(queue.length)
  const [cards] = useState(() => [...new Map(queue.map((q) => [q.c.fr, q.c])).values()])
  const [missed, setMissed] = useState<string[]>([])
  const box = useRef<HTMLDivElement>(null)
  const q = queue[0]
  const next = (ok: boolean) => {
    const rest = queue.slice(1)
    const miss = !ok && !missed.includes(q.c.fr) ? [...missed, q.c.fr] : missed
    setMissed(miss)
    // The same question again, a little later
    if (!ok) rest.splice(Math.min(3, rest.length), 0, { ...q, id: `${q.id}r` })
    else setDone(done + 1)
    setQueue(rest)
    if (!rest.some((x) => x.c.fr === q.c.fr)) onWord(q.c, !miss.includes(q.c.fr))
    if (!rest.length) onEnd?.()
    box.current?.scrollIntoView({ block: 'nearest' })
  }
  if (!q) return (
    <div data-trained className="animate-pop rounded-2xl border-2 border-green-600 p-5">
      <p className="text-center text-6xl" aria-hidden="true">🎉</p>
      <h2 className="my-2 text-center font-display text-2xl font-bold"><Bi en={`${cards.length} ${cards.length > 1 ? 'words' : 'word'} done`} np={`${cards.length} शब्द सकियो`} /></h2>
      <p className="mb-4 text-center text-fr-mute"><Bi en="✅ comes back later, when you begin to forget. 🔁 comes back today." np="✅ बिर्सन लाग्दा फेरि आउँछ। 🔁 आजै फेरि आउँछ।" /></p>
      <ul className="grid gap-2 sm:grid-cols-2">{cards.map((c) => <li key={c.fr}><button type="button" onClick={() => c.item && openWord(c.fr, cards.map((x) => x.fr))} className="flex w-full items-center gap-3 rounded-xl border border-fr-line p-3 text-left hover:border-fr-blue"><span className="text-2xl" aria-hidden="true">{c.pic}</span><span className="min-w-0 flex-1"><GenderWord fr={c.fr} g={c.item?.g} className="break-words font-display text-lg font-bold" /><SoundText fr={c.fr} say={c.say} dev={c.dev} className="block text-sm" /><span className="block text-[15px]">{c.en} · <span className="font-np">{c.np}</span></span></span><span aria-hidden="true">{missed.includes(c.fr) ? '🔁' : '✅'}</span></button></li>)}</ul>
      <div className="mt-5 text-center"><button type="button" data-finish onClick={onExit} className="btn btn-primary"><Bi en="Continue" np="जारी राख्नुहोस्" /> ❯</button></div>
    </div>
  )
  const at = STEPS.findIndex((s) => s.k === q.kind)
  return (
    <div ref={box} data-trainer data-nopop className="scroll-mt-28 rounded-2xl border-2 border-fr-blue p-4 sm:p-6">
      <div className="mb-4 flex items-center gap-3"><span className="h-3 flex-1 overflow-hidden rounded-full bg-fr-soft" role="progressbar" aria-label="Progress" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done}><span className="block h-full rounded-full bg-green-600 transition-all" style={{ width: `${(done / total) * 100}%` }} /></span><button type="button" data-exit onClick={onExit} aria-label="Stop" className="grid size-10 place-items-center rounded-lg text-fr-mute hover:bg-fr-soft">✕</button></div>
      {steps && <ol className="mb-6 flex justify-center gap-1 text-center text-xs sm:gap-3" aria-label="Steps">{STEPS.map((s, i) => <li key={s.k} aria-current={i === at ? 'step' : undefined} className={`min-w-0 flex-1 rounded-lg px-1 py-1 sm:flex-none sm:px-3 ${i === at ? 'bg-fr-blue font-bold text-white' : 'text-fr-mute'}`}><span className="block text-lg" aria-hidden="true">{s.icon}</span><Bi en={s.en} np={s.np} /></li>)}</ol>}
      <div key={q.id} className="animate-slide-up"><VocabAsk q={q} next={(r) => next(r.ok)} /></div>
    </div>
  )
}
