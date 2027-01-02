// The visual guide to linking: bridge cards for every kind of link, a word mixer, numbers,
// a traffic light (when to link), whole sentences and an ear test.
import { useState, type ReactNode } from 'react'
import { FIRSTS, LINK_GROUPS, LINK_QUIZ, LINK_SENTENCES, NUMBER_LINKS, SECONDS, TRAFFIC, type LinkKind, type WordLink } from '../data/links'
import { useStore } from '../lib/store'
import { speak } from '../lib/speech'
import { frToDev, frToSay } from '../lib/devanagari'
import { recognitionSupported } from '../lib/listen'
import { Bi } from '../lib/i18n'
import { BT, H2, Note, P } from './Doc'
import Quiz from './Quiz'
import SayCheck from './SayCheck'
import { Fr, SoundText } from './Sound'

const KIND: Record<LinkKind, { icon: string; en: string; np: string; tile: string; solid: string }> = {
  liaison: { icon: '😴➜😃', en: 'wakes up', np: 'ब्युँझिन्छ', tile: 'border-amber-500 bg-amber-500/10', solid: 'bg-amber-400 text-amber-950' },
  slide: { icon: '🛝', en: 'slides', np: 'सर्छ', tile: 'border-sky-500 bg-sky-500/10', solid: 'bg-sky-300 text-sky-950' },
  drop: { icon: '✂️', en: 'drops', np: 'हट्छ', tile: 'border-rose-500 bg-rose-500/10', solid: 'bg-rose-300 text-rose-950' },
  glide: { icon: '〰️', en: 'flows', np: 'बग्छ', tile: 'border-emerald-500 bg-emerald-500/10', solid: 'bg-emerald-300 text-emerald-950' },
}

const plain = (s: string) => s.replace(/[[\]]/g, '')
/** "le[s]" → le + highlighted s */
const mark = (s: string, cls: string) =>
  s.split(/(\[[^\]]*\])/).map((x, i) => (x.startsWith('[') ? <mark key={i} className={`rounded px-1 ${cls}`}>{x.slice(1, -1)}</mark> : <span key={i}>{x}</span>))

function Play({ text, slow, children, primary }: { text: string; slow?: boolean; children: ReactNode; primary?: boolean }) {
  const { prefs } = useStore()
  return (
    <button onClick={() => speak(text, slow ?? prefs.slow)} aria-label={`${slow ? 'Slow: ' : 'Listen: '}${text}`} className={`inline-flex min-h-10 items-center gap-1 rounded-lg px-3 text-sm font-semibold ${primary ? 'bg-fr-blue text-white' : 'bg-fr-soft'}`}>
      {children}
    </button>
  )
}

