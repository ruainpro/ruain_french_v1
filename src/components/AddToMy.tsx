// Button on a level topic: puts a card for this lesson into any section of "My learning".
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { sectionOfTopic } from '../data/myLearning'
import { Bi } from '../lib/i18n'
import { useMy } from '../lib/useMy'
import { BT } from './Doc'
import { PlacePicker } from './MyItems'

export default function AddToMy({ topicId, storeKey, title }: { topicId: string; storeKey: string; title: string }) {
  const { my, all, addItem } = useMy()
  const auto = sectionOfTopic(topicId)
  const [place, setPlace] = useState({ section: auto, sub: '' })
  const here = my.items.some((i) => i.topic === storeKey && i.section === place.section && i.sub === place.sub)
  const home = all.find((s) => s.id === auto)!
  return (
    <div className="my-4 rounded-xl border border-fr-line p-4" data-addmy>
      <h3 className="font-display text-lg font-semibold">📒 <Bi en="Keep it in My learning" np="मेरो सिकाइमा राख्नुहोस्" /></h3>
      <p className="mb-3 text-[15px]"><BT t={{ en: `After the quiz, this lesson appears by itself in "${home.en}". You can also put it in another section.`, np: `क्विजपछि यो पाठ "${home.np}" मा आफैँ देखिन्छ। अर्को खण्डमा पनि राख्न सक्नुहुन्छ।` }} /></p>
      <PlacePicker {...place} onChange={(section, sub) => setPlace({ section, sub })} />
      <div className="mt-3 flex flex-wrap gap-2">
        <button disabled={here} onClick={() => addItem({ ...place, kind: 'lesson', topic: storeKey, title })} className="btn btn-primary disabled:opacity-60">{here ? <>✓ <Bi en="It is there" np="राखियो" /></> : <>➕ <Bi en="Put it there" np="त्यहाँ राख्नुहोस्" /></>}</button>
        <Link to={`/my/${place.section}`} className="btn btn-ghost"><Bi en="Open the section" np="खण्ड खोल्नुहोस्" /> ❯</Link>
      </div>
    </div>
  )
}
