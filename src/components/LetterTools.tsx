// Interactive tools for letters and accents: A-Z board, accent mixer, name speller and three games.
import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { BASES, COMBOS, CONFUSED, FAMILIES, LETTERS, MARKS, comboOf, spellOut, type Letter, type MarkId } from '../data/units/letters'
import { SIGNS, signWords } from '../data/units/wordbank'
import { speak } from '../lib/speech'
import { useStore } from '../lib/store'
import { Bi } from '../lib/i18n'
import { BT } from './Doc'
import SayCheck from './SayCheck'

const shuffle = <X,>(a: readonly X[]) => a.map((x) => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map((x) => x[1])
/** Voices read « qu » as a word, so ask for the same sound written « ku » */
const sayName = (name: string) => speak(name === 'qu' ? 'ku' : name)
const bare = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '')

export function LetterBoard() {
  const [on, setOn] = useState<Letter>(LETTERS[0])
  const [fam, setFam] = useState<string | null>(null)
  const [playing, setPlaying] = useState(false)
  const list = useMemo(() => LETTERS.filter((l) => !fam || l.fam === fam), [fam])

  useEffect(() => {
    if (!playing) return
    const i = list.indexOf(on)
    const id = setTimeout(() => {
      if (i + 1 >= list.length) return setPlaying(false)
      setOn(list[i + 1])
      sayName(list[i + 1].name)
    }, 1500)
    return () => clearTimeout(id)
  }, [playing, on, list])

  const pick = (l: Letter) => { setPlaying(false); setOn(l); sayName(l.name) }
  const play = () => {
    if (playing) return setPlaying(false)
    setOn(list[0])
    sayName(list[0].name)
    setPlaying(true)
  }
  return (
    <div data-board className="my-4 rounded-2xl border-2 border-fr-blue p-4">
      <div className="mb-3 flex flex-wrap items-center gap-2" role="group" aria-label="Sound families">
        <button onClick={play} className="btn btn-primary">{playing ? <>⏸ <Bi en="Stop" np="रोक्नुहोस्" /></> : <>▶ <Bi en="Play the letters" np="अक्षर चलाउनुहोस्" /></>}</button>
        <button aria-pressed={!fam} onClick={() => { setPlaying(false); setFam(null) }} className={`chip border ${!fam ? 'border-fr-blue bg-fr-blue text-white' : 'border-fr-line'}`}>A–Z</button>
        {FAMILIES.map((f) => <button key={f.id} aria-pressed={fam === f.id} onClick={() => { setPlaying(false); setFam(f.id); setOn(LETTERS.find((l) => l.fam === f.id)!) }} className={`chip border-2 ${f.cls} ${fam === f.id ? 'ring-2 ring-fr-blue' : ''}`}><Bi en={f.en} np={f.np} /></button>)}
      </div>
      <div className="grid grid-cols-5 gap-2 sm:grid-cols-7 md:grid-cols-9">
        {LETTERS.map((l) => (
          <button key={l.c} data-letter={l.c} onClick={() => pick(l)} aria-pressed={l === on} aria-label={`${l.c}, ${l.name}`} className={`rounded-xl border-2 py-2 transition ${FAMILIES.find((f) => f.id === l.fam)!.cls} ${fam && l.fam !== fam ? 'opacity-20' : ''} ${l === on ? 'scale-110 ring-4 ring-amber-400' : 'hover:scale-105'}`}>
            <span className="block font-display text-2xl font-bold">{l.c}</span>
            <span className="block font-np text-xs">{l.dev}</span>
          </button>
        ))}
      </div>
      <div key={on.c} className="animate-pop mt-4 flex flex-wrap items-center gap-4 rounded-xl bg-fr-soft p-4">
        <span className="font-display text-6xl font-bold text-fr-link">{on.c}{on.c.toLowerCase()}</span>
        <span className="min-w-0 flex-1">
          <span className="block text-lg"><Bi en="Its name:" np="यसको नाम:" /> <b lang="fr">« {on.name} »</b> <span className="font-np">{on.dev}</span></span>
          <span className="block"><span lang="fr" className="font-semibold text-fr-link">{on.word}</span> · {on.en} · <span className="font-np">{on.np}</span></span>
        </span>
        <button onClick={() => sayName(on.name)} className="btn btn-secondary">🔊 {on.c}</button>
        <button onClick={() => speak(on.word)} className="btn btn-secondary">🔊 <Bi en="Word" np="शब्द" /></button>
      </div>
    </div>
  )
}

