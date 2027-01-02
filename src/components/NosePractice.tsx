// The nose-sound lessons (on, an, in, un, ien, oin): talking faces, the letter machine, the switch, the board of all sounds, a reading text, six activities and a 20-question test.
import { useState, type FormEvent, type ReactNode } from 'react'
import type { Row, Text } from '../data/levels/types'
import { NOSE, NOSE_TAGS, plainNose, type Face, type NoseId } from '../data/units/nasal'
import { Bi } from '../lib/i18n'
import { gapItems, gradeNose, hearItems, noseItems, tapItems, tapWords, testItems, writeItems, type Item, type Kind, type NoseGrade } from '../lib/nasal'
import { speak, speakAll } from '../lib/speech'
import { shuffle } from '../lib/spelling'
import { BT } from './Doc'
import { AccentKeys, Choices, FrInput, GameBoard, MissLine, RevealText, Run, SelfCheck, SkillTest, StepButton, type Done, type Result } from './PracticeKit'
import { Fr, SoundText } from './Sound'

/** « m[on]tagne » with the nose sound in colour */
const Marked = ({ m }: { m: string }) => m.split(/(\[[^\]]+\])/).map((x, i) => (x[0] === '[' ? <span key={i} data-nose className="rounded bg-amber-400/50 px-0.5 text-fr-red">{x.slice(1, -1)}</span> : <span key={i}>{x}</span>))