/** The sound shown on the bridge (rare links and slides depend on the marked letter) */
function bubble(l: WordLink) {
  if (l.kind !== 'slide' && l.sound !== '★') return l.sound
  const letter = l.a.match(/\[(\w+)/)?.[1] ?? ''
  return ({ f: 'v', c: 'k', ll: 'l', pt: 't' } as Record<string, string>)[letter] ?? letter
}

/** Word 1 ⌒sound⌒ word 2, then how it is said, in English and Nepali letters. */
export function BridgeRow({ link: l }: { link: WordLink }) {
  const k = KIND[l.kind]
  const both = l.written ?? `${plain(l.a)} ${l.b}`
  const { prefs } = useStore()
  const word = (text: string, body: ReactNode) => (
    <button lang="fr" onClick={() => speak(text, prefs.slow)} aria-label={`Listen: ${text}`} className={`rounded-xl border-2 px-3 py-2 font-display text-xl font-semibold ${k.tile}`}>{body}<SoundText fr={text} className="block font-sans text-sm" /></button>
  )
  return (
    <div className="rounded-xl border border-fr-line bg-surface p-4" data-bridge>
      <div className="flex flex-wrap items-end gap-y-3">
        {word(plain(l.a), mark(l.a, `${k.solid} ${l.kind === 'drop' ? 'line-through' : ''}`))}
        <span className="flex w-16 flex-col items-center" aria-hidden="true">
          <span className={`z-10 grid min-w-8 place-items-center rounded-full px-1.5 py-0.5 font-display text-lg font-bold ${k.solid}`}>{bubble(l)}</span>
          <svg viewBox="0 0 64 22" className="-mt-1 h-6 w-full"><path d="M2 20 Q32 -8 62 20" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
        </span>
        {word(l.b.replace(' ?', ''), l.b)}
        <span className="ml-3 pb-2 text-sm text-fr-mute">{k.icon} <Bi en={k.en} np={k.np} /></span>
      </div>
      {l.written && <div className="mt-2 text-sm"><Bi en="You write:" np="लेख्दा:" /> <b lang="fr" className="font-display text-lg">{l.written}</b></div>}
      <div className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-1">
        <span className="font-display text-xl font-bold">🗣 {mark(l.say, k.solid)}</span>
        <span className="font-np text-xl font-bold">{mark(l.dev, k.solid)}</span>
      </div>
      <div className="mt-1 text-sm">{l.en} · <span className="font-np">{l.np}</span></div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Play text={both} primary>🔗 <Bi en="Together" np="सँगै" /></Play>
        <Play text={both} slow>🐢 <Bi en="Slow" np="बिस्तारै" /></Play>
      </div>
    </div>
  )
}

function Combos() {
  const [id, setId] = useState(LINK_GROUPS[0].id)
  const g = LINK_GROUPS.find((x) => x.id === id)!
  return (
    <>
      <div className="my-4 flex flex-wrap gap-2" role="group" aria-label="Kind of link">
        {LINK_GROUPS.map((x) => (
          <button key={x.id} aria-pressed={x.id === id} onClick={() => setId(x.id)} className={`min-h-11 rounded-xl border-2 px-3 font-semibold ${x.id === id ? 'border-fr-blue bg-fr-blue text-white' : KIND[x.kind].tile}`}>{x.tab}</button>
        ))}
      </div>
      <h3 className="font-display text-xl font-bold"><BT t={g.title} /></h3>
      <P t={g.rule} />
      <div className="grid gap-3 lg:grid-cols-2">{g.links.map((l) => <BridgeRow key={l.a + l.b} link={l} />)}</div>
    </>
  )
}

/** six, huit, dix lose their last sound before a consonant */
const CLOSED: Record<string, string> = { six: 'see', huit: 'wee', dix: 'dee' }

export function Mixer() {
  const [a, setA] = useState(6)
  const [b, setB] = useState(0)
  const f = FIRSTS[a]
  const s = SECONDS[b]
  const noun = f.many ? s.many : s.one
  const links = s.type === 'vowel'
  const dev = !links && f.closed ? `${f.closed} ${frToDev(noun)}` : frToDev(`${f.w} ${noun}`)
  const boyfriend = f.w === 'petit' && s.one === 'ami'
  const np = boyfriend ? 'प्रेमी (केटा साथी)' : f.w === 'les' ? `${s.np}हरू` : `${f.np} ${s.np}`
  const chip = (on: boolean) => `min-h-11 rounded-xl border-2 px-3 font-display text-lg font-semibold ${on ? 'border-fr-blue bg-fr-blue text-white' : 'border-fr-line bg-surface'}`
  return (
    <div className="my-4 rounded-xl border border-fr-line p-4" data-mixer>
      <div className="eyebrow mb-2">1 · <Bi en="First word" np="पहिलो शब्द" /></div>
      <div className="flex flex-wrap gap-2">{FIRSTS.map((x, i) => <button key={x.w} lang="fr" aria-pressed={i === a} onClick={() => setA(i)} className={chip(i === a)}>{x.w}</button>)}</div>
      <div className="eyebrow mb-2 mt-4">2 · <Bi en="Second word" np="दोस्रो शब्द" /></div>
      <div className="flex flex-wrap gap-2">{SECONDS.map((x, i) => <button key={x.one} lang="fr" aria-pressed={i === b} onClick={() => setB(i)} className={chip(i === b)}>{f.many ? x.many : x.one}</button>)}</div>
      <div className="mt-5 rounded-xl bg-fr-soft p-4 text-center" aria-live="polite">
        <div lang="fr" className="flex flex-wrap items-center justify-center gap-2 font-display text-3xl font-bold">
          {f.w}
          <span className={`rounded-full px-3 py-1 text-xl ${links ? KIND.liaison.solid : 'bg-fr-line text-ink'}`}>{links ? `‿${f.sound}‿` : s.type === 'wall' ? '🧱' : '😴'}</span>
          {noun}
        </div>
        <div className="mt-2 text-2xl">🗣 <SoundText fr={`${f.w} ${noun}`} dev={dev} say={!links && f.closed ? `${CLOSED[f.w] ?? frToSay(f.w)} ${frToSay(noun)}` : undefined} /></div>
        <div className="text-sm">{boyfriend ? 'boyfriend' : `${f.en} ${s.en[f.many ? 1 : 0]}`} · <span className="font-np">{np}</span></div>
        <div className="mx-auto mt-3 max-w-md text-[15px]">
          <BT t={
            links ? { en: `"${noun}" starts with a vowel sound, so the last letter of "${f.w}" says "${f.sound}".`, np: `"${noun}" स्वर आवाजबाट सुरु हुन्छ, त्यसैले "${f.w}" को अन्तिम अक्षरले "${f.sound}" आवाज दिन्छ।` }
              : s.type === 'wall' ? { en: `The h of "héros" is a wall: silent, but nothing links across it.`, np: `"héros" को h पर्खाल हो: बोलिँदैन, तर यसलाई नाघेर केही जोडिँदैन।` }
                : { en: `"${noun}" starts with a consonant, so there is no link.`, np: `"${noun}" व्यञ्जनबाट सुरु हुन्छ, त्यसैले जोडिँदैन।` }
          } />
        </div>
        <div className="mt-3 flex justify-center gap-2">
          <Play text={`${f.w} ${noun}`} primary>🔗 <Bi en="Listen" np="सुन्नुहोस्" /></Play>
          <Play text={`${f.w} ${noun}`} slow>🐢 <Bi en="Slow" np="बिस्तारै" /></Play>
        </div>
      </div>
    </div>
  )
}

export function Numbers() {
  const { prefs } = useStore()
  const cell = (fr: string, dev: string) => (
    <td className="px-3 py-2">
      <button lang="fr" onClick={() => speak(fr, prefs.slow)} className="text-left font-semibold text-fr-link hover:underline">🔊 {fr}</button>
      <SoundText fr={fr} dev={dev} className="block text-sm" />
    </td>
  )
  return (
    <div className="my-4 overflow-x-auto rounded-lg border border-fr-line">
      <table className="w-full text-left sm:min-w-[26rem] max-sm:[&_:is(td,th)]:px-2">
        <thead className="bg-bar text-white"><tr><th className="px-3 py-2">#</th><th className="px-3 py-2"><Bi en="Sound" np="आवाज" /></th><th className="px-3 py-2">+ ans (<Bi en="years" np="वर्ष" />)</th><th className="px-3 py-2">+ heure(s) (<Bi en="o'clock" np="बजे" />)</th></tr></thead>
        <tbody>
          {NUMBER_LINKS.map(([n, sound, a, ad, h, hd]) => (
            <tr key={n} className="border-t border-fr-line even:bg-fr-soft/60">
              <td className="px-3 py-2 font-display text-xl font-bold">{n}</td>
              <td className="px-3 py-2"><span className={`rounded-full px-2.5 py-1 font-bold ${KIND[[4, 5, 7].includes(n) ? 'slide' : 'liaison'].solid}`}>{sound}</span></td>
              {cell(a, ad)}{cell(h, hd)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const LIGHT = { go: ['🟢', 'border-green-600 bg-green-600/5'], maybe: ['🟡', 'border-amber-500 bg-amber-500/5'], stop: ['🔴', 'border-red-500 bg-red-500/5'] } as const

export function Traffic() {
  const { prefs } = useStore()
  return (
    <div className="grid gap-3">
      {TRAFFIC.map((b) => (
        <div key={b.tone} className={`rounded-xl border-2 p-4 ${LIGHT[b.tone][1]}`}>
          <div className="mb-2 flex gap-2 font-bold"><span>{LIGHT[b.tone][0]}</span><BT t={b.title} /></div>
          <div className="grid gap-2 sm:grid-cols-2">
            {b.items.map(([fr, en, np]) => (
              <button key={fr} onClick={() => speak(fr.replace(/\(‿\)|✕|‿/g, ' ').replace(/\s+/g, ' '), prefs.slow)} className="rounded-lg bg-surface p-2 text-left">
                <span lang="fr" className="block font-display text-lg font-semibold">🔊 {fr}</span>
                <SoundText fr={fr.replace(/\(‿\)|✕/g, ' ')} className="block text-sm" />
                <span className="block text-sm text-fr-mute">{en}<span className="block font-np">{np}</span></span>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function Sentence({ row: [marked, dev, en, np] }: { row: (typeof LINK_SENTENCES)[number] }) {
  const fr = marked.replace(/\s*(\[\w+\]|\{\w+\})\s*/g, ' ')
  return (
    <div className="rounded-xl border border-fr-line bg-surface p-4">
      <div lang="fr" className="font-display text-xl font-semibold leading-10">
        {marked.split(/\s*(\[\w+\]|\{\w+\})\s*/).map((x, i) =>
          i % 2 ? <span key={i} className={`mx-1 rounded-full px-2 py-0.5 text-base font-bold ${KIND[x[0] === '[' ? 'liaison' : 'slide'].solid}`}>‿{x.slice(1, -1)}‿</span> : <span key={i}>{x.replace(' ?', '\u00a0?')}</span>)}
      </div>
      <div className="text-lg">🗣 <SoundText fr={fr} dev={dev} /></div>
      <div className="text-sm">{en} · <span className="font-np">{np}</span></div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Play text={fr} primary>🔊 <Bi en="Listen" np="सुन्नुहोस्" /></Play>
        <Play text={fr} slow>🐢 <Bi en="Slow" np="बिस्तारै" /></Play>
        {recognitionSupported() && <SayCheck text={fr} />}
      </div>
    </div>
  )
}

export default function LinkGuide() {
  return (
    <div data-link-guide>
      <H2 t={{ en: '🔗 Every way words link', np: '🔗 शब्द जोडिने सबै तरिका' }} />
      <P t={{ en: 'In French you do not say word, stop, word, stop. The words of one idea run together. There are four ways:', np: 'फ्रेन्चमा शब्द, रोक, शब्द, रोक भनिँदैन। एउटै विचारका शब्द सँगै बग्छन्। चार तरिका छन्:' }} />
      <div className="my-4 grid gap-3 sm:grid-cols-2">
        {([
          ['liaison', '1. A silent letter wakes up', '१. मौन अक्षर ब्युँझिन्छ', 'les‿amis'],
          ['slide', '2. A spoken letter slides over', '२. बोलिने अक्षर सर्छ', 'avec elle'],
          ['drop', '3. A small word drops its vowel', '३. सानो शब्दको स्वर हट्छ', "l'ami"],
          ['glide', '4. Two vowels flow, no stop', '४. दुई स्वर नरोकिई बग्छन्', 'tu as'],
        ] as const).map(([k, en, np, ex]) => (
          <div key={k} className={`rounded-xl border-2 p-3 ${KIND[k].tile}`}>
            <div className="text-2xl" aria-hidden="true">{KIND[k].icon}</div>
            <div className="font-semibold"><BT t={{ en, np }} /></div>
            <div className="mt-1"><Fr fr={ex} className="font-display text-xl font-bold" /></div>
          </div>
        ))}
      </div>
      <P t={{ en: 'Choose a colour group. The bubble on the bridge is the sound you hear. The coloured syllable is where it lands. Tap a word to hear it alone, then press "Together".', np: 'रङको समूह छान्नुहोस्। पुलमाथिको गोलो = सुनिने आवाज। रङ्गिएको अक्षर = त्यो आवाज पुग्ने ठाउँ। शब्द थिचेर एक्लै सुन्नुहोस्, अनि "सँगै" थिच्नुहोस्।' }} />
      <Combos />

      <H2 t={{ en: '🧪 Mix any two words', np: '🧪 कुनै दुई शब्द मिसाउनुहोस्' }} />
      <P t={{ en: 'Pick a first word and a second word. See at once if they link, which sound appears, and why.', np: 'पहिलो र दोस्रो शब्द छान्नुहोस्। जोडिन्छ कि जोडिँदैन, कुन आवाज आउँछ र किन, तुरुन्त हेर्नुहोस्।' }} />
      <Mixer />

      <H2 t={{ en: '🔢 Numbers with years and hours', np: '🔢 अंकसँग वर्ष र बजे' }} />
      <P t={{ en: 'You use these every day for your age and the time. Read down the sound column and say each one.', np: 'उमेर र समयका लागि हरेक दिन चाहिन्छ। आवाजको स्तम्भ हेर्दै एक-एक भन्नुहोस्।' }} />
      <Numbers />

      <H2 t={{ en: '🚦 When do I link?', np: '🚦 कहिले जोड्ने?' }} />
      <P t={{ en: 'First check: does the next word start with a vowel sound (a, e, i, o, u, y, or silent h)? If not, no link. If yes, look at the light.', np: 'पहिले हेर्नुहोस्: अर्को शब्द स्वर आवाज (a, e, i, o, u, y वा मौन h) बाट सुरु हुन्छ? हुँदैन भने जोड छैन। हुन्छ भने बत्ती हेर्नुहोस्।' }} />
      <Traffic />

      <H2 t={{ en: '🌊 Links inside real sentences', np: '🌊 साँचो वाक्यमा जोड' }} />
      <div className="grid gap-3">{LINK_SENTENCES.map((r) => <Sentence key={r[0]} row={r} />)}</div>
      <Note tone="tip" label={<Bi en="How to train" np="कसरी अभ्यास गर्ने" />}>
        <BT t={{ en: 'Build from the end: "heures", then "dix‿heures", then "à dix‿heures", then the whole sentence. Slow first, normal speed after.', np: 'पछाडिबाट बनाउनुहोस्: "heures", अनि "dix‿heures", अनि "à dix‿heures", अनि पूरा वाक्य। पहिले बिस्तारै, पछि सामान्य गति।' }} />
      </Note>

      <H2 t={{ en: '👂 Ear test: which link do you hear?', np: '👂 कान जाँच: कुन जोड सुनियो?' }} />
      <Quiz lessonId="lv-a1-sons-links" questions={LINK_QUIZ} />
    </div>
  )
}