export function AccentMixer({ start = 'aigu' }: { start?: MarkId }) {
  const [mark, setMark] = useState<MarkId>(start)
  const [base, setBase] = useState(COMBOS.find((c) => c.mark === start)!.base)
  const combo = comboOf(base, mark)
  const m = MARKS.find((x) => x.id === mark)!
  const others = COMBOS.filter((c) => c.mark === mark)
  const choose = (b: string, k: MarkId) => {
    setBase(b)
    setMark(k)
    const c = comboOf(b, k)
    if (c) speak(c.word)
  }
  return (
    <div data-mixer className="my-4 rounded-2xl border-2 border-fr-blue p-4">
      <p className="mb-2 font-semibold">1. <Bi en="Choose a letter" np="अक्षर छान्नुहोस्" /></p>
      <div className="flex flex-wrap gap-2">{BASES.map((b) => <button key={b} data-base={b} aria-pressed={b === base} onClick={() => choose(b, mark)} className={`size-12 rounded-xl border-2 font-display text-2xl font-bold ${b === base ? 'border-fr-blue bg-fr-blue text-white' : 'border-fr-line hover:border-fr-blue'}`}>{b}</button>)}</div>
      <p className="mb-2 mt-4 font-semibold">2. <Bi en="Choose an accent" np="accent छान्नुहोस्" /></p>
      <div className="flex flex-wrap gap-2">{MARKS.map((x) => <button key={x.id} data-mark={x.id} aria-pressed={x.id === mark} onClick={() => choose(base, x.id)} className={`min-h-12 rounded-xl border-2 px-3 font-semibold ${x.id === mark ? 'border-fr-blue bg-fr-blue text-white' : 'border-fr-line hover:border-fr-blue'}`}>{x.arrow} {x.en}</button>)}</div>
      <div key={base + mark} className="mt-4 rounded-xl bg-gradient-to-br from-fr-blue/10 to-fr-red/10 p-4 text-center" aria-live="polite">
        <div className="flex flex-wrap items-center justify-center gap-3 font-display text-4xl font-bold sm:text-5xl" lang="fr">
          <span className="animate-pop">{base}</span><span className="text-fr-mute">+</span><span className="animate-drop">{m.mark}</span><span className="text-fr-mute">=</span>
          {combo ? <span className="animate-drop rounded-xl border-2 border-amber-500 bg-amber-400/25 px-4 py-1 [animation-delay:0.4s]">{combo.out}</span> : <span className="animate-shake">🚫</span>}
        </div>
        {combo ? (
          <div className="mt-4">
            <p className="text-lg"><b className="font-np">{combo.dev}</b></p>
            <BT t={combo} />
            <button onClick={() => speak(combo.word)} className="btn btn-secondary mt-3">🔊 <span lang="fr">{combo.word}</span> · {combo.wEn} · <span className="font-np">{combo.wNp}</span></button>
          </div>
        ) : (
          <div className="mt-4"><BT t={{ en: `French does not use this one. The ${m.en} goes on: ${others.map((c) => c.base).join(', ')}.`, np: `फ्रेन्चमा यो हुँदैन। ${m.en} यी अक्षरमा मात्र: ${others.map((c) => c.base).join(', ')}।` }} /></div>
        )}
      </div>
    </div>
  )
}

