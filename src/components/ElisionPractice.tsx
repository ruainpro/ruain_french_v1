// "Contractions (élision)": the crash machine, a reading text, six practice activities and a 20-question test.
import { useState, type FormEvent, type ReactNode } from 'react'
import type { Row } from '../data/levels/types'
import { COMBOS, ELISION_TAGS, READ, STORY, type Combo } from '../data/units/elision'
import { clean, cutItems, gradeElision, hearItems, hideItems, judgeItems, RIGHT, testItems, writeItems, WRONG, type ElisionGrade, type Item, type Kind } from '../lib/elision'
import { Bi } from '../lib/i18n'
import { speak } from '../lib/speech'
import { shuffle } from '../lib/spelling'
import { BT } from './Doc'
import MeetBox from './MeetBox'
import { AccentKeys, Choices, FrInput, GameBoard, MissLine, RevealText, Run, SelfCheck, SkillTest, StepButton, type Done, type Result } from './PracticeKit'
import { SoundText } from './Sound'

/** « l{e}'ami »: the hidden vowel, small and crossed out */
const Marked = ({ m }: { m: string }) => m.split(/(\{[^}]*\})/).filter(Boolean).map((p, i) => (p[0] === '{' ? <span key={i} data-hidden className="align-super text-[0.65em] text-fr-red line-through">{p.slice(1, -1)}</span> : <span key={i}>{p}</span>))

/* ---------- The crash machine ---------- */
const lastWord = (c: Combo) => { const w = c.a.split(' ').at(-1)!; return w.endsWith('que') ? 'que' : w }
const CUT = ['je', 'me', 'te', 'se', 'le', 'la', 'ce', 'de', 'ne', 'que', 'si']
const STAY = ['tu', 'qui', 'elle', 'une', 'ma', 'ta', 'sa']
const combosOf = (w: string) => { const all = COMBOS.filter((c) => lastWord(c) === w); return [...all.filter((c) => c.kind === 'cut'), ...all.filter((c) => c.kind !== 'cut')] }
const OUTCOME: Record<Combo['kind'], { icon: string; en: string; np: string }> = {
  cut: { icon: '✂️', en: 'Cut! The apostrophe takes the place of the vowel.', np: 'काटियो! स्वरको ठाउँमा apostrophe।' },
  keep: { icon: '✋', en: 'No cut. Both words stay whole.', np: 'काटिँदैन। दुवै शब्द पूरै रहन्छन्।' },
  swap: { icon: '🔄', en: 'No apostrophe. The small word changes.', np: 'apostrophe होइन। सानो शब्द नै बदलिन्छ।' },
}
/** Pick a small word, let it meet the next one, and see what happens */
export function CrashMachine() {
  const [word, setWord] = useState('le')
  const [n, setN] = useState(0)
  const list = combosOf(word)
  const c = list[n]
  const pick = (w: string, k = 0) => { setWord(w); setN(k) }
  const row = (ws: string[], color: string) => <div className="flex flex-wrap gap-2">{ws.map((w) => <button key={w} lang="fr" data-small={w} aria-pressed={w === word} onClick={() => { pick(w); speak(w) }} className={`min-h-11 rounded-xl border-2 px-3 font-display text-xl font-bold ${w === word ? 'border-fr-blue bg-fr-blue text-white' : color}`}>{w}</button>)}</div>
  return (
    <div data-crash className="my-4 space-y-3">
      <p className="font-semibold">✂️ <Bi en="These can lose their vowel" np="यिनको स्वर हट्न सक्छ" /></p>{row(CUT, 'border-green-600 bg-green-600/10')}
      <p className="font-semibold">✋ <Bi en="These never take an apostrophe" np="यिनमा apostrophe कहिल्यै लाग्दैन" /></p>{row(STAY, 'border-fr-line bg-fr-soft')}
      <MeetBox key={c.out} a={c.a} b={c.b} out={c.out} kind={c.kind} between="🚗💨" button={{ icon: '💥', t: { en: 'Let them meet', np: 'भेटाउनुहोस्' } }} count={`${n + 1}/${list.length}`} next={() => pick(word, (n + 1) % list.length)}>
        <p>{c.en} · <span className="font-np">{c.np}</span></p>
        <p className="font-semibold">{OUTCOME[c.kind].icon} <BT t={OUTCOME[c.kind]} /></p>
        <div className="text-[15px] text-fr-mute"><BT t={c.why} /></div>
      </MeetBox>
    </div>
  )
}

/** Read a short text aloud, then show the vowels that are hiding */
export const ElisionText = () => <RevealText rows={STORY} clean={clean} mark={(m) => <Marked m={m} />} show={{ en: 'Show the hidden vowels', np: 'लुकेका स्वर देखाउनुहोस्' }} />

