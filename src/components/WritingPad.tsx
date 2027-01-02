// ✍️ Writing pad: a pop-up notepad on every page to write French, then Check it (teacher-style corrections)
// and Say it (read aloud, dictation, speak-and-compare). Drafts stay in this browser.
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Bi } from '../lib/i18n'
import { useStore } from '../lib/store'
import { speak, speakAll } from '../lib/speech'
import { gradeSpeech, listenFrench, normalizeSpoken, recognitionSupported } from '../lib/listen'
import { applyIssue, checkFrench, languageTool, textStats, type Issue } from '../lib/frenchCheck'
import { AccentBar } from './exam/common'

interface Draft {
  id: string
  title: string
  text: string
  updatedAt: number
}
const KEY = 'fr-pad'
const newId = () => Math.random().toString(36).slice(2, 9)
const blank = (n: number): Draft => ({ id: newId(), title: `Brouillon ${n}`, text: '', updatedAt: Date.now() })

function loadDrafts(): { drafts: Draft[]; current: string } {
  try {
    const d = JSON.parse(localStorage.getItem(KEY) ?? '') as { drafts: Draft[]; current: string }
    if (d.drafts?.length) return d
  } catch {
    /* first visit */
  }
  const first = blank(1)
  return { drafts: [first], current: first.id }
}

const PROMPTS: { level: string; fr: string; en: string; np: string }[] = [
  { level: 'A1', fr: 'Présentez-vous : nom, âge, pays, travail.', en: 'Introduce yourself: name, age, country, job.', np: 'आफ्नो परिचय: नाम, उमेर, देश, काम।' },
  { level: 'A1', fr: 'Décrivez votre famille.', en: 'Describe your family.', np: 'आफ्नो परिवारको वर्णन गर्नुहोस्।' },
  { level: 'A1', fr: 'Racontez votre journée typique.', en: 'Describe your typical day.', np: 'तपाईंको सामान्य दिन लेख्नुहोस्।' },
  { level: 'A1', fr: 'Décrivez votre maison ou votre appartement.', en: 'Describe your house or flat.', np: 'आफ्नो घर वा अपार्टमेन्टको वर्णन।' },
  { level: 'A2', fr: 'Racontez votre dernier week-end (passé composé).', en: 'Tell about last weekend (past tense).', np: 'गत सप्ताहन्तबारे लेख्नुहोस् (भूतकाल)।' },
  { level: 'A2', fr: 'Écrivez un message à un ami pour l’inviter au restaurant.', en: 'Write a message inviting a friend to a restaurant.', np: 'साथीलाई रेस्टुरेन्टमा बोलाउने सन्देश।' },
  { level: 'A2', fr: 'Pourquoi voulez-vous vivre au Canada ?', en: 'Why do you want to live in Canada?', np: 'तपाईं क्यानडामा किन बस्न चाहनुहुन्छ?' },
  { level: 'TEF', fr: 'Écrivez à votre propriétaire : le chauffage ne marche pas (60 mots).', en: 'Write to your landlord: the heating is broken (60 words).', np: 'घरधनीलाई लेख्नुहोस्: हिटर बिग्रियो (६० शब्द)।' },
  { level: 'TEF', fr: 'Votre avis : faut-il interdire les voitures en centre-ville ? (120 mots)', en: 'Your opinion: should cars be banned downtown? (120 words)', np: 'तपाईंको विचार: सहरको केन्द्रमा कार निषेध गर्ने? (१२० शब्द)' },
]

const KIND_STYLE: Record<Issue['kind'], { label: string; np: string; cls: string }> = {
  grammar: { label: 'Grammar', np: 'व्याकरण', cls: 'bg-red-100 text-red-800 decoration-red-500' },
  spelling: { label: 'Spelling', np: 'हिज्जे', cls: 'bg-amber-100 text-amber-900 decoration-amber-500' },
  typo: { label: 'Typo', np: 'टाइपो', cls: 'bg-sky-100 text-sky-900 decoration-sky-500' },
  style: { label: 'Style', np: 'शैली', cls: 'bg-violet-100 text-violet-900 decoration-violet-500' },
}

/** Split into sentences (for Say and per-sentence practice). */
const sentencesOf = (t: string) => t.split(/(?<=[.!?…])\s+|\n+/).map((s) => s.trim()).filter((s) => /\p{L}/u.test(s))