const PRESETS = ['Zoé', 'François', 'Anne-Marie', 'Noëlla', 'H2X 1Y4', 'sita@exemple.ca']
export function SpellTool() {
  const [text, setText] = useState('Zoé')
  const [at, setAt] = useState(-1)
  const [playing, setPlaying] = useState(false)
  const [slow, setSlow] = useState(false)
  const parts = useMemo(() => spellOut(text), [text])
  const change = (v: string) => { setPlaying(false); setAt(-1); setText(v) }

  useEffect(() => {
    if (!playing) return
    const p = parts[at]
    if (p) speak(p.say === 'qu' ? 'ku' : p.say, slow)
    const id = setTimeout(() => (at + 1 >= parts.length ? setPlaying(false) : setAt(at + 1)), (p && p.say.length > 8 ? 2300 : 1300) * (slow ? 1.5 : 1))
    return () => clearTimeout(id)
  }, [playing, at, parts, slow])

  const play = (s: boolean) => { setSlow(s); setAt(0); setPlaying(true) }
  return (
    <div data-spell className="my-4 rounded-2xl border-2 border-fr-blue p-4">
      <label className="font-semibold"><Bi en="Type your name, email or postal code" np="आफ्नो नाम, इमेल वा पोस्टल कोड टाइप गर्नुहोस्" />
        <input name="spell" value={text} maxLength={40} onChange={(e) => change(e.target.value)} autoComplete="off" spellCheck={false} className="mt-1 w-full rounded-lg border border-fr-line bg-surface px-3 py-3 text-xl font-normal outline-none focus:border-fr-blue" />
      </label>
      <p className="mt-1 text-sm text-fr-mute"><Bi en="It is not saved or sent anywhere by this site." np="यो साइटले यसलाई कतै राख्दैन र पठाउँदैन।" /></p>
      <div className="my-3 flex flex-wrap gap-2">{PRESETS.map((p) => <button key={p} onClick={() => change(p)} className="chip border border-fr-line hover:border-fr-blue">{p}</button>)}</div>
      <ol className="my-4 flex flex-wrap gap-2" aria-label="Spelling">
        {parts.map((p, i) => (
          <li key={i}>
            <button onClick={() => { setPlaying(false); setAt(i); speak(p.say === 'qu' ? 'ku' : p.say) }} className={`rounded-xl border-2 px-3 py-2 text-center transition ${i === at ? 'scale-110 border-amber-500 bg-amber-400/25' : 'border-fr-line hover:border-fr-blue'}`}>
              <span className="block font-display text-2xl font-bold">{p.shown}</span>
              <span lang="fr" className="block text-sm">{p.say}</span>
            </button>
          </li>
        ))}
      </ol>
      {parts.length > 0 && (
        <>
          <div className="flex flex-wrap gap-2">
            {playing ? <button onClick={() => setPlaying(false)} className="btn btn-primary">⏸ <Bi en="Stop" np="रोक्नुहोस्" /></button> : <button onClick={() => play(false)} className="btn btn-primary">▶ <Bi en="Spell it" np="हिज्जे सुन्नुहोस्" /></button>}
            <button onClick={() => play(true)} className="btn btn-secondary">🐢 <Bi en="Slowly" np="बिस्तारै" /></button>
          </div>
          <p data-sentence className="mt-4 rounded-xl bg-fr-soft p-3"><Bi en="Now you say:" np="अब तपाईं भन्नुहोस्:" /> <b lang="fr">« Ça s'écrit {parts.map((p) => p.say).join(', ')}. »</b></p>
        </>
      )}
    </div>
  )
}

/* ---------- Games ---------- */
function Score({ ok, total, again }: { ok: number; total: number; again: () => void }) {
  return (
    <div data-score className="animate-pop p-4 text-center">
      <div className="text-5xl" aria-hidden="true">{ok / total >= 0.8 ? '🏆' : '💪'}</div>
      <p className="my-2 font-display text-3xl font-bold">{ok} / {total}</p>
      <button onClick={again} className="btn btn-primary"><Bi en="Play again" np="फेरि खेल्नुहोस्" /></button>
    </div>
  )
}
const tile = (state: 'idle' | 'right' | 'wrong') => `min-h-14 min-w-14 rounded-xl border-2 px-4 font-display text-2xl font-bold ${state === 'right' ? 'animate-pop border-green-600 bg-green-600/15' : state === 'wrong' ? 'animate-shake border-fr-red bg-fr-red/10' : 'border-fr-line hover:border-fr-blue'}`

