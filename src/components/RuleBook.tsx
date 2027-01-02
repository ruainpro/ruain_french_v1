// Revision tools of a unit: accent finder, every rule (closed until you have said it), and a quiz made from the rules.
import { useState } from 'react'
import { FINDER, RULES, type Rule, type RuleGroup } from '../data/units/rules01'
import { RULES02 } from '../data/units/rules02'
import { RULES04 } from '../data/units/rules04'
import { Bi } from '../lib/i18n'
import { speak } from '../lib/speech'
import { useStore } from '../lib/store'
import { BT } from './Doc'
import Quiz from './Quiz'
import { SoundText } from './Sound'

const shuffle = <X,>(a: X[]) => a.map((v) => [Math.random(), v] as const).sort((p, q) => p[0] - q[0]).map((v) => v[1])
/** Rules of each unit, by unit id */
const BY_UNIT: Record<string, RuleGroup[]> = { '0.1': RULES, '0.2': RULES02, '0.4': RULES04 }
const rulesOf = (unit: string) => (BY_UNIT[unit] ?? []).flatMap((g) => g.rules)

export function AccentFinder() {
  const [path, setPath] = useState(['start'])
  const node = FINDER[path[path.length - 1]]
  const to = (id: string) => {
    setPath([...path, id])
    const n = FINDER[id]
    if ('out' in n) speak(n.ex[0])
  }
  return (
    <div data-finder className="my-4 rounded-2xl border-2 border-fr-blue p-4">
      <div key={path.length} className="animate-slide-up" aria-live="polite">
        {'q' in node ? (
          <>
            <p className="mb-3 text-lg font-semibold">{path.length}. <BT t={node.q} /></p>
            <div className="flex flex-wrap gap-2">{node.opts.map((o) => <button key={o.to} data-to={o.to} onClick={() => to(o.to)} className="min-h-12 rounded-xl border-2 border-fr-line px-4 py-2 text-left font-semibold hover:border-fr-blue"><Bi en={o.t.en} np={o.t.np} /></button>)}</div>
          </>
        ) : (
          <div data-out className="flex flex-wrap items-center gap-5">
            <span lang="fr" className="animate-drop rounded-2xl border-2 border-amber-500 bg-amber-400/25 px-5 py-2 font-display text-5xl font-bold">{node.out}</span>
            <div className="min-w-0 flex-1"><p className="text-lg"><BT t={node.t} /></p>
              <button onClick={() => speak(node.ex[0])} className="mt-1 text-left"><b lang="fr" className="text-fr-link">🔊 {node.ex[0]}</b> <SoundText fr={node.ex[0]} className="text-sm" /> · {node.ex[1]} · <span className="font-np">{node.ex[2]}</span></button></div>
          </div>
        )}
      </div>
      {path.length > 1 && <div className="mt-4 flex gap-2"><button onClick={() => setPath(path.slice(0, -1))} className="btn btn-secondary">❮ <Bi en="Back" np="पछाडि" /></button><button data-restart onClick={() => setPath(['start'])} className="btn btn-primary">↻ <Bi en="Another letter" np="अर्को अक्षर" /></button></div>}
    </div>
  )
}

/** One group at a time. Read the name, say the rule, then open it to check yourself. */
export function RuleList({ unit }: { unit: string }) {
  const groups = BY_UNIT[unit] ?? []
  const rules = rulesOf(unit)
  const idOf = (r: Rule) => `u${unit}-rule-${r.id}`
  const { progress, toggleSyllabus } = useStore()
  const [gid, setGid] = useState(groups[0].id)
  const group = groups.find((g) => g.id === gid)!
  const isKnown = (r: Rule) => progress.syllabus.includes(idOf(r))
  const known = rules.filter(isKnown).length
  return (
    <div data-rules>
      <p className="text-[17px]"><BT t={{ en: 'Say the rule aloud first. Then open it and check.', np: 'पहिले नियम ठूलो स्वरमा भन्नुहोस्। अनि खोलेर जाँच्नुहोस्।' }} /></p>
      <div className="my-4 flex items-center gap-3"><div className="h-2.5 flex-1 overflow-hidden rounded-full bg-fr-soft"><div className="h-full bg-green-600 transition-all" style={{ width: `${(known / rules.length) * 100}%` }} /></div><span data-known className="text-sm font-semibold">{known} / {rules.length}</span></div>
      {groups.length > 1 && <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Topics">
        {groups.map((g) => <button key={g.id} data-group={g.id} aria-pressed={g.id === gid} onClick={() => setGid(g.id)} className={`min-h-11 rounded-lg px-3 font-semibold ${g.id === gid ? 'bg-fr-blue text-white' : 'bg-fr-soft hover:text-fr-link'}`}>{g.icon} <Bi en={g.en} np={g.np} />{g.rules.every(isKnown) && ' ✓'}</button>)}
      </div>}
      <div key={gid} className="animate-slide-up divide-y divide-fr-line rounded-xl border border-fr-line">
        {group.rules.map((r) => (
          <details key={r.id} data-rule={r.id} className="fold">
            <summary className="flex min-h-14 items-center gap-3 px-4 py-3"><span title={r.kind === 'say' ? 'Speaking' : 'Spelling'} className="text-xl" aria-hidden="true">{r.kind === 'say' ? '🗣️' : '✍️'}</span><span className="min-w-0 flex-1 text-[17px] font-semibold"><BT t={r.name} /></span>{isKnown(r) && <span title="Known">✅</span>}<span className="fold-arrow text-fr-mute" aria-hidden="true">❯</span></summary>
            <div className="px-4 pb-4 sm:pl-13">
              <p><BT t={r.rule} /></p>
              <div className="my-3 rounded-lg bg-amber-400/15 p-3"><b>🔎 <Bi en="How to tell" np="कसरी चिन्ने" /></b><div><BT t={r.tell} /></div></div>
              <ul className="space-y-1.5">
                {r.ex.map(([fr, en, np]) => <li key={fr}><button onClick={() => speak(fr)} className="text-left"><b lang="fr" className="text-fr-link">🔊 {fr}</b> <SoundText fr={fr} className="text-sm" /><span className="block pl-7 text-[15px]">{en}{np !== en && <> · <span className="font-np">{np}</span></>}</span></button></li>)}
              </ul>
              <button data-knowrule aria-pressed={isKnown(r)} onClick={() => toggleSyllabus(idOf(r))} className={`btn mt-4 ${isKnown(r) ? 'bg-green-700 text-white' : 'btn-secondary'}`}>{isKnown(r) && '✓ '}<Bi en="I know this rule" np="यो नियम आउँछ" /></button>
            </div>
          </details>
        ))}
      </div>
    </div>
  )
}

export function RulesQuiz({ storeKey, unit }: { storeKey: string; unit: string }) {
  const pick = () => shuffle(rulesOf(unit)).slice(0, 10).map((r) => r.check)
  const [round, setRound] = useState(0)
  const [questions, setQuestions] = useState(pick)
  return (
    <div>
      <Quiz key={round} lessonId={storeKey} questions={questions} />
      <button data-newquiz onClick={() => { setQuestions(pick()); setRound(round + 1) }} className="btn btn-ghost mt-3">🔀 <Bi en="10 new questions" np="१० नयाँ प्रश्न" /></button>
    </div>
  )
}
