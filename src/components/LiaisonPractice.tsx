// "When to link words": the bridge machine, a reading text, six practice activities and a 20-question test.
import { useState, type FormEvent, type ReactNode } from 'react'
import type { Row } from '../data/levels/types'
import { LINK_TAGS, PAIRS, READ, STORY, type Pair } from '../data/units/liaison'
import { bridge, bridgeItems, clean, gradeLink, hearItems, lightItems, NONE, soundItems, testItems, writeItems, type Item, type Kind, type LinkGrade } from '../lib/liaison'
import { Bi } from '../lib/i18n'
import { speak } from '../lib/speech'
import { shuffle } from '../lib/spelling'
import { BT } from './Doc'
import MeetBox from './MeetBox'
import { AccentKeys, Choices, FrInput, GameBoard, MissLine, RevealText, Run, SelfCheck, SkillTest, StepButton, type Done, type Result } from './PracticeKit'
import { SoundText } from './Sound'

/** « les‿amis » with its bridges in colour */
const Marked = ({ m }: { m: string }) => m.split('‿').map((x, i) => <span key={i}>{i > 0 && <span data-link className="rounded bg-amber-400/50 px-0.5 text-fr-red">‿</span>}{x}</span>)

/* ---------- The bridge machine ---------- */
const TABS: { id: string; tab: string; en: string; np: string }[] = [
  { id: 'z', tab: 'Z', en: 's, x and z say z', np: 's, x, z = z (ज)' },
  { id: 't', tab: 'T', en: 't and d say t', np: 't, d = t (त)' },
  { id: 'n', tab: 'N', en: 'n says n', np: 'n = n (न)' },
  { id: 'v', tab: 'V', en: 'f says v, only in neuf ans and neuf heures', np: 'f = v (भ), neuf ans र neuf heures मा मात्र' },
  { id: 'k', tab: 'K', en: 'c and q say k', np: 'c, q = k (क)' },
  { id: 'r', tab: 'R', en: 'r says r', np: 'r = r (र)' },
  { id: 'maybe', tab: '🟡', en: 'Your choice', np: 'तपाईंको इच्छा' },
  { id: 'stop', tab: '🔴', en: 'Never link', np: 'कहिल्यै नजोड्ने' },
]
const LIGHT: Record<string, { icon: string; en: string; np: string }> = {
  go: { icon: '🟢', en: 'Always link', np: 'सधैँ जोड्ने' },
  maybe: { icon: '🟡', en: 'You choose', np: 'तपाईंको इच्छा' },
  stop: { icon: '🔴', en: 'Never link', np: 'कहिल्यै नजोड्ने' },
}
const Joined = ({ p }: { p: Pair }) => <>{p.a} <span className={`rounded-full px-2 text-[0.6em] ${p.light === 'go' ? 'bg-amber-400 text-amber-950' : 'bg-fr-line text-ink dark:text-white'}`}>{p.sound ?? (p.light === 'maybe' ? '(‿)' : '✕')}</span> {p.b}</>
/** Choose a sound, let two words meet, and see which sound wakes up */
export function BridgeMachine() {
  const [id, setId] = useState('z')
  const [n, setN] = useState(0)
  const list = PAIRS.filter((p) => p.group === id)
  const p = list[n]
  const tab = TABS.find((x) => x.id === id)!
  return (
    <div data-bridgemachine className="my-4 space-y-3">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Sound">{TABS.map((x) => <button key={x.id} data-tab-sound={x.id} aria-pressed={x.id === id} aria-label={x.en} onClick={() => { setId(x.id); setN(0) }} className={`min-h-12 min-w-12 rounded-xl border-2 font-display text-2xl font-bold ${x.id === id ? 'border-fr-blue bg-fr-blue text-white' : 'border-fr-line hover:border-fr-blue'}`}>{x.tab}</button>)}</div>
      <p className="font-semibold"><BT t={tab} /></p>
      <MeetBox key={p.out} a={p.a} b={p.b} out={p.out} kind={p.light} between={p.light === 'stop' ? '🚧' : '😴'} button={{ icon: '🌉', t: { en: 'Let them meet', np: 'भेटाउनुहोस्' } }} result={<Joined p={p} />} count={`${n + 1}/${list.length}`} next={() => setN((n + 1) % list.length)}>
        <p>{p.en} · <span className="font-np">{p.np}</span></p>
        <p className="font-semibold">{LIGHT[p.light].icon} <BT t={LIGHT[p.light]} /></p>
        <div className="text-[15px] text-fr-mute"><BT t={p.why} /></div>
      </MeetBox>
    </div>
  )
}

