// Writing practice for any list of words: write the French, write the meaning, listen and write, and add your own similar words.
// Own words are saved in My learning (one "Words" item per list) and come back in the three exercises.
import { useMemo, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import type { Row } from '../data/levels/types'
import { plainWord } from '../data/wordSets'
import { checkFrench } from '../lib/frenchCheck'
import { Bi } from '../lib/i18n'
import { linesOf, type Line } from '../lib/my'
import { speak, speakAll } from '../lib/speech'
import { shuffle } from '../lib/spelling'
import { useStore } from '../lib/store'
import { useMy } from '../lib/useMy'
import { dictionary, fitOf, fits, ideas, meaningOk, wordKey, type Fit } from '../lib/writeWords'
import { BT } from './Doc'
import { AccentKeys, FrInput, Run, type Result } from './PracticeKit'
import { Fr, spoken } from './Sound'
import { compareWords, type Mark } from './TypeCheck'

const MODES = [
  { id: 'fr', icon: '✍️', en: 'Write the French', np: 'फ्रेन्च लेख्ने' },
  { id: 'mean', icon: '💡', en: 'Write the meaning', np: 'अर्थ लेख्ने' },
  { id: 'hear', icon: '🎧', en: 'Listen and write', np: 'सुनेर लेख्ने' },
  { id: 'mine', icon: '➕', en: 'My similar words', np: 'मेरा मिल्दा शब्द' },
] as const
type Mode = (typeof MODES)[number]['id']
const ROUND = 8
const MARK: Record<Mark['s'], string> = { ok: 'text-green-700 dark:text-green-400', accent: 'text-amber-700 dark:text-amber-400', missing: 'text-fr-red underline', extra: 'text-fr-mute line-through' }
const field = 'mt-1 w-full rounded-lg border border-fr-line bg-surface px-3 py-3 text-lg font-normal outline-none focus:border-fr-blue'

const Answer = ({ l }: { l: Line }) => <div data-answer className="mt-3 rounded-xl bg-fr-soft p-3"><Fr fr={l.fr} className="break-words font-display text-2xl font-bold" /><p className="mt-1">{l.en}{l.np && <> · <span className="font-np">{l.np}</span></>}</p></div>

const WHERE = { any: { en: 'with', np: '' }, start: { en: 'starting with', np: 'सुरुमा ' }, end: { en: 'ending in', np: 'अन्त्यमा ' }, whole: { en: 'with the word', np: 'छुट्टै शब्द ' } }

/** « le cadeau » → « l_ c_____ » */
const hint = (fr: string) => fr.replace(/[\p{L}]+/gu, (w) => w[0] + '_'.repeat(w.length - 1))

/** One written question: French from the meaning, the meaning from French, or French by ear */
export function Ask({ l, mode, next }: { l: Line; mode: Exclude<Mode, 'mine'>; next: (r: Result<Line>) => void }) {
  const [text, setText] = useState('')
  const [checked, setChecked] = useState(false)
  const [help, setHelp] = useState(false)
  const french = mode !== 'mean'
  const marks = compareWords(text, l.fr)
  const good = french ? marks.length > 0 && marks.every((m) => m.s === 'ok' || m.s === 'accent') : meaningOk(text, l.en, l.np)
  const accent = french && good && marks.some((m) => m.s === 'accent')
  const go = (ok: boolean) => next({ item: l, ok, given: text })
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (checked) return go(good)
    if (!text.trim()) return
    setChecked(true)
    speak(spoken(l.fr))
  }
  return (
    <form onSubmit={submit} data-ask={l.fr}>
      {mode === 'fr' && <p className="mb-3 text-2xl font-bold">{l.en}{l.np && <span className="block font-np text-xl font-semibold text-fr-mute">{l.np}</span>}</p>}
      {mode === 'mean' && <div className="mb-3"><Fr fr={l.fr} className="break-words font-display text-3xl font-bold" /></div>}
      {mode === 'hear' && <div className="mb-3 flex gap-2"><button type="button" data-listen onClick={() => speak(spoken(l.fr))} className="btn btn-secondary">🔊 <Bi en="Listen" np="सुन्नुहोस्" /></button><button type="button" aria-label="Listen slowly" onClick={() => speak(spoken(l.fr), true)} className="btn btn-secondary">🐢</button></div>}
      {french
        ? <><FrInput name="write" lang="fr" value={text} readOnly={checked} onChange={(e) => setText(e.target.value)} aria-label="Write in French" placeholder="Écrivez en français…" />{!checked && <AccentKeys add={(c) => setText(text + c)} first="'" />}</>
        : <input name="write" value={text} readOnly={checked} onChange={(e) => setText(e.target.value)} autoComplete="off" aria-label="Write the meaning" placeholder="English वा नेपाली" className={field} />}
      {!checked ? (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button data-check disabled={!text.trim()} className="btn btn-primary disabled:opacity-40"><Bi en="Check" np="जाँच्नुहोस्" /></button>
          {french && (help ? <span data-hint lang="fr" className="font-mono text-lg tracking-widest">{hint(l.fr)}</span> : <button type="button" onClick={() => setHelp(true)} className="btn btn-ghost">💡 <Bi en="Hint" np="सङ्केत" /></button>)}
          <button type="button" data-skip onClick={() => setChecked(true)} className="btn btn-ghost"><Bi en="I don't know" np="थाहा छैन" /></button>
        </div>
      ) : (
        <div role="status" className="animate-slide-up">
          <p data-verdict={good ? 'ok' : 'no'} className="mt-3 font-semibold">
            {good ? <>✅ {accent ? <Bi en="Right word. Look at the accents in orange." np="शब्द ठिक छ। सुन्तला रङका accent हेर्नुहोस्।" /> : <Bi en="Correct!" np="ठिक!" />}</>
              : french ? <>❌ <Bi en="Not yet. Red is missing, grey is extra." np="अझै भएन। रातो छुटेको, खैरो बढी।" /></>
              : <>🤔 <Bi en="Compare your meaning with ours." np="आफ्नो अर्थ हाम्रोसँग दाँज्नुहोस्।" /></>}
          </p>
          {french && !!text.trim() && <p lang="fr" className="mt-2 flex flex-wrap gap-x-2 text-xl font-bold">{marks.map((m, n) => <span key={n} className={MARK[m.s]}>{m.w}</span>)}</p>}
          <Answer l={l} />
          <div className="mt-4 flex flex-wrap gap-2">
            <button data-next className="btn btn-primary"><Bi en="Next" np="अर्को" /> ❯</button>
            {!french && !good && !!text.trim() && <button type="button" data-same onClick={() => go(true)} className="btn btn-secondary">👍 <Bi en="Mine means the same" np="मेरो अर्थ उही हो" /></button>}
          </div>
        </div>
      )}
    </form>
  )
}

