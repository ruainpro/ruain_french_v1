// Many example words, one combination at a time. Every word: coloured letters, Nepali and English sound, voice, and both meanings.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Row } from '../data/levels/types'
import { plainWord, type WordGroup } from '../data/wordSets'
import { Bi } from '../lib/i18n'
import { speakAll } from '../lib/speech'
import { BT, Tabs } from './Doc'
import { Fr, spoken } from './Sound'
import WritePractice from './WritePractice'

/** « ch[au]d », « peti(t) »: the combination in colour, silent letters crossed out */
export const Marked = ({ m }: { m: string }) => m.split(/(\[[^\]]+\]|\([^)]+\))/).map((x, i) => (x[0] === '[' ? <span key={i} data-team className="rounded bg-amber-400/50 px-0.5 text-fr-red">{x.slice(1, -1)}</span> : x[0] === '(' ? <s key={i} className="opacity-50">{x.slice(1, -1)}</s> : <span key={i}>{x}</span>))

export function WordCards({ words }: { words: Row[] }) {
  const all = words.map((w) => spoken(plainWord(w[0])))
  return (
    <>
      <ul data-words className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {words.map(([fr, en, np], i) => <li key={`${fr}${i}`} data-word className="min-w-0 rounded-xl border border-fr-line p-3"><Fr fr={plainWord(fr)} className="break-words font-display text-xl font-bold"><Marked m={fr} /></Fr><p className="text-[15px]">{en} · <span className="font-np">{np}</span></p></li>)}
      </ul>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" data-playall onClick={() => speakAll(all)} className="btn btn-secondary">▶ <Bi en="Play all" np="सबै बजाउनुहोस्" /></button>
        <button type="button" onClick={() => speakAll(all, true)} aria-label="Play all slowly" className="btn btn-secondary">🐢</button>
      </div>
    </>
  )
}

const STUDY = [
  { id: 'read', icon: '📖', en: 'Read and listen', np: 'पढ्ने र सुन्ने' },
  { id: 'write', icon: '✍️', en: 'Write', np: 'लेख्ने' },
] as const
/** The words of one combination: read them, or practise writing them. The choice stays when another combination is opened. */
export function WordStudy({ words, name, say, section }: { words: Row[]; name: string; say?: string; section?: string }) {
  const [tab, setTab] = useState<(typeof STUDY)[number]['id']>('read')
  return (
    <div data-study>
      <Tabs tabs={STUDY} on={tab} pick={setTab} label="Words" />
      <div key={name} className="animate-slide-up">{tab === 'read' ? <WordCards words={words} /> : <WritePractice words={words} name={name} say={say} section={section} />}</div>
    </div>
  )
}

export default function ComboWords({ groups }: { groups: WordGroup[] }) {
  const [g, setG] = useState(0)
  const [n, setN] = useState(0)
  const group = groups[g]
  const set = group.sets[n]
  const last = g === groups.length - 1 && n === group.sets.length - 1
  const next = () => { if (n + 1 < group.sets.length) setN(n + 1); else { setG(g + 1); setN(0) } }
  return (
    <section data-combowords className="mt-8">
      <h2 className="font-display text-2xl font-bold">📚 <Bi en="Example words" np="उदाहरण शब्द" /></h2>
      <p className="mb-3 mt-1"><BT t={{ en: 'Choose a combination. Read each word aloud, then press it to check.', np: 'जोडी छान्नुहोस्। हरेक शब्द ठूलो स्वरले पढ्नुहोस्, अनि थिचेर जाँच्नुहोस्।' }} /></p>
      {groups.length > 1 && (
        <div role="group" aria-label="Groups" className="mb-3 flex flex-wrap gap-1.5">
          {groups.map((x, i) => <button key={x.id} type="button" data-group={x.id} aria-pressed={i === g} onClick={() => { setG(i); setN(0) }} className={`min-h-11 min-w-11 rounded-lg px-3 font-semibold ${i === g ? 'bg-bar text-white' : 'bg-fr-soft hover:text-fr-link'}`}><Bi en={x.title.en} np={x.title.np} /></button>)}
        </div>
      )}
      {group.sets.length > 1 && (
        <div role="group" aria-label="Combinations" className="mb-4 flex flex-wrap gap-1.5">
          {group.sets.map((x, i) => <button key={x.id} type="button" data-set={x.id} aria-pressed={i === n} onClick={() => setN(i)} className={`min-h-11 min-w-11 rounded-xl border-2 px-3 text-left font-bold ${i === n ? 'border-fr-blue bg-fr-blue text-white' : 'border-fr-line hover:border-fr-blue'}`}><Bi en={x.label} np={x.np ?? x.label} />{x.dev && <span className="ml-1.5 font-np font-normal">{x.dev}</span>}</button>)}
        </div>
      )}
      <div data-openset={set.id}>
        <div key={set.id} className="animate-slide-up rounded-xl border-l-8 border-amber-500 bg-fr-soft p-4">
          <p className="text-xl font-bold"><Bi en={set.label} np={set.np ?? set.label} />{set.dev && <span className="text-fr-red"> = <span className="font-np">{set.dev}</span>{set.say && <> · <span lang="en" translate="no">{set.say}</span></>}</span>}</p>
          {set.note && <p className="mt-1"><BT t={set.note} /></p>}
        </div>
        <WordStudy words={set.words} name={set.name ?? set.label} say={set.say} section="pronunciation" />
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          {set.to ? <Link to={set.to} className="btn btn-ghost">🧩 <Bi en="How it is formed" np="कसरी बन्छ" /></Link> : <span />}
          {!last && <button type="button" data-nextset onClick={next} className="btn btn-primary"><Bi en="Next combination" np="अर्को जोडी" /> ❯</button>}
        </div>
      </div>
    </section>
  )
}
