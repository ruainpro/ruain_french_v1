// Grammar visuals for lessons:
//  · ParseView: colour-coded sentences (every word labelled noun, verb, adjective…) + a "tap all the …" game
//  · CompareView: the same idea in French, English and Nepali, side by side
import { useMemo, useState } from 'react'
import type { CompareRow, ParsedSentence, Pos } from '../types'
import { useStore } from '../lib/store'
import { speak } from '../lib/speech'
import { Bi } from '../lib/i18n'
import { BT } from './Doc'
import Icon from './Icon'
import { SoundText } from './Sound'

/** Name of each part of speech in French, English and Nepali, with its colour. */
export const POS: Record<Pos, { fr: string; en: string; np: string; cls: string; dot: string }> = {
  noun: { fr: 'nom', en: 'noun', np: 'नाम', cls: 'bg-blue-100 text-blue-900 border-blue-300 dark:bg-blue-500/20 dark:text-blue-100 dark:border-blue-400/40', dot: 'bg-blue-500' },
  pronoun: { fr: 'pronom', en: 'pronoun', np: 'सर्वनाम', cls: 'bg-purple-100 text-purple-900 border-purple-300 dark:bg-purple-500/20 dark:text-purple-100 dark:border-purple-400/40', dot: 'bg-purple-500' },
  verb: { fr: 'verbe', en: 'verb', np: 'क्रियापद', cls: 'bg-red-100 text-red-900 border-red-300 dark:bg-red-500/20 dark:text-red-100 dark:border-red-400/40', dot: 'bg-red-500' },
  adj: { fr: 'adjectif', en: 'adjective', np: 'विशेषण', cls: 'bg-green-100 text-green-900 border-green-300 dark:bg-green-500/20 dark:text-green-100 dark:border-green-400/40', dot: 'bg-green-500' },
  article: { fr: 'article', en: 'article', np: 'आर्टिकल', cls: 'bg-slate-100 text-slate-800 border-slate-300 dark:bg-slate-500/20 dark:text-slate-100 dark:border-slate-400/40', dot: 'bg-slate-500' },
  det: { fr: 'déterminant', en: 'determiner (my, this)', np: 'निर्धारक (मेरो, यो)', cls: 'bg-teal-100 text-teal-900 border-teal-300 dark:bg-teal-500/20 dark:text-teal-100 dark:border-teal-400/40', dot: 'bg-teal-500' },
  adv: { fr: 'adverbe', en: 'adverb', np: 'क्रियाविशेषण', cls: 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-500/20 dark:text-amber-100 dark:border-amber-400/40', dot: 'bg-amber-500' },
  prep: { fr: 'préposition', en: 'preposition', np: 'नामयोगी', cls: 'bg-orange-100 text-orange-900 border-orange-300 dark:bg-orange-500/20 dark:text-orange-100 dark:border-orange-400/40', dot: 'bg-orange-500' },
  conj: { fr: 'conjonction', en: 'conjunction', np: 'संयोजक', cls: 'bg-pink-100 text-pink-900 border-pink-300 dark:bg-pink-500/20 dark:text-pink-100 dark:border-pink-400/40', dot: 'bg-pink-500' },
  neg: { fr: 'négation', en: 'negation', np: 'नकारात्मक', cls: 'bg-rose-200 text-rose-950 border-rose-400 dark:bg-rose-500/25 dark:text-rose-100 dark:border-rose-400/50', dot: 'bg-rose-600' },
  rel: { fr: 'pronom relatif', en: 'relative pronoun', np: 'सम्बन्धवाचक सर्वनाम', cls: 'bg-indigo-100 text-indigo-900 border-indigo-300 dark:bg-indigo-500/20 dark:text-indigo-100 dark:border-indigo-400/40', dot: 'bg-indigo-500' },
  q: { fr: 'mot interrogatif', en: 'question word', np: 'प्रश्नवाचक शब्द', cls: 'bg-cyan-100 text-cyan-900 border-cyan-300 dark:bg-cyan-500/20 dark:text-cyan-100 dark:border-cyan-400/40', dot: 'bg-cyan-500' },
  num: { fr: 'nombre', en: 'number', np: 'संख्या', cls: 'bg-lime-100 text-lime-900 border-lime-300 dark:bg-lime-500/20 dark:text-lime-100 dark:border-lime-400/40', dot: 'bg-lime-500' },
}

const sentenceText = (s: ParsedSentence) => s.words.map((w) => w[0]).join(' ').replace(/(['’]) /g, '$1')

function PosLabel({ p }: { p: Pos }) {
  const { prefs } = useStore()
  const x = POS[p]
  return <span className={prefs.uiLang === 'np' ? 'font-np' : ''}>{prefs.uiLang === 'np' ? x.np : x.en}</span>
}

export function ParseView({ sentences, onDone }: { sentences: ParsedSentence[]; onDone?: () => void }) {
  const { prefs } = useStore()
  const used = useMemo(() => [...new Set(sentences.flatMap((s) => s.words.map((w) => w[1])))], [sentences])
  const [test, setTest] = useState(false)
  const [round, setRound] = useState(0)
  const [picked, setPicked] = useState<Set<string>>(new Set())
  const [checked, setChecked] = useState(false)
  const [score, setScore] = useState({ ok: 0, total: 0 })
  // Test the parts of speech that matter most first
  const targets = useMemo(() => {
    const order: Pos[] = ['noun', 'verb', 'adj', 'pronoun', 'article', 'det', 'prep', 'adv', 'conj', 'rel', 'q', 'neg', 'num']
    return order.filter((p) => used.includes(p))
  }, [used])
  const target = targets[round % targets.length]
  const isTarget = (si: number, wi: number) => sentences[si].words[wi][1] === target

  const toggle = (k: string) => {
    if (checked) return
    const s = new Set(picked)
    if (s.has(k)) s.delete(k)
    else s.add(k)
    setPicked(s)
  }
  const check = () => {
    let right = true
    sentences.forEach((s, si) => s.words.forEach((_, wi) => {
      if (isTarget(si, wi) !== picked.has(`${si}-${wi}`)) right = false
    }))
    setScore((x) => ({ ok: x.ok + (right ? 1 : 0), total: x.total + 1 }))
    setChecked(true)
    if (round + 1 >= targets.length) onDone?.()
  }
  const nextRound = () => {
    setRound((r) => r + 1)
    setPicked(new Set())
    setChecked(false)
  }

  return (
    <div className="my-4 space-y-3">
      {/* Legend */}
      {!test && (
        <div className="flex flex-wrap gap-1.5">
          {used.map((p) => (
            <span key={p} className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${POS[p].cls}`}>
              <span className={`size-2 rounded-full ${POS[p].dot}`} />
              <Bi en={POS[p].en} np={POS[p].np} />
              <span className="font-normal italic opacity-70" lang="fr">{POS[p].fr}</span>
            </span>
          ))}
        </div>
      )}

      {test && (
        <div className="rounded-xl bg-fr-soft p-3 text-[15px]">
          <span className="font-semibold">🎯 <Bi en="Tap every" np="सबै छान्नुहोस्:" /> </span>
          <span className={`rounded-md border px-2 py-0.5 font-bold ${POS[target].cls}`}><Bi en={POS[target].en} np={POS[target].np} /> · <span lang="fr">{POS[target].fr}</span></span>
          <span className="ml-2 text-sm text-fr-mute">({score.ok}/{score.total})</span>
        </div>
      )}

      <div className="divide-y divide-fr-line rounded-lg border border-fr-line bg-surface">
        {sentences.map((s, si) => (
          <div key={si} className="p-3 sm:p-4">
            <div className="flex items-start gap-2">
              <button onClick={() => speak(sentenceText(s), prefs.slow)} className="mt-1 grid size-8 shrink-0 place-items-center rounded-full bg-fr-soft text-fr-link" aria-label={`Listen: ${sentenceText(s)}`}>
                <Icon name="sound" className="size-4" />
              </button>
              <div className="flex min-w-0 flex-wrap gap-x-1.5 gap-y-2" lang="fr">
                {s.words.map(([w, p], wi) => {
                  const k = `${si}-${wi}`
                  if (!test)
                    return (
                      <button key={wi} type="button" data-fr onClick={() => speak(w, prefs.slow)} className={`inline-flex flex-col items-center rounded-lg border px-2 pb-0.5 pt-1 hover:brightness-95 ${POS[p].cls}`}>
                        <span className="font-display text-lg font-semibold leading-tight">{w}</span>
                        <span className="text-[10px] font-semibold uppercase tracking-wide opacity-80"><PosLabel p={p} /></span>
                      </button>
                    )
                  const sel = picked.has(k)
                  const state = checked
                    ? isTarget(si, wi)
                      ? sel ? 'border-green-600 bg-green-600 text-white' : 'border-green-600 border-dashed bg-green-50 dark:bg-green-500/15'
                      : sel ? 'border-fr-red bg-fr-red text-white line-through' : 'border-fr-line opacity-60'
                    : sel ? 'border-fr-blue bg-fr-blue text-white' : 'border-fr-line hover:border-fr-blue/50'
                  return (
                    <button key={wi} onClick={() => toggle(k)} aria-pressed={sel} className={`rounded-lg border-2 px-2 py-1 font-display text-lg font-semibold transition ${state}`}>
                      {w}
                    </button>
                  )
                })}
              </div>
            </div>
            <div className="mt-2 pl-10 text-sm text-fr-mute"><SoundText fr={sentenceText(s)} className="block" /><BT t={s} /></div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {!test ? (
          <button onClick={() => { setTest(true); setRound(0); setPicked(new Set()); setChecked(false); setScore({ ok: 0, total: 0 }) }} className="btn btn-primary">
            🎯 <Bi en="Test me: find the words" np="मलाई जाँच्नुहोस्: शब्द पत्ता लगाउनुहोस्" />
          </button>
        ) : (
          <>
            {!checked ? (
              <button onClick={check} className="btn btn-primary"><Bi en="Check" np="जाँच्नुहोस्" /></button>
            ) : round + 1 < targets.length ? (
              <button onClick={nextRound} className="btn btn-primary"><Bi en="Next word type" np="अर्को शब्द प्रकार" /> ›</button>
            ) : (
              <span className="self-center font-semibold">🏁 {score.ok}/{score.total} <Bi en="word types found perfectly" np="शब्द प्रकार पूर्ण सही" /></span>
            )}
            <button onClick={() => setTest(false)} className="btn btn-secondary"><Bi en="Show colours" np="रङ देखाउनुहोस्" /></button>
          </>
        )}
      </div>
      {test && checked && <p className="text-sm text-fr-mute">✅ = <Bi en="found" np="भेटियो" /> · <span className="rounded border border-dashed border-green-600 px-1">…</span> = <Bi en="missed" np="छुट्यो" /> · ❌ = <Bi en="not this type" np="यो प्रकार होइन" /></p>}
    </div>
  )
}

export function CompareView({ rows, onDone }: { rows: CompareRow[]; onDone?: () => void }) {
  const { prefs } = useStore()
  const [ok, setOk] = useState(false)
  return (
    <div className="my-4">
      <div className="overflow-hidden rounded-lg border border-fr-line">
        <div className="hidden grid-cols-3 bg-fr-soft text-sm font-bold sm:grid">
          <div className="px-3 py-2">🇫🇷 Français</div>
          <div className="px-3 py-2">🇬🇧 English</div>
          <div className="px-3 py-2 font-np">🇳🇵 नेपाली</div>
        </div>
        {rows.map((r) => (
          <div key={r.fr} className="border-t border-fr-line first:border-0 sm:first:border-t">
            <div className="grid gap-1 px-3 py-2.5 sm:grid-cols-3 sm:gap-0 sm:px-0">
              <button onClick={() => speak(r.fr, prefs.slow)} className="flex items-start gap-2 text-left font-semibold text-fr-link sm:px-3" lang="fr">
                <Icon name="sound" className="mt-1 size-4 shrink-0" /> <span>{r.fr}<SoundText fr={r.fr} className="block text-sm" /></span>
              </button>
              <div className="pl-6 text-[15px] sm:px-3"><span className="mr-1 text-xs sm:hidden">🇬🇧</span>{r.en}</div>
              <div className="pl-6 font-np text-[15px] sm:px-3"><span className="mr-1 text-xs sm:hidden">🇳🇵</span>{r.np}</div>
            </div>
            {r.note && <div className="mx-3 mb-2.5 rounded bg-amber-50 px-2 py-1 text-sm dark:bg-amber-400/10">💡 <BT t={{ en: r.note, np: r.noteNp ?? r.note }} /></div>}
          </div>
        ))}
      </div>
      {onDone && (
        <button onClick={() => { setOk(true); onDone() }} disabled={ok} className="btn btn-secondary mt-3 text-sm">
          {ok ? '✅' : '👍'} <Bi en="I understand" np="मैले बुझेँ" />
        </button>
      )}
    </div>
  )
}
