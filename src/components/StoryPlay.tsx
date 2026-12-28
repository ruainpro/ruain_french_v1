// "Watch it happen": the formula and the examples of a topic build themselves, one block at a time.
import { useEffect, useMemo, useState } from 'react'
import type { Topic } from '../data/levels/types'
import { speak } from '../lib/speech'
import { Bi } from '../lib/i18n'
import { BT } from './Doc'
import { ROLE } from './LevelPics'
import { gapOf } from './TypeCheck'
import { SoundText } from './Sound'

interface Block { text: string; cls: string; op?: boolean; hot?: boolean }
interface Scene { blocks: Block[]; say?: string; en?: string; np?: string }

function scenes(topic: Topic): Scene[] {
  const build = topic.formula.map((l): Scene => ({
    blocks: l.split(/\s([+=→])\s/).map((p, i) => {
      if (i % 2) return { text: p, op: true, cls: '' }
      const m = p.match(/^(.*)#([svnaxo])$/)
      const role = ROLE[m?.[2] ?? 'o']
      return { text: m ? m[1] : p, cls: role.cls }
    }),
  }))
  const use = topic.ex.map(([fr, en, np]): Scene => {
    const g = gapOf(topic, fr)
    const parts = [...g.before.trim().split(/\s+/).map((w) => ({ w, hot: false })), { w: g.answer, hot: true }, ...g.after.trim().split(/\s+/).map((w) => ({ w, hot: false }))].filter((x) => x.w)
    // Glue what is written without a space (l' + hôpital, est + -ce) and French spaced punctuation
    const blocks: Block[] = []
    let at = 0
    for (const p of parts) {
      const from = fr.indexOf(p.w, at)
      const glued = blocks.length > 0 && (from === at || /^[?!;:.]+$/.test(p.w))
      if (glued) {
        const b = blocks[blocks.length - 1]
        b.text += fr.slice(at, from) + p.w
        b.hot = b.hot || p.hot
      } else blocks.push({ text: p.w, cls: '', hot: p.hot })
      at = from + p.w.length
    }
    return { blocks: blocks.map((b) => ({ ...b, cls: b.hot ? 'border-amber-500 bg-amber-400/25' : 'border-fr-line bg-surface' })), say: fr, en, np }
  })
  return [...build, ...use]
}

export default function StoryPlay({ topic }: { topic: Topic }) {
  const list = useMemo(() => scenes(topic), [topic])
  const [i, setI] = useState(0)
  const [n, setN] = useState(1)
  const [playing, setPlaying] = useState(false)
  const s = list[i]
  const full = n >= s.blocks.length

  useEffect(() => {
    if (!playing) return
    const id = setTimeout(() => {
      if (!full) {
        setN(n + 1)
        if (n + 1 >= s.blocks.length && s.say) speak(s.say)
      } else if (i + 1 < list.length) {
        setI(i + 1)
        setN(1)
      } else setPlaying(false)
    }, full ? (s.say ? 3200 : 1800) : 650)
    return () => clearTimeout(id)
  }, [playing, n, i, full, s, list.length])

  const jump = (k: number) => { setPlaying(false); setI(k); setN(list[k].blocks.length) }
  const toggle = () => {
    if (!playing && i === list.length - 1 && full) { setI(0); setN(1) }
    setPlaying((p) => !p)
  }
  return (
    <div className="my-4 overflow-hidden rounded-2xl border-2 border-fr-blue" data-story>
      <div className="flex min-h-56 flex-col items-center justify-center gap-4 bg-gradient-to-br from-fr-blue/10 to-fr-red/10 p-5 text-center">
        <div className="text-sm font-bold text-fr-mute">{s.say ? <Bi en="Now in a real sentence" np="अब साँचो वाक्यमा" /> : <Bi en="Build it" np="बनाऔँ" />} · {i + 1} / {list.length}</div>
        <div lang="fr" className="flex flex-wrap items-center justify-center gap-2 font-display text-xl font-bold sm:text-3xl">
          {s.blocks.slice(0, n).map((b, k) => b.op
            ? <span key={`${i}-${k}`} className="animate-drop text-fr-mute">{b.text}</span>
            : <span key={`${i}-${k}`} className={`animate-drop rounded-xl border-2 px-3 py-1.5 ${b.cls} ${b.hot && full ? 'animate-glow' : ''}`}>{b.text}</span>)}
        </div>
        <div className="min-h-12">{full && s.say && <SoundText fr={s.say} className="mb-1 block text-base sm:text-lg" />}{full && s.en && <div className="animate-slide-up"><BT t={{ en: s.en, np: s.np ?? '' }} /></div>}</div>
      </div>
      <div className="flex flex-wrap items-center gap-2 border-t border-fr-line p-3">
        <button onClick={toggle} className="btn btn-primary">{playing ? <>⏸ <Bi en="Pause" np="रोक्नुहोस्" /></> : <>▶ <Bi en="Play" np="चलाउनुहोस्" /></>}</button>
        <button onClick={() => (full ? (i + 1 < list.length && (setPlaying(false), setI(i + 1), setN(1))) : (setPlaying(false), setN(n + 1)))} disabled={full && i + 1 >= list.length} className="btn btn-secondary disabled:opacity-40"><Bi en="One step" np="एक पाइला" /> ›</button>
        {s.say && <button onClick={() => speak(s.say!)} className="btn btn-secondary" aria-label="Listen">🔊</button>}
        <span className="ml-auto flex flex-wrap gap-1">
          {list.map((x, k) => <button key={k} onClick={() => jump(k)} aria-label={`Scene ${k + 1}`} className="grid size-7 place-items-center"><span className={`size-3 rounded-full ${k === i ? 'bg-fr-red' : x.say ? 'bg-amber-500/50' : 'bg-fr-blue/40'}`} /></button>)}
        </span>
      </div>
    </div>
  )
}