/** Word-by-word alignment (LCS) between the target sentence and what the browser heard. */
function alignWords(target: string, heard: string) {
  const tw = target.split(/\s+/).filter(Boolean)
  const tn = tw.map((w) => normalizeSpoken(w).replace(/ /g, ''))
  const hn = normalizeSpoken(heard).split(' ').filter(Boolean)
  const L = Array.from({ length: tn.length + 1 }, () => new Array<number>(hn.length + 1).fill(0))
  for (let i = tn.length - 1; i >= 0; i--) for (let j = hn.length - 1; j >= 0; j--) L[i][j] = tn[i] && tn[i] === hn[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1])
  const ok = new Array<boolean>(tw.length).fill(false)
  let i = 0
  let j = 0
  while (i < tn.length && j < hn.length) {
    if (tn[i] && tn[i] === hn[j]) {
      ok[i] = true
      i++
      j++
    } else if (L[i + 1][j] >= L[i][j + 1]) i++
    else j++
  }
  tn.forEach((w, k) => {
    if (!w) ok[k] = true // punctuation-only tokens
  })
  return tw.map((w, k) => ({ w, ok: ok[k] }))
}

function Btn({ onClick, children, title, tone = 'plain', disabled }: { onClick: () => void; children: React.ReactNode; title?: string; tone?: 'plain' | 'blue' | 'red' | 'green'; disabled?: boolean }) {
  const tones = {
    plain: 'border-fr-line bg-surface hover:border-fr-blue',
    blue: 'border-fr-blue bg-fr-blue text-white hover:opacity-90',
    red: 'border-red-300 bg-surface text-red-700 hover:bg-red-50',
    green: 'border-green-600 bg-green-600 text-white hover:opacity-90',
  }
  return (
    <button type="button" title={title} aria-label={title} disabled={disabled} onClick={onClick} className={`inline-flex min-h-9 items-center gap-1 rounded-lg border px-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-40 ${tones[tone]}`}>
      {children}
    </button>
  )
}

