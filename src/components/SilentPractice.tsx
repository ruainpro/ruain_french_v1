// "Silent letters": the sleeping-letters board, the e alarm clock, a reading text, six practice activities and a 20-question test.
import { useState, type FormEvent, type ReactNode } from 'react'
import type { Row } from '../data/levels/types'
import { BOARD, DIFF, READ, SILENT_TAGS, STORY } from '../data/units/silent'
import { Bi } from '../lib/i18n'
import { cells, clean, gradeSilent, hearItems, lastItems, lastSpoken, pairItems, tapItems, testItems, writeItems, type Item, type SilentGrade } from '../lib/silent'
import { speak, speakAll } from '../lib/speech'
import { shuffle } from '../lib/spelling'
import { BT } from './Doc'
import { AccentKeys, Choices, FrInput, GameBoard, MissLine, RevealText, Run, SelfCheck, SkillTest, StepButton, type Done, type Result } from './PracticeKit'
import { SoundText } from './Sound'

/** « peti(t) » with its silent letters crossed out */
function Marked({ m }: { m: string }) {
  return m.split(/(\([^)]*\))/).filter(Boolean).map((p, i) => (p[0] === '(' ? <span key={i} className="text-fr-red opacity-60 line-through decoration-2">{p.slice(1, -1)}</span> : <span key={i}>{p}</span>))
}
const say = (m: string, slow = false) => speak(clean(m), slow)

/** Which letters sleep, which stay awake. Tap one to hear a word */
export function SleepBoard() {
  const [on, setOn] = useState(BOARD[0])
  const row = (awake: boolean) => (
    <div className="flex flex-wrap gap-2">
      {BOARD.filter((b) => !!b.awake === awake).map((b) => (
        <button key={b.c} data-sleep={b.c} aria-pressed={b === on} onClick={() => { setOn(b); say(b.word) }} className={`w-14 rounded-xl border-2 py-1.5 text-center transition ${b === on ? 'scale-110 border-amber-500 bg-amber-400/25' : awake ? 'border-green-600 bg-green-600/10' : 'border-fr-line bg-fr-soft'}`}>
          <span className="block font-display text-3xl font-bold">{b.c}</span><span aria-hidden="true">{awake ? '😃' : '😴'}</span>
        </button>
      ))}
    </div>
  )
  return (
    <div data-sleepboard className="my-4 space-y-3">
      <p className="font-semibold">😴 <Bi en="Usually silent" np="प्रायः मौन" /></p>{row(false)}
      <p className="font-semibold">😃 <Bi en="Usually spoken at the end: CaReFuL" np="अन्त्यमा प्रायः बोलिने: CaReFuL" /></p>{row(true)}
      <button key={on.c} onClick={() => say(on.word)} className="animate-pop flex w-full items-center gap-3 rounded-xl bg-fr-soft p-4 text-left">
        <span aria-hidden="true">🔊</span><span><b lang="fr" className="font-display text-3xl text-fr-link"><Marked m={on.word} /></b> <SoundText fr={clean(on.word)} /><span className="block">{on.en} · <span className="font-np">{on.np}</span></span></span>
      </button>
    </div>
  )
}

/** Add an e and the last letter wakes up */
export function AlarmClock() {
  const list = DIFF.filter((p) => !p.a.includes(' '))
  const [n, setN] = useState(0)
  const [awake, setAwake] = useState(false)
  const p = list[n]
  const m = awake ? p.b : p.a
  const body = clean(p.a).slice(0, -1)
  const go = (k: number) => { setN(k); setAwake(false); say(list[k].a) }
  const ring = () => { setAwake(!awake); say(awake ? p.a : p.b) }
  return (
    <div data-alarm className="my-4 overflow-hidden rounded-2xl border-2 border-fr-blue">
      <div className="bg-gradient-to-br from-fr-blue/10 to-amber-400/20 p-5 text-center">
        <p key={`${n}${awake}`} lang="fr" aria-label={clean(m)} className="font-display text-5xl font-bold">{body}<span className={awake ? 'animate-pop inline-block rounded-lg bg-amber-400/50 px-1' : 'opacity-30'}>{clean(p.a).slice(-1)}</span>{awake ? <span className="animate-drop inline-block text-fr-mute/50">e</span> : <span className="ml-1 text-3xl" aria-hidden="true">😴</span>}</p>
        <p className="mt-2 text-xl"><SoundText fr={clean(m)} /></p>
        <p>{p.en} · <span className="font-np">{p.np}</span></p>
      </div>
      <div className="flex items-center gap-2 p-3">
        <button data-ring onClick={ring} className="btn btn-primary">{awake ? <>😴 <Bi en="Take the e away" np="e हटाउनुहोस्" /></> : <>⏰ <Bi en="Add e" np="e थप्नुहोस्" /></>}</button>
        <button onClick={() => say(m)} aria-label="Listen" className="btn btn-secondary">🔊</button>
        <button onClick={() => go((n + 1) % list.length)} className="btn btn-ghost ml-auto"><Bi en="Next word" np="अर्को शब्द" /> ❯</button>
      </div>
    </div>
  )
}