interface Choice { prompt: string; hint?: string; say?: string; answer: string; options: string[]; full?: string }
function ChoiceGame({ make, name, onDone }: { make: () => Choice[]; name: string; onDone?: (ok: number, total: number) => void }) {
  const [qs, setQs] = useState(make)
  const [i, setI] = useState(0)
  const [ok, setOk] = useState(0)
  const [pick, setPick] = useState('')
  const q = qs[i]
  if (!q) return <Score ok={ok} total={qs.length} again={() => { setQs(make()); setI(0); setOk(0); setPick('') }} />
  const choose = (o: string) => {
    if (pick) return
    setPick(o)
    if (o === q.answer) setOk(ok + 1)
    if (q.full) speak(q.full)
  }
  const next = () => {
    if (i + 1 === qs.length) onDone?.(ok, qs.length)
    setPick('')
    setI(i + 1)
    if (qs[i + 1]?.say) sayName(qs[i + 1].say!)
  }
  return (
    <div data-game={name}>
      <div className="text-sm text-fr-mute">{i + 1} / {qs.length} · ⭐ {ok}</div>
      <div className="my-3 flex flex-wrap items-center gap-3">
        {q.say && <button onClick={() => sayName(q.say!)} className="btn btn-primary">🔊 <Bi en="Listen" np="सुन्नुहोस्" /></button>}
        {q.prompt && <span lang="fr" className="font-display text-3xl font-bold">{pick && q.full ? q.full : q.prompt}</span>}
        {q.hint && <span>{q.hint}</span>}
      </div>
      <div className="flex flex-wrap gap-2">{q.options.map((o) => <button key={o} data-opt={o === q.answer ? 'right' : 'wrong'} disabled={!!pick} onClick={() => choose(o)} className={tile(!pick ? 'idle' : o === q.answer ? 'right' : o === pick ? 'wrong' : 'idle')}>{o}</button>)}</div>
      {pick && <button data-next onClick={next} className="btn btn-primary mt-4"><Bi en="Next" np="अर्को" /> ❯</button>}
    </div>
  )
}

const letterRound = (): Choice[] => shuffle(LETTERS).slice(0, 10).map((l) => {
  const near = shuffle([...new Set(CONFUSED.filter((r) => r.includes(l.c)).join(''))].filter((c) => c !== l.c))
  const rest = shuffle(LETTERS.map((x) => x.c).filter((c) => c !== l.c && !near.includes(c)))
  return { prompt: '', say: l.name, answer: l.c, options: shuffle([l.c, ...[...near, ...rest].slice(0, 3)]) }
})

/** Every word of the word bank with an accent: the game hides one accent */
const ACCENTED = [...new Map(SIGNS.flatMap(signWords).filter((w) => /[éèêëàâîïôûùç]/.test(w.fr)).map((w) => [w.fr, [w.fr, w.en, w.np]])).values()]
const accentRound = (): Choice[] => shuffle(ACCENTED).slice(0, 10).map(([fr, en, np]) => {
  const at = shuffle([...fr].map((c, i) => (/[éèêëàâîïôûùç]/.test(c) ? i : -1)).filter((i) => i >= 0))[0]
  const answer = fr[at]
  const base = bare(answer)
  const all = [base, ...COMBOS.filter((c) => c.base === base && !['ü', 'ÿ'].includes(c.out)).map((c) => c.out)]
  return { prompt: `${fr.slice(0, at)}_${fr.slice(at + 1)}`, hint: `${en} · ${np}`, answer, options: shuffle([answer, ...shuffle(all.filter((x) => x !== answer)).slice(0, 3)]), full: fr }
})