export default function WritingPad() {
  const { addNote } = useStore()
  const [open, setOpen] = useState(false)
  const [big, setBig] = useState(false)
  const [state, setState] = useState(loadDrafts)
  const [tab, setTab] = useState<'check' | 'say'>('check')
  const [prompt, setPrompt] = useState<(typeof PROMPTS)[number] | null>(null)
  const [flash, setFlash] = useState('')
  const ref = useRef<HTMLTextAreaElement>(null)

  const draft = state.drafts.find((d) => d.id === state.current) ?? state.drafts[0]
  const text = draft.text

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(state))
  }, [state])

  // ---- undo / redo (per draft, this session) ----
  const [hist, setHist] = useState<Record<string, { past: string[]; future: string[] }>>({})
  const lastType = useRef(0)
  const hh = hist[draft.id] ?? { past: [], future: [] }
  const writeText = (id: string, t: string) => setState((s) => ({ ...s, drafts: s.drafts.map((d) => (d.id === id ? { ...d, text: t, updatedAt: Date.now() } : d)) }))

  function setText(next: string, opts: { group?: boolean } = {}) {
    const now = Date.now()
    // Typing within 700 ms counts as one undo step; buttons (fix, erase…) are always their own step
    const step = !opts.group || now - lastType.current > 700
    lastType.current = opts.group ? now : 0
    setHist((m) => ({ ...m, [draft.id]: { past: step ? [...hh.past, text].slice(-200) : hh.past, future: [] } }))
    writeText(draft.id, next)
  }
  function undo() {
    const prev = hh.past.at(-1)
    if (prev === undefined) return
    lastType.current = 0
    setHist((m) => ({ ...m, [draft.id]: { past: hh.past.slice(0, -1), future: [...hh.future, text] } }))
    writeText(draft.id, prev)
  }
  function redo() {
    const next = hh.future.at(-1)
    if (next === undefined) return
    setHist((m) => ({ ...m, [draft.id]: { past: [...hh.past, text], future: hh.future.slice(0, -1) } }))
    writeText(draft.id, next)
  }

  const note = (m: string) => {
    setFlash(m)
    window.setTimeout(() => setFlash(''), 2200)
  }

  // ---- lessons can open the pad with a task (“Write it in the pad”) ----
  useEffect(() => {
    const onOpen = (e: Event) => {
      const t = (e as CustomEvent<{ fr?: string; en: string; np: string; level?: string } | null>).detail
      // Opened from the phone menu, without a task: go on with the current draft
      if (!t) return setOpen(true)
      setPrompt({ level: t.level ?? '✍️', fr: t.fr ?? t.en, en: t.en, np: t.np })
      setState((s) => {
        const cur = s.drafts.find((d) => d.id === s.current)
        if (cur && !cur.text.trim()) return s
        const d = blank(s.drafts.length + 1)
        return { drafts: [d, ...s.drafts], current: d.id }
      })
      setTab('check')
      setOpen(true)
    }
    window.addEventListener('writing-pad:open', onOpen)
    return () => window.removeEventListener('writing-pad:open', onOpen)
  }, [])

  // ---- phone: stay above the on-screen keyboard, so Check is always in reach ----
  useEffect(() => {
    const v = window.visualViewport
    if (!open || !v) return
    const root = document.documentElement.style
    const fit = () => {
      root.setProperty('--vv-top', `${v.offsetTop}px`)
      root.setProperty('--vv-height', `${v.height}px`)
      if (window.innerHeight - v.height > 120) root.setProperty('--vv-foot', '0px')
      else root.removeProperty('--vv-foot')
    }
    fit()
    v.addEventListener('resize', fit)
    v.addEventListener('scroll', fit)
    return () => { v.removeEventListener('resize', fit); v.removeEventListener('scroll', fit); for (const k of ['--vv-top', '--vv-height', '--vv-foot']) root.removeProperty(k) }
  }, [open])

  // ---- keyboard: Alt+W toggles the pad, Esc closes ----
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey && (e.key === 'w' || e.key === 'W' || e.code === 'KeyW')) {
        e.preventDefault()
        setOpen((o) => !o)
      } else if (e.key === 'Escape' && open) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])
  useEffect(() => {
    if (open) window.setTimeout(() => ref.current?.focus(), 30)
  }, [open, state.current])

  // ---- drafts ----
  const newDraft = () => {
    const d = blank(state.drafts.length + 1)
    setState((s) => ({ drafts: [d, ...s.drafts], current: d.id }))
  }
  const deleteDraft = () => {
    if (text.trim() && !window.confirm('Delete this draft for good? / यो ड्राफ्ट मेटाउने?')) return
    setState((s) => {
      const rest = s.drafts.filter((d) => d.id !== draft.id)
      if (!rest.length) {
        const d = blank(1)
        return { drafts: [d], current: d.id }
      }
      return { drafts: rest, current: rest[0].id }
    })
    note('Draft deleted / मेटाइयो')
  }
  const rename = (title: string) => setState((s) => ({ ...s, drafts: s.drafts.map((d) => (d.id === draft.id ? { ...d, title } : d)) }))

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      note('Copied / कपी भयो')
    } catch {
      ref.current?.select()
    }
  }
  const download = () => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }))
    a.download = `${draft.title.replace(/[^\p{L}\d -]/gu, '').trim() || 'brouillon'}.txt`
    a.click()
    URL.revokeObjectURL(a.href)
  }
  const toNotebook = () => {
    addNote({ title: draft.title, body: prompt ? `${prompt.fr}\n\n${text}` : text, tags: ['writing'] })
    note('Saved to Notebook / नोटबुकमा राखियो')
  }

  // ---- check ----
  const [ignored, setIgnored] = useState<Set<string>>(new Set())
  const [online, setOnline] = useState<{ issues: Issue[]; for: string } | null>(null)
  const [onlineBusy, setOnlineBusy] = useState(false)
  const [onlineErr, setOnlineErr] = useState('')
  const [checked, setChecked] = useState('')
  // Re-check while typing (debounced), so mistakes appear like a teacher reading over your shoulder
  useEffect(() => {
    const id = window.setTimeout(() => setChecked(text), 400)
    return () => window.clearTimeout(id)
  }, [text])
  const local = useMemo(() => checkFrench(checked), [checked])
  const stats = useMemo(() => textStats(checked), [checked])
  const issues = useMemo(() => {
    const extra = online && online.for === checked ? online.issues.filter((o) => !local.some((l) => o.start < l.end && l.start < o.end)) : []
    return [...local, ...extra].filter((x) => !ignored.has(x.id)).sort((a, b) => a.start - b.start)
  }, [local, online, checked, ignored])

  const fix = (x: Issue) => {
    const next = applyIssue(text, x)
    if (next === null) return note('Text changed, re-checking… / पुनः जाँच…')
    setText(next)
    setChecked(next)
  }
  const fixAll = () => {
    let t = text
    // apply from the end so earlier positions stay valid
    for (const x of [...issues].filter((i) => i.fix !== undefined && !i.applyAll).sort((a, b) => b.start - a.start)) t = applyIssue(t, x) ?? t
    for (const x of issues.filter((i) => i.applyAll)) t = applyIssue(t, x) ?? t
    setText(t)
    setChecked(t)
    note('All fixes applied — Undo to go back / सबै सच्याइयो')
  }
  const runOnline = async () => {
    setOnlineBusy(true)
    setOnlineErr('')
    try {
      setOnline({ issues: await languageTool(text), for: text })
      setChecked(text)
    } catch {
      setOnlineErr('Online check failed (offline or busy). The built-in check still works. / अनलाइन जाँच भएन।')
    }
    setOnlineBusy(false)
  }
  const select = (x: Issue) => {
    const el = ref.current
    if (!el) return
    el.focus()
    el.setSelectionRange(x.start, x.end)
  }

  // ---- say ----
  const canListen = recognitionSupported()
  const sents = useMemo(() => sentencesOf(text), [text])
  const [sayIdx, setSayIdx] = useState(0)
  const [listening, setListening] = useState<'' | 'dictate' | 'say'>('')
  const [sayResult, setSayResult] = useState<{ target: string; heard: string; score: number; words: { w: string; ok: boolean }[] } | null>(null)
  const target = sents[Math.min(sayIdx, sents.length - 1)] ?? ''

  const dictate = async () => {
    setListening('dictate')
    try {
      const heard = await listenFrench()
      if (heard[0]) {
        const sep = text && !/\s$/.test(text) ? ' ' : ''
        const s = heard[0].charAt(0).toUpperCase() + heard[0].slice(1)
        setText(`${text}${sep}${s}${/[.!?]$/.test(s) ? '' : '.'}`)
      } else note('Nothing heard — try again / केही सुनिएन')
    } catch {
      note('Microphone not available / माइक्रोफोन छैन')
    }
    setListening('')
  }
  const sayIt = async () => {
    if (!target) return
    setListening('say')
    setSayResult(null)
    try {
      const heard = await listenFrench()
      const g = gradeSpeech(target, heard)
      setSayResult({ target, heard: g.heard, score: g.score, words: alignWords(target, g.heard) })
    } catch {
      note('Microphone not available / माइक्रोफोन छैन')
    }
    setListening('')
  }

  const words = stats.words

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          title="Writing pad (Alt+W)"
          aria-label="Open writing pad"
          className="fixed bottom-[calc(env(safe-area-inset-bottom)+1rem)] right-4 z-30 hidden items-center justify-center lg:flex size-13 rounded-full bg-fr-blue text-xl font-semibold text-white shadow-lg ring-4 ring-white/60 hover:opacity-95 print:hidden"
        >
          <span aria-hidden>✍️</span>
        </button>
      )}

      {open && (
        <section
          role="dialog"
          aria-label="Writing pad"
          className={`fixed z-[45] flex flex-col overflow-hidden bg-surface shadow-2xl print:hidden max-sm:inset-x-0 max-sm:top-[var(--vv-top,0px)] max-sm:h-[var(--vv-height,100dvh)] max-sm:pb-[var(--vv-foot,env(safe-area-inset-bottom))] max-sm:pt-[env(safe-area-inset-top)] sm:rounded-xl sm:border sm:border-fr-line ${
            big ? 'sm:inset-4 lg:left-auto lg:w-[min(64rem,calc(100vw-2rem))]' : 'sm:bottom-4 sm:right-4 sm:h-[min(44rem,calc(100dvh-5rem))] sm:w-[30rem]'
          }`}
        >
          {/* Title bar */}
          <header className="flex items-center gap-2 border-b border-fr-line bg-bar px-3 py-2 text-white">
            <span aria-hidden>✍️</span>
            <select value={draft.id} onChange={(e) => setState((s) => ({ ...s, current: e.target.value }))} className="min-w-0 flex-1 truncate rounded bg-white/10 px-1 py-1 text-base lg:text-sm font-semibold" aria-label="Draft">
              {state.drafts.map((d) => (
                <option key={d.id} value={d.id} className="text-ink">
                  {d.title || 'Sans titre'} · {d.text.trim() ? d.text.trim().split(/\s+/).length : 0} mots
                </option>
              ))}
            </select>
            <button onClick={newDraft} className="grid size-8 place-items-center rounded hover:bg-white/15" title="New draft / नयाँ" aria-label="New draft">＋</button>
            <button onClick={() => setBig((b) => !b)} className="hidden size-8 place-items-center rounded hover:bg-white/15 sm:grid" title={big ? 'Smaller' : 'Bigger'} aria-label={big ? 'Smaller' : 'Bigger'}>{big ? '🗗' : '🗖'}</button>
            <button onClick={() => setOpen(false)} className="grid size-8 place-items-center rounded hover:bg-white/15" title="Close (Esc) — your text is kept" aria-label="Close">✕</button>
          </header>

          <div className={`min-h-0 flex-1 overflow-y-auto ${big ? 'lg:grid lg:grid-cols-2 lg:overflow-hidden' : ''}`}>
            {/* ---------- WRITE ---------- */}
            <div className={`flex flex-col gap-2 p-3 ${big ? 'lg:overflow-y-auto' : ''}`}>
              <input value={draft.title} onChange={(e) => rename(e.target.value)} className="rounded border border-transparent px-1 font-display text-lg font-bold hover:border-fr-line focus:border-fr-blue focus:outline-none" aria-label="Title" />

              {prompt && (
                <div className="rounded-lg border-l-4 border-fr-blue bg-fr-soft px-3 py-2 text-sm">
                  <div className="flex items-start gap-2">
                    <span className="rounded bg-fr-blue px-1.5 text-xs font-bold text-white">{prompt.level}</span>
                    <p className="flex-1 font-semibold" lang="fr">{prompt.fr}</p>
                    <button onClick={() => speak(prompt.fr)} aria-label="Listen">🔊</button>
                    <button onClick={() => setPrompt(null)} aria-label="Hide topic">✕</button>
                  </div>
                  <p className="mt-1 text-fr-mute"><Bi en={prompt.en} np={prompt.np} /></p>
                </div>
              )}

              <textarea
                ref={ref}
                value={text}
                lang="fr"
                spellCheck
                onChange={(e) => setText(e.target.value, { group: true })}
                onKeyDown={(e) => {
                  const mod = e.ctrlKey || e.metaKey
                  if (mod && e.key.toLowerCase() === 'z' && !e.shiftKey) {
                    e.preventDefault()
                    undo()
                  } else if (mod && (e.key.toLowerCase() === 'y' || (e.key.toLowerCase() === 'z' && e.shiftKey))) {
                    e.preventDefault()
                    redo()
                  } else if (mod && e.key === 'Enter') {
                    e.preventDefault()
                    setChecked(text)
                    setTab('check')
                  }
                }}
                placeholder="Écrivez ici en français… / यहाँ फ्रेन्चमा लेख्नुहोस्…"
                className={`w-full resize-y rounded-lg border border-fr-line bg-white p-3 font-display text-[17px] leading-relaxed focus:border-fr-blue focus:outline-none ${big ? 'min-h-[18rem] lg:flex-1' : 'min-h-[10rem]'}`}
              />

              <AccentBar target={() => ref.current} onInsert={(next, caret) => {
                setText(next)
                window.setTimeout(() => {
                  ref.current?.focus()
                  ref.current?.setSelectionRange(caret, caret)
                })
              }} />

              <div className="flex flex-wrap items-center gap-1.5">
                <Btn onClick={undo} disabled={!hh.past.length} title="Undo (Ctrl+Z)">↶</Btn>
                <Btn onClick={redo} disabled={!hh.future.length} title="Redo (Ctrl+Y)">↷</Btn>
                <Btn onClick={() => setText('')} disabled={!text} tone="red" title="Erase all text (you can Undo)">🧽 <Bi en="Erase" np="मेटाउनु" /></Btn>
                <Btn onClick={deleteDraft} tone="red" title="Delete this draft">🗑</Btn>
                <Btn onClick={copy} disabled={!text} title="Copy">📋</Btn>
                <Btn onClick={download} disabled={!text} title="Download .txt">⬇</Btn>
                <Btn onClick={toNotebook} disabled={!text.trim()} title="Save to Notebook">📒</Btn>
                <Btn onClick={() => setPrompt(PROMPTS[Math.floor(Math.random() * PROMPTS.length)])} title="Give me a topic">🎲 <Bi en="Topic" np="विषय" /></Btn>
              </div>

              <p className="flex flex-wrap gap-x-3 text-xs text-fr-mute">
                <span><b className="text-ink">{words}</b> <Bi en="words" np="शब्द" /></span>
                <span><b className="text-ink">{stats.sentences}</b> <Bi en="sentences" np="वाक्य" /></span>
                <span><Bi en="Saved in this browser" np="यही ब्राउजरमा सुरक्षित" /> ✓</span>
                {flash && <span className="font-semibold text-green-700" role="status">{flash}</span>}
              </p>
            </div>

            {/* ---------- CHECK / SAY ---------- */}
            <div className={`border-t border-fr-line ${big ? 'lg:overflow-y-auto lg:border-l lg:border-t-0' : ''}`}>
              <div className="sticky top-0 z-10 flex border-b border-fr-line bg-fr-soft text-sm font-semibold" role="tablist">
                {(['check', 'say'] as const).map((k) => (
                  <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`flex-1 px-3 py-2 ${tab === k ? 'border-b-2 border-fr-blue bg-surface text-fr-blue' : 'text-fr-mute'}`}>
                    {k === 'check' ? (
                      <>✅ <Bi en="Check" np="जाँच" /> {checked.trim() && <span className={`ml-1 rounded-full px-1.5 text-xs ${issues.length ? 'bg-red-600 text-white' : 'bg-green-600 text-white'}`}>{issues.length}</span>}</>
                    ) : (
                      <>🗣️ <Bi en="Say" np="बोल्नुहोस्" /></>
                    )}
                  </button>
                ))}
              </div>

              {tab === 'check' && (
                <div className="space-y-3 p-3 text-sm">
                  {!checked.trim() ? (
                    <p className="text-fr-mute">
                      <Bi en="Write something and mistakes appear here, with the rule explained and a one-tap fix." np="केही लेख्नुहोस्, गल्ती, नियम र सच्याउने बटन यहाँ देखिन्छ।" />{' '}
                      <span lang="fr">Ex. : « je suis 25 ans, je habite a le Canada »</span>
                    </p>
                  ) : (
                    <>
                      {/* Summary card */}
                      <div className="flex flex-wrap items-center gap-2 rounded-lg border border-fr-line p-2">
                        <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${issues.length ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                          {issues.length ? `${issues.length} ${issues.length === 1 ? 'point' : 'points'}` : '✓ No mistakes found'}
                        </span>
                        <span className="rounded-full bg-fr-soft px-2 py-0.5 text-xs" title="A rough feel from your range of tenses, linking words and sentence length — not an exam score">
                          <Bi en="Range ≈" np="स्तर ≈" /> <b>{stats.level}</b>
                        </span>
                        <span className="text-xs text-fr-mute">Ø {stats.avg} <Bi en="words/sentence" np="शब्द/वाक्य" /></span>
                        {issues.filter((i) => i.fix !== undefined || i.applyAll).length > 1 && (
                          <span className="ml-auto"><Btn onClick={fixAll} tone="green">✨ <Bi en="Fix all" np="सबै सच्याउनु" /></Btn></span>
                        )}
                      </div>

                      {/* Text with highlighted mistakes */}
                      {issues.length > 0 && (
                        <p className="whitespace-pre-wrap rounded-lg bg-white p-2 font-display text-[15px] leading-relaxed ring-1 ring-fr-line" lang="fr">
                          {(() => {
                            const parts: React.ReactNode[] = []
                            let at = 0
                            for (const x of issues) {
                              if (x.start < at) continue
                              parts.push(checked.slice(at, x.start))
                              parts.push(
                                <button key={x.id} onClick={() => select(x)} className={`rounded px-0.5 underline decoration-wavy decoration-2 underline-offset-4 ${KIND_STYLE[x.kind].cls}`}>
                                  {checked.slice(x.start, x.end) || '⎵'}
                                </button>,
                              )
                              at = x.end
                            }
                            parts.push(checked.slice(at))
                            return parts
                          })()}
                        </p>
                      )}

                      {/* Issue cards */}
                      <ul className="space-y-2">
                        {issues.map((x) => (
                          <li key={x.id} className="rounded-lg border border-fr-line p-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className={`rounded px-1.5 text-xs font-bold ${KIND_STYLE[x.kind].cls}`}><Bi en={KIND_STYLE[x.kind].label} np={KIND_STYLE[x.kind].np} /></span>
                              {x.fix !== undefined && !x.applyAll && (
                                <span className="font-display" lang="fr">
                                  <s className="text-red-700">{x.find || '⎵'}</s> → <b className="text-green-700">{x.fix || '∅'}</b>
                                </span>
                              )}
                              {x.id.startsWith('lt-') && <span className="text-xs uppercase text-fr-mute">LanguageTool</span>}
                            </div>
                            <p className="mt-1">{x.id.startsWith('lt-') ? x.en : <Bi en={x.en} np={x.np} />}</p>
                            <div className="mt-1.5 flex gap-1.5">
                              {(x.fix !== undefined || x.applyAll) && <Btn onClick={() => fix(x)} tone="blue"><Bi en="Fix" np="सच्याउनु" /></Btn>}
                              {x.fix && <Btn onClick={() => speak(x.fix!)} title="Hear the right form">🔊</Btn>}
                              <Btn onClick={() => setIgnored((s) => new Set(s).add(x.id))} title="Ignore"><Bi en="Ignore" np="बेवास्ता" /></Btn>
                            </div>
                          </li>
                        ))}
                      </ul>

                      {/* Coaching tips */}
                      {(stats.tips.length > 0 || stats.connectors.length > 0) && (
                        <div className="rounded-lg border-l-4 border-green-600 bg-green-50 p-2">
                          <p className="font-bold">🎓 <Bi en="Teacher’s tips" np="शिक्षकको सुझाव" /></p>
                          {stats.connectors.length > 0 && (
                            <p className="mt-1 text-xs">
                              <Bi en="Linking words used:" np="प्रयोग भएका जोड्ने शब्द:" /> <span lang="fr" className="font-semibold">{stats.connectors.join(', ')}</span> 👍
                            </p>
                          )}
                          <ul className="mt-1 list-disc space-y-0.5 pl-5">
                            {stats.tips.map((t) => <li key={t.en}><Bi en={t.en} np={t.np} /></li>)}
                          </ul>
                        </div>
                      )}

                      {/* Online deep check */}
                      <div className="rounded-lg bg-fr-soft p-2 text-xs">
                        <Btn onClick={runOnline} disabled={onlineBusy || !text.trim()}>{onlineBusy ? '…' : '🌐'} <Bi en="Deep check online" np="अनलाइन गहिरो जाँच" /></Btn>
                        <p className="mt-1 text-fr-mute">
                          <Bi en="Sends your text to LanguageTool.org for a full grammar check. The built-in check above never leaves your device." np="तपाईंको पाठ LanguageTool.org मा पठाइन्छ। माथिको जाँच तपाईंकै यन्त्रमा हुन्छ।" />
                        </p>
                        {online && online.for === checked && <p className="mt-1 font-semibold text-green-700">✓ <Bi en={`Online check added ${online.issues.length} result(s).`} np={`अनलाइन जाँचले ${online.issues.length} नतिजा थप्यो।`} /></p>}
                        {onlineErr && <p className="mt-1 text-red-700">{onlineErr}</p>}
                      </div>
                      <p className="text-xs text-fr-mute">
                        <Bi en="The checker knows the classic A1–A2 traps (age with avoir, elision, au/du, gender, ne…pas, accents). It can miss things — a real teacher or the online check sees more." np="यसले A1–A2 का सामान्य गल्ती चिन्छ। सबै गल्ती नभेटिन सक्छ।" />{' '}
                        <Link to="/notes" className="text-fr-link underline" onClick={() => setOpen(false)}>📒 Notebook</Link>
                      </p>
                    </>
                  )}
                </div>
              )}

              {tab === 'say' && (
                <div className="space-y-3 p-3 text-sm">
                  <div className="rounded-lg border border-fr-line p-2">
                    <p className="font-bold">🔊 <Bi en="Listen to your text" np="आफ्नो पाठ सुन्नुहोस्" /></p>
                    <p className="text-xs text-fr-mute"><Bi en="Hear how it should sound. If a word sounds wrong, it is often misspelled." np="कस्तो सुनिनुपर्छ सुन्नुहोस्। अनौठो सुनियो भने हिज्जे गलत हुन सक्छ।" /></p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <Btn onClick={() => speakAll(sents)} disabled={!sents.length} tone="blue">▶ <Bi en="Read all" np="सबै पढ्नु" /></Btn>
                      <Btn onClick={() => speakAll(sents, true)} disabled={!sents.length}>🐢 <Bi en="Slow" np="बिस्तारै" /></Btn>
                      <Btn onClick={() => speechSynthesis.cancel()}>⏹</Btn>
                    </div>
                  </div>

                  <div className="rounded-lg border border-fr-line p-2">
                    <p className="font-bold">🎙️ <Bi en="Dictation: speak, it types" np="बोल्नुहोस्, यसले टाइप गर्छ" /></p>
                    <p className="text-xs text-fr-mute"><Bi en="Say one sentence in French; it is added to your text. Then Check it." np="फ्रेन्चमा एउटा वाक्य भन्नुहोस्; पाठमा थपिन्छ। त्यसपछि जाँच्नुहोस्।" /></p>
                    <div className="mt-2">
                      <Btn onClick={dictate} disabled={!canListen || !!listening} tone="blue">{listening === 'dictate' ? '● …' : '🎤'} <Bi en={listening === 'dictate' ? 'Listening…' : 'Dictate'} np={listening === 'dictate' ? 'सुन्दै…' : 'बोल्नुहोस्'} /></Btn>
                    </div>
                  </div>

                  <div className="rounded-lg border border-fr-line p-2">
                    <p className="font-bold">🗣️ <Bi en="Say my text — check my pronunciation" np="मेरो पाठ भन्नुहोस् — उच्चारण जाँच" /></p>
                    {!sents.length ? (
                      <p className="text-xs text-fr-mute"><Bi en="Write a sentence first." np="पहिले एउटा वाक्य लेख्नुहोस्।" /></p>
                    ) : (
                      <>
                        <div className="mt-1 flex items-center gap-1">
                          <Btn onClick={() => setSayIdx((i) => Math.max(0, i - 1))} disabled={sayIdx === 0}>❮</Btn>
                          <p className="flex-1 rounded bg-fr-soft px-2 py-1 font-display text-[15px]" lang="fr">{target}</p>
                          <Btn onClick={() => setSayIdx((i) => Math.min(sents.length - 1, i + 1))} disabled={sayIdx >= sents.length - 1}>❯</Btn>
                        </div>
                        <p className="mt-1 text-xs text-fr-mute">{Math.min(sayIdx, sents.length - 1) + 1} / {sents.length} · <Bi en="1) Listen  2) Say it  3) See which words were heard" np="१) सुन्नुहोस् २) भन्नुहोस् ३) कुन शब्द सुनियो हेर्नुहोस्" /></p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          <Btn onClick={() => speak(target)}>🔊</Btn>
                          <Btn onClick={() => speak(target, true)}>🐢</Btn>
                          <Btn onClick={sayIt} disabled={!canListen || !!listening} tone="blue">{listening === 'say' ? '● …' : '🎤'} <Bi en={listening === 'say' ? 'Listening…' : 'Say it'} np={listening === 'say' ? 'सुन्दै…' : 'भन्नुहोस्'} /></Btn>
                        </div>
                        {sayResult && sayResult.target === target && (
                          <div className="mt-2 rounded-lg bg-white p-2 ring-1 ring-fr-line">
                            <p className="font-bold">
                              {sayResult.score >= 85 ? '🌟 Excellent !' : sayResult.score >= 60 ? '👍 Presque !' : '🔁 Encore une fois'} <span className="text-fr-mute">{sayResult.score}%</span>
                            </p>
                            <p className="mt-1 font-display text-[15px]" lang="fr">
                              {sayResult.words.map((x, k) => (
                                <span key={k} className={`mr-1 rounded px-0.5 ${x.ok ? 'bg-green-100 text-green-900' : 'bg-red-100 text-red-800 underline decoration-wavy'}`}>{x.w}</span>
                              ))}
                            </p>
                            <p className="mt-1 text-xs text-fr-mute"><Bi en="Heard:" np="सुनियो:" /> <i lang="fr">« {sayResult.heard || '—'} »</i></p>
                            {sayResult.words.some((x) => !x.ok) && (
                              <p className="mt-1 text-xs"><Bi en="Red words were not recognised. Tap 🐢, copy the sound, and try again — or practise sounds in the" np="रातो शब्द चिनिएन। 🐢 थिच्नुहोस्, नक्कल गर्नुहोस्, फेरि भन्नुहोस् — वा अभ्यास गर्नुहोस्:" /> <Link to="/practice/sounds" className="text-fr-link underline" onClick={() => setOpen(false)}>Pronunciation Lab</Link>.</p>
                            )}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                  {!canListen && (
                    <p className="rounded bg-amber-50 p-2 text-xs text-amber-900"><Bi en="Speaking features need Chrome or Edge with a microphone. Listening works everywhere." np="बोल्ने सुविधा Chrome वा Edge र माइक्रोफोनमा चल्छ। सुन्ने सबैतिर चल्छ।" /></p>
                  )}
                </div>
              )}
            </div>
          </div>
          <footer className="hidden border-t border-fr-line px-3 py-1 text-xs text-fr-mute sm:block">Alt+W open/close · Ctrl+Z undo · Ctrl+Y redo · Ctrl+Enter check · Esc close</footer>
        </section>
      )}
    </>
  )
}