/* ---------- Talking faces ---------- */
const MOUTH: Record<Face, Text & { air?: 'nose' | 'mouth' }> = {
  o: { en: 'round lips, no nose', np: 'गोलो ओठ, नाक छैन', air: 'mouth' },
  on: { en: 'round lips + nose', np: 'गोलो ओठ + नाक', air: 'nose' },
  an: { en: 'open mouth + nose', np: 'खुला मुख + नाक', air: 'nose' },
  in: { en: 'smile + nose', np: 'मुस्कान + नाक', air: 'nose' },
  un: { en: 'loose lips + nose', np: 'खुकुलो ओठ + नाक', air: 'nose' },
  e: { en: 'smile, no nose', np: 'मुस्कान, नाक छैन', air: 'mouth' },
  a: { en: 'open mouth, no nose', np: 'खुला मुख, नाक छैन', air: 'mouth' },
  n: { en: 'tongue up: a real n', np: 'जिब्रो माथि: साँचो न' },
}
/** The mouth of one sound. Blue dots = the air of the vowel: it comes out of the nose or the mouth. For a real n the picture shows the tongue. */
export function MouthFace({ face, className = 'h-28 w-full' }: { face: Face; className?: string }) {
  const { air } = MOUTH[face]
  const nose = air === 'nose'
  const dots = !air ? [] : nose ? [[52, 70, -10], [68, 70, 10], [49, 76, -14], [71, 76, 14]] : [[60, 92, -16], [60, 92, 0], [60, 92, 16]]
  return (
    <svg viewBox="0 0 120 124" className={className} aria-hidden="true">
      <circle cx="60" cy="58" r="50" fill="#fcd34d" stroke="#92400e" strokeWidth="3" />
      <g stroke="#451a03" strokeWidth="5" strokeLinecap="round"><path d="M44 38v5M76 38v5" /></g>
      <path d="M60 44q-9 15 0 17q9 -2 0 -17" fill={nose ? '#fb923c' : '#fde68a'} stroke="#92400e" strokeWidth="2.5" />
      <g fill="#451a03"><circle cx="56" cy="60" r="1.8" /><circle cx="64" cy="60" r="1.8" /></g>
      {(face === 'o' || face === 'on') && <circle cx="60" cy="82" r="8" fill="#7f1d1d" stroke="#e11d48" strokeWidth="6" />}
      {(face === 'an' || face === 'a') && <ellipse cx="60" cy="84" rx="14" ry="18" fill="#7f1d1d" stroke="#e11d48" strokeWidth="4" />}
      {(face === 'in' || face === 'e') && <path d="M36 74q24 8 48 0q-6 20 -24 20t-24 -20Z" fill="#7f1d1d" stroke="#e11d48" strokeWidth="4" strokeLinejoin="round" />}
      {face === 'un' && <ellipse cx="60" cy="83" rx="13" ry="7" fill="#7f1d1d" stroke="#e11d48" strokeWidth="6" />}
      {face === 'n' && <><ellipse cx="60" cy="84" rx="19" ry="13" fill="#7f1d1d" stroke="#e11d48" strokeWidth="4" /><path d="M46 77h28" stroke="#fff" strokeWidth="5" /><path className="puff-tongue" d="M50 95q0 -15 10 -15t10 15Z" fill="#fb7185" /></>}
      <g fill="#2563eb">{dots.map(([x, y, dx], i) => <circle key={i} className="puff" cx={x + dx * 0.6} cy={y + 6} r="4" style={{ ['--dx' as string]: `${dx}px`, animationDelay: `${i * 0.12}s` }} />)}</g>
    </svg>
  )
}
/** Two or three words that differ only by the mouth: press each face */
export function FaceLab({ id }: { id: NoseId }) {
  const sets = NOSE[id].faces
  const [n, setN] = useState(0)
  const [run, setRun] = useState([0, 0, 0])
  const set = sets[n]
  const play = (i: number) => { setRun((r) => r.map((x, k) => (k === i ? x + 1 : x))); speak(set[i].fr) }
  return (
    <div data-facelab className="my-4 overflow-hidden rounded-2xl border-2 border-fr-blue">
      <div className={`grid gap-2 bg-gradient-to-br from-fr-blue/10 to-amber-400/20 p-3 ${set.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
        {set.map((w, i) => (
          <button key={w.fr} data-face={w.face} onClick={() => play(i)} aria-label={`Listen: ${w.fr}`} className="animate-slide-up flex min-w-0 flex-col items-center rounded-xl border-2 border-transparent bg-surface p-2 text-center hover:border-fr-blue">
            <MouthFace key={run[i]} face={w.face} />
            <span lang="fr" className="block font-display text-2xl font-bold sm:text-4xl">{w.fr}</span>
            <SoundText fr={w.fr} className="block" />
            <span className="mt-1 block text-sm">{w.en} · <span className="font-np">{w.np}</span></span>
            <span className="mt-1 block text-xs font-semibold text-fr-link"><Bi en={MOUTH[w.face].en} np={MOUTH[w.face].np} /></span>
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2 p-3">
        <button data-faceall onClick={() => speakAll(set.map((w) => w.fr))} className="btn btn-primary">🔊 <Bi en="Hear them all" np="सबै सुन्नुहोस्" /></button>
        <button onClick={() => speakAll(set.map((w) => w.fr), true)} aria-label="Listen slowly" className="btn btn-secondary">🐢</button>
        <button data-facenext onClick={() => { setN((n + 1) % sets.length); setRun([0, 0, 0]) }} className="btn btn-ghost ml-auto"><Bi en="Next words" np="अर्का शब्द" /> ({n + 1}/{sets.length}) ❯</button>
      </div>
    </div>
  )
}

/* ---------- The next letter decides ---------- */
const RULE: Record<'m' | 'n' | 'double' | 'vowel' | 'end', Text> = {
  m: { en: 'b or p comes next: write m. The nose sound stays.', np: 'पछाडि b वा p: m लेख्नुहोस्। नाके आवाज रहन्छ।' },
  n: { en: 'Another consonant comes next: write n. You do not say it.', np: 'पछाडि अर्को व्यञ्जन: n लेख्नुहोस्। बोलिँदैन।' },
  double: { en: 'A second n or m: no nose sound. Say a real n or m.', np: 'दोस्रो n वा m: नाके आवाज छैन। साँचो न वा म भन्नुहोस्।' },
  vowel: { en: 'A vowel comes next: no nose sound. The n or m starts the next syllable.', np: 'पछाडि स्वर: नाके आवाज छैन। n वा m ले अर्को खण्ड सुरु गर्छ।' },
  end: { en: 'The word ends here: nose sound, no n.', np: 'शब्द यहीँ सकियो: नाके आवाज, n बोलिँदैन।' },
}
const ruleOf = (key: string) => (/^[bp]$/.test(key) ? RULE.m : /^[nm]$/.test(key) ? RULE.double : key === '⏹' ? RULE.end : key.includes(',') ? RULE.vowel : RULE.n)
export function LetterMachine({ id }: { id: NoseId }) {
  const list = NOSE[id].next!
  const [k, setK] = useState(0)
  const x = list[k]
  const fr = plainNose(x.word)
  return (
    <div data-lettermachine className="my-4 rounded-2xl border-2 border-fr-blue p-4">
      <p className="mb-3 text-lg font-semibold"><span lang="fr" className="font-display text-2xl text-fr-red">{({ on: 'o', an: 'a / e' } as Partial<Record<NoseId, string>>)[id] ?? 'i'} + n / m</span> + <Bi en="which letter comes next?" np="पछाडि कुन अक्षर?" /></p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Next letter">
        {list.map((y, i) => <button key={y.key} data-nextletter={y.key} aria-pressed={i === k} aria-label={y.key === '⏹' ? 'End of the word' : y.key} onClick={() => { setK(i); speak(plainNose(y.word)) }} className={`min-h-12 min-w-12 rounded-xl border-2 px-3 font-display text-xl font-bold ${i === k ? 'border-fr-blue bg-fr-blue text-white' : 'border-fr-line hover:border-fr-blue'}`}>{y.key === '⏹' ? <span className="font-sans text-base">⏹ <Bi en="end" np="अन्त्य" /></span> : y.key}</button>)}
      </div>
      <div key={k} role="status" data-machineout={x.face} className="animate-slide-up mt-4 flex items-center gap-4 rounded-xl bg-fr-soft p-3">
        <MouthFace face={x.face} className="h-24 w-24 shrink-0" />
        <div className="min-w-0">
          <Fr fr={fr} className="font-display text-3xl font-bold sm:text-4xl"><Marked m={x.word} /></Fr>
          <p className="text-[15px]">{x.en} · <span className="font-np">{x.np}</span></p>
          <div className="mt-1 font-semibold"><BT t={ruleOf(x.key)} /></div>
        </div>
      </div>
    </div>
  )
}
/* ---------- The switch ---------- */
/** voisin ⇄ voisine: add a small ending and the nose goes off (or on, for oi → oin) */
export function NoseSwitch({ id }: { id: NoseId }) {
  const { add, pairs } = NOSE[id].flip!
  const [k, setK] = useState(0)
  const [on, setOn] = useState(false)
  const w = pairs[k][on ? 1 : 0]
  const show = (i: number, b: boolean) => { setK(i); setOn(b); speak(pairs[i][b ? 1 : 0].fr) }
  return (
    <div data-noseswitch className="my-4 rounded-2xl border-2 border-fr-blue p-4">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Words">
        {pairs.map(([a], i) => <button key={a.fr} data-pair={i} lang="fr" aria-pressed={i === k} onClick={() => show(i, false)} className={`min-h-11 rounded-xl border-2 px-3 font-display text-lg font-bold ${i === k ? 'border-fr-blue bg-fr-blue text-white' : 'border-fr-line hover:border-fr-blue'}`}>{a.fr}</button>)}
      </div>
      <div key={w.fr} role="status" data-switchout={w.face} className="animate-slide-up mt-4 flex items-center gap-4 rounded-xl bg-fr-soft p-3">
        <MouthFace face={w.face} className="h-24 w-24 shrink-0" />
        <div className="min-w-0">
          <Fr fr={w.fr} className="font-display text-3xl font-bold sm:text-4xl" />
          <p className="text-[15px]">{w.en} · <span className="font-np">{w.np}</span></p>
          <p className="mt-1 font-semibold"><Bi en={MOUTH[w.face].en} np={MOUTH[w.face].np} /></p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button data-flip aria-pressed={on} onClick={() => show(k, !on)} className="btn btn-primary">{on ? '−' : '+'} <b lang="fr" className="font-display text-xl">{add}</b> <Bi en={on ? 'Take it away' : 'Add it'} np={on ? 'हटाउनुहोस्' : 'थप्नुहोस्'} /></button>
        <button data-both onClick={() => speakAll(pairs[k].map((x) => x.fr))} className="btn btn-secondary">🔊 <Bi en="Hear both" np="दुवै सुन्नुहोस्" /></button>
        <button onClick={() => speakAll(pairs[k].map((x) => x.fr), true)} aria-label="Hear both slowly" className="btn btn-secondary">🐢</button>
      </div>
    </div>
  )
}

/* ---------- All nose sounds on one board ---------- */
const BOARD: { face: Face; dev: string; spell: string; ex: Row; more: string[] }[] = [
  { face: 'on', dev: 'ओँ', spell: 'on · om', ex: ['bon', 'good', 'राम्रो'], more: ['maison', 'combien', 'station'] },
  { face: 'an', dev: 'आँ', spell: 'an · am · en · em', ex: ['blanc', 'white', 'सेतो'], more: ['chambre', 'vendredi', 'temps'] },
  { face: 'in', dev: 'एँ', spell: 'in · im · ain · ein · yn', ex: ['vin', 'wine', 'वाइन'], more: ['pain', 'simple', 'plein'] },
  { face: 'un', dev: 'अँ', spell: 'un · um', ex: ['un', 'one, a', 'एक'], more: ['lundi', 'brun', 'parfum'] },
]
export function NoseBoard() {
  return (
    <div data-noseboard className="my-5 rounded-2xl border-2 border-fr-blue p-3 sm:p-4">
      <h2 className="mb-3 font-display text-xl font-bold">👃 <Bi en="All the nose sounds" np="सबै नाके आवाज" /></h2>
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {BOARD.map((b) => (
          <div key={b.face} className="min-w-0 rounded-xl bg-fr-soft p-3 text-center">
            <button data-boardface={b.face} onClick={() => speak(b.ex[0])} aria-label={`Listen: ${b.ex[0]}`} className="w-full">
              <MouthFace face={b.face} className="h-24 w-full" />
              <span className="block font-np text-3xl font-bold text-fr-red">{b.dev}</span>
              <span lang="fr" className="block font-display text-lg font-bold">{b.spell}</span>
            </button>
            <div className="mt-2 flex flex-wrap justify-center gap-x-3 gap-y-1">{[b.ex[0], ...b.more].map((w) => <Fr key={w} fr={w} className="font-semibold text-fr-link" small="text-xs" />)}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <p className="rounded-xl bg-fr-soft p-3"><b lang="fr" className="font-display text-xl">ien</b> = य + एँ: <Fr fr="bien, chien, rien" className="font-semibold text-fr-link" under={false} /></p>
        <p className="rounded-xl bg-fr-soft p-3"><b lang="fr" className="font-display text-xl">oin</b> = व + एँ: <Fr fr="loin, coin, moins" className="font-semibold text-fr-link" under={false} /></p>
      </div>
      <div className="mt-3 rounded-xl bg-amber-400/20 p-3 text-center">
        <p className="text-sm font-semibold"><Bi en="Four mouths in one line. Say it every morning:" np="एउटै वाक्यमा चार मुख। हरेक बिहान भन्नुहोस्:" /></p>
        <Fr fr="un bon vin blanc" className="font-display text-3xl font-bold" />
        <p className="text-[15px]">a good white wine · <span className="font-np">एउटा राम्रो सेतो वाइन</span></p>
        <button onClick={() => speak('un bon vin blanc', true)} className="btn btn-ghost mt-1">🐢 <Bi en="Slowly" np="बिस्तारै" /></button>
      </div>
    </div>
  )
}
export const NoseText = ({ id }: { id: NoseId }) => <RevealText rows={NOSE[id].story} clean={plainNose} mark={(m) => <Marked m={m} />} icon="👃" show={{ en: 'Show the nose sounds', np: 'नाके आवाज देखाउनुहोस्' }} />

/* ---------- One question ---------- */
const NAME: Record<NoseId, Text> = { on: { en: 'the sound on (ओँ)', np: 'on (ओँ) आवाज' }, an: { en: 'the sound an (आँ)', np: 'an (आँ) आवाज' }, in: { en: 'the sound in (एँ)', np: 'in (एँ) आवाज' }, un: { en: 'the sound un (अँ)', np: 'un (अँ) आवाज' }, ien: { en: 'the sound ien (येँ)', np: 'ien (येँ) आवाज' }, oin: { en: 'the sound oin (वेँ)', np: 'oin (वेँ) आवाज' } }
const taskOf = (x: Item, id: NoseId): Text => x.question ?? ({
  mcq: { en: '', np: '' },
  nose: { en: 'Nose sound, or a real n / m?', np: 'नाके आवाज, कि साँचो न / म?' },
  hear: { en: 'Which one do you hear?', np: 'कुन सुनियो?' },
  gap: { en: 'Which letters are missing?', np: 'कुन अक्षर छुटेका छन्?' },
  tap: { en: `Tap every word with ${NAME[id].en}.`, np: `${NAME[id].np} भएका सबै शब्द थिच्नुहोस्।` },
  write: { en: 'Write what you hear.', np: 'सुनेको लेख्नुहोस्।' },
} satisfies Record<Kind, Text>)[x.kind]
const label = (o: string) => (o === 'nose' ? <>👃 <Bi en="nose sound" np="नाके आवाज" /></> : o === 'n' ? <>👅 <Bi en="a real n / m" np="साँचो न / म" /></> : <span>{o}</span>)
const playItem = (x: Item) => { if (x.say) speak(x.say) }
const MSG: Record<NoseGrade, { icon: string; en: string; np: string }> = {
  right: { icon: '✅', en: 'Correct!', np: 'सही!' },
  accent: { icon: '🟡', en: 'Right letters. Check the accent.', np: 'अक्षर ठिक छन्। accent हेर्नुहोस्।' },
  double: { icon: '🟡', en: 'Almost. Check the double letter.', np: 'झन्डै। दोहोरो अक्षर हेर्नुहोस्।' },
  heard: { icon: '👂', en: 'Good ear! The sound is right, but this word is spelled another way.', np: 'कान राम्रो! आवाज ठिक, तर यो शब्दको हिज्जे अर्कै छ।' },
  wrong: { icon: '❌', en: 'Not yet. Look at the reason.', np: 'अझै भएन। कारण हेर्नुहोस्।' },
}
const Solution = ({ item: x }: { item: Item }) => (
  <div data-solution className="space-y-1">
    {x.fr && <Fr fr={plainNose(x.fr)} className="text-2xl font-bold text-fr-link"><Marked m={x.fr} /></Fr>}
    {x.set && <div className="flex flex-wrap gap-x-6 gap-y-2">{x.set.map((w) => <Fr key={w} fr={w} className={`text-xl font-bold ${w === x.answer ? 'text-green-700 dark:text-green-400' : ''}`} />)}</div>}
    {x.en && <p className="text-[15px]">{x.en} · <span className="font-np">{x.np}</span></p>}
    {x.why && <div>💡 <BT t={x.why} /></div>}
  </div>
)

function Ask({ item, id, live, onNext }: { item: Item; id: NoseId; live: boolean; onNext: (r: Result<Item>) => void }) {
  const [given, setGiven] = useState('')
  const [checked, setChecked] = useState(false)
  const typed = item.kind === 'write'
  const mark: NoseGrade = typed ? gradeNose(given, item.answer) : given === item.answer ? 'right' : 'wrong'
  const finish = () => { setChecked(true); if (item.fr) speak(plainNose(item.fr)) }
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!given.trim()) return
    if (live && !checked) return finish()
    onNext({ item, ok: mark === 'right', given })
  }
  const choose = (o: string) => { if (checked) return; setGiven(o); if (live) finish() }
  const on = given ? given.split(',').map(Number) : []
  const tap = (i: number) => setGiven((on.includes(i) ? on.filter((x) => x !== i) : [...on, i]).sort((a, b) => a - b).join(','))
  return (
    <form onSubmit={submit} data-ask={item.kind} data-answer={item.answer}>
      <p className="mb-3 text-lg font-semibold"><BT t={taskOf(item, id)} /></p>
      {item.show && <><p lang="fr" className="mb-1 font-display text-4xl font-bold">{item.show}</p><p className="mb-4 text-fr-mute">{item.en} · <span className="font-np">{item.np}</span></p></>}
      {item.say && <div className="mb-4 flex flex-wrap gap-2"><button type="button" onClick={() => speak(item.say!)} className="btn btn-primary">🔊 <Bi en="Listen" np="सुन्नुहोस्" /></button><button type="button" onClick={() => speak(item.say!, true)} className="btn btn-secondary">🐢 <Bi en="Slowly" np="बिस्तारै" /></button></div>}
      {item.kind === 'tap' && (
        <div lang="fr" data-nopop className="flex flex-wrap gap-2">
          {tapWords(item.fr!).map((x, i) => <button key={i} type="button" data-tapword={i} disabled={checked} aria-pressed={on.includes(i)} onClick={() => tap(i)} className={`min-h-12 rounded-xl border-2 px-3 font-display text-xl font-bold sm:text-2xl ${checked && x.hit !== on.includes(i) ? 'animate-shake border-fr-red bg-fr-red/10' : on.includes(i) ? 'border-amber-500 bg-amber-400 text-amber-950' : 'border-fr-line hover:border-fr-blue'}`}>{x.w}</button>)}
        </div>
      )}
      {typed && <><FrInput name="nose" value={given} disabled={checked} onChange={(e) => setGiven(e.target.value)} aria-label="Write what you hear" /><AccentKeys disabled={checked} first="'" add={(c) => setGiven((g) => g + c)} /></>}
      {item.options.length > 0 && <Choices options={item.options} answer={item.answer} given={given} checked={checked} pick={choose} label={label} />}
      {checked && <div role="status" className="animate-slide-up mt-4 rounded-xl bg-fr-soft p-4"><p className="mb-2 font-semibold">{MSG[mark].icon} <BT t={MSG[mark]} /></p><Solution item={item} /></div>}
      {(!live || checked || !item.options.length) && <StepButton next={checked || !live} ready={!!given.trim()} />}
    </form>
  )
}

/* ---------- Activities and test ---------- */
const GAMES = [
  { id: 'nose', icon: '👃', en: 'Nose or real n?', np: 'नाक कि साँचो n?', t: { en: 'Look at the letter after the n or m. It decides.', np: 'n वा m पछिको अक्षर हेर्नुहोस्। त्यसैले तय गर्छ।' } },
  { id: 'hear', icon: '👂', en: 'Listen and choose', np: 'सुनेर छान्ने', t: { en: 'One small change in the mouth makes another word.', np: 'मुखको सानो फरकले अर्कै शब्द बन्छ।' } },
  { id: 'gap', icon: '🧲', en: 'n or m?', np: 'n कि m?', t: { en: 'b and p are magnets: they pull an m.', np: 'b र p चुम्बक हुन्: m तान्छन्।' } },
  { id: 'tap', icon: '🔎', en: 'Find the sound', np: 'आवाज खोज्ने', t: { en: 'Read the sentence in your head, then tap the words.', np: 'वाक्य मनमनै पढ्नुहोस्, अनि शब्द थिच्नुहोस्।' } },
  { id: 'write', icon: '✍️', en: 'Listen and write', np: 'सुनेर लेख्ने', t: { en: 'You hear one sound and write two letters.', np: 'एउटा आवाज सुनिन्छ, दुई अक्षर लेखिन्छ।' } },
  { id: 'read', icon: '🎙️', en: 'Read aloud', np: 'ठूलो स्वरमा पढ्ने', t: { en: 'Read, record yourself, then compare.', np: 'पढ्नुहोस्, रेकर्ड गर्नुहोस्, अनि दाँज्नुहोस्।' } },
] as const
const MAKE: Record<string, (id: NoseId) => Item[]> = { nose: (id) => noseItems(id, 8), hear: (id) => hearItems(id, 6), gap: (id) => gapItems(id, 8), tap: (id) => tapItems(id, 5), write: (id) => writeItems(id, 6) }
const Game = ({ id, make, done }: { id: NoseId; make: () => Item[]; done: Done }) => <Run live make={make} heard={playItem} ask={(x, next) => <Ask item={x} id={id} live onNext={next} />} onEnd={(r) => done(r.filter((x) => x.ok).length, r.length)} />

export function NoseGames({ id, storeKey }: { id: NoseId; storeKey: string }) {
  // In un, ien and oin the ending is the question, not n or m
  const games = NOSE[id].next ? GAMES : GAMES.map((g) => (g.id === 'gap' ? { ...g, icon: '🔚', en: 'Which ending?', np: 'कुन अन्त्य?', t: { en: 'Read the meaning. Is it a man or a woman, one or many?', np: 'अर्थ पढ्नुहोस्। पुरुष कि महिला, एक कि धेरै?' } } : g))
  return (
    <GameBoard games={games} storeKey={storeKey}>
      {(g, done) => (g in MAKE ? <Game key={g} id={id} make={() => MAKE[g](id)} done={done} /> : (
        <SelfCheck<Row> done={done} make={() => shuffle(NOSE[id].read).slice(0, 5)} prompt={(r) => plainNose(r[0])} play={(r, slow) => speak(plainNose(r[0]), slow)}
          answer={(r) => <><b lang="fr" className="text-2xl"><Marked m={r[0]} /></b><SoundText fr={plainNose(r[0])} className="block" /><span className="block text-[15px]">{r[1]} · <span className="font-np">{r[2]}</span></span></>}
          task={{ en: 'Find the nose sounds with your eyes, then read aloud.', np: 'पहिले आँखाले नाके आवाज खोज्नुहोस्, अनि ठूलो स्वरमा पढ्नुहोस्।' }} question={{ en: 'Did you say every nose sound without an n?', np: 'सबै नाके आवाज न नजोडी भन्नुभयो?' }} />
      ))}
    </GameBoard>
  )
}

export function NoseTest({ id, storeKey, onPass, practise }: { id: NoseId; storeKey: string; onPass: () => void; practise: ReactNode }) {
  const built = (x: Item, given: string) => { const on = given.split(','); return tapWords(x.fr!).filter((_, i) => on.includes(String(i))).map((y) => y.w).join(', ') }
  return <SkillTest storeKey={storeKey} make={() => testItems(id)} heard={playItem} ask={(x, next) => <Ask item={x} id={id} live={false} onNext={next} />} tags={NOSE_TAGS} tagOf={(x) => x.tag} onPass={onPass} practise={practise}
    passText={{ en: 'You passed. Your nose speaks French now!', np: 'उत्तीर्ण! अब तपाईंको नाकले फ्रेन्च बोल्छ!' }}
    miss={({ item, given }) => (
      <>
        <p className="text-[15px]"><BT t={taskOf(item, id)} />{item.show && <b lang="fr" className="block text-lg">{item.show}</b>}</p>
        <MissLine given={item.kind === 'tap' ? built(item, given) : label(given)} answer={item.kind === 'tap' ? built(item, item.answer) : label(item.answer)} />
        <Solution item={item} />
      </>
    )} />
}