/** Read a short text aloud, then show the bridges */
export const LiaisonText = () => <RevealText rows={STORY} clean={clean} mark={(m) => <Marked m={m} />} icon="🌉" show={{ en: 'Show the links', np: 'जोड देखाउनुहोस्' }} />

/* ---------- One question ---------- */
const DEV: Record<string, string> = { z: 'ज', t: 'त', n: 'न', v: 'भ', k: 'क', r: 'र', s: 'स', d: 'द', f: 'फ', ks: 'क्स' }
const label = (o: string) => (o in LIGHT ? <>{LIGHT[o].icon} <Bi en={LIGHT[o].en} np={LIGHT[o].np} /></> : o === NONE ? <>✕ <Bi en={NONE} np="जोड छैन" /></> : DEV[o] ? <>‿{o}‿ <span className="font-np text-fr-mute">{DEV[o]}</span></> : <span>{o}</span>)
const TASK: Record<Kind, { en: string; np: string }> = {
  mcq: { en: '', np: '' },
  sound: { en: 'Which sound joins these two words?', np: 'यी दुई शब्द कुन आवाजले जोडिन्छन्?' },
  light: { en: 'Do you link these two words?', np: 'यी दुई शब्द जोड्ने?' },
  hear: { en: 'Which one do you hear?', np: 'कुन सुनियो?' },
  bridge: { en: 'Tap every gap where you must link.', np: 'जोड्नै पर्ने हरेक खाली ठाउँ थिच्नुहोस्।' },
  write: { en: 'Write what you hear. Do not write the linking sound.', np: 'सुनेको लेख्नुहोस्। जोड्ने आवाज नलेख्नुहोस्।' },
}
const taskOf = (x: Item) => x.question ?? TASK[x.kind]
const playItem = (x: Item) => { if (x.say) speak(x.say) }
const MSG: Record<LinkGrade, { icon: string; en: string; np: string }> = {
  right: { icon: '✅', en: 'Correct!', np: 'सही!' },
  accent: { icon: '🟡', en: 'Right letters. Check the accent.', np: 'अक्षर ठिक छन्। accent हेर्नुहोस्।' },
  double: { icon: '🟡', en: 'Almost. Check the double letter.', np: 'झन्डै। दोहोरो अक्षर हेर्नुहोस्।' },
  heard: { icon: '👂', en: 'Good ear! But the link is only a sound. You do not write it.', np: 'कान राम्रो! तर जोड आवाज मात्र हो। लेखिँदैन।' },
  wrong: { icon: '❌', en: 'Not yet. Look at the reason.', np: 'अझै भएन। कारण हेर्नुहोस्।' },
}
const Solution = ({ item: x }: { item: Item }) => (
  <div data-solution className="space-y-1">
    {x.fr && <button type="button" onClick={() => speak(clean(x.fr!))} className="block text-left"><b lang="fr" className="text-2xl text-fr-link">🔊 {x.pair ? <Joined p={x.pair} /> : <Marked m={x.fr} />}</b> <SoundText fr={clean(x.fr)} /></button>}
    {x.en && <p className="text-[15px]">{x.en} · <span className="font-np">{x.np}</span></p>}
    {x.why && <div>💡 <BT t={x.why} /></div>}
  </div>
)
/** The learner's bridges drawn into the sentence */
const built = (x: Item, given: string) => { const on = given.split(','); return bridge(x.fr!).words.map((w, i) => (i ? (on.includes(String(i - 1)) ? '‿' : ' ') : '') + w).join('') }