/* ---------- One question ---------- */
const NP: Record<string, string> = { [RIGHT]: 'सही', [WRONG]: 'गलत' }
const label = (o: string) => (NP[o] ? <Bi en={o} np={NP[o]} /> : <span lang="fr">{o}</span>)
const TASK: Record<Kind, { en: string; np: string }> = {
  mcq: { en: '', np: '' },
  cut: { en: 'Join the two words. Which one is correct?', np: 'दुई शब्द जोड्नुहोस्। कुन सही?' },
  hide: { en: 'Which full word is hiding before the apostrophe?', np: 'apostrophe अघि कुन पूरा शब्द लुकेको छ?' },
  hear: { en: 'Which one do you hear?', np: 'कुन सुनियो?' },
  judge: { en: 'Is this sentence written correctly?', np: 'यो वाक्य सही लेखिएको छ?' },
  write: { en: 'Join the two words. Write the result.', np: 'दुई शब्द जोडेर लेख्नुहोस्।' },
}
const taskOf = (x: Item) => x.question ?? TASK[x.kind]
const playItem = (x: Item) => { if (x.say) speak(x.say) }
const MSG: Record<ElisionGrade, { icon: string; en: string; np: string }> = {
  right: { icon: '✅', en: 'Correct!', np: 'सही!' },
  accent: { icon: '🟡', en: 'The cut is right. Check the accent.', np: 'काटेको ठिक छ। accent हेर्नुहोस्।' },
  double: { icon: '🟡', en: 'Almost. Check the double letter.', np: 'झन्डै। दोहोरो अक्षर हेर्नुहोस्।' },
  mark: { icon: '🟡', en: 'Right letters. Check the apostrophe and the spaces.', np: 'अक्षर ठिक छन्। apostrophe र खाली ठाउँ हेर्नुहोस्।' },
  crash: { icon: '💥', en: 'The two vowels still crash. Something must change.', np: 'दुई स्वर अझै ठोक्किँदै छन्। केही बदल्नुपर्छ।' },
  over: { icon: '✋', en: 'This word refuses the cut.', np: 'यो शब्दले काट्न दिँदैन।' },
  wrong: { icon: '❌', en: 'Not yet. Look at the reason.', np: 'अझै भएन। कारण हेर्नुहोस्।' },
}
/** The right French with its sound and meaning, and the reason */
const Solution = ({ item: x }: { item: Item }) => (
  <div data-solution className="space-y-1">
    {x.fr && <button type="button" onClick={() => speak(x.fr!)} className="block text-left"><b lang="fr" className="text-2xl text-fr-link">🔊 {x.fr}</b> <SoundText fr={x.fr} /></button>}
    {x.en && x.kind !== 'hear' && <p className="text-[15px]">{x.en} · <span className="font-np">{x.np}</span></p>}
    {x.why && <div>💡 <BT t={x.why} /></div>}
  </div>
)

function Ask({ item, live, onNext }: { item: Item; live: boolean; onNext: (r: Result<Item>) => void }) {
  const [given, setGiven] = useState('')
  const [checked, setChecked] = useState(false)
  const typed = item.kind === 'write'
  const mark: ElisionGrade = typed ? gradeElision(given, item.combo!) : given === item.answer ? 'right' : 'wrong'
  const ready = !!given.trim()
  const finish = () => { setChecked(true); if (item.fr && item.kind !== 'hear') speak(item.fr) }
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!ready) return
    if (live && !checked) return finish()
    onNext({ item, ok: mark === 'right', given })
  }
  const choose = (o: string) => { if (checked) return; setGiven(o); if (live) finish() }
  return (
    <form onSubmit={submit} data-ask={item.kind} data-answer={item.answer}>
      <p className="mb-3 text-lg font-semibold"><BT t={taskOf(item)} /></p>
      {item.show && <p lang="fr" data-show-fr className={`mb-1 font-display font-bold ${item.kind === 'judge' ? 'text-2xl sm:text-3xl' : 'text-4xl'}`}>{item.show}</p>}
      {item.show && <p className="mb-4 text-fr-mute">{item.en} · <span className="font-np">{item.np}</span></p>}
      {item.say && <div className="mb-4 flex flex-wrap gap-2"><button type="button" onClick={() => speak(item.say!)} className="btn btn-primary">🔊 <Bi en="Listen" np="सुन्नुहोस्" /></button><button type="button" onClick={() => speak(item.say!, true)} className="btn btn-secondary">🐢 <Bi en="Slowly" np="बिस्तारै" /></button></div>}
      {typed
        ? <><FrInput name="joined" value={given} disabled={checked} onChange={(e) => setGiven(e.target.value)} aria-label="Write the result" /><AccentKeys first="'" disabled={checked} add={(c) => setGiven((g) => g + c)} /></>
        : <Choices options={item.options} answer={item.answer} given={given} checked={checked} pick={choose} label={label} />}
      {checked && <div role="status" className="animate-slide-up mt-4 rounded-xl bg-fr-soft p-4"><p className="mb-2 font-semibold">{MSG[mark].icon} <BT t={MSG[mark]} /></p><Solution item={item} /></div>}
      {(!live || checked || typed) && <StepButton next={checked || !live} ready={ready} />}
    </form>
  )
}