/** Read a short text aloud, then show which letters were silent */
export const SilentText = () => <RevealText rows={STORY} clean={clean} mark={(m) => <Marked m={m} />} show={{ en: 'Show the silent letters', np: 'मौन अक्षर देखाउनुहोस्' }} />

/* ---------- One question ---------- */
const [SPOKEN, SILENT, SAME, OTHER] = ['Spoken', 'Silent', 'Same sound', 'Different']
const NP: Record<string, string> = { [SPOKEN]: 'बोलिन्छ', [SILENT]: 'मौन', [SAME]: 'उस्तै आवाज', [OTHER]: 'फरक' }
const label = (o: string) => (NP[o] ? <Bi en={o} np={NP[o]} /> : o)
const TASK: Record<Item['kind'], [en: string, np: string]> = {
  mcq: ['', ''],
  tap: ['Tap every letter you do NOT say.', 'नबोलिने सबै अक्षर थिच्नुहोस्।'],
  last: ['The last letter: spoken or silent?', 'अन्तिम अक्षर: बोलिन्छ कि मौन?'],
  pair: ['Do these two sound the same?', 'यी दुई उस्तै सुनिन्छन्?'],
  hear: ['Which one do you hear?', 'कुन सुनियो?'],
  write: ['Write what you hear, with its silent letters.', 'मौन अक्षरसहित सुनेको लेख्नुहोस्।'],
}
const answerOf = (x: Item) => (x.kind === 'mcq' ? x.q.answer : x.kind === 'last' ? (lastSpoken(x.w.m) ? SPOKEN : SILENT) : x.kind === 'pair' ? (x.same ? SAME : OTHER) : x.kind === 'hear' ? clean(x.said) : clean(x.w.m))
/** What plays when the question opens (never when that would give the answer away) */
const playItem = (x: Item) => { if (x.kind === 'hear') say(x.said); else if (x.kind === 'write') say(x.w.m) }
const MSG: Record<SilentGrade, { icon: string; en: string; np: string }> = {
  right: { icon: '✅', en: 'Correct!', np: 'सही!' },
  accent: { icon: '🟡', en: 'Right letters. Check the accent.', np: 'अक्षर ठिक छन्। accent हेर्नुहोस्।' },
  double: { icon: '🟡', en: 'Almost. Check the double letter.', np: 'झन्डै। दोहोरो अक्षर हेर्नुहोस्।' },
  sound: { icon: '🟡', en: 'You wrote every sound. Now add the silent letters.', np: 'सबै आवाज लेख्नुभयो। अब मौन अक्षर थप्नुहोस्।' },
  wrong: { icon: '❌', en: 'Not yet. Look at the crossed-out letters.', np: 'अझै भएन। काटिएका अक्षर हेर्नुहोस्।' },
}
/** The word with its silent letters, its sound in Nepali letters and its meaning */
function Solution({ item }: { item: Item }) {
  if (item.kind === 'mcq') return <p>💡 <BT t={{ en: item.q.why ?? '', np: item.q.whyNp ?? '' }} /></p>
  const list = 'p' in item ? [item.p.a, item.p.b] : [item.w.m]
  const { en, np } = 'p' in item ? item.p : item.w
  return (
    <div data-solution>
      <div className="flex flex-wrap gap-x-6 gap-y-1">{list.map((m) => <button key={m} type="button" onClick={() => say(m)} className="text-left"><b lang="fr" className="text-2xl text-fr-link">🔊 <Marked m={m} /></b> <SoundText fr={clean(m)} /></button>)}</div>
      <p className="text-[15px]">{en} · <span className="font-np">{np}</span></p>
    </div>
  )
}

