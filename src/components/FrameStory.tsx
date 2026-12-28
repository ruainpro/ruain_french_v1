// Animated word stories of a unit: a letter drops in, glows or flies away, one frame at a time, with sound.
import { useEffect, useState } from 'react'
import type { Scene } from '../data/units/types'
import { speak } from '../lib/speech'
import { Bi } from '../lib/i18n'
import { BT } from './Doc'
import { SoundText } from './Sound'

export default function FrameStory({ scenes }: { scenes: Scene[] }) {
  const [s, setS] = useState(0)
  const [f, setF] = useState(0)
  const [playing, setPlaying] = useState(false)
  const scene = scenes[s]
  const frame = scene.frames[f]
  const last = f === scene.frames.length - 1

  const show = (scn: number, frm: number) => {
    setS(scn)
    setF(frm)
    const say = scenes[scn].frames[frm].say
    if (say) speak(say)
  }
  useEffect(() => {
    if (!playing) return
    const id = setTimeout(() => {
      if (last) return setPlaying(false)
      setF(f + 1)
      const say = scene.frames[f + 1].say
      if (say) speak(say)
    }, 3400)
    return () => clearTimeout(id)
  }, [playing, f, last, scene])

  const play = () => {
    if (playing) return setPlaying(false)
    show(s, last ? 0 : f)
    setPlaying(true)
  }
  const back = () => { setPlaying(false); if (f) show(s, f - 1); else show(s - 1, scenes[s - 1].frames.length - 1) }
  const next = () => { setPlaying(false); if (last) show(s + 1, 0); else show(s, f + 1) }
  return (
    <div data-frames className="my-4 overflow-hidden rounded-2xl border border-fr-line">
      <div className="flex min-h-72 flex-col items-center justify-center gap-5 bg-gradient-to-br from-fr-blue/10 to-fr-red/10 p-4 text-center">
        <div className="font-semibold text-fr-mute"><Bi en={scene.title.en} np={scene.title.np} /></div>
        <div key={`${s}-${f}`} lang="fr" className="max-w-full whitespace-pre-wrap font-display text-4xl font-bold leading-tight [overflow-wrap:anywhere] sm:text-6xl">
          {frame.parts.map((p, k) => (
            <span key={k} className={p.s === 'hot' ? 'animate-drop mx-0.5 inline-block rounded-xl border-2 border-amber-500 bg-amber-400/25 px-2' : p.s === 'gone' ? 'animate-fly inline-block text-fr-red line-through' : ''}>{p.t}</span>
          ))}
        </div>
        {frame.say && <SoundText key={`say-${s}-${f}`} fr={frame.say} className="text-lg" />}
        <div className="min-h-16 max-w-xl text-[17px]" aria-live="polite"><BT t={frame.cap} /></div>
      </div>
      <div className="flex items-center gap-2 p-3">
        <button onClick={play} className="btn btn-primary">{playing ? <>⏸ <Bi en="Pause" np="रोक्नुहोस्" /></> : <>▶ <Bi en="Play" np="चलाउनुहोस्" /></>}</button>
        <span className="mx-auto flex min-w-0 sm:gap-2" role="group" aria-label="Stories">
          {scenes.map((x, k) => <button key={x.title.en} data-story={k} aria-label={x.title.en} aria-pressed={k === s} onClick={() => { setPlaying(false); show(k, 0) }} className="grid h-9 w-7 place-items-center"><span className={`block size-3.5 rounded-full ${k === s ? 'bg-fr-blue' : 'bg-fr-line hover:bg-fr-mute'}`} /></button>)}
        </span>
        <button disabled={!f && !s} onClick={back} aria-label="Back one step" className="btn btn-secondary disabled:opacity-40">❮</button>
        <button data-stepnext disabled={last && s === scenes.length - 1} onClick={next} aria-label="Next step" className="btn btn-secondary shrink-0 disabled:opacity-40">❯</button>
      </div>
    </div>
  )
}