const NAMES = ['Zoé', 'Léa', 'Hugo', 'Joël', 'Gigi', 'Ella', 'Noémie', 'Hélène', 'François', 'Jérôme', 'Québec', 'Gatineau', 'Lévis', 'Tremblay', 'Gagné', 'Bouchard', 'Côté', 'Pelletier']
function Dictation() {
  const [round, setRound] = useState(() => shuffle(NAMES).slice(0, 5))
  const [i, setI] = useState(0)
  const [ok, setOk] = useState(0)
  const [text, setText] = useState('')
  const [shown, setShown] = useState(false)
  const name = round[i]
  if (!name) return <Score ok={ok} total={round.length} again={() => { setRound(shuffle(NAMES).slice(0, 5)); setI(0); setOk(0) }} />
  const spelled = spellOut(name)
  const say = (slow: boolean) => speak(spelled.map((p) => p.say).join(', '), slow)
  const norm = (s: string) => s.trim().normalize('NFC').toLocaleLowerCase('fr')
  const right = norm(text) === norm(name)
  const nearly = !right && bare(norm(text)) === bare(norm(name))
  const check = (e: FormEvent) => {
    e.preventDefault()
    if (!text.trim() || shown) return
    setShown(true)
    if (right) setOk(ok + 1)
  }
  return (
    <form onSubmit={check} data-game="dictation" data-name={name}>
      <div className="text-sm text-fr-mute">{i + 1} / {round.length} · ⭐ {ok}</div>
      <div className="my-3 flex flex-wrap gap-2"><button type="button" onClick={() => say(false)} className="btn btn-primary">🔊 <Bi en="Hear the spelling" np="हिज्जे सुन्नुहोस्" /></button><button type="button" onClick={() => say(true)} className="btn btn-secondary">🐢 <Bi en="Slowly" np="बिस्तारै" /></button></div>
      <input name="heard" value={text} disabled={shown} onChange={(e) => setText(e.target.value)} autoComplete="off" autoCapitalize="off" spellCheck={false} aria-label="Type the name you hear" className="w-full rounded-lg border border-fr-line bg-surface px-3 py-3 text-xl outline-none focus:border-fr-blue" />
      <div className="mt-2 flex flex-wrap gap-1">{COMBOS.filter((c) => !['ü', 'ÿ', 'ù'].includes(c.out)).map((c) => <button key={c.out} type="button" disabled={shown} onClick={() => setText(text + c.out)} className="min-h-9 min-w-9 rounded-lg border border-fr-line font-display hover:border-fr-blue">{c.out}</button>)}</div>
      {!shown ? <button className="btn btn-primary mt-3"><Bi en="Check" np="जाँच्नुहोस्" /></button> : (
        <div role="status" className="mt-3">
          <p className="text-lg">{right ? '✅' : nearly ? '🟡' : '❌'} <BT t={right ? { en: 'Correct!', np: 'सही!' } : nearly ? { en: 'Right letters. Now add the accent.', np: 'अक्षर ठिक छन्। accent मिलाउनुहोस्।' } : { en: 'Compare with the answer.', np: 'उत्तरसँग तुलना गर्नुहोस्।' }} /></p>
          <p className="font-display text-2xl font-bold text-fr-link">{name}</p>
          <p lang="fr">{spelled.map((p) => p.say).join(', ')}</p>
          <button type="button" data-next onClick={() => { setI(i + 1); setText(''); setShown(false) }} className="btn btn-primary mt-3"><Bi en="Next" np="अर्को" /> ❯</button>
        </div>
      )}
    </form>
  )
}