function Ask({ item, live, onNext }: { item: Item; live: boolean; onNext: (r: Result<Item>) => void }) {
  const [given, setGiven] = useState('')
  const [tapped, setTapped] = useState<number[]>([])
  const [checked, setChecked] = useState(false)
  const answer = answerOf(item)
  const tiles = item.kind === 'tap' ? cells(item.w.m) : []
  const options = item.kind === 'mcq' ? item.q.options : item.kind === 'last' ? [SPOKEN, SILENT] : item.kind === 'pair' ? [SAME, OTHER] : item.kind === 'hear' ? [clean(item.p.a), clean(item.p.b)] : []
  const mark: SilentGrade = item.kind === 'tap' ? (tiles.every((x, i) => x.mute === tapped.includes(i)) ? 'right' : 'wrong') : item.kind === 'write' ? gradeSilent(given, item.w.m) : given === answer ? 'right' : 'wrong'
  const ready = item.kind === 'tap' || !!given.trim()
  const finish = () => { setChecked(true); if (item.kind === 'tap' || item.kind === 'last') say(item.w.m); if (item.kind === 'pair') speakAll([clean(item.p.a), clean(item.p.b)]) }
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!ready) return
    if (live && !checked) return finish()
    onNext({ item, ok: mark === 'right', given: item.kind === 'tap' ? tiles.map((x, i) => (tapped.includes(i) ? `(${x.c})` : x.c)).join('').replaceAll(')(', '') : given })
  }
  const choose = (o: string) => { if (checked) return; setGiven(o); if (live) finish() }
  return (
    <form onSubmit={submit} data-ask={item.kind} data-answer={item.kind === 'tap' ? tiles.flatMap((x, i) => (x.mute ? [i] : [])).join(',') : answer}>
      <p className="mb-3 text-lg font-semibold"><BT t={item.kind === 'mcq' ? { en: item.q.question, np: item.q.questionNp ?? '' } : { en: TASK[item.kind][0], np: TASK[item.kind][1] }} /></p>
      {item.kind === 'tap' && (
        <>
          <div lang="fr" role="group" aria-label={clean(item.w.m)} className="flex flex-wrap items-center gap-1.5">
            {tiles.map((x, i) => (/\p{L}/u.test(x.c)
              ? <button key={i} type="button" data-cell={i} aria-pressed={tapped.includes(i)} disabled={checked} onClick={() => setTapped((t) => (t.includes(i) ? t.filter((k) => k !== i) : [...t, i]))} className={`min-h-14 min-w-10 rounded-xl border-2 px-2 font-display text-3xl font-bold transition ${checked && x.mute !== tapped.includes(i) ? 'animate-shake border-fr-red bg-fr-red/10' : checked && x.mute ? 'border-green-600 bg-green-600/15' : tapped.includes(i) ? 'border-amber-500 bg-amber-400/25' : 'border-fr-line hover:border-fr-blue'} ${tapped.includes(i) ? 'line-through opacity-60' : ''}`}>{x.c}</button>
              : <span key={i} className="px-1 font-display text-3xl">{x.c === ' ' ? '\u00a0' : x.c}</span>))}
          </div>
          <p className="mt-2 text-sm text-fr-mute">{item.w.en} · <span className="font-np">{item.w.np}</span> · <Bi en="Teams like an, ou, ch count as spoken." np="an, ou, ch जस्ता जोडी बोलिने मानिन्छ।" /></p>
        </>
      )}
      {item.kind === 'last' && <p className="mb-4 text-lg"><b lang="fr" className="font-display text-5xl">{clean(item.w.m).slice(0, -1)}<span className="rounded-lg bg-amber-400/40 px-1">{clean(item.w.m).slice(-1)}</span></b> <span className="text-fr-mute">{item.w.en} · <span className="font-np">{item.w.np}</span></span></p>}
      {item.kind === 'pair' && <div className="mb-4 flex flex-wrap items-center gap-2 text-2xl font-bold" lang="fr">{[item.p.a, item.p.b].map((m) => <span key={m} className="rounded-xl bg-fr-soft px-4 py-2">{clean(m)}</span>)}</div>}
      {(item.kind === 'hear' || item.kind === 'write') && <div className="mb-4 flex flex-wrap items-center gap-2"><button type="button" onClick={() => playItem(item)} className="btn btn-primary">🔊 <Bi en="Listen" np="सुन्नुहोस्" /></button><button type="button" onClick={() => say(item.kind === 'hear' ? item.said : item.w.m, true)} className="btn btn-secondary">🐢 <Bi en="Slowly" np="बिस्तारै" /></button><span>{item.kind === 'hear' ? item.p.en : item.w.en} · <span className="font-np">{item.kind === 'hear' ? item.p.np : item.w.np}</span></span></div>}
      {options.length > 0 && <Choices options={options} answer={answer} given={given} checked={checked} pick={choose} label={label} />}
      {item.kind === 'write' && <><FrInput name="heard" value={given} disabled={checked} onChange={(e) => setGiven(e.target.value)} aria-label="Write what you hear" /><AccentKeys disabled={checked} add={(c) => setGiven(given + c)} /></>}
      {checked && <div role="status" className="animate-slide-up mt-4 rounded-xl bg-fr-soft p-4"><p className="mb-2 font-semibold">{MSG[mark].icon} <BT t={MSG[mark]} /></p><Solution item={item} /></div>}
      {(!live || checked || !options.length) && <StepButton next={checked || !live} ready={ready} />}
    </form>
  )
}