function Ask({ item, live, onNext }: { item: Item; live: boolean; onNext: (r: Result<Item>) => void }) {
  const [given, setGiven] = useState('')
  const [checked, setChecked] = useState(false)
  const typed = item.kind === 'write'
  const gaps = item.kind === 'bridge'
  const mark: LinkGrade = typed ? gradeLink(given, item.pair!) : given === item.answer ? 'right' : 'wrong'
  const ready = !!given.trim()
  const finish = () => { setChecked(true); if (item.fr && item.kind !== 'hear') speak(clean(item.fr)) }
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!ready) return
    if (live && !checked) return finish()
    onNext({ item, ok: mark === 'right', given })
  }
  const choose = (o: string) => { if (checked) return; setGiven(o); if (live) finish() }
  const tap = (i: number) => setGiven((g) => { const on = g ? g.split(',').map(Number) : []; return (on.includes(i) ? on.filter((x) => x !== i) : [...on, i]).sort((a, b) => a - b).join(',') })
  const on = given.split(',')
  return (
    <form onSubmit={submit} data-ask={item.kind} data-answer={item.answer}>
      <p className="mb-3 text-lg font-semibold"><BT t={taskOf(item)} /></p>
      {item.show && <><p lang="fr" className="mb-1 font-display text-4xl font-bold">{item.show}</p><p className="mb-4 text-fr-mute">{item.en} · <span className="font-np">{item.np}</span></p></>}
      {item.say && <div className="mb-4 flex flex-wrap gap-2"><button type="button" onClick={() => speak(item.say!)} className="btn btn-primary">🔊 <Bi en="Listen" np="सुन्नुहोस्" /></button><button type="button" onClick={() => speak(item.say!, true)} className="btn btn-secondary">🐢 <Bi en="Slowly" np="बिस्तारै" /></button></div>}
      {gaps && (
        <div lang="fr" className="flex flex-wrap items-center gap-y-2 font-display text-2xl font-bold sm:text-3xl">
          {bridge(item.fr!).words.map((w, i, all) => (
            <span key={i} className="flex items-center">{w}
              {i < all.length - 1 && <button type="button" data-gap={i} disabled={checked} aria-pressed={on.includes(String(i))} aria-label={`Link ${w} and ${all[i + 1]}`} onClick={() => tap(i)} className={`mx-1 grid h-11 w-9 place-items-center rounded-lg border-2 transition ${checked && item.answer.split(',').includes(String(i)) !== on.includes(String(i)) ? 'animate-shake border-fr-red bg-fr-red/10' : on.includes(String(i)) ? 'border-amber-500 bg-amber-400 text-amber-950' : 'border-dashed border-fr-line hover:border-fr-blue'}`}>{on.includes(String(i)) ? '‿' : ''}</button>}
            </span>
          ))}
        </div>
      )}
      {typed && <><FrInput name="linked" value={given} disabled={checked} onChange={(e) => setGiven(e.target.value)} aria-label="Write what you hear" /><AccentKeys disabled={checked} add={(c) => setGiven((g) => g + c)} /></>}
      {item.options.length > 0 && <Choices options={item.options} answer={item.answer} given={given} checked={checked} pick={choose} label={label} />}
      {checked && <div role="status" className="animate-slide-up mt-4 rounded-xl bg-fr-soft p-4"><p className="mb-2 font-semibold">{MSG[mark].icon} <BT t={MSG[mark]} /></p><Solution item={item} /></div>}
      {(!live || checked || !item.options.length) && <StepButton next={checked || !live} ready={ready} />}
    </form>
  )
}

