// Video lessons of a topic. Nothing is loaded from YouTube until the learner presses play.
import { useState, useSyncExternalStore } from 'react'
import { CHANNEL, VIDEOS, type Video } from '../data/levels/videos'
import { youtubeSearch } from '../data/tutorialLinks'
import { Bi } from '../lib/i18n'
import { PAID } from '../lib/paid'

const watch = (f: () => void) => {
  window.addEventListener('online', f)
  window.addEventListener('offline', f)
  return () => { window.removeEventListener('online', f); window.removeEventListener('offline', f) }
}
const useOnline = () => useSyncExternalStore(watch, () => navigator.onLine)

export default function VideoBox({ id, search, only }: { id?: string; search: string; only?: Video }) {
  const list = only ? [only] : (VIDEOS[id ?? ''] ?? [])
  const [i, setI] = useState(0)
  const [play, setPlay] = useState(false)
  const online = useOnline()
  const url = youtubeSearch(`${search} French lesson for beginners`)
  if (!online) return <p data-novideo className="my-4 rounded-xl bg-fr-soft p-4">📴 <Bi en="Videos need internet. The lesson below works without it." np="भिडियोलाई इन्टरनेट चाहिन्छ। तलको पाठ इन्टरनेटबिना चल्छ।" /></p>
  if (!list.length) return <a href={url} target="_blank" rel="noreferrer" className="btn btn-secondary my-3">🔎 <Bi en="Find a video on YouTube" np="YouTube मा भिडियो खोज्नुहोस्" /> ↗</a>
  const v = list[i]
  // YouTube does not allow charging for its player, so the paid site links to YouTube itself
  if (PAID) return (
    <ul data-watchlinks className="my-4 space-y-2">
      {list.map((x) => <li key={x.id}><a href={`https://youtu.be/${x.id}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-fr-line p-3 font-semibold hover:border-fr-blue"><span className="grid size-11 shrink-0 place-items-center rounded-full bg-fr-red text-white" aria-hidden="true">▶</span><span className="min-w-0 flex-1">{x.title}<span className="block text-sm font-normal text-fr-mute">{CHANNEL} · <Bi en="free on YouTube" np="YouTube मा निःशुल्क" /></span></span><span aria-hidden="true">↗</span></a></li>)}
      <li><a href={url} target="_blank" rel="noreferrer" className="text-sm text-fr-link hover:underline"><Bi en="More videos on this topic" np="यो विषयका थप भिडियो" /> ↗</a></li>
    </ul>
  )
  return (
    <div className="my-4 overflow-hidden rounded-xl border border-fr-line">
      <div className="aspect-video max-h-[26rem] w-full bg-bar">
        {play ? (
          <iframe
            key={v.id} title={v.title} src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin" className="size-full border-0"
          />
        ) : (
          <button onClick={() => setPlay(true)} className="flex size-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-fr-deep to-fr-red p-4 text-white">
            <span className="grid size-16 place-items-center rounded-full bg-white text-3xl text-fr-red" aria-hidden="true">▶</span>
            <span className="font-display text-xl font-bold sm:text-2xl">{v.title}</span>
            <span className="text-sm text-white/85">{CHANNEL} · YouTube</span>
          </button>
        )}
      </div>
      {list.length > 1 && (
        <div className="flex flex-wrap gap-2 border-t border-fr-line p-3">
          {list.map((x, k) => (
            <button key={x.id} onClick={() => { setI(k); setPlay(true) }} aria-pressed={k === i} className={`min-h-9 rounded-lg border px-3 text-left text-sm font-semibold ${k === i ? 'border-fr-blue bg-fr-blue/10' : 'border-fr-line hover:border-fr-blue'}`}>
              {k + 1}. {x.title}
            </button>
          ))}
        </div>
      )}
      <div className="flex flex-wrap gap-x-5 gap-y-1 border-t border-fr-line p-3 text-sm">
        <a href={`https://youtu.be/${v.id}`} target="_blank" rel="noreferrer" className="font-semibold text-fr-link hover:underline"><Bi en="Open on YouTube" np="YouTube मा खोल्नुहोस्" /> ↗</a>
        <a href={url} target="_blank" rel="noreferrer" className="text-fr-link hover:underline"><Bi en="More videos on this topic" np="यो विषयका थप भिडियो" /> ↗</a>
      </div>
    </div>
  )
}