/* ---------- Activities and test ---------- */
const Game = ({ make, done }: { make: () => Item[]; done: Done }) => <Run live make={make} heard={playItem} ask={(x, next) => <Ask item={x} live onNext={next} />} onEnd={(r) => done(r.filter((x) => x.ok).length, r.length)} />
const GAMES = [
  { id: 'cut', icon: '✂️', en: 'Cut or keep?', np: 'काट्ने कि राख्ने?', t: { en: 'Two words meet. Cut the vowel only when French does.', np: 'दुई शब्द भेटिन्छन्। फ्रेन्चले काट्ने ठाउँमा मात्र काट्नुहोस्।' } },
  { id: 'hide', icon: '🕵️', en: 'Who is hiding?', np: 'को लुकेको छ?', t: { en: "Find the full word behind l', d', qu' …", np: "l', d', qu' … पछाडिको पूरा शब्द खोज्नुहोस्।" } },
  { id: 'hear', icon: '👂', en: 'Listen and choose', np: 'सुनेर छान्ने', t: { en: 'One small sound changes the meaning: j’aime, je l’aime.', np: 'एउटा सानो आवाजले अर्थ बदल्छ: j’aime, je l’aime।' } },
  { id: 'judge', icon: '🐞', en: 'Right or wrong?', np: 'सही कि गलत?', t: { en: 'Read like an examiner. Look before every vowel.', np: 'परीक्षकजस्तै पढ्नुहोस्। हरेक स्वरको अगाडि हेर्नुहोस्।' } },
  { id: 'write', icon: '✍️', en: 'Join and write', np: 'जोडेर लेख्ने', t: { en: 'Type the result. No space after the apostrophe.', np: 'नतिजा टाइप गर्नुहोस्। apostrophe पछि खाली ठाउँ हुँदैन।' } },
  { id: 'read', icon: '🎙️', en: 'Read aloud', np: 'ठूलो स्वरमा पढ्ने', t: { en: 'Read a sentence without stopping at the apostrophes.', np: 'apostrophe मा नरोकी वाक्य पढ्नुहोस्।' } },
] as const
const MAKE: Record<string, () => Item[]> = { cut: () => cutItems(8), hide: () => hideItems(6), hear: () => hearItems(6), judge: () => judgeItems(8), write: () => writeItems(6) }
export function ElisionGames({ storeKey }: { storeKey: string }) {
  return (
    <GameBoard games={GAMES} storeKey={storeKey}>
      {(g, done) => (g in MAKE ? <Game key={g} make={MAKE[g]} done={done} /> : (
        <SelfCheck<Row> done={done} make={() => shuffle(READ).slice(0, 5)} prompt={(r) => clean(r[0])} play={(r, slow) => speak(clean(r[0]), slow)}
          answer={(r) => <><b lang="fr" className="text-2xl"><Marked m={r[0]} /></b><SoundText fr={clean(r[0])} className="block" /><span className="block text-[15px]">{r[1]} · <span className="font-np">{r[2]}</span></span></>}
          task={{ en: 'Read it aloud first, in one breath.', np: 'पहिले एकै सासमा ठूलो स्वरमा पढ्नुहोस्।' }} question={{ en: 'Did you join the words without a pause?', np: 'नरोकी शब्द जोड्नुभयो?' }} />
      ))}
    </GameBoard>
  )
}

export function ElisionTest({ storeKey, onPass, practise }: { storeKey: string; onPass: () => void; practise: ReactNode }) {
  return <SkillTest storeKey={storeKey} make={testItems} heard={playItem} ask={(x, next) => <Ask item={x} live={false} onNext={next} />} tags={ELISION_TAGS} tagOf={(x) => x.tag} onPass={onPass} practise={practise}
    passText={{ en: 'You passed. You know when to cut, and when not to!', np: 'उत्तीर्ण! कहिले काट्ने, कहिले नकाट्ने तपाईंलाई थाहा छ!' }}
    miss={({ item, given }) => (
      <>
        <p className="text-[15px]"><BT t={taskOf(item)} />{item.show && <b lang="fr" className="block text-lg">{item.show}</b>}</p>
        <MissLine given={label(given)} answer={label(item.answer)} />
        <Solution item={item} />
      </>
    )} />
}