/* ---------- Activities and test ---------- */
const Game = ({ make, done }: { make: () => Item[]; done: Done }) => <Run live make={make} heard={playItem} ask={(x, next) => <Ask item={x} live onNext={next} />} onEnd={(r) => done(r.filter((x) => x.ok).length, r.length)} />
const GAMES = [
  { id: 'sound', icon: '🌉', en: 'Which sound?', np: 'कुन आवाज?', t: { en: 'Think of 📺 ZeN TV KoRea: Z, N, T, V, K, R.', np: '📺 ZeN TV KoRea सम्झनुहोस्: Z, N, T, V, K, R।' } },
  { id: 'light', icon: '🚦', en: 'Green, yellow, red', np: 'हरियो, पहेँलो, रातो', t: { en: 'Always, your choice, or never?', np: 'सधैँ, इच्छा, कि कहिल्यै होइन?' } },
  { id: 'hear', icon: '👂', en: 'ils ont or ils sont?', np: 'ils ont कि ils sont?', t: { en: 'One small sound changes the meaning.', np: 'एउटा सानो आवाजले अर्थ बदल्छ।' } },
  { id: 'bridge', icon: '🧱', en: 'Build the bridges', np: 'पुल बनाउने', t: { en: 'Find every link in a whole sentence.', np: 'पूरा वाक्यका सबै जोड खोज्नुहोस्।' } },
  { id: 'write', icon: '✍️', en: 'Listen and write', np: 'सुनेर लेख्ने', t: { en: 'You hear « lé zami ». You write « les amis ».', np: '« ले जामी » सुनिन्छ। « les amis » लेखिन्छ।' } },
  { id: 'read', icon: '🎙️', en: 'Read aloud', np: 'ठूलो स्वरमा पढ्ने', t: { en: 'Find the links, read, record yourself, then check.', np: 'जोड खोज्नुहोस्, पढ्नुहोस्, रेकर्ड गर्नुहोस्, अनि जाँच्नुहोस्।' } },
] as const
const MAKE: Record<string, () => Item[]> = { sound: () => soundItems(8), light: () => lightItems(9), hear: () => hearItems(6), bridge: () => bridgeItems(5), write: () => writeItems(6) }
export function LiaisonGames({ storeKey }: { storeKey: string }) {
  return (
    <GameBoard games={GAMES} storeKey={storeKey}>
      {(g, done) => (g in MAKE ? <Game key={g} make={MAKE[g]} done={done} /> : (
        <SelfCheck<Row> done={done} make={() => shuffle(READ).slice(0, 5)} prompt={(r) => clean(r[0])} play={(r, slow) => speak(clean(r[0]), slow)}
          answer={(r) => <><b lang="fr" className="text-2xl"><Marked m={r[0]} /></b><SoundText fr={clean(r[0])} className="block" /><span className="block text-[15px]">{r[1]} · <span className="font-np">{r[2]}</span></span></>}
          task={{ en: 'Find the links with your eyes, then read aloud.', np: 'पहिले आँखाले जोड खोज्नुहोस्, अनि ठूलो स्वरमा पढ्नुहोस्।' }} question={{ en: 'Did you make every link?', np: 'सबै जोड बनाउनुभयो?' }} />
      ))}
    </GameBoard>
  )
}

export function LiaisonTest({ storeKey, onPass, practise }: { storeKey: string; onPass: () => void; practise: ReactNode }) {
  return <SkillTest storeKey={storeKey} make={testItems} heard={playItem} ask={(x, next) => <Ask item={x} live={false} onNext={next} />} tags={LINK_TAGS} tagOf={(x) => x.tag} onPass={onPass} practise={practise}
    passText={{ en: 'You passed. Your French flows now!', np: 'उत्तीर्ण! अब तपाईंको फ्रेन्च बग्छ!' }}
    miss={({ item, given }) => (
      <>
        <p className="text-[15px]"><BT t={taskOf(item)} />{item.show && <b lang="fr" className="block text-lg">{item.show}</b>}</p>
        <MissLine given={item.kind === 'bridge' ? <Marked m={built(item, given)} /> : label(given)} answer={item.kind === 'bridge' ? <Marked m={item.fr!} /> : label(item.answer)} />
        <Solution item={item} />
      </>
    )} />
}
