// Tap any French word (reading texts, letters, models), or select French inside an explanation: its sound appears at the bottom.
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { speak } from '../lib/speech'
import { isFrench, isFrenchOnly, meaningOf } from '../lib/french'
import { Bi } from '../lib/i18n'
import { findItem } from '../lib/wordInfo'
import { openWord } from '../lib/wordCard'
import { SoundText, spoken } from './Sound'

interface Pop { word: string; line?: string }

const SKIP = 'button,a,input,textarea,select,summary,label,video,iframe,[data-nopop],[data-soundpop]'
const LETTER = /[\p{L}'’-]/u

/** The word under the finger, and the sentence around it */
function wordAt(x: number, y: number): Pop | null {
  const doc = document as Document & { caretPositionFromPoint?: (x: number, y: number) => { offsetNode: Node; offset: number } | null }
  const pos = doc.caretPositionFromPoint?.(x, y)
  const range = pos ? null : document.caretRangeFromPoint?.(x, y)
  const node = pos?.offsetNode ?? range?.startContainer
  const at = pos?.offset ?? range?.startOffset ?? 0
  const text = node?.nodeType === Node.TEXT_NODE ? (node.textContent ?? '') : ''
  let a = at
  let b = at
  while (a > 0 && LETTER.test(text[a - 1])) a--
  while (b < text.length && LETTER.test(text[b])) b++
  const word = text.slice(a, b).replace(/^[-'’]+|[-'’]+$/g, '')
  if (!/\p{Script=Latin}/u.test(word)) return null
  const from = Math.max(...['.', '!', '?', '\n', ';'].map((c) => text.lastIndexOf(c, a - 1))) + 1
  const ends = ['.', '!', '?', '\n', ';'].map((c) => text.indexOf(c, b)).filter((i) => i >= 0)
  const line = text.slice(from, ends.length ? Math.min(...ends) + 1 : undefined).trim()
  return { word, line: line.length > word.length + 2 && line.length <= 220 ? line : undefined }
}

export default function SoundPop() {
  const [pop, setPop] = useState<Pop | null>(null)
  const { pathname, search } = useLocation()
  const [page, setPage] = useState(pathname + search)
  if (page !== pathname + search) { setPage(pathname + search); setPop(null) }

  useEffect(() => {
    const click = (e: MouseEvent) => {
      const t = e.target as Element
      if (t.closest('[data-soundpop],[data-asks]')) return
      if (!document.getSelection()?.isCollapsed) return
      let next = t.closest(SKIP) || !t.closest('main') ? null : wordAt(e.clientX, e.clientY)
      // Outside French text: only a word that is surely French, without the English sentence around it
      if (next && !t.closest('[lang="fr"]')) next = isFrenchOnly(next.word) ? { word: next.word } : null
      setPop(next)
      if (next) speak(next.word)
    }
    let timer = 0
    const select = () => {
      clearTimeout(timer)
      timer = window.setTimeout(() => {
        const s = document.getSelection()
        const text = s?.toString().replace(/\s+/g, ' ').trim() ?? ''
        const box = s?.anchorNode?.parentElement
        if (!text || text.length > 160 || !box || box.closest('input,textarea,[data-nopop],[data-soundpop]')) return
        if ((box.closest('[lang="fr"]') && /\p{Script=Latin}/u.test(text)) || isFrench(text)) setPop({ word: text })
      }, 350)
    }
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setPop(null)
    // Pictures and other places can ask for the box too
    const ask = (e: Event) => { const word = (e as CustomEvent<string>).detail; setPop({ word }); speak(spoken(word)) }
    window.addEventListener('sound-pop', ask)
    document.addEventListener('click', click)
    document.addEventListener('selectionchange', select)
    document.addEventListener('keydown', key)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('sound-pop', ask)
      document.removeEventListener('click', click)
      document.removeEventListener('selectionchange', select)
      document.removeEventListener('keydown', key)
    }
  }, [])

  if (!pop) return null
  const m = meaningOf(pop.word)
  const item = findItem(pop.word)
  return (
    <div data-soundpop role="status" className="animate-slide-up fixed bottom-[calc(var(--tabbar)+0.75rem)] left-3 right-3 z-30 lg:right-20 mx-auto max-w-lg rounded-2xl border-2 border-fr-blue bg-surface p-4 shadow-2xl print:hidden">
      <button type="button" onClick={() => setPop(null)} aria-label="Close" className="float-right grid size-9 place-items-center rounded-lg text-fr-mute hover:bg-fr-soft">✕</button>
      <div lang="fr" className="break-words font-display text-2xl font-bold text-fr-link">{pop.word}</div>
      <SoundText fr={pop.word} className="block text-lg" />
      {m && <div className="text-[15px]">{m.en}{m.np && <> · <span className="font-np">{m.np}</span></>}</div>}
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" onClick={() => speak(spoken(pop.word))} className="btn btn-primary">🔊 <Bi en="Listen" np="सुन्नुहोस्" /></button>
        <button type="button" onClick={() => speak(spoken(pop.word), true)} className="btn btn-secondary" aria-label="Listen slowly">🐢</button>
        {item && <button type="button" data-about onClick={() => { setPop(null); openWord(item.fr) }} className="btn btn-secondary">🔎 <Bi en="All about it" np="पूरा जानकारी" /></button>}
        {pop.line && <button type="button" data-line onClick={() => setPop({ word: pop.line! })} className="btn btn-secondary"><Bi en="Whole sentence" np="पूरा वाक्य" /></button>}
      </div>
    </div>
  )
}