function Drill({ all, mode, star }: { all: Line[]; mode: Exclude<Mode, 'mine'>; star: () => void }) {
  const [round, setRound] = useState<{ n: number; only?: Line[] }>({ n: 0 })
  return (
    <Run<Line>
      key={round.n} live={false} make={() => shuffle(round.only ?? all).slice(0, ROUND)} ask={(l, next) => <Ask l={l} mode={mode} next={next} />}
      heard={mode === 'hear' ? (l) => speak(spoken(l.fr)) : undefined}
      onEnd={(r) => { if (!round.only && r.length > 1 && r.filter((x) => x.ok).length / r.length >= 0.8) star() }}
      end={(r) => {
        const missed = r.filter((x) => !x.ok).map((x) => x.item)
        return (
          <div data-score className="animate-pop text-center">
            <div className="text-5xl" aria-hidden="true">{missed.length ? '💪' : '🏆'}</div>
            <p className="my-2 font-display text-3xl font-bold">{r.length - missed.length} / {r.length}</p>
            {missed.length > 0 && <div className="mx-auto max-w-md text-left">{missed.map((l) => <Answer key={l.fr} l={l} />)}</div>}
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {missed.length > 0 && <button type="button" data-missed onClick={() => setRound({ n: round.n + 1, only: missed })} className="btn btn-primary">🔁 <Bi en="Write these again" np="यी फेरि लेख्नुहोस्" /></button>}
              <button type="button" data-again onClick={() => setRound({ n: round.n + 1 })} className={`btn ${missed.length ? 'btn-secondary' : 'btn-primary'}`}><Bi en="New round" np="नयाँ राउन्ड" /></button>
            </div>
          </div>
        )
      }}
    />
  )
}