/* ---------- Activities and test ---------- */
const Game = ({ make, done }: { make: () => Item[]; done: Done }) => <Run live make={make} heard={playItem} ask={(x, next) => <Ask item={x} live onNext={next} />} onEnd={(r) => done(r.filter((x) => x.ok).length, r.length)} />
const GAMES = [
  { id: 'last', icon: '😴', en: 'Asleep or awake?', np: 'सुतेको कि जागेको?', t: { en: 'Look at the last letter only. Think of CaReFuL.', np: 'अन्तिम अक्षर मात्र हेर्नुहोस्। CaReFuL सम्झनुहोस्।' } },
  { id: 'tap', icon: '✂️', en: 'Cut the silent letters', np: 'मौन अक्षर काट्ने', t: { en: 'Find every letter that nobody says.', np: 'कसैले नबोल्ने सबै अक्षर खोज्नुहोस्।' } },
  { id: 'hear', icon: '👂', en: 'petit or petite?', np: 'petit कि petite?', t: { en: 'Listen for the last consonant. Do you hear it?', np: 'अन्तिम व्यञ्जन सुनिन्छ कि सुनिँदैन, ध्यान दिनुहोस्।' } },
  { id: 'pair', icon: '👯', en: 'Same sound?', np: 'उस्तै आवाज?', t: { en: 'Two spellings. Say both aloud before you answer.', np: 'दुई हिज्जे। जवाफ दिनुअघि दुवै ठूलो स्वरमा भन्नुहोस्।' } },
  { id: 'write', icon: '✍️', en: 'Listen and write', np: 'सुनेर लेख्ने', t: { en: 'You hear the word. Remember the letters you cannot hear.', np: 'शब्द सुन्नुहोस्। नसुनिने अक्षर सम्झनुहोस्।' } },
  { id: 'read', icon: '🎙️', en: 'Read aloud', np: 'ठूलो स्वरमा पढ्ने', t: { en: 'Read a sentence, record yourself, then see the silent letters.', np: 'वाक्य पढ्नुहोस्, रेकर्ड गर्नुहोस्, अनि मौन अक्षर हेर्नुहोस्।' } },
] as const
const MAKE: Record<string, () => Item[]> = { last: () => lastItems(8), tap: () => tapItems(6), hear: () => hearItems(6), pair: () => pairItems(8), write: () => writeItems(6) }
export function SilentGames({ storeKey }: { storeKey: string }) {
  return (
    <GameBoard games={GAMES} storeKey={storeKey}>
      {(g, done) => (g in MAKE ? <Game key={g} make={MAKE[g]} done={done} /> : (
        <SelfCheck<Row> done={done} make={() => shuffle(READ).slice(0, 5)} prompt={(r) => clean(r[0])} play={(r, slow) => say(r[0], slow)}
          answer={(r) => <><b lang="fr" className="text-2xl"><Marked m={r[0]} /></b><SoundText fr={clean(r[0])} className="block" /><span className="block text-[15px]">{r[1]} · <span className="font-np">{r[2]}</span></span></>}
          task={{ en: 'Read it aloud first.', np: 'पहिले ठूलो स्वरमा पढ्नुहोस्।' }} question={{ en: 'Did you leave out every crossed-out letter?', np: 'काटिएका सबै अक्षर छोड्नुभयो?' }} />
      ))}
    </GameBoard>
  )
}

export function SilentTest({ storeKey, onPass, practise }: { storeKey: string; onPass: () => void; practise: ReactNode }) {
  return <SkillTest storeKey={storeKey} make={testItems} heard={playItem} ask={(x, next) => <Ask item={x} live={false} onNext={next} />} tags={SILENT_TAGS} tagOf={(x) => x.tag} onPass={onPass} practise={practise}
    passText={{ en: 'You passed. You know which letters to leave out!', np: 'उत्तीर्ण! कुन अक्षर छोड्ने तपाईंलाई थाहा छ!' }}
    miss={({ item, given }) => (
      <>
        <p className="text-[15px]"><BT t={item.kind === 'mcq' ? { en: item.q.question, np: item.q.questionNp ?? '' } : { en: TASK[item.kind][0], np: TASK[item.kind][1] }} /></p>
        <MissLine given={item.kind === 'tap' ? <Marked m={given} /> : label(given)} answer={item.kind === 'tap' ? <Marked m={item.w.m} /> : label(answerOf(item))} />
        <Solution item={item} />
      </>
    )} />
}
