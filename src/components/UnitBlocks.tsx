// Building blocks of the 10-step unit lessons:
//   ExplainView → teacher explanation (sub-headings, tables, examples, common mistakes, Key rule box)
//   TasksView   → practice: say aloud 🎤, write ✍️ (opens the Writing pad), fill in the blank
import { useState } from 'react'
import type { ExplainBlock, Task } from '../types'
import { useStore } from '../lib/store'
import { speak } from '../lib/speech'
import { checkSpelling } from '../lib/practice'
import { Bi } from '../lib/i18n'
import { Cell, BT, Example, ExLine, Note } from './Doc'
import SayCheck from './SayCheck'
import Icon from './Icon'
import { Fr, SoundText } from './Sound'

/** Ask the floating Writing pad to open with a task as its topic. */
export function openWritingPad(task?: { fr?: string; en: string; np: string; level?: string }) {
  window.dispatchEvent(new CustomEvent('writing-pad:open', { detail: task }))
}

function Table({ rows }: { rows: string[][] }) {
  const { prefs } = useStore()
  const [head, ...body] = rows
  return (
    <div className="my-4 overflow-x-auto rounded-lg border border-fr-line">
      <table className="stack-phone w-full min-w-[28rem] text-left text-[15px]">
        <thead className="bg-bar text-white">
          <tr>{head.map((c) => <th key={c} className="px-3 py-2 font-semibold">{c}</th>)}</tr>
        </thead>
        <tbody>
          {body.map((r, i) => (
            <tr key={i} className="border-t border-fr-line even:bg-fr-soft/60">
              {r.map((c, j) =>
                j === 0 ? (
                  <td key={j} className="px-3 py-2">
                    <button onClick={() => speak(c.replace(/\(.*?\)/g, ''), prefs.slow)} className="inline-flex items-center gap-1.5 text-left font-semibold text-fr-link hover:underline" lang="fr">
                      <Icon name="sound" className="size-4 shrink-0" /> {c}
                    </button>
                    <SoundText fr={c} className="block pl-5 text-sm" />
                  </td>
                ) : (
                  <td key={j} className={`px-3 py-2 ${/[\u0900-\u097F]/.test(c) ? 'font-np' : ''}`}><Cell label={head[j]}>{c}</Cell></td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function ExplainView({ blocks }: { blocks: ExplainBlock[] }) {
  return (
    <>
      {blocks.map((b, i) => (
        <div key={i}>
          {b.h && <h3 className="mb-2 mt-6 font-display text-xl font-bold text-fr-blue"><Bi en={b.h.en} np={b.h.np} /></h3>}
          {b.p && <p className="my-3 text-[16px] leading-7"><BT t={b.p} /></p>}
          {b.list && (
            <ul className="my-3 list-disc space-y-2 pl-6 text-[16px] leading-7 marker:text-fr-blue">
              {b.list.map((x) => <li key={x.en}><BT t={x} /></li>)}
            </ul>
          )}
          {b.table && <Table rows={b.table} />}
          {b.ex && (
            <Example>
              {b.ex.map((x) => <ExLine key={x.fr} fr={x.fr} t={{ en: x.en, np: x.np }} />)}
            </Example>
          )}
          {b.mistakes && (
            <Note tone="warn" label={<Bi en="Common mistakes" np="सामान्य गल्ती" />}>
              <ul className="space-y-2">
                {b.mistakes.map((m) => (
                  <li key={m.wrong}>
                    <span className="font-display"><s className="text-fr-red">✗ {m.wrong}</s> → <b className="text-green-700">✓ {m.right}</b></span>
                    <div><Fr fr={m.right} /></div>
                    <div className="text-sm"><BT t={{ en: m.en, np: m.np }} /></div>
                  </li>
                ))}
              </ul>
            </Note>
          )}
          {b.key && (
            <div className="my-4 rounded-lg border-2 border-fr-blue bg-fr-blue/5 px-4 py-3">
              <div className="mb-1 text-sm font-bold uppercase tracking-wide text-fr-blue">🔑 <Bi en="Key rule" np="मुख्य नियम" /></div>
              {b.key.fr && (
                <button onClick={() => speak(b.key!.fr!)} className="mb-1 block text-left font-display text-lg font-bold" lang="fr">{b.key.fr} 🔊<SoundText fr={b.key.fr} className="block font-sans text-sm" /></button>
              )}
              <BT t={b.key} className="text-[16px] leading-7" />
            </div>
          )}
        </div>
      ))}
    </>
  )
}

function FillTask({ t }: { t: Extract<Task, { type: 'fill' }> }) {
  const [v, setV] = useState('')
  const [res, setRes] = useState<'' | 'right' | 'accents' | 'wrong' | 'shown'>('')
  const [before, after] = t.fr.split('___')
  const full = `${before}${t.answer}${after ?? ''}`
  const check = () => {
    const r = checkSpelling(v, t.answer)
    setRes(r)
    if (r !== 'wrong') speak(full)
  }
  return (
    <div>
      <form onSubmit={(e) => { e.preventDefault(); check() }} className="flex flex-wrap items-center gap-1 font-display text-[17px]" lang="fr">
        <span>{before}</span>
        <input
          value={v}
          onChange={(e) => { setV(e.target.value); setRes('') }}
          aria-label="Answer"
          autoCapitalize="off"
          spellCheck={false}
          className={`w-32 rounded border-b-2 bg-white px-2 py-0.5 text-center focus:outline-none ${res === 'right' ? 'border-green-600' : res === 'wrong' ? 'border-fr-red' : 'border-fr-blue'}`}
        />
        <span>{after}</span>
        <button className="ml-2 rounded bg-fr-blue px-2 py-0.5 text-sm font-semibold text-white">✓</button>
        <button type="button" onClick={() => { setV(t.answer); setRes('shown'); speak(full) }} className="rounded border border-fr-line px-2 py-0.5 text-sm"><Bi en="Answer" np="उत्तर" /></button>
      </form>
      <div className="text-sm text-fr-mute"><BT t={{ en: t.en, np: t.np }} />{t.hint && <> · 💡 {t.hint}</>}</div>
      {res === 'right' && <div className="text-sm font-semibold text-green-700">✓ Correct ! <span lang="fr">{full}</span> <SoundText fr={full} /></div>}
      {res === 'accents' && <div className="text-sm font-semibold text-amber-700">≈ <Bi en="Right word, check the accents:" np="शब्द ठीक, एक्सेन्ट हेर्नुहोस्:" /> <b lang="fr">{t.answer}</b></div>}
      {res === 'wrong' && <div className="text-sm font-semibold text-fr-red">✗ <Bi en="Not yet. Try again or tap Answer." np="अझै होइन। फेरि प्रयास गर्नुहोस् वा उत्तर हेर्नुहोस्।" /></div>}
      {res === 'shown' && <div className="text-sm text-fr-mute" lang="fr">→ {full} <SoundText fr={full} /></div>}
    </div>
  )
}

function WriteTask({ t }: { t: Extract<Task, { type: 'write' }> }) {
  const [model, setModel] = useState(false)
  return (
    <div>
      <BT t={{ en: t.en, np: t.np }} className="text-[16px]" />
      {t.fr && <div className="mt-1 font-display font-semibold" lang="fr">« {t.fr} » <SoundText fr={t.fr} className="block font-sans text-sm" /></div>}
      {t.words && <div className="text-xs text-fr-mute">📏 {t.words}</div>}
      <div className="mt-2 flex flex-wrap gap-2">
        <button onClick={() => openWritingPad({ fr: t.fr ?? t.en, en: t.en, np: t.np })} className="btn btn-primary !min-h-9 !py-1 text-sm">✍️ <Bi en="Write it in the pad (with Check)" np="प्याडमा लेख्नुहोस् (जाँचसहित)" /></button>
        {t.model && <button onClick={() => setModel((m) => !m)} className="btn !min-h-9 border border-fr-line !py-1 text-sm">{model ? '🙈' : '👀'} <Bi en="Model answer" np="नमुना उत्तर" /></button>}
      </div>
      {model && t.model && (
        <div className="mt-2 whitespace-pre-line rounded-lg bg-green-50 p-3 font-display text-[15px] leading-7" lang="fr">
          <button onClick={() => speak(t.model!)} className="float-right" aria-label="Listen">🔊</button>
          {t.model}
        </div>
      )}
    </div>
  )
}

const HEAD: Record<Task['type'], { icon: string; en: string; np: string }> = {
  speak: { icon: '🗣️', en: 'Speaking: say it aloud', np: 'बोल्ने: ठूलो स्वरमा भन्नुहोस्' },
  write: { icon: '✍️', en: 'Writing', np: 'लेख्ने' },
  fill: { icon: '🧩', en: 'Fill in the blanks', np: 'खाली ठाउँ भर्नुहोस्' },
}

export function TasksView({ tasks }: { tasks: Task[] }) {
  const { prefs } = useStore()
  const groups = (['speak', 'write', 'fill'] as const).map((type) => ({ type, items: tasks.filter((t) => t.type === type) })).filter((g) => g.items.length)
  return (
    <>
      {groups.map((g) => (
        <div key={g.type} className="my-5">
          <h3 className="mb-2 font-display text-xl font-bold">{HEAD[g.type].icon} <Bi en={HEAD[g.type].en} np={HEAD[g.type].np} /></h3>
          <ol className="space-y-3">
            {g.items.map((t, i) => (
              <li key={i} className="flex gap-3 rounded-lg border border-fr-line p-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-fr-soft text-sm font-bold">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  {t.type === 'speak' && (
                    <div className="flex items-center gap-2">
                      <div className="min-w-0 flex-1">
                        <button onClick={() => speak(t.fr, prefs.slow)} className="text-left font-display text-[17px] font-semibold text-fr-link" lang="fr">{t.fr} 🔊</button>
                        <SoundText fr={t.fr} className="block text-sm" />
                        <div className="text-sm"><BT t={{ en: t.en, np: t.np }} /></div>
                      </div>
                      <SayCheck text={t.fr} />
                    </div>
                  )}
                  {t.type === 'write' && <WriteTask t={t} />}
                  {t.type === 'fill' && <FillTask t={t} />}
                </div>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </>
  )
}