function Mine({ mine, save, fit, used, section }: { mine: Line[]; save: (l: Line[]) => void; fit: Fit; used: string[]; section: string }) {
  const [fr, setFr] = useState('')
  const [mean, setMean] = useState('')
  const [idea, setIdea] = useState<Line | null>(null)
  const word = fr.replace(/[=|\t]/g, ' ').replace(/\s+/g, ' ').trim()
  const long = word.split(' ').length > 2
  const known = word.length > 1 ? dictionary().get(wordKey(word)) : undefined
  const verdict = word ? fits(word, fit) : 'ok'
  const twice = mine.some((l) => wordKey(l.fr) === wordKey(word))
  const accent = known && !long && word.toLowerCase().replace(/^(?:les?|la|une?|des) |^l'/, '') !== known.fr.toLowerCase().replace(/^(?:les?|la|une?|des) |^l'/, '')
  const issue = long ? checkFrench(word).find((x) => x.fix) : undefined
  const pool = useMemo(() => shuffle(ideas(fit, used)).slice(0, 30), [fit, used])
  const fill = (l: Line) => { setFr(l.fr); setMean([l.en, l.np].filter(Boolean).join(' = ')) }
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!word || !mean.trim() || twice) return
    const typed = mean.split(/\s*[=|]\s*/).map((x) => x.replace(/\t/g, ' ').trim()).filter(Boolean)
    const isNp = (s: string) => /[\u0900-\u097f]/.test(s)
    // One meaning is enough; the other language is added when the site knows the word
    const same = known && meaningOk(typed.join(', '), known.en, known.np) ? known : undefined
    save([...mine, { fr: word, en: typed.find((x) => !isNp(x)) ?? same?.en ?? '', np: typed.find(isNp) ?? same?.np ?? '' }])
    speak(spoken(word))
    setFr(''); setMean(''); setIdea(null)
  }
  return (
    <div data-mine>
      <p className="mb-3"><BT t={fit.letters.length
        ? { en: `Write other French words ${WHERE[fit.place].en} « ${fit.letters.join(' · ')} ». The site checks the letters as you type.`, np: `${WHERE[fit.place].np}« ${fit.letters.join(' · ')} » भएका अरू फ्रेन्च शब्द लेख्नुहोस्। लेख्दै गर्दा अक्षर जाँचिन्छ।` }
        : { en: 'Write other French words or short sentences of the same kind, with their meaning.', np: 'यस्तै अरू फ्रेन्च शब्द वा छोटा वाक्य अर्थसहित लेख्नुहोस्।' }} /></p>
      <form onSubmit={submit}>
        <label className="block font-semibold">🇫🇷 <Bi en="French" np="फ्रेन्च" /><FrInput name="mine-fr" lang="fr" maxLength={120} value={fr} onChange={(e) => setFr(e.target.value)} placeholder="le mot…" /></label>
        <AccentKeys add={(c) => setFr(fr + c)} first="'" />
        {word.length > 1 && (
          <div role="status" data-fit={verdict} className="mt-3 space-y-2">
            {fit.letters.length > 0 && <p className="font-semibold">{verdict === 'ok' ? <>✅ {fit.says.length ? <Bi en="Right letters and right sound." np="अक्षर पनि, आवाज पनि मिल्यो।" /> : <Bi en="The letters are there. Listen: is it the same rule?" np="अक्षर छन्। सुन्नुहोस्: नियम उही हो?" />}</> : verdict === 'sound' ? <>⚠️ <Bi en="The letters are there, but the sound looks different. Listen first." np="अक्षर छन्, तर आवाज फरक देखिन्छ। पहिले सुन्नुहोस्।" /></> : <>✏️ <Bi en={`No « ${fit.letters.join(' · ')} » in it yet.`} np={`यसमा अझै « ${fit.letters.join(' · ')} » छैन।`} /></>}</p>}
            <Fr fr={word} className="break-words font-display text-xl font-bold" />
            {known ? (
              <p data-known className="flex flex-wrap items-center gap-2">📖 <span>{accent && <><b lang="fr">{known.fr}</b> = </>}{known.en} · <span className="font-np">{known.np}</span></span><button type="button" data-use onClick={() => fill(accent ? known : { ...known, fr: word })} className="btn btn-secondary !min-h-10 !py-1 text-sm"><Bi en="Use this" np="यही राख्नुहोस्" /></button></p>
            ) : !long && verdict !== 'letters' && (
              <p data-unknown className="text-[15px]"><Bi en="This word is not on the site, so check the spelling and meaning:" np="यो शब्द साइटमा छैन, त्यसैले हिज्जे र अर्थ जाँच्नुहोस्:" /> <a href={`https://www.wordreference.com/fren/${encodeURIComponent(word.replace(/^(?:les?|la|une?|des) |^l['’]/i, ''))}`} target="_blank" rel="noreferrer" className="font-semibold text-fr-link underline"><Bi en="open a dictionary" np="शब्दकोश खोल्नुहोस्" /> ↗</a></p>
            )}
            {issue?.fix && <p data-issue>💡 <s lang="fr">{issue.find}</s> → <b lang="fr">{issue.fix}</b> · <BT t={issue} /></p>}
          </div>
        )}
        <label className="mt-3 block font-semibold">💬 <Bi en="Meaning, in English or Nepali" np="अर्थ, अंग्रेजी वा नेपालीमा" /><input name="mine-mean" value={mean} maxLength={160} onChange={(e) => setMean(e.target.value)} autoComplete="off" placeholder="cake = केक" className={field} /></label>
        <div className="mt-4 flex flex-wrap gap-2">
          <button data-save disabled={!word || !mean.trim() || twice} className="btn btn-primary disabled:opacity-40">➕ <Bi en="Save my word" np="मेरो शब्द राख्नुहोस्" /></button>
          {pool.length > 0 && <button type="button" data-idea onClick={() => setIdea(pool[(pool.indexOf(idea!) + 1) % pool.length])} className="btn btn-secondary">💡 <Bi en="Give me an idea" np="सुझाव दिनुहोस्" /></button>}
        </div>
        {twice && <p className="mt-2"><Bi en="You already saved this word." np="यो शब्द राखिसक्नुभयो।" /></p>}
        {idea && !word && <p data-ideatext className="animate-slide-up mt-3 rounded-xl bg-fr-soft p-3"><Bi en="Can you write this word in French?" np="यो शब्द फ्रेन्चमा लेख्न सक्नुहुन्छ?" /> <b>{idea.en}</b> · <b className="font-np">{idea.np}</b> <button type="button" data-showidea onClick={() => { fill(idea); speak(spoken(idea.fr)) }} className="btn btn-ghost !min-h-10 !py-1 text-sm">👀 <Bi en="Show it" np="देखाउनुहोस्" /></button></p>}
      </form>
      {mine.length > 0 && (
        <>
          <h4 className="mb-2 mt-6 font-display text-lg font-bold">📒 <Bi en={`My words (${mine.length})`} np={`मेरा शब्द (${mine.length})`} /></h4>
          <ul className="grid gap-2 sm:grid-cols-2">
            {mine.map((l) => <li key={l.fr} data-myword={l.fr} className="flex min-w-0 items-start gap-2 rounded-xl border border-fr-line p-3"><div className="min-w-0 flex-1"><Fr fr={l.fr} className="break-words font-display text-xl font-bold" /><p className="text-[15px]">{[l.en, l.np].filter(Boolean).join(' · ')}</p></div><button type="button" aria-label={`Delete ${l.fr}`} onClick={() => save(mine.filter((x) => x !== l))} className="grid size-11 shrink-0 place-items-center rounded-lg hover:bg-fr-soft">🗑️</button></li>)}
          </ul>
          <div className="mt-3 flex flex-wrap items-center gap-2"><button type="button" onClick={() => speakAll(mine.map((l) => spoken(l.fr)))} className="btn btn-secondary">▶ <Bi en="Play my words" np="मेरा शब्द बजाउनुहोस्" /></button><Link to={`/my/${section}?tab=mine`} className="btn btn-ghost">📒 <Bi en="See them in My learning" np="मेरो सिकाइमा हेर्नुहोस्" /></Link></div>
        </>
      )}
    </div>
  )
}