const GAMES = [
  { id: 'letters', icon: '👂', en: 'Which letter?', np: 'कुन अक्षर?', t: { en: 'Hear a letter name and choose it. The wrong answers are the ones people mix up.', np: 'अक्षरको नाम सुनेर छान्नुहोस्। गलत विकल्पहरू प्रायः झुक्याउने अक्षर हुन्।' } },
  { id: 'accents', icon: '🎯', en: 'Put the accent back', np: 'accent राख्नुहोस्', t: { en: 'One letter is missing. Choose it with the right accent.', np: 'एउटा अक्षर हराएको छ। सही accent सहित छान्नुहोस्।' } },
  { id: 'dictation', icon: '✍️', en: 'Write the name', np: 'नाम लेख्नुहोस्', t: { en: 'Someone spells a name or a city. Write it, like a clerk at the counter.', np: 'कसैले नाम वा सहर हिज्जे गर्छ। काउन्टरको कर्मचारीजस्तै लेख्नुहोस्।' } },
] as const
export function LetterGames({ storeKey }: { storeKey: string }) {
  const { progress, markMemo } = useStore()
  const [g, setG] = useState<(typeof GAMES)[number]['id']>('letters')
  const won = progress.memo[`${storeKey}:0`] ?? []
  const game = GAMES.find((x) => x.id === g)!
  const done = (id: string) => (ok: number, total: number) => { if (ok / total >= 0.8) markMemo(storeKey, 0, id) }
  return (
    <div data-games className="my-4 rounded-2xl border-2 border-fr-blue p-4">
      <div className="mb-3 grid gap-2 sm:grid-cols-3" role="group" aria-label="Games">
        {GAMES.map((x) => <button key={x.id} data-pick={x.id} aria-pressed={x.id === g} onClick={() => setG(x.id)} className={`min-h-12 rounded-xl border-2 px-3 font-bold ${x.id === g ? 'border-fr-blue bg-fr-blue text-white' : 'border-fr-line hover:border-fr-blue'}`}>{x.icon} <Bi en={x.en} np={x.np} /> {won.includes(x.id) && '⭐'}</button>)}
      </div>
      <div className="mb-4"><BT t={game.t} /></div>
      {g === 'letters' && <ChoiceGame key="l" name="letters" make={letterRound} onDone={done('letters')} />}
      {g === 'accents' && <ChoiceGame key="a" name="accents" make={accentRound} onDone={done('accents')} />}
      {g === 'dictation' && <Dictation />}
    </div>
  )
}

/** A short scene at the counter: listen, then say your part */
const DIALOG: [who: 'a' | 'b', fr: string, en: string, np: string][] = [
  ['a', 'Bonjour ! Votre nom, s’il vous plaît ?', 'Hello! Your name, please?', 'नमस्ते! तपाईंको नाम, कृपया?'],
  ['b', 'Bonjour. Je m’appelle Zoé Hébert.', 'Hello. My name is Zoé Hébert.', 'नमस्ते। मेरो नाम Zoé Hébert हो।'],
  ['a', 'Comment ça s’écrit, Hébert ?', 'How is Hébert written?', 'Hébert कसरी लेखिन्छ?'],
  ['b', 'H, E accent aigu, B, E, R, T.', 'H, E acute accent, B, E, R, T.', 'H, E accent aigu, B, E, R, T।'],
  ['a', 'B comme banque ?', 'B as in "banque"?', 'banque को B?'],
  ['b', 'Oui, c’est ça. Merci !', 'Yes, that’s right. Thank you!', 'हो, ठिक हो। धन्यवाद!'],
]
export function CounterDialog() {
  return (
    <div className="my-4 space-y-3 rounded-2xl bg-fr-soft p-4">
      {DIALOG.map(([who, fr, en, np]) => (
        <div key={fr} className={`flex items-end gap-2 ${who === 'b' ? 'flex-row-reverse' : ''}`}>
          <span className="text-3xl" aria-hidden="true">{who === 'a' ? '👩‍⚕️' : '🙋'}</span>
          <div className={`max-w-[80%] rounded-2xl border-2 bg-surface p-3 ${who === 'a' ? 'border-sky-600' : 'border-green-600'}`}>
            <button onClick={() => speak(fr)} lang="fr" className="text-left font-semibold text-fr-link">🔊 {fr}</button>
            <div className="text-[15px]"><BT t={{ en, np }} /></div>
          </div>
          {who === 'b' && <SayCheck text={fr} />}
        </div>
      ))}
    </div>
  )
}
