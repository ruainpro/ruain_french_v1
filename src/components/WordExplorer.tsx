// Word explorer: many words for every accent and letter, taught the way a tutor does it:
// see the pattern → hear the word → syllables one by one → silent letters → your turn.
import { useEffect, useMemo, useState } from 'react'
import { SIGNS, signWords, type BankWord, type Pattern, type Sign } from '../data/units/wordbank'
import { Bi } from '../lib/i18n'
import { speak } from '../lib/speech'
import { useStore } from '../lib/store'
import { BT, Note, More } from './Doc'
import MyPractice from './MyPractice'
import SayCheck from './SayCheck'
import { SoundText } from './Sound'
import WritePractice from './WritePractice'
import type { Row } from '../data/levels/types'
import { marked } from '../data/wordSets'

type Bit = { t: string; s?: 'hot' | 'mute' }
/** "é·col(e)" → syllables, each cut into plain, taught (hot) and silent (mute) pieces */
function syllables(syl: string, hot: string): Bit[][] {
  // An apostrophe or a link is coloured with the letter before it: l' d' qu' s‿. « [on] » marks the letters by hand
  const cut = hot === "'" ? /((?:qu|\p{L})')/u : hot === '‿' ? /(\p{L}‿)/u : hot === '[' ? /(\[[^\]]+\])/ : new RegExp(hot ? `([${hot}])` : '\0')
  return syl.split('·').map((part) => part.split(/(\([^)]*\))/).filter(Boolean).flatMap((p): Bit[] => {
    const mute = p[0] === '('
    return p.replace(/[()]/g, '').split(cut).filter(Boolean).map((t) => ({ t: t.replace(/[[\]]/g, ''), s: cut.test(t) ? 'hot' : mute ? 'mute' : undefined }))
  }))
}
function Bits({ bits }: { bits: Bit[] }) {
  return bits.map((b, i) => <span key={i} className={b.s === 'hot' ? 'rounded bg-amber-400/40 text-fr-red' : b.s === 'mute' ? 'text-fr-mute/60 line-through decoration-2' : ''}>{b.t}</span>)
}

/** Stages of one word in the tutor: 0 hear, 1…n syllables, n+1 whole word and meaning, n+2 your turn */
function Tutor({ sign, pattern, at, setAt }: { sign: Sign; pattern: Pattern; at: number; setAt: (n: number) => void }) {
  const { progress, toggleKnown } = useStore()
  const w = pattern.words[at]
  const parts = useMemo(() => syllables(w.syl, sign.hot), [w, sign.hot])
  const [stage, setStage] = useState(parts.length + 1)
  const [playing, setPlaying] = useState(false)
  const known = progress.known.includes(w.fr)
  const end = parts.length + 2
  const last = at === pattern.words.length - 1

  useEffect(() => {
    if (!playing) return
    const wait = stage === 0 ? 1600 : stage <= parts.length ? 750 : stage === end ? 3200 : 2200
    const id = setTimeout(() => {
      if (stage < end) {
        setStage(stage + 1)
        if (stage + 1 === parts.length + 1) speak(w.fr, true)
      } else if (last) setPlaying(false)
      else {
        setAt(at + 1)
        setStage(0)
        speak(pattern.words[at + 1].fr)
      }
    }, wait)
    return () => clearTimeout(id)
  }, [playing, stage, parts.length, end, last, at, setAt, pattern, w])

  const go = (n: number) => {
    setPlaying(false)
    setAt(n)
    setStage(syllables(pattern.words[n].syl, sign.hot).length + 1)
    speak(pattern.words[n].fr)
  }
  const play = () => {
    if (playing) return setPlaying(false)
    const n = last && stage === end ? 0 : at
    setAt(n)
    setStage(0)
    speak(pattern.words[n].fr)
    setPlaying(true)
  }
  const muted = parts.flat().some((b) => b.s === 'mute')
  return (
    <div data-tutor className="my-4 overflow-hidden rounded-2xl border-2 border-fr-blue">
      <div className="flex min-h-72 flex-col items-center justify-center gap-4 bg-gradient-to-br from-fr-blue/10 to-fr-red/10 p-4 text-center">
        <div className="text-sm font-bold text-fr-mute">👩‍🏫 {at + 1} / {pattern.words.length} · {stage === 0 ? <Bi en="Listen" np="सुन्नुहोस्" /> : stage <= parts.length ? <Bi en="Syllable by syllable" np="अक्षरखण्ड गर्दै" /> : stage === end ? <Bi en="Your turn: say it aloud" np="तपाईंको पालो: ठूलो स्वरमा भन्नुहोस्" /> : <Bi en="All together" np="सबै सँगै" />}</div>
        <div lang="fr" aria-label={w.fr} className="flex max-w-full flex-wrap items-center justify-center gap-2 font-display text-3xl font-bold sm:text-5xl">
          {parts.map((bits, i) => (
            <span key={`${at}-${i}`} className={`whitespace-pre-wrap rounded-xl border-2 px-2 py-1 transition ${stage === i + 1 ? 'animate-drop border-amber-500 bg-amber-400/25' : stage === end ? 'border-green-600 bg-green-600/10' : stage > i ? 'border-fr-line bg-surface' : 'border-transparent opacity-25'}`}><Bits bits={bits} /></span>
          ))}
        </div>
        <div className={`min-h-20 transition ${stage > parts.length ? '' : 'invisible'}`}>
          <div className="text-xl">🗣️ <SoundText fr={w.fr} /></div>
          <div className="mt-1 text-lg">{w.en} · <span className="font-np">{w.np}</span></div>
          {muted && <div className="mt-1 text-sm text-fr-mute"><Bi en="Crossed-out letters are written but not spoken." np="काटिएका अक्षर लेखिन्छन् तर बोलिँदैनन्।" /></div>}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 border-t border-fr-line p-3">
        <button data-tplay onClick={play} className="btn btn-primary">{playing ? <>⏸ <Bi en="Pause" np="रोक्नुहोस्" /></> : <>▶ <Bi en="Teach me" np="मलाई सिकाउनुहोस्" /></>}</button>
        <button onClick={() => speak(w.fr)} aria-label={`Listen: ${w.fr}`} className="btn btn-secondary">🔊</button>
        <button onClick={() => speak(w.fr, true)} aria-label="Listen slowly" className="btn btn-secondary">🐢</button>
        <SayCheck text={w.fr} />
        <button data-know aria-pressed={known} onClick={() => toggleKnown(w.fr)} className={`btn ${known ? 'bg-green-700 text-white' : 'btn-secondary'}`}>{known ? '✓ ' : ''}<Bi en="I know it" np="मलाई आउँछ" /></button>
        <span className="ml-auto flex gap-2">
          <button disabled={!at} onClick={() => go(at - 1)} aria-label="Previous word" className="btn btn-secondary disabled:opacity-40">❮</button>
          <button data-tnext disabled={last} onClick={() => go(at + 1)} aria-label="Next word" className="btn btn-secondary disabled:opacity-40">❯</button>
        </span>
      </div>
    </div>
  )
}

function WordCard({ w, hot, on, onPick }: { w: BankWord; hot: string; on: boolean; onPick: () => void }) {
  const { progress } = useStore()
  return (
    <button data-word={w.fr} onClick={onPick} aria-pressed={on} className={`min-w-0 rounded-xl border-2 p-3 text-left transition hover:-translate-y-0.5 ${on ? 'border-fr-blue bg-fr-blue/10' : 'border-fr-line hover:border-fr-blue'}`}>
      <span lang="fr" className="block break-words font-display text-lg font-bold"><Bits bits={syllables(w.syl, hot).flat()} />{progress.known.includes(w.fr) && <span className="ml-1 text-sm">✅</span>}</span>
      <SoundText fr={w.fr} className="block text-sm" />
      <span className="block text-sm">{w.en} · <span className="font-np">{w.np}</span></span>
    </button>
  )
}

/** `ids`: only these signs (inside a lesson). `signs`: another word bank. Without them: everything, with search. */
export default function WordExplorer({ ids: only, signs }: { ids?: string[]; signs?: Sign[] }) {
  const ids = signs?.map((x) => x.id) ?? only
  const { progress } = useStore()
  const list = useMemo(() => signs ?? (only ? SIGNS.filter((s) => only.includes(s.id)) : SIGNS), [signs, only])
  const [signId, setSignId] = useState(list[0].id)
  const [patId, setPatId] = useState(list[0].patterns[0].id)
  const [at, setAt] = useState(0)
  const [q, setQ] = useState('')
  const sign = list.find((s) => s.id === signId)!
  const pattern = sign.patterns.find((p) => p.id === patId) ?? sign.patterns[0]
  const open = (s: Sign, p: Pattern = s.patterns[0], n = 0) => {
    setSignId(s.id)
    setPatId(p.id)
    setAt(n)
    speak(p.words[n].fr)
  }
  const plain = (x: string) => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  const term = plain(q.trim())
  const found = useMemo(() => {
    if (!term) return []
    const seen = new Set<string>()
    return list.flatMap((s) => s.patterns.flatMap((p) => p.words.map((w, n) => ({ s, p, w, n })))).filter(({ w }) => (plain(w.fr).includes(term) || w.en.toLowerCase().includes(term) || w.np.includes(q.trim())) && !seen.has(w.fr) && !!seen.add(w.fr)).slice(0, 24)
  }, [term, q, list])
  const card = (s: Sign) => {
    const ws = signWords(s)
    const k = ws.filter((w) => progress.known.includes(w.fr)).length
    const accent = s.kind === 'accent'
    return (
      <button key={s.id} data-sign={s.id} aria-pressed={s.id === sign.id} aria-label={s.name.en} onClick={() => open(s)} className={`rounded-xl border-2 text-center transition hover:-translate-y-0.5 ${accent ? 'px-4 py-2' : 'py-1.5'} ${s.id === sign.id ? 'border-fr-blue bg-fr-blue text-white' : k === ws.length ? 'border-green-600 bg-green-600/10' : 'border-fr-line hover:border-fr-blue'}`}>
        <span lang="fr" className={`block font-display font-bold ${accent ? (s.sign.length > 3 ? 'text-lg' : 'text-3xl') : 'text-xl'}`}>{s.sign}</span>
        <span className="block text-xs">{k ? `${k}/` : ''}{ws.length}</span>
      </button>
    )
  }
  const accents = list.filter((s) => s.kind === 'accent')
  const letters = list.filter((s) => s.kind === 'letter')
  return (
    <div data-explorer>
      {!ids && (
        <label className="mb-4 block font-semibold">🔎 <Bi en="Find a word (French, English or Nepali)" np="शब्द खोज्नुहोस् (फ्रेन्च, अंग्रेजी वा नेपाली)" />
          <input type="search" name="word" value={q} onChange={(e) => setQ(e.target.value)} placeholder="ecole, school, विद्यालय" className="mt-1 w-full rounded-lg border border-fr-line bg-surface px-3 py-2 text-[16px] font-normal outline-none focus:border-fr-blue" />
        </label>
      )}
      {term && <div data-hits className="mb-5 grid gap-2 sm:grid-cols-3">{found.map(({ s, p, w, n }) => <WordCard key={w.fr} w={w} hot={s.hot} on={false} onPick={() => { open(s, p, n); setQ('') }} />)}{!found.length && <p><Bi en="No word found." np="शब्द भेटिएन।" /></p>}</div>}

      {accents.length > 1 && <div className="flex flex-wrap gap-2">{accents.map(card)}</div>}
      {letters.length > 0 && <More t={{ en: '🔤 Words for A to Z', np: '🔤 A देखि Z का शब्द' }}><div className="grid grid-cols-7 gap-1.5 sm:grid-cols-[repeat(13,minmax(0,1fr))]">{letters.map(card)}</div></More>}

      {!ids && sign.how.length > 0 && (
        <ol key={sign.id} className="pic-live my-4 grid gap-2 sm:grid-cols-3">
          {sign.how.map((h, i) => <li key={h.en}><div className="flex h-full gap-3 rounded-xl bg-fr-soft p-3"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-fr-blue font-bold text-white">{i + 1}</span><span className="text-[15px]"><BT t={h} /></span></div></li>)}
        </ol>
      )}

      {sign.patterns.length > 1 && (
        <>
          <p className="mb-2 mt-4 font-semibold"><Bi en="Choose a pattern" np="नियम छान्नुहोस्" /></p>
          <div className="flex flex-wrap gap-2">{sign.patterns.map((p) => <button key={p.id} data-pattern={p.id} aria-pressed={p === pattern} onClick={() => open(sign, p)} className={`min-h-11 rounded-lg border-2 px-3 text-left font-semibold ${p === pattern ? 'border-fr-blue bg-fr-blue text-white' : 'border-fr-line hover:border-fr-blue'}`}><Bi en={p.name.en} np={p.name.np} /></button>)}</div>
        </>
      )}
      <Note tone="tip" label={<><Bi en="How this is done" np="यो कसरी हुन्छ" />: <Bi en={pattern.name.en} np={pattern.name.np} /></>}><BT t={pattern.rule} /></Note>

      <Tutor key={sign.id + pattern.id} sign={sign} pattern={pattern} at={at} setAt={setAt} />
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{pattern.words.map((w, n) => <WordCard key={w.fr} w={w} hot={sign.hot} on={n === at} onPick={() => open(sign, pattern, n)} />)}</div>

      <More key={`w-${sign.id}${pattern.id}`} t={{ en: `✍️ Write these ${pattern.words.length} words, and add my own`, np: `✍️ यी ${pattern.words.length} शब्द लेख्नुहोस्, आफ्ना पनि थप्नुहोस्` }}><WritePractice words={pattern.words.map((w): Row => [marked(w.syl, sign.hot), w.en, w.np])} name={`${sign.sign} · ${pattern.name.en}`} section="pronunciation" /></More>
      <More t={{ en: `🎮 Practise the ${signWords(sign).length} words of ${sign.sign}`, np: `🎮 ${sign.sign} का ${signWords(sign).length} शब्द अभ्यास गर्नुहोस्` }}><MyPractice key={sign.id} lines={signWords(sign)} /></More>
    </div>
  )
}