/** `name`: title of the saved list (the same name shares one list). `say`: the sound, as in the combination tables. */
export default function WritePractice({ words, name, say, section = 'vocabulary' }: { words: Row[]; name: string; say?: string; section?: string }) {
  const { progress, toggleSyllabus } = useStore()
  const { my, addItem, editItem, removeItem } = useMy()
  const [mode, setMode] = useState<Mode>('fr')
  const title = `✍️ ${name}`
  const item = my.items.find((i) => i.kind === 'words' && i.title === title)
  const ex = item?.ex ?? ''
  const mine = useMemo(() => linesOf(ex), [ex])
  const fit = useMemo(() => fitOf(words, say), [words, say])
  const all = useMemo(() => {
    const seen = new Set<string>()
    return [...words.map(([fr, en, np]) => ({ fr: plainWord(fr).replace(/‿/g, ' ').trim(), en, np })), ...mine].filter((l) => (l.en || l.np) && /\p{L}/u.test(l.fr) && !/[→=+/≠]/.test(l.fr) && !seen.has(l.fr) && !!seen.add(l.fr))
  }, [words, mine])
  const used = useMemo(() => all.map((l) => l.fr), [all])
  const save = (l: Line[]) => {
    const text = l.map((x) => `${x.fr} = ${x.en} = ${x.np}`).join('\n')
    if (!item) addItem({ section, kind: 'words', title, ex: text })
    else if (l.length) editItem(item.id, { ex: text })
    else removeItem(item.id)
  }
  const starOf = (m: Mode) => `write:${m}:${name}`
  const has = (m: Mode) => progress.syllabus.includes(starOf(m))
  return (
    <div data-write className="rounded-xl border-2 border-fr-blue p-4">
      <div role="group" aria-label="Writing practice" className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {MODES.map((m) => <button key={m.id} type="button" data-writemode={m.id} aria-pressed={m.id === mode} onClick={() => setMode(m.id)} className={`min-h-12 rounded-lg border px-2 py-1 text-sm font-semibold ${m.id === mode ? 'border-fr-blue bg-fr-blue text-white' : 'border-fr-line hover:border-fr-blue'}`}>{m.icon} <Bi en={m.en} np={m.np} />{m.id === 'mine' ? mine.length > 0 && ` (${mine.length})` : has(m.id) && ' ⭐'}</button>)}
      </div>
      {mode === 'mine' ? <Mine mine={mine} save={save} fit={fit} used={used} section={item?.section ?? section} /> : all.length > 0 && <Drill key={mode} all={all} mode={mode} star={() => { if (!has(mode)) toggleSyllabus(starOf(mode)) }} />}
    </div>
  )
}
